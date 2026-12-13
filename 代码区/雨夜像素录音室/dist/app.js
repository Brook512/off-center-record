import { Game } from './game.js';
import { BUILD_VERSION, SONG, INSTRUMENTS, CARDS, SEGMENTS, SPECIALIZATIONS } from './content.js';
import { TrackShader } from './shader.js';
import { MusicAudio } from './audio.js';
import { createNotes } from './score.js';
import { PlaytestRecorder } from './telemetry.js';
import { Workbench, equipmentMarkup, handMarkup, instrumentImage } from './workbench.js';
import { PREVIEW_INSTRUMENTS, createFullPreview } from './preview-data.js';
import { initTextures } from './textures.js';
import { MenuArt, menuIcon, menuButton } from './menus.js';
import { ActivityClock } from './activity-clock.js';
import { MenuScene } from './menu-scene.js';
import { SHOP_ALBUMS, selectedShopAlbum } from './shop-menu.js';
import { DEFAULT_ALBUM, resolveAlbum, applyAlbumTheme } from './album-theme.js';
import { createSceneAtmosphere } from './scene-atmosphere.js';
import { ArrangementPresentation } from './arrangement-presentation.js';
import { InteractionFeedback } from './interaction-feedback.js';
import { PhraseAudition } from './phrase-audition.js';
import { SECTION_GOALS, scoreDifference, FirstSessionGuide } from './guidance.js';

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = value => JSON.parse(JSON.stringify(value));
const randomSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
const SAVE_KEY = 'rainy-night-validation-v1-save';
const SETTINGS_KEY = 'rainy-night-validation-settings';
const instrument = id => PREVIEW_INSTRUMENTS.find(item => item.id === id);
const cardDefinition = track => CARDS.find(card => card.key === track.cardKey);
const image = instrumentImage;
let game = new Game({seed: randomSeed()}), savedRunId = null, hasSave = false, saveError = false;
let activeAlbum = DEFAULT_ALBUM;
let previewScene = null, previewReturnPlaying = false, previewStartedAt = null;
const workbench = new Workbench($('stage'));
let settings = {volume: .55, uiSounds: true, reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, listeningOnly: false, menuRain: true, menuLights: true};
try {
  const preferences = JSON.parse(localStorage.getItem(SETTINGS_KEY));
  if (preferences) settings = {
    volume: Number.isFinite(preferences.volume) ? Math.max(0, Math.min(1, preferences.volume)) : settings.volume,
    reducedMotion: typeof preferences.reducedMotion === 'boolean' ? preferences.reducedMotion : settings.reducedMotion,
    listeningOnly: preferences.listeningOnly === true,
    menuRain: preferences.menuRain !== false,
    menuLights: preferences.menuLights !== false,
    uiSounds: preferences.uiSounds !== false,
  };
} catch { /* Invalid preferences must not prevent progress recovery. */ }
try {
  const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (saved?.version === BUILD_VERSION) {
    game = Game.fromJSON(saved.game); savedRunId = saved.runId; hasSave = true;
    activeAlbum = resolveAlbum(saved.themeId).id;
  }
} catch { saveError = true; }
const recorder = new PlaytestRecorder({buildVersion: BUILD_VERSION, songId: SONG.id});
const audio = new MusicAudio();
const arrangementPresentation = new ArrangementPresentation();
audio.setVolume(settings.volume);
let shader;
try { shader = new TrackShader($('track-canvas')); }
catch (error) { $('shader-error').hidden = false; $('shader-error').textContent = '当前设备未能开启 WebGL 谱线。音乐和编曲仍可使用。'; console.error(error); }
let runStarted = false, selectedRow = 1, replayPart = null, busy = false, modalLocked = false;
let musicSignature = '', musicEpoch = 0, toastTimer, focusBeforeModal = null, offerSignature = '';
const activityClock = new ActivityClock();
let segmentStart = activityClock.now(), lastChoice = activityClock.now();
let menuKind = '', menuParent = '', menuReturnPlaying = false, pendingNew = null, textureOpen = false, textureReturnPlaying = false;
let selectedAlbum = activeAlbum;
const menuScene = new MenuScene($('stage'));
const paperAtmosphere = createSceneAtmosphere($('stage'));
window.__atmosphere = paperAtmosphere;
const feedback = new InteractionFeedback($('stage'), {audio});
let presentationMode = '', numberSnapshot = null, routingSignature='';
const GUIDE_KEY='rainy-first-arrangement-v1';
let guideDone=hasSave&&game.history.length>0;
try {guideDone=guideDone||localStorage.getItem(GUIDE_KEY)==='done';}catch{}
const guide=new FirstSessionGuide(guideDone);
let selectedGrowth=null, auditionCardKey=null, goalPreview=null, goalTimer, scoreChangeSegment=null,guideSignature='';
const audition=new PhraseAudition({audio,onState:updateAudition});

function updateAudition(state) {
  if(menuKind!=='equipment')return;
  const card=CARDS.find(c=>c.key===(state.key||auditionCardKey));if(!card)return;
  const tray=$('modal-content');
  const listener=tray.querySelector('.phrase-listener');
  if(!listener)return;
  listener.style.setProperty('--audition-progress',String(state.progress||0));
  const signature=`${card.key}:${state.key||''}:${state.status}`;
  if(listener.dataset.auditionState!==signature){
    listener.dataset.auditionState=signature;
    listener.classList.toggle('is-playing',state.playing);
    tray.querySelectorAll('[data-audition]').forEach(button=>{
      const active=button.dataset.audition===state.key&&(state.playing||state.pending);
      const buttonState=active?state.status:'idle';
      if(button.dataset.auditionState!==buttonState){
        button.dataset.auditionState=buttonState;
        button.setAttribute('aria-pressed',String(active));
        button.setAttribute('aria-label',(active?'停止试听':'试听')+CARDS.find(c=>c.key===button.dataset.audition)?.name);
        button.innerHTML=menuIcon(active?'pause':'headphones')+`<span>${active?(state.pending?'准备试听':'正在试听'):'试听'}</span>`;
      }
      button.closest('article')?.classList.toggle('selected',button.dataset.audition===card.key);
    });
    if(listener.dataset.auditionCard!==card.key){
      listener.dataset.auditionCard=card.key;
      if($('phrase-listener-name'))$('phrase-listener-name').textContent=card.name;
      if($('phrase-listener-pattern'))$('phrase-listener-pattern').innerHTML=pianoRoll(card)+'<i class="phrase-listener-playhead" aria-hidden="true"></i>';
    }
    const button=$('phrase-listener-toggle');
    if(button){button.innerHTML=menuIcon(state.playing||state.pending?'pause':'play');button.setAttribute('aria-pressed',String(state.playing||state.pending));button.setAttribute('aria-label',(state.playing||state.pending?'停止试听':'试听')+card.name);}
  }
  if(state.error)toast('试听暂时不可用，请再试一次。');
}
function auditionPhrase(key) {
  const card=CARDS.find(c=>c.key===key);if(!card||menuKind!=='equipment')return;
  auditionCardKey=key;
  log('phrase_audition',{cardKey:key,instrument:card.instrument});
  return audition.start(card,previewScene?.segment||game.segment,key);
}
function finishGuide(reason='completed') {
  guide.finish();try{localStorage.setItem(GUIDE_KEY,'done');}catch{}
  log('guide_complete',{reason});renderGuide();
}
function renderGuide(elapsedMs=0) {
  const visible=runStarted&&!previewScene&&!replayPart&&!game.ended&&!game.awaitingGrowth&&!busy&&$('modal').hidden&&!textureOpen&&!document.hidden;
  guide.observe({used:game.used,playing:audio.playing,pending:arrangementPresentation.pending,visible,elapsedMs});
  const signature=[visible,guide.step,audio.playing,arrangementPresentation.pending].join('|');
  if(signature===guideSignature)return;guideSignature=signature;
  $('guide-card').hidden=!visible||guide.step==='done';
  $('guide-card').dataset.step=guide.step;
  $('stage').dataset.guideStep=$('guide-card').hidden?'':guide.step;
  const messages={choose:'选一张乐句，让乐器加入。',listen:arrangementPresentation.pending?'下一小节接入，听听变化。':audio.playing?'听两秒，感受刚加入的伴奏。':'播放试听，听见你的选择。',record:'满意了？按录音机，将本段留下。'};
  $('guide-message').textContent=messages[guide.step]||'';
  $('guide-next').textContent={choose:'选牌',listen:'试听',record:'录制'}[guide.step]||'';
  $('guide-next').disabled=guide.step==='listen'&&audio.playing;
}
function renderObjective() {
  const segment=goalPreview||previewScene?.segment||replayPart?.segment||game.segment;
  const goal=SECTION_GOALS[segment-1];
  $('segment-objective').querySelector('.objective-symbol').innerHTML=menuIcon(goal.icon);
  $('segment-objective').querySelector('.objective-title').textContent=(goalPreview&&goalPreview!==game.segment?'第'+segment+'段 · ':'')+goal.title;
  $('segment-objective').title=SEGMENTS[segment-1].description;
  const historicalSpec=replayPart?game.history.find(part=>part.segment===replayPart.segment)?.specialization:null;
  const chip=$('segment-objective').querySelector('.specialization-chip'),spec=SPECIALIZATIONS.find(s=>s.id===(replayPart?historicalSpec:game.specialization));
  chip.hidden=!spec||!!previewScene;chip.textContent=spec?spec.shortName+' +0–12':'';chip.title=spec?.desc||'';
}
function clearScoreChange(){scoreChangeSegment=null;$('score-change').hidden=true;}
function showScoreChange(before) {
  const delta=scoreDifference(before,game.preview());scoreChangeSegment=game.segment;
  const signed=n=>(n>0?'+':n<0?'−':'±')+Math.abs(n);
  $('score-change').hidden=settings.listeningOnly;
  $('score-change').dataset.direction=delta.delta>0?'up':delta.delta<0?'down':'same';
  $('score-change').querySelector('.score-change-total').textContent=`${delta.from} → ${delta.to}  ${signed(delta.delta)}`;
  const short=name=>name.replace('底鼓与低音重音','重音').replace('切分交错','切分');
  const details=delta.changes.slice(0,2).map(c=>`${short(c.name)} ${signed(c.delta)}`).join(' · ');
  $('score-change').querySelector('.score-change-details').textContent=details+(delta.changes.length>2?' …':'')||'搭配改变 · 得分相同';
  $('score-change').title=delta.changes.map(c=>`${c.name} ${signed(c.delta)}`).join(' · ');
  log('score_preview_change',{...delta,segment:game.segment});
}

function syncInteractionState() {
  const tracks=previewScene?.tracks || replayPart?.tracks || game.tracks;
  const mode=textureOpen || menuKind ? 'menu' : previewScene ? 'preview' : replayPart ? 'replay' : 'game';
  feedback.syncState({revision:arrangementPresentation.revision, tracks, audibleTracks:arrangementPresentation.audibleTracks,
    hand:previewScene?.hand || game.hand, ownedInstruments:previewScene ? previewScene.instruments.map(item=>item.id) : game.ownedInstruments,
    selectedRow, playing:audio.playing, pending:arrangementPresentation.pending, busy, mode});
  const state=busy?'recording':arrangementPresentation.pending?'pending':replayPart?'replay':audio.playing?'playing':'paused';
  $('stage').dataset.transport=state;
  const label=busy?'本段已保存':arrangementPresentation.pending?'下一小节接入':replayPart?'作品回放':audio.playing?'正在试听':'已暂停';
  $('interaction-status').textContent=label;
  const reason=busy?'本段已保存，正在刻录':arrangementPresentation.pending?'等待下一小节接入后录制':!game.used?'先加入一张伴奏卡':game.awaitingGrowth?'请先选择成长':'';
  for(const id of ['record-button','paper-record-button']) {
    const control=$(id);
    control.disabled=!previewScene && (busy || (!game.ended && (!!reason)));
    control.setAttribute('aria-busy',String(busy));
    if(control.disabled){control.title=reason;control.setAttribute('aria-label',reason);}
  }
  const locked=busy;
  for(const id of ['audio-button','hardware-play','hardware-stop','pause-button','settings-button','preview-button','skin-button','help-button','records-button','footer-records','draw-pile','discard-pile','combos-button','pedal-delay','pedal-reverb','album-theme-label']) $(id).disabled=locked;
  for(const id of ['hand','instruments','track-targets','track-labels','track-fx']) {
    $(id).querySelectorAll('button').forEach(control=>{control.disabled=locked || (id==='hand'&&!previewScene&&!editable());});
  }
  const routing=arrangementPresentation.pending?arrangementPresentation.audibleTracks:tracks;
  const signature=JSON.stringify(routing);
  workbench.tracks=routing;
  if(signature!==routingSignature){routingSignature=signature;workbench.scheduleCables();}
  const pendingRows=arrangementPresentation.pending?arrangementPresentation.pendingRows:[];
  $('instruments').querySelectorAll('[data-equipment]').forEach(control=>{
    const id=control.dataset.equipment, item=instrument(id);
    const connected=routing.some((track,row)=>row>0&&track.active&&track.instrument===id);
    const affected=pendingRows.some(row=>tracks[row]?.instrument===id||arrangementPresentation.audibleTracks[row]?.instrument===id);
    const state=affected?'等待下一小节更新':connected?'已接入':game.ownedInstruments.includes(id)||previewScene?'已拥有，待接入':'尚未解锁，可查看';
    control.classList.toggle('selected',connected);control.querySelector('.module-port')?.classList.toggle('connected',connected);
    control.setAttribute('aria-label',`查看${item?.name||id} · ${state}`);control.title=`${item?.name||id} · ${state}`;
  });
  for(const id of ['track-labels','track-targets'])$(id).querySelectorAll('[data-row]').forEach(control=>{
    const row=Number(control.dataset.row);
    control.dataset.baseLabel ||= control.getAttribute('aria-label') || '';
    const label=control.dataset.baseLabel+(pendingRows.includes(row)?' · 下一小节接入':'');
    control.setAttribute('aria-label',label);control.title=label;
  });
}
function syncPresence(reason, blocked) {
  activityClock.set(reason, blocked);
  log('visibility', {state: activityClock.active ? 'visible' : 'hidden', reason: reason});
}
function setStudioInert(value) {
  for (const selector of ['.workspace','.hand-tray','.topbar','.bottom-line','#score-change','#guide-card','#album-theme-label']) document.querySelector(selector).inert = value;
}
function paintHUD() {
  const controls = {'preview-button':['headphones',previewScene?'返回试玩':'满配试听展台'],'skin-button':['paint','贴图工坊'],'help-button':['help','图解玩法'],'records-button':['library','录音日志'],'settings-button':['settings','设置'],'pause-button':['pause','暂停菜单']};
  for (const [id,[symbol,label]] of Object.entries(controls)) {$(id).innerHTML=menuIcon(symbol);$(id).setAttribute('aria-label',label);$(id).title=label;}
}
function menuState() { return {saved:hasSave||runStarted,ended:game.ended,segment:game.segment,completed:game.history.length,selectedAlbum}; }
function applyTheme(id, reason = 'selected') {
  const previousTheme = activeAlbum;
  activeAlbum = applyAlbumTheme($('stage'), id).id;
  $('album-theme-label').textContent = resolveAlbum(activeAlbum).title;
  $('album-theme-label').title = `美术主题：${resolveAlbum(activeAlbum).title}；实际音乐：${SONG.title}（原创）`;
  if (previousTheme !== activeAlbum || reason === 'run_start') log('theme_applied', {themeId: activeAlbum, previousTheme, songId: SONG.id, reason});
}
function showHome() { if(busy)return; leaveFullPreview(); stopAudio('home'); save(); showModal(MenuArt.home(menuState()),true,'home'); }
function showLibrary() { if(busy)return; save(); showModal(MenuArt.library(menuState()),false,'library'); }
function selectAlbum(id) {
  if(menuKind!=='library'||!SHOP_ALBUMS.some(album=>album.id===id))return;
  selectedAlbum=id; log('theme_selected', {themeId:id, songId:SONG.id}); showLibrary();
  $('modal-content').querySelector(`[data-album="${id}"]`)?.focus();
}
function stepAlbum(direction) {
  const index=SHOP_ALBUMS.findIndex(album=>album.id===selectedAlbum);
  selectAlbum(SHOP_ALBUMS[(index+direction+SHOP_ALBUMS.length)%SHOP_ALBUMS.length].id);
}
function showPause() { if(busy)return; if(!runStarted&&!previewScene)return showHome(); if(game.awaitingGrowth&&!previewScene)return showGrowth(); showModal(MenuArt.pause({preview:!!previewScene,album:activeAlbum}),false,'pause'); }
async function resumeMenu() {
  const resume=menuReturnPlaying; closeModal(true);
  if(!runStarted&&!previewScene)return begin();
  if(!previewScene&&game.awaitingGrowth)return showGrowth();
  if(!previewScene&&game.ended)return showResult();
  render(); if(resume)await startAudio('menu_resume');
}
function dismissMenu() {
  if(modalLocked)return;
  if(menuParent==='home'&& !['home','library','pause','result','growth'].includes(menuKind))return showHome();
  if(menuParent==='library'&& !['home','library','pause','result','growth'].includes(menuKind))return showLibrary();
  if(menuParent==='pause'&& !['home','library','pause','result','growth'].includes(menuKind))return showPause();
  if(menuKind==='library'||menuKind==='result')return showHome();
  return resumeMenu();
}
function requestNew(seed=randomSeed(),reason='restart') {
  const themeId = menuKind === 'library' ? selectedAlbum : activeAlbum;
  pendingNew={seed,reason,themeId};
  if(!runStarted&&!hasSave)return newRun(seed,reason,themeId);
  showModal(MenuArt.confirm({type:'new',album:themeId}),false,'confirm');
}


function log(type, payload = {}) { if (runStarted && !previewScene) recorder.record(type, {segment: game.segment, ...payload}); }
function save() {
  if (!runStarted || previewScene) return;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({version: BUILD_VERSION, game: game.toJSON(), runId: recorder.activeRunId, themeId: activeAlbum})); saveError = false; }
  catch { saveError = true; }
  recorder.flush();
  $('footer-hint').textContent = saveError || recorder.storageError ? '本机存储不可用，请在结束前导出试玩记录。' : '试玩行为仅保存在本机，可随时导出。';
}
function toast(message) {
  $('toast').textContent = message; $('toast').classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2800);
}
function resize() {
  const scale = Math.min(innerWidth / 1920, innerHeight / 1080);
  $('stage').style.transform = `scale(${scale})`;
  $('stage').style.left = `${(innerWidth - 1920 * scale) / 2}px`;
  $('stage').style.top = `${(innerHeight - 1080 * scale) / 2}px`;
  shader?.resize(); menuScene.resize(); paperAtmosphere.resize(); workbench.scheduleCables();
}
function applySettings() {
  $('stage').classList.toggle('reduced-motion', !!settings.reducedMotion);
  $('stage').classList.toggle('listening-only', !!settings.listeningOnly);
  menuScene.setSettings(settings);
  paperAtmosphere.setSettings(settings);
  feedback.applySettings(settings);
  shader?.setReducedMotion(settings.reducedMotion);
  audio.setVolume(settings.volume);
  $('hardware-volume').value = settings.volume;
  $('volume-knob').style.setProperty('--knob-angle', `${-135 + settings.volume * 270}deg`);
}
function audioUI() {
  shader?.setPlaying(audio.playing);
  $('stage').classList.toggle('playing', audio.playing);
  $('stage').classList.toggle('replaying', !!replayPart);
  $('audio-button').innerHTML = menuIcon(audio.playing ? 'pause' : 'music');
  $('audio-button').title = audio.playing ? '暂停试听' : '开始试听';
  $('audio-button').setAttribute('aria-label', $('audio-button').title);
  $('hardware-play').setAttribute('aria-pressed', String(audio.playing));
  $('hardware-play').title = audio.playing ? '暂停试听' : '播放试听';
  $('hardware-play').setAttribute('aria-label', $('hardware-play').title);
  if (previewScene) $('record-button').querySelector('b').textContent = audio.playing ? '暂停试听' : '试听满配';
  for (const id of ['record-button', 'paper-record-button']) {
    $(id).title = $('record-button').querySelector('b').textContent;
    $(id).setAttribute('aria-label', $(id).title);
  }
  $('play-status').textContent = replayPart ? `作品回放 ${replayPart.segment} / 5` : arrangementPresentation.pending ? '下一小节接入…' : audio.playing ? '循环试听 · LIVE' : '已暂停 · 点 ♪ 试听';
  syncInteractionState();
}
function syncMusic(force = false) {
  if (replayPart && !previewScene) return;
  const tracks = previewScene?.tracks || game.tracks, segment = previewScene?.segment || game.segment;
  const signature = JSON.stringify([segment, tracks]);
  if (!force && signature === musicSignature) return;
  musicSignature = signature;
  if(force)musicEpoch++;
  const epoch=musicEpoch;
  const revision=arrangementPresentation.request(tracks,segment,{waiting:audio.playing&&!force});
  audio.setArrangement(tracks, segment, {quantize: !force, onApplied: ({tracks, segment}) => {
    if(epoch!==musicEpoch)return;
    const result=arrangementPresentation.apply(revision,tracks,segment);
    shader?.setSegment(segment); shader?.setTracks(tracks);
    if(result.current && !force && result.changedRows.length && $('modal').hidden) {
      feedback.cue('arrangement:applied',{revision,tracks,rows:result.changedRows,playing:audio.playing});
      shader?.setFeedback(result.changedRows);
    }
    log('arrangement_audible', {segment, tracks, playing: audio.playing}); audioUI();
  }});
  audioUI();
}
async function startAudio(reason = 'button') {
  audition.stop('main_playback');
  try {
    syncMusic(true); await audio.start();
    if (audio.playing) log('audio_start', {reason, tracks: game.tracks}); audioUI();
    if(audio.playing)feedback.cue('transport:changed',{playing:true});
  } catch (error) { log('audio_error', {message: error.message}); feedback.cue('action:rejected',{selector:'#audio-button',message:error.message});toast(error.message); }
}
function stopAudio(reason = 'button') {
  audition.stop(reason);
  const wasPlaying=audio.playing;
  if (audio.playing) log(replayPart ? 'replay_end' : 'audio_stop', {reason, position: audio.currentTime});
  audio.stop();
  const wasReplay = !!replayPart; replayPart = null; musicSignature = '';
  syncMusic(true); if (wasReplay) render(); audioUI();
  if(wasPlaying && ['button','hardware_stop'].includes(reason))feedback.cue('transport:changed',{playing:false});
}
async function toggleAudio() {
  if (!runStarted && !previewScene) return;
  if (audio.playing) stopAudio(); else if (!previewScene && game.ended) await playWork(); else await startAudio();
}
function showModal(html, locked = false, kind = 'detail') {
  audition.stop('menu_change');
  feedback.cancelScope('menu');
  menuScene.unmount();
  paperAtmosphere.setActive(false);
  if ($('modal').hidden) {
    focusBeforeModal = document.activeElement; menuReturnPlaying = audio.playing;
    stopAudio('open_menu');
    menuParent = '';
  }
  if (['home','library','pause'].includes(menuKind) && !['home','library','pause'].includes(kind)) menuParent = menuKind;
  menuKind=kind; $('modal').dataset.menu=kind;
  $('stage').classList.toggle('menu-mode',kind==='home'||kind==='library');
  setStudioInert(true); syncPresence('menu',true);
  modalLocked=locked; $('modal-close').hidden=locked||kind==='library';
  $('modal-content').innerHTML=html; $('modal').hidden=false;
  if(kind==='home'||kind==='library')menuScene.mount($('modal-content').querySelector('.shop-scene'),kind,settings);
  shader?.setActive(false); syncInteractionState(); feedback.cue('menu:opened',{kind});
  requestAnimationFrame(()=>($('modal-content').querySelector(kind==='library'?'[data-album][aria-pressed="true"]':'button:not(:disabled),input')||$('modal-close')).focus({preventScroll:true}));
}
function closeModal(force = false) {
  if(!modalLocked||force)audition.stop('menu_close');
  if(modalLocked&&!force)return;
  const wasOpen=!$('modal').hidden;
  menuScene.unmount();
  paperAtmosphere.setActive(true);
  $('modal').hidden=true; modalLocked=false; menuKind='';menuParent='';
  $('stage').classList.remove('menu-mode');setStudioInert(textureOpen);
  shader?.setActive(!textureOpen&&!document.hidden); syncInteractionState();
  syncPresence('menu',textureOpen);
  if(wasOpen){if(focusBeforeModal?.isConnected&&!focusBeforeModal.disabled)focusBeforeModal.focus({preventScroll:true});focusBeforeModal=null;}
}
function showWelcome() { showHome(); }

function ensureRun(reason = 'first_start') {
  if (runStarted) return;
  if (!hasSave || !savedRunId || !recorder.resumeRun(savedRunId, game.toJSON())) {
    recorder.startRun({seed: game.seed, initialState: game.toJSON(), reason: hasSave ? 'recovered_save' : reason});
    if (game.ended) recorder.record('run_complete', {segment: 5, total: game.score, state: game.toJSON(), recovered: true});
  }
  runStarted = true; recorder.setSegment(game.segment); segmentStart = lastChoice = activityClock.now();
  log('theme_applied', {themeId:activeAlbum, songId:SONG.id, reason:hasSave?'restore':'run_start'});
  offerSignature = ''; recordOffers(); save(); syncPresence('menu',!$('modal').hidden||textureOpen);
}
async function begin() {
  if(menuKind==='library'&&!selectedShopAlbum(selectedAlbum).playable){toast('此唱片尚未开放');return;}
  if(menuKind==='library')applyTheme(selectedAlbum);
  leaveFullPreview();
  ensureRun(); save(); closeModal(true); render();
  if (game.ended) showResult(); else if (game.awaitingGrowth) showGrowth(); else { $('hand').querySelector('[data-card]')?.focus?.({preventScroll:true}); await startAudio('begin'); }
}
async function newRun(seed = randomSeed(), reason = 'restart', themeId = activeAlbum) {
  clearScoreChange();goalPreview=null;selectedGrowth=null;
  leaveFullPreview();
  stopAudio('new_run');
  audio.resetPosition(0);
  if (runStarted && !game.ended) log('run_abandon', {reason, state: game.toJSON()});
  game = new Game({seed}); selectedRow = 1; hasSave = false; savedRunId = null; runStarted = false;
  applyTheme(themeId); selectedAlbum = activeAlbum;
  musicSignature = ''; ensureRun(reason); closeModal(true); render(); await startAudio('new_run');
}
function recordOffers() {
  if (!runStarted || game.ended || game.awaitingGrowth) return;
  const cards = game.hand.filter(card => game.assignedRow(card.id) < 1);
  // Exposure is a deal, not every visual re-render or every returned card.
  const signature = `${game.segment}:${game.hand.map(card => card.id).sort().join(',')}`;
  if (signature === offerSignature) return;
  offerSignature = signature;
  log('card_offered', {offerId: signature, cards: cards.map(card => ({id: card.id, key: card.key, instrument: card.instrument, eligible: true})), ownedInstruments: game.ownedInstruments});
}
function pianoRoll(card, compact = false) {
  const allNotes = createNotes({active: true, role: card.role, instrument: card.instrument, pattern: card.pattern}, previewScene?.segment || game.segment);
  const notes = compact ? allNotes.filter(note => note.step < 32 && (card.instrument !== 'drums' || ['kick','snare','tom'].includes(note.drum))) : allNotes;
  const pitches = notes.map(note => note.pitch || 36), lo = Math.min(...pitches), hi = Math.max(...pitches);
  const color = instrument(card.instrument).color;
  return `<svg viewBox="0 0 168 68" preserveAspectRatio="none" aria-hidden="true">${compact ? '' : [0,1,2,3,4].map(i => `<path d="M${i*42} 4 V66" stroke="#ffffff15"/>`).join('')}${notes.map(note => {
    const y = card.instrument === 'drums' ? ({kick:52,snare:33,hat:14,tom:43,openhat:8}[note.drum] ?? 24) : 54 - ((note.pitch - lo) / Math.max(1, hi - lo)) * 40;
    const steps = compact ? 32 : 64;
    return `<rect x="${note.step / steps * 166}" y="${y}" width="${Math.max(compact ? 7 : 2, note.duration / steps * 166 - 1)}" height="${compact ? 8 : 4}" rx="1" fill="${color}" opacity="${.5 + note.velocity * .5}"/>`;
  }).join('')}</svg>`;
}
function render() {
  const focused=document.activeElement, focusData=focused?.dataset || {};
  const focusKey=['card','hold','discard','equipment','row','remove'].find(key=>focusData[key]!==undefined);
  $('hand').classList.remove('dealing');
  const scene = previewScene, tracks = scene?.tracks || replayPart?.tracks || game.tracks;
  const segment = scene?.segment || replayPart?.segment || game.segment;
  const part = SEGMENTS[segment - 1];
  const evaluation = scene ? {score:0,bonuses:[]} : replayPart ? game.history.find(item => item.segment === segment) : game.preview();
  const score = scene?.score ?? game.score, target = scene?.target ?? game.target;
  $('segment').textContent = String(segment).padStart(2, '0');
  $('segment-title').textContent = part.title; $('arranger-segment').textContent = part.title;
  $('song-name').textContent = scene ? 'SIDE B · 满配布局预览' : `SIDE A · ${SONG.title}`;
  $('capacity').innerHTML = `${tracks.slice(1).filter(t => t.active).length} <i>/ ${tracks.length - 1}</i>`;
  $('capacity-pips').innerHTML = tracks.slice(1).map(t => `<i class="${t.active ? 'used' : ''}"></i>`).join('');
  const instruments = scene?.instruments || INSTRUMENTS, owned = scene ? instruments.map(i=>i.id) : game.ownedInstruments;
  $('equipment-count').textContent = `${owned.length} / ${instruments.length}`;
  $('instruments').innerHTML = equipmentMarkup(instruments, owned, tracks);
  $('mixer-state').textContent = scene ? '六路音源 · 已接入混音主机' : game.slotCount === 3 ? '扩展设备已接入 · 三轨开放' : '双轨起步 · 乐器解锁对应牌池';
  document.querySelector('.track-area').style.setProperty('--rows', tracks.length);
  $('track-labels').innerHTML = tracks.map((track,row) => {
    const title = row === 0 ? '固定主旋律 · 不占伴奏轨' : track.active ? `${instrument(track.instrument)?.name || '音源'} · ${cardDefinition(track)?.name || track.name || ''}` : `伴奏 ${row} · 选择乐句接入`;
    return `<button class="track-label ${!track.active ? 'empty' : ''} ${row === selectedRow ? 'selected' : ''}" data-row="${row}" aria-pressed="${row===selectedRow}" aria-label="${esc(title)}" title="${esc(title)}" style="--track-color:${row === 0 ? '#ce98e4' : instrument(track.instrument)?.color || '#55495e'}">${row === 0 ? image('melody') : track.active ? image(track.instrument) : '<span class="fixed">＋</span>'}<div><b>${row === 0 ? '主旋律' : track.active ? instrument(track.instrument)?.name || '音源' : `伴奏 ${row}`}</b><small>${esc(title)}</small></div></button>`;
  }).join('');
  $('track-targets').innerHTML = tracks.map((track,row) => `<button class="track-target ${track.active ? '' : 'empty'} ${row === selectedRow ? 'selected' : ''}" data-row="${row}" aria-label="${row === 0 ? '固定主旋律' : `伴奏 ${row}：${esc(cardDefinition(track)?.name || track.name || '空轨')}`}">${track.active ? '' : '<span aria-hidden="true">＋</span>'}</button>`).join('');
  $('track-fx').innerHTML = tracks.map((track,row) => `<div class="fx-row">${row > 0 && track.active && !scene && !game.ended && !game.awaitingGrowth && !replayPart ? `<button data-remove="${row}" title="撤回${esc(cardDefinition(track)?.name)}" aria-label="撤回${esc(cardDefinition(track)?.name)}">×</button>` : '·'}</div>`).join('');
  const available = scene?.hand || game.hand.filter(card => game.assignedRow(card.id) < 1);
  const previousCards = new Set([...$('hand').querySelectorAll('[data-card]')].map(el => el.dataset.card));
  $('hand-count').textContent = String(available.length).padStart(2, '0');
  $('hand').classList.toggle('wide-hand', available.length > 3);
  $('hand').innerHTML = !scene && game.ended ? '<div class="empty-hand">五段已经刻入唱片<br>点击「播放作品」，听见你的完整编曲。</div>' : handMarkup(available, {instrument, pianoRoll: card => pianoRoll(card, true), preview:!!scene, tracks}) || '<div class="empty-hand">乐句已进入轨道<br>点击轨道右侧 × 撤回，再尝试其他搭配。</div>';
  $('hand').querySelectorAll('[data-card]').forEach(el => { if (!previousCards.has(el.dataset.card)) el.closest('.card-slot').classList.add('entering'); });
  const deckCount = scene?.deckCount ?? game.deck.length, discardCount = scene?.discardCount ?? game.discard.length;
  $('deck-count').textContent = deckCount; $('discard-count').textContent = discardCount;
  $('score').textContent = String(score); $('target').textContent = target;
  $('score-bar').style.width = `${Math.min(100, score / target * 100)}%`;
  $('estimate').textContent = scene ? '展示' : `+ ${String(evaluation.score).padStart(3, '0')}`;
  $('bonus-summary').textContent = scene ? '满配预览不计分，不写入进度' : game.ended ? '五段已完成 · 可以回放整首作品' : part.description;
  $('combo-count').textContent = String(evaluation.bonuses?.length || 0).padStart(2, '0');
  $('combos').innerHTML = evaluation.bonuses?.length ? evaluation.bonuses.map(b => `<div class="combo-row" title="${esc(b.detail)}"><span>${esc(b.name)}</span><b>+${b.score}</b></div>`).join('') : '<p class="combo-empty">正拍、反拍、留白和展开，会改变乐器之间的关系。</p>';
  const completed = scene?.historyCount ?? game.history.length;
  $('segment-pips').innerHTML = SEGMENTS.map(p => `<button class="segment-step ${p.id <= completed ? 'done' : p.id === segment ? 'current' : ''}" data-goal="${p.id}" ${p.id===segment?'aria-current="step"':''} title="${p.title}：${p.description}" aria-label="查看第${p.id}段目标：${SECTION_GOALS[p.id-1].title}">${menuIcon(p.id<=completed?'check':SECTION_GOALS[p.id-1].icon)}<span>${SECTION_GOALS[p.id-1].short}</span></button>`).join('');
  $('record-button').disabled = !scene && (busy || (!game.ended && (!game.used || game.awaitingGrowth)));
  $('record-button').querySelector('b').textContent = scene ? audio.playing ? '暂停试听' : '试听满配' : game.ended ? replayPart ? '停止回放' : '播放作品' : '录制本段';
  $('record-button').dataset.recordLabel=scene?(audio.playing?'暂停':'试听'):game.ended?(replayPart?'停止':'回放'):'录制';
  $('record-button').querySelector('span:last-child').textContent = `${segment} / 5`;
  $('record-help').textContent = scene ? '可选牌替换 · 不影响试玩进度' : game.ended ? '每一种选择，都留在这张唱片里。' : game.used ? '满意后录下，也可以继续换卡试听。' : '先让一件乐器加入雨声。';
  $('edit-hint').textContent = scene ? '满轨 · 选牌替换相应乐器' : replayPart ? '正在连续回放五段音乐' : '选牌接入 · 同乐器替换 · × 撤回';
  $('hand-hint').textContent = scene ? '满配预览 · 选牌替换' : '未用牌留手 · 选牌自动演奏';
  shader?.setSelected(selectedRow); syncMusic(); audioUI(); applySettings();
  workbench.update({tracks,segment,volume:settings.volume,deckCount,discardCount,preview:!!scene,playing:audio.playing,busy,effects:audio.studioEffects}); paintHUD();
  syncInteractionState();
  if(scene||replayPart||game.ended||settings.listeningOnly||scoreChangeSegment!==game.segment)clearScoreChange();
  renderObjective();renderGuide();
  const scope=scene?'preview':replayPart?'replay':'game';
  const numbers={score,capacity:tracks.slice(1).filter(t=>t.active).length,'deck-count':deckCount,'discard-count':discardCount,segment};
  if(numberSnapshot && presentationMode===scope && $('modal').hidden)for(const [selector,to]of Object.entries(numbers)) {
    const from=numberSnapshot[selector];if(from!==to)feedback.cue('number:changed',{selector:'#'+selector,from,to});
  }
  numberSnapshot=numbers;presentationMode=scope;
  if(focusKey && !focused.isConnected && $('modal').hidden) {
    const value=String(focusData[focusKey]).replace(/["\\]/g,'\\$&');
    const next=$('stage').querySelector(`[data-${focusKey}="${value}"]`) || $('track-labels').querySelector(`[data-row="${selectedRow}"]`);
    if(next&&!next.disabled)next.focus({preventScroll:true});
  }
}
function leaveFullPreview() {
  if (!previewScene) return;
  audition.stop('preview_leave');clearScoreChange();
  feedback.cancelScope('preview');
  musicEpoch++;
  audio.stop();
  // Exhibition time is outside the current run, including its decision timers.

  previewScene = null; previewStartedAt = null; previewReturnPlaying = false;
  selectedRow = 1; musicSignature = '';
  syncPresence('preview', false);
}
async function toggleFullPreview() {
  if (busy) return;
  if (previewScene) {
    const resume = previewReturnPlaying;
    leaveFullPreview(); closeModal(true); render();
    if (!runStarted) showWelcome();
    else if (game.awaitingGrowth) showGrowth();
    else if (game.ended) showResult();
    else if (resume && !game.ended) await startAudio('return_from_preview');
  } else {
    clearScoreChange();previewReturnPlaying = audio.playing; stopAudio('open_full_preview'); closeModal(true);
    syncPresence('preview', true);
    previewStartedAt = performance.now();
    previewScene = createFullPreview(); selectedRow = 3; musicSignature = ''; audio.resetPosition(0); render();
    toast('满配展台已打开：可试听、换牌、换贴图，试玩进度保持不变。');
  }
}
function editable() { return !previewScene && runStarted && !busy && !replayPart && !game.ended && !game.awaitingGrowth; }
function playCard(id, row = null) {
  const anchor=feedback.capture({cardId:id});
  if (previewScene) {
    const card = previewScene.hand.find(c=>c.id===id); if (!card) return;
    const index = previewScene.tracks.findIndex(t=>t.instrument===card.instrument);
    if (index < 1) return;
    previewScene.tracks[index] = {...previewScene.tracks[index], cardKey:card.key, name:card.name, role:card.role, pattern:card.pattern, noteEvents:createNotes({...card,active:true},previewScene.segment)};
    selectedRow=index; render(); feedback.cue('card:accepted',{anchor,row:index,cardId:id,instrument:card.instrument,revision:arrangementPresentation.revision}); toast(card.name+(arrangementPresentation.pending?' · 下一小节接入':' · 编曲已更新')+' · 满配预览'); return;
  }
  if (!editable()) return;
  try {
    const beforeScore=game.preview();
    const result = game.playCard(id, row);
    if (result.needsReplacement) {
      const card = game.hand.find(c => c.id === id);
      log('replacement_prompt', {cardId: id, cardKey: card.key});
      showModal(MenuArt.replace({card,tracks:game.tracks,rows:result.rows,pianoRoll}),false,'replace'); return;
    }
    const resumeFromDialog = !$('modal').hidden && menuReturnPlaying;
    closeModal(true); selectedRow = result.row;
    log(result.replaced ? 'card_replaced' : 'card_played', {cardId: id, cardKey: result.card.key, row: result.row, replaced: result.replaced, decisionMs: activityClock.now()-lastChoice, tracks: game.tracks});
    lastChoice = activityClock.now(); render(); showScoreChange(beforeScore); save();
    feedback.cue('card:accepted',{anchor,row:result.row,cardId:id,instrument:result.card.instrument,revision:arrangementPresentation.revision});
    if(resumeFromDialog) startAudio('replacement');
    toast(result.replaced ? `${result.card.name}替换${result.replaced.name}${audio.playing ? ' · 下一小节进入' : ''}` : `${result.card.name}加入伴奏 ${result.row}${audio.playing ? ' · 下一小节进入' : ''}`);
  } catch (error) { feedback.cue('action:rejected',{anchor,message:error.message}); toast(error.message); }
}
async function submit() {
  if (previewScene) { await toggleAudio(); render(); return; }
  if (game.ended) { if (replayPart) stopAudio('replay_button'); else await playWork(); return; }
  if (!editable()) return;
  if(arrangementPresentation.pending){const message='等下一小节接入，听到变化后再录制';feedback.cue('action:rejected',{selector:'#paper-record-button',message});toast(message);return;}
  try {
    const result = game.submit();
    if(guide.step!=='done')finishGuide();
    clearScoreChange();
    log('segment_submit', {...result, decisionMs: activityClock.now()-segmentStart, snapshot: game.history.at(-1), tracks: game.history.at(-1).tracks});
    if (game.ended) log('run_complete', {total: game.score, won: result.won, state: game.toJSON()});
    busy = true; save(); render(); $('recording-overlay').hidden = false;
    feedback.cue('segment:recorded',{score:result.score,total:result.total,segment:game.segment});
    setTimeout(() => { busy = false; $('recording-overlay').hidden = true; render(); if (game.ended) { stopAudio('complete'); showResult(); } else showGrowth(); }, settings.reducedMotion ? 80 : 850);
  } catch (error) { feedback.cue('action:rejected',{selector:'#paper-record-button',message:error.message});toast(error.message); }
}
function showGrowth() {
  if(!game.availableGrowth.some(choice=>choice.id===selectedGrowth))selectedGrowth=null;
  showModal(MenuArt.growth({game,selectedGrowth,album:activeAlbum}),true,'growth');
}
function chooseGrowth(id) {
  try {
    const wasPlaying = audio.playing || menuReturnPlaying;
    stopAudio('segment_change'); audio.resetPosition(0);
    const before = {owned: [...game.ownedInstruments], slots: game.slotCount};
    const result = game.chooseGrowth(id); recorder.setSegment(game.segment);
    selectedGrowth=null;goalPreview=null;clearScoreChange();
    log('growth_choice', {...result, previousSegment: game.segment-1});
    if (game.ownedInstruments.length > before.owned.length) log('equipment_unlock', {instrument: 'keys', unlockedCards: CARDS.filter(c=>c.instrument==='keys').map(c=>c.key)});
    if (game.slotCount > before.slots) log('track_expand', {from: before.slots, to: game.slotCount});
    segmentStart = lastChoice = activityClock.now(); selectedRow = 1; closeModal(true); render(); recordOffers(); save();
    $('hand').querySelector('[data-card]')?.focus?.({preventScroll:true});
    feedback.cue('growth:chosen',{instrument:id==='keys'?'keys':null,expanded:id==='capacity',drawn:result.drawn});
    if (wasPlaying) startAudio('segment_change');
    $('hand').classList.remove('dealing'); requestAnimationFrame(() => $('hand').classList.add('dealing'));
    toast(id === 'keys' ? '电钢琴已获得 · 四种乐句加入牌池' : id === 'capacity' ? '扩展设备已接入 · 第三条伴奏轨开放' : SPECIALIZATIONS.some(s=>s.id===id) ? `${SPECIALIZATIONS.find(s=>s.id===id).name} · 后两段生效` : `进入${SEGMENTS[game.segment-1].title}`);
  } catch (error) { feedback.cue('action:rejected',{message:error.message});toast(error.message); }
}
function showResult() { showModal(MenuArt.result({game,album:activeAlbum}),false,'result'); }
async function playWork() {
  if (busy || !game.ended) return;
  leaveFullPreview();
  stopAudio('start_replay'); closeModal(true);
  replayPart = clone(game.history[0]); render();
  try {
    await audio.playWork(game.history, {onSegment: part => {
      replayPart = part; selectedRow = 0; shader?.setSegment(part.segment); shader?.setTracks(part.tracks);
      log('replay_segment', {segment: part.segment, tracks: part.tracks}); render();
    }, onEnded: () => { log('replay_end', {reason: 'completed', seconds: 40}); replayPart = null; musicSignature = ''; render(); showResult(); }});
    if (audio.playing) log('replay_start', {segment: 1, segments: 5, seconds: 40}); audioUI();
  } catch (error) { replayPart = null; log('audio_error', {message:error.message}); render(); toast(error.message); }
}
function showEquipment(id) {
  const item=instrument(id),owned=!!previewScene||game.ownedInstruments.includes(id);
  auditionCardKey=CARDS.find(c=>c.instrument===id)?.key||null;
  log('equipment_inspect',{instrument:id,owned});
  showModal(MenuArt.equipment({item,owned,cards:CARDS.filter(c=>c.instrument===id),pianoRoll,preview:!!previewScene,auditionKey:auditionCardKey,auditionPlaying:false}),false,'equipment');
}
function showPile(kind) {
  if(previewScene){toast('试听展台');return;}
  const cards=game[kind];log('pile_inspect',{kind,count:cards.length});
  showModal(MenuArt.pile({cards,pianoRoll,kind}),false,'pile');
}
function showRecords() {
  log('records_view');const data=recorder.getSummary();
  showModal(MenuArt.records({data,totalChoices:data.runs.reduce((n,r)=>n+r.cardChoices,0),storageError:recorder.storageError}),false,'records');
}

function exportRecords(format) {
  log('export', {format}); recorder.flush();
  const text = format === 'json' ? recorder.exportJSON() : recorder.exportCSV();
  const blob = new Blob([text], {type:format==='json'?'application/json;charset=utf-8':'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = `rainy-playtest-${new Date().toISOString().replace(/[:.]/g,'-')}.${format}`;
  document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000);
  toast(`${format.toUpperCase()} 试玩记录已导出`);
}
function showSettings() { showModal(MenuArt.settings({settings,seed:game.seed}),false,'settings'); }
function showHelp() { log('help_view');showModal(MenuArt.help(),false,'help'); }

$('stage').addEventListener('click', async event => {
  const button = event.target.closest('button'); if (!button) return;
  if(button.disabled || busy)return;
  const d = button.dataset;
  if(d.audition)return auditionPhrase(d.audition);
  if(d.goal){goalPreview=Number(d.goal);renderObjective();clearTimeout(goalTimer);goalTimer=setTimeout(()=>{goalPreview=null;renderObjective();},4500);return;}
  if(d.selectGrowth){selectedGrowth=d.selectGrowth;$('modal-content').innerHTML=MenuArt.growth({game,selectedGrowth,album:activeAlbum});$('modal-content').querySelector(`[data-select-growth="${selectedGrowth}"]`)?.focus({preventScroll:true});return;}
  if (d.card) return playCard(d.card);
  if (d.replace) return playCard(d.replace, Number(d.replaceRow));
  if (d.equipment) return showEquipment(d.equipment);
  if (d.row !== undefined) { selectedRow=Number(d.row); shader?.setSelected(selectedRow); render(); return; }
  if (d.remove && editable()) { const beforeScore=game.preview();const anchor=feedback.capture({row:Number(d.remove)});const old=game.remove(Number(d.remove)); log('card_removed',{row:Number(d.remove),cardId:old.cardId,cardKey:old.cardKey}); render();showScoreChange(beforeScore);save();feedback.cue('card:removed',{anchor,row:Number(d.remove),cardId:old.cardId,instrument:old.instrument});return; }
  if ((d.hold || d.discard) && editable()) { const id=d.hold || d.discard; if(d.hold)game.toggleHold(id);else game.toggleDiscard(id); const card=game.hand.find(c=>c.id===id); log(d.hold?'card_held':'card_discard',{cardId:id,cardKey:card.key,held:card.held,discard:card.discard});render();save();feedback.cue(d.hold?'card:held':'card:discarded',{cardId:id,enabled:d.hold?card.held:card.discard});return; }
  if (d.growth) return chooseGrowth(d.growth);
  switch(d.action) {
    case 'score-details': return $('combos-button').click();
    case 'audition-toggle': return auditionPhrase(auditionCardKey);
    case 'restart-guide': {
      guide.restart();log('guide_restart');
      if(!runStarted)return begin();
      if(game.ended)return requestNew();
      return begin();
    }
    case 'begin': return begin();
    case 'full-preview': return toggleFullPreview();
    case 'new': return requestNew();
    case 'confirm-new': {const next=pendingNew;pendingNew=null;if(next)return newRun(next.seed,next.reason,next.themeId);return showLibrary();}
    case 'home': return showHome();
    case 'library': return showLibrary();
    case 'album': selectedAlbum=activeAlbum;return showLibrary();
    case 'select-album': return selectAlbum(d.album);
    case 'album-prev': return stepAlbum(-1);
    case 'album-next': return stepAlbum(1);
    case 'locked-album': feedback.cue('action:rejected',{anchor:feedback.capture(button),message:'此唱片尚未开放'});return toast('尚未开放');
    case 'resume': return resumeMenu();
    case 'settings': return showSettings();
    case 'help': return showHelp();
    case 'skins': $('skin-button').click();return;
    case 'same-seed': return requestNew(game.seed,'same_seed_replay');
    case 'replay': return playWork();
    case 'result': return showResult();
    case 'records': return showRecords();
    case 'export-json': return exportRecords('json');
    case 'export-csv': return exportRecords('csv');
    case 'clear-records': return showModal(MenuArt.confirm({type:'clear',album:activeAlbum}),false,'confirm');
    case 'confirm-clear': stopAudio('clear');if(!recorder.clear()){toast('清空失败，请先导出记录，再检查浏览器存储权限。');return showRecords();}runStarted=false;return newRun(randomSeed(),'records_reset');
    case 'seed-run': {const seed=Number($('seed-input').value);if(!Number.isInteger(seed)||seed<0||seed>4294967295)return toast('请输入 0 到 4294967295 之间的整数种子。');return requestNew(seed,'seed_restart');}
  }
});
$('modal-content').addEventListener('input',event=>{
  if(event.target.id==='volume'){const from=Math.round(settings.volume*100);settings.volume=Number(event.target.value);const to=Math.round(settings.volume*100);$('volume-readout').textContent=to;feedback.cue('number:changed',{selector:'#volume-readout',from,to});}
  else if(event.target.id==='reduce-motion')settings.reducedMotion=event.target.checked;
  else if(event.target.id==='listening-only')settings.listeningOnly=event.target.checked;
  else if(event.target.id==='menu-rain')settings.menuRain=event.target.checked;
  else if(event.target.id==='menu-lights')settings.menuLights=event.target.checked;
  else if(event.target.id==='ui-sounds')settings.uiSounds=event.target.checked;
  else return;
  applySettings();try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));}catch{}
});
$('modal-content').addEventListener('change',event=>{if(['volume','reduce-motion','listening-only','menu-rain','menu-lights','ui-sounds'].includes(event.target.id))log('settings_change',{settings});});
$('modal-content').addEventListener('pointermove',event=>{
  if(settings.reducedMotion)return;
  const root=event.target.closest('.shop-scene');if(!root)return;
  const rect=root.getBoundingClientRect();
  root.style.setProperty('--parallax-x',`${((event.clientX-rect.left)/rect.width-.5)*18}px`);
  root.style.setProperty('--parallax-y',`${((event.clientY-rect.top)/rect.height-.5)*12}px`);
});
$('modal-content').addEventListener('pointerleave',()=>{
  const root=$('modal-content').querySelector('.shop-scene');root?.style.removeProperty('--parallax-x');root?.style.removeProperty('--parallax-y');
});
$('hand').addEventListener('pointermove',event=>{
  const card=event.target.closest('.phrase-card');if(!card||settings.reducedMotion)return;
  const rect=card.getBoundingClientRect();card.style.setProperty('--ry',`${(event.clientX-rect.left)/rect.width*4-2}deg`);card.style.setProperty('--rx',`${2-(event.clientY-rect.top)/rect.height*4}deg`);
});
$('hand').addEventListener('pointerout',event=>{const card=event.target.closest('.phrase-card');if(card&&!card.contains(event.relatedTarget)){card.style.removeProperty('--rx');card.style.removeProperty('--ry');}});
$('audio-button').onclick=toggleAudio; $('record-button').onclick=submit;
$('guide-dismiss').onclick=()=>finishGuide('skipped');
$('guide-next').onclick=()=>{
  if(guide.step==='choose')$('hand').querySelector('[data-card]')?.focus({preventScroll:true});
  else if(guide.step==='listen'&&!audio.playing)startAudio('guide');
  else if(guide.step==='record')submit();
};
$('preview-button').onclick=toggleFullPreview;
$('hardware-play').onclick=toggleAudio;
$('hardware-stop').onclick=()=>{stopAudio('hardware_stop');audio.resetPosition(0);render();};
$('hardware-volume').oninput=event=>{settings.volume=Number(event.target.value);applySettings();try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));}catch{}};
$('hardware-volume').onchange=()=>log('settings_change',{settings,source:'hardware_volume'});
for (const effect of ['delay','reverb']) $('pedal-'+effect).onclick=()=>{
  const enabled = !audio.studioEffects[effect];audio.setStudioEffect(effect,enabled);
  log('studio_effect',{effect,enabled}); render();toast((effect==='delay'?'延迟':'混响')+(enabled?'已开启':'已旁通'));
  feedback.cue('effect:toggled',{selector:'#pedal-'+effect,effect,enabled});
};
$('combos-button').onclick=()=>showModal(MenuArt.combos({tracks:previewScene?.tracks||replayPart?.tracks||game.tracks,bonuses:previewScene?[]:(replayPart?game.history.find(part=>part.segment===replayPart.segment):game.preview())?.bonuses||[]}),false,'combos');
$('help-button').onclick=showHelp; $('records-button').onclick=showRecords; $('footer-records').onclick=showRecords;
$('settings-button').onclick=showSettings; $('pause-button').onclick=showPause; $('draw-pile').onclick=()=>showPile('deck'); $('discard-pile').onclick=()=>showPile('discard');
$('modal-close').onclick=dismissMenu; $('modal').addEventListener('click',event=>{if(event.target===$('modal'))dismissMenu();});
document.addEventListener('keydown',event=>{
  if(busy || event.repeat || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey)return;
  const editing=event.target.isContentEditable || ['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName) || !!event.target.closest?.('[contenteditable="true"]');
  if(editing && event.key!=='Escape' && event.key!=='Tab')return;
  if(menuKind==='library'&&!textureOpen&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)&&!['INPUT','TEXTAREA'].includes(event.target.tagName)){
    event.preventDefault();stepAlbum(event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:event.key==='ArrowUp'?-5:5);return;
  }
  if(event.key==='Escape'&&!textureOpen){event.preventDefault();if($('modal').hidden)showPause();else dismissMenu();}
  if(event.code==='Space'&&$('modal').hidden&&!editing&&!['BUTTON','SUMMARY','A'].includes(event.target.tagName)){event.preventDefault();toggleAudio();}
  if(event.key==='Tab'&&!$('modal').hidden){
    const controls=[...$('modal').querySelectorAll('button:not([hidden]),input,summary,a[href],[tabindex="0"]')].filter(el=>!el.disabled&&(el.tagName==='SUMMARY'||!el.closest?.('details:not([open])')));
    const first=controls[0],last=controls.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
document.addEventListener('visibilitychange',()=>{
  syncPresence('background',document.hidden);
  feedback.setActive(!document.hidden);shader?.setActive(!document.hidden&&$('modal').hidden&&!textureOpen);
  if(document.hidden){stopAudio('page_hidden');save();}
});
addEventListener('pagehide',()=>{log('page_hide');audition.stop('page_hide');audio.stop();save();});
addEventListener('pageshow',event=>{if(event.persisted){syncPresence('background',document.hidden);replayPart=null;musicSignature='';render();}});
addEventListener('resize',resize);
let lastMeter=0;
function animate(time){shader?.setTime(audio.currentTime);if(time-lastMeter>50){workbench.meter(audio.getOutputLevel());renderGuide(time-lastMeter);lastMeter=time;}requestAnimationFrame(animate);}
applyTheme(activeAlbum, 'initial'); resize(); render(); showWelcome(); requestAnimationFrame(animate);
initTextures({stage:$('stage'),button:$('skin-button'),notify:toast,onVisibilityChange:open=>{
  textureOpen=open;
  feedback.cancelScope('texture');shader?.setActive(!open&&$('modal').hidden&&!document.hidden);
  if(open){textureReturnPlaying=audio.playing;stopAudio('texture_editor');}
  syncPresence('menu',open||!$('modal').hidden);setStudioInert(open||!$('modal').hidden);
  if(!open&&textureReturnPlaying&&$('modal').hidden&&!document.hidden){textureReturnPlaying=false;startAudio('texture_editor_close');}
}}).catch(error=>{console.error(error);toast('贴图配置加载失败，使用默认材质。');});
