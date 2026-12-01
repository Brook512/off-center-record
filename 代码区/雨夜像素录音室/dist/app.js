import {Game, INSTRUMENTS, EFFECTS} from './game.js';
import {TrackShader} from './shader.js';
import {MusicAudio, LOOP_SECONDS} from './audio.js';

const $=id=>document.getElementById(id);
const stage=$('stage');
const titles=['序曲','雨中的漫步','窗边的回声','最后一盏灯'];
const roleNames={melody:'主旋律',drums:'鼓组',bass:'贝斯',chords:'和弦',keys:'稀疏键盘',synth:'合成氛围'};
const roleIcons={melody:'keys',drums:'drums',bass:'bass',chords:'guitar',keys:'keys',synth:'synth'};
const colors=['#cb95e3','#e7a16f','#77c4e4','#b596d9','#84d0b8','#e4c28a','#9baae4'];
const icon=(id,alt='')=>`<img src="./assets/${id}.png" alt="${alt}" draggable="false">`;
let game=new Game(), selected=4, selectedCard=null, recording=false, muted=true, volume=.42, replayTimer=null;
let musicSignature='', lastHandSegment=0, replayToken=0, replaying=false, recordingTimer=null;
let shader;const audio=new MusicAudio();audio.setVolume(volume);
try{shader=new TrackShader($('track-canvas'));}catch(error){$('shader-error').hidden=false;$('shader-error').textContent=error.message;console.error(error);}
function resize(){const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`scale(${s})`;stage.style.left=`${(innerWidth-1920*s)/2}px`;stage.style.top=`${(innerHeight-1080*s)/2}px`;shader?.resize();}
addEventListener('resize',resize);resize();
let toastTimer;
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200);}
function updateAudio(){const on=audio.playing;stage.classList.toggle('playing',on);$('audio-button').classList.toggle('active',on);$('audio-button').textContent=on?'♫':'♪';$('audio-button').setAttribute('aria-label',on?'关闭声音':'开启声音');$('audio-button').title=on?'关闭声音':'开启声音';$('play-status').textContent=on?'循环试听中':'静音预览';shader?.setPlaying(on);}
async function startAudio(){if(muted)return;try{await audio.start();updateAudio();}catch(e){toast('浏览器暂时无法播放声音，请再次点击音符按钮。');console.error(e);}}
function syncMusic(){if(replaying)return;const signature=JSON.stringify([game.segment,game.tracks]);if(signature!==musicSignature){audio.setTracks(game.tracks);audio.setSegment(game.segment);shader?.setTracks(game.tracks);shader?.setSegment(game.segment);musicSignature=signature;}shader?.setSelected(selected);}
function action(fn,message){if(recording)return;try{fn();render();if(message)toast(message);startAudio();}catch(e){toast(e.message);}}
function render(){
 $('segment').textContent=String(game.segment).padStart(2,'0');$('segment-title').textContent=titles[game.segment-1];$('arranger-segment').textContent=titles[game.segment-1];$('coins').textContent=game.coins;$('capacity').innerHTML=`${game.used} <i>/ ${game.q}</i>`;$('capacity-pips').innerHTML=Array.from({length:game.q},(_,i)=>`<i class="${i<game.used?'used':''}"></i>`).join('');
 $('score').textContent=String(game.score).padStart(4,'0');$('target').textContent=game.target;$('score-bar').style.width=`${Math.min(100,game.score/game.target*100)}%`;
 const p=game.preview();$('estimate').textContent=game.ended||game.awaitingGrowth?'已锁定':`+ ${p.score}`;$('bonus-summary').textContent=p.bonuses.map(b=>b.name).join(' · ')||'基础编配贡献';
 $('segment-pips').innerHTML=Array.from({length:4},(_,i)=>`<i class="${i<game.history.length?'done':i===game.segment-1?'current':''}"></i>`).join('');
 $('instruments').innerHTML=INSTRUMENTS.map(i=>`<button class="instrument ${game.tracks[selected]?.instrument===i.id&&game.tracks[selected]?.active?'selected':''}" data-instrument="${i.id}" aria-label="音源 ${i.name}">${icon(i.id)}<div><b>${i.name}</b><small>${i.desc.split('·')[0]} · ${game.upgrades[i.id]?'调校 +'+game.upgrades[i.id]:i.desc.split('·')[1]}</small></div>${game.tracks.slice(1).some(t=>t.active&&t.instrument===i.id)?'<i class="usage"></i>':''}</button>`).join('');
 $('track-labels').innerHTML=game.tracks.map((t,i)=>`<button class="track-label ${i===selected?'selected':''} ${!t.active?'empty':''}" style="--track-color:${colors[i]}" data-row="${i}" aria-label="选择${i===0?'固定主旋律':'声部 '+i}">${i===0?'<span class="fixed">♫</span>':t.active?icon(t.instrument):'<span class="fixed">+</span>'}<span><b>${i===0?'主旋律':t.active?roleNames[t.role]:'伴奏 '+i}</b><small>${i===0?'固定 · 不占容量':t.active?INSTRUMENTS.find(n=>n.id===t.instrument)?.name:'未配置'}</small></span></button>`).join('');
 $('track-targets').innerHTML=game.tracks.map((t,i)=>`<button class="track-target ${!t.active?'empty':''} ${i===selected?'selected':''} ${selectedCard&&i>0?'drop-ready':''}" data-row="${i}" aria-label="${selectedCard?'放置到': '编辑'}${i===0?'固定主旋律':'声部 '+i}">${!t.active?'<span>+</span> '+(selectedCard?'放入选中乐句':'放置乐句'):''}</button>`).join('');
 $('track-fx').innerHTML=game.tracks.map((t,i)=>`<div class="fx-row">${t.effects.length?t.effects.map(e=>`<button data-remove-fx="${e}" data-fx-row="${i}" aria-label="断开声部 ${i} ${EFFECTS.find(x=>x.id===e).name}" title="${t.active?'点击断开':'待接入，不占容量'}">${icon(e)}</button>`).join(''):'—'}</div>`).join('');
 $('effects').innerHTML=EFFECTS.map(e=>{const row=game.tracks.findIndex(t=>t.active&&t.effects.includes(e.id));return `<button class="effect ${row>0?'connected':''}" data-effect="${e.id}" title="${e.desc}${row>0?' · 声部 '+row:''}" aria-label="效果器 ${e.name}">${icon(e.id)}${e.name}</button>`}).join('');
 $('fx-status').textContent=`${game.tracks.filter(t=>t.active).reduce((n,t)=>n+t.effects.length,0)} / 6 接入`;
 $('effect-help').textContent=selected>0&&game.tracks[selected].active?`当前声部 ${selected} · 点击效果器接入 / 断开`:'先选择一条已编配声部';
 $('edit-hint').textContent=selectedCard?`选择目标轨道放入「${game.hand.find(c=>c.id===selectedCard)?.name}」`:'点击声部编辑 · 点击已用卡牌撤回';
 $('deck-count').textContent=game.deck.length;$('discard-count').textContent=game.discard.length;$('hand-count').textContent=String(game.hand.length).padStart(2,'0');
 renderHand();syncMusic();
 $('record-button').querySelector('b').textContent=game.ended?'作品已完成':game.awaitingGrowth?'选择段间成长':'录制本段';
 $('record-button').querySelector('span:last-child').textContent=game.ended?'查看唱片':game.awaitingGrowth?'继续创作':'锁定并推进';
}
function renderHand(){
 if(lastHandSegment!==game.segment){$('hand').classList.add('dealing');setTimeout(()=>$('hand').classList.remove('dealing'),900);lastHandSegment=game.segment;}
 $('hand').innerHTML=game.hand.map((c,i)=>{const row=game.assignedRow(c.id),assigned=row>0;return `<div class="card-slot ${assigned?'assigned':''}" style="--order:${i}"><div class="phrase-card ${selectedCard===c.id?'selected':''}" role="button" tabindex="0" data-card="${c.id}" aria-label="${assigned?'撤回':'选择'}乐句 ${c.name}"><div class="card-front"><div class="card-art" style="--card-glow:${colors[['drums','bass','chords','keys','synth'].indexOf(c.role)+1]}66"><span class="rarity">${c.rarity==='稀有'?'RARE':'COMMON'}</span>${icon(roleIcons[c.role])}</div><div class="card-name">${c.name}</div><div class="card-desc">${roleNames[c.role]} · 4 小节 · 1 格</div><div class="card-notes">${Array.from({length:10},(_,j)=>`<i style="--n:${(j+c.pattern*2)%4}"></i>`).join('')}</div></div><div class="card-back"></div></div>${assigned?`<button class="assigned-label" data-unassign="${row}" aria-label="撤回已编配 ${c.name}"><b>♫</b>已编配<small>${c.name} · 点击撤回</small></button>`:`<div class="card-actions"><button data-flip="${c.id}" aria-label="翻转卡牌 ${c.name}" title="翻转卡牌">↻</button><button data-hold="${c.id}" class="${c.held?'marked':''}" aria-label="保留 ${c.name}">${c.held?'已保留':'保留'}</button><button data-discard="${c.id}" class="${c.discard?'marked':''}" aria-label="弃置 ${c.name}" title="提交时弃置">${c.discard?'已弃':'×'}</button></div>`}</div>`}).join('')+Array.from({length:5-game.hand.length},()=>'<div class="card-slot card-empty">下一段补充乐句</div>').join('');
}
function chooseRow(row){if(selectedCard){if(row===0)return toast('主旋律固定，不消耗编配容量。');action(()=>{game.place(selectedCard,row);selectedCard=null;selected=row;},'乐句已接入，试听随编配更新');}else{selected=row;render();}}
stage.addEventListener('click',e=>{if(recording){e.preventDefault();e.stopImmediatePropagation();}},true);
stage.addEventListener('click',e=>{
 const button=e.target.closest('button,[data-card]');if(!button)return;
 if(button.dataset.row!==undefined)chooseRow(Number(button.dataset.row));
 if(button.dataset.instrument)action(()=>game.setInstrument(button.dataset.instrument,selected),'音源已切换');
 if(button.dataset.effect)action(()=>game.toggleEffect(button.dataset.effect,selected));
 if(button.dataset.removeFx)action(()=>game.toggleEffect(button.dataset.removeFx,Number(button.dataset.fxRow)));
 if(button.dataset.unassign)action(()=>{game.remove(Number(button.dataset.unassign));selectedCard=null;},'乐句回到手牌，声部容量已释放');
 if(button.dataset.card){const id=button.dataset.card,row=game.assignedRow(id);if(row>0)action(()=>game.remove(row));else{selectedCard=selectedCard===id?null:id;render();if(selectedCard)$('track-targets').querySelector(`[data-row="${Math.max(1,selected)}"]`).focus();}}
 if(button.dataset.hold)action(()=>game.toggleHold(button.dataset.hold));
 if(button.dataset.discard)action(()=>game.toggleDiscard(button.dataset.discard));
 if(button.dataset.flip)button.closest('.card-slot').querySelector('.phrase-card').classList.toggle('flipped');
 if(button.dataset.growth)action(()=>{const r=game.chooseGrowth(button.dataset.growth);selected=1;selectedCard=null;closeModal();toast(r.reward);});
 if(button.dataset.restart!==undefined){clearTimeout(recordingTimer);stopReplay();audio.stop();game=new Game();selected=4;selectedCard=null;lastHandSegment=0;musicSignature='';closeModal();render();startAudio();toast('新的唱片，从此刻开始');}
 if(button.dataset.replay!==undefined)playWork();
});
stage.addEventListener('pointermove',e=>{const card=e.target.closest('.card-slot:not(.assigned)');if(!card)return;const r=card.getBoundingClientRect();card.style.setProperty('--ry',`${((e.clientX-r.left)/r.width-.5)*18}deg`);card.style.setProperty('--rx',`${(.5-(e.clientY-r.top)/r.height)*12}deg`);});
stage.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-card]')){e.preventDefault();e.target.click();}});
document.addEventListener('keydown',e=>{if(recording){e.preventDefault();e.stopImmediatePropagation();return;}if(e.key==='Escape'){selectedCard=null;closeModal();render();}if(e.key===' '&&e.target===document.body){e.preventDefault();$('audio-button').click();}});
$('audio-button').onclick=async()=>{if(audio.playing){muted=true;stopReplay();audio.stop();}else{muted=false;await startAudio();}updateAudio();};
function openModal(content,locked=false){$('modal-content').innerHTML=content;$('modal').hidden=false;$('modal-close').hidden=locked;$('modal').dataset.locked=String(locked);setTimeout(()=>($('modal-content').querySelector('button,input')||$('modal-close')).focus(),80);}
function closeModal(){if($('modal').dataset.locked==='true'&&(game.awaitingGrowth||game.ended))return;$('modal').hidden=true;$('record-button').focus();}
$('modal-close').onclick=closeModal;$('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeModal();});
$('modal').addEventListener('keydown',e=>{if(e.key!=='Tab')return;const items=[...$('modal').querySelectorAll('button,input')].filter(x=>!x.hidden);const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
$('help-button').onclick=()=>openModal(`<span class="kicker">A LITTLE GUIDE</span><h2 id="modal-title">把雨夜，编成一张唱片</h2><p class="lead">围绕固定旋律，用乐句和设备创作四个乐段。当前是扩展容量示范开局，已有四条伴奏与两个效果器。</p><h3>01 · 选择与编配</h3><p>点击手牌，再点击中央声部放入；点击“已编配”卡牌撤回。替换会把原牌退回手里。主旋律始终播放，不占容量。</p><h3>02 · 让声音发生变化</h3><p>选择左侧声部标题，再点击音源或效果器。每条活动伴奏和每件已接入效果器各占 1 格 Q。重音对齐、在留白处产生回声，会触发规则奖励。</p><h3>03 · 录下这一刻</h3><p>录制锁定当前乐段，已用牌弃置，未用牌留手并占下段手牌位置。三次成长后完成四段，按整首累计得分判定结果。金币是本局资源，原型暂未开放商店。</p><h3>声音与操作</h3><p>点击右上音符或空格启用声音；试听免费，不改变抽牌与得分。卡牌右上 ↻ 可翻面，“×”标记为提交时弃置。Esc 取消选择或关闭窗口。</p>`);
$('settings-button').onclick=()=>{openModal(`<span class="kicker">STUDIO SETTINGS</span><h2 id="modal-title">让雨夜舒服一点</h2><label class="setting-row">主音量<input id="volume" type="range" min="0" max="100" value="${Math.round(volume*100)}" aria-label="主音量"></label><label class="setting-row">减少动态效果<input id="reduce-motion" type="checkbox" ${stage.classList.contains('reduced-motion')?'checked':''}></label><p>声音需要首次交互授权。浏览器合成音源用于玩法试听，非最终录音素材。</p><h3>重新开始</h3><p>重新开始会清除本局编配和得分。</p><button class="secondary-button" data-restart style="margin-top:18px">开始新的一局</button>`);$('volume').oninput=e=>{volume=Number(e.target.value)/100;audio.setVolume(volume);};$('reduce-motion').onchange=e=>{stage.classList.toggle('reduced-motion',e.target.checked);};};
function pileModal(which){const cards=game[which],label=which==='deck'?'抽牌堆':'弃牌堆';openModal(`<span class="kicker">PHRASE COLLECTION</span><h2 id="modal-title">${label} · ${cards.length} 张</h2><p class="lead">${which==='deck'?'仅查看牌组内容，不显示抽取顺序，也不会触发抽牌。':'已使用与主动放弃的乐句。抽牌堆用尽后，这些牌会洗回牌堆。'}</p><div class="pile-list">${[...cards].sort((a,b)=>a.name.localeCompare(b.name,'zh')).map(c=>`<div class="pile-item">${icon(roleIcons[c.role])}<div><b>${c.name}</b><small>${roleNames[c.role]} · ${c.rarity}</small></div></div>`).join('')||'<p>这里暂时没有乐句。</p>'}</div>`);}
$('draw-pile').onclick=()=>pileModal('deck');$('discard-pile').onclick=()=>pileModal('discard');
function growthModal(){const last=game.history.at(-1);openModal(`<span class="kicker">SECTION ${String(game.segment).padStart(2,'0')} · RECORDED</span><h2 id="modal-title">这一段，值得留下</h2><p class="lead">本段 +${last.score} 分 · 金币 +8 · 已锁定编配<br>选择一种成长，带着灵感进入「${titles[game.segment]}」。</p><div class="growth-options">${game.availableGrowth.map((g,i)=>`<button class="growth-option" data-growth="${g.id}"><strong>${['+1','✦','♫'][i]}</strong><h3>${g.name}</h3><p>${g.desc}</p></button>`).join('')}</div><p style="margin-top:25px;font-size:12px">未用乐句留在手里，再补至 5 张。成长只可选择一次。</p>`,true);}
function resultModal(){openModal(`<span class="kicker">SIDE A · COMPLETE</span><h2 id="modal-title">${game.score>=game.target?'雨停了，唱片留下了':'这张唱片，属于这个雨夜'}</h2><p class="lead">${game.score>=game.target?'整首达到目标，录制成功。':'整首已完成，本次未达目标；下一次试试更多重音呼应和留白。'}</p><div class="result-total">${game.score}<span style="font-size:22px;color:#9b899e"> / ${game.target}</span></div><div class="history-list">${game.history.map(h=>`<div class="history-item">${titles[h.segment-1]}<b>+${h.score}</b></div>`).join('')}</div><button class="secondary-button" data-replay>播放完整作品</button> <button class="secondary-button" data-restart>再录一张唱片</button><p style="margin-top:20px;font-size:12px">回放不重复计分 · 成绩衡量本局规则，不是音乐美感评级</p>`,true);}
$('record-button').onclick=async()=>{if(recording)return;if(game.ended)return resultModal();if(game.awaitingGrowth)return growthModal();try{const result=game.submit();recording=true;selectedCard=null;$('recording-overlay').hidden=false;muted=false;await startAudio();recordingTimer=setTimeout(()=>{$('recording-overlay').hidden=true;recording=false;render();result.ended?resultModal():growthModal();},1700);}catch(e){recording=false;$('recording-overlay').hidden=true;toast(e.message);}};
function stopReplay(){replayToken++;clearTimeout(replayTimer);replayTimer=null;replaying=false;musicSignature='';syncMusic();$('footer-hint').textContent='雨声很轻，你的灵感可以很响。';}
async function playWork(){stopReplay();let index=0;muted=false;replaying=true;const token=replayToken;const next=async()=>{if(token!==replayToken)return;audio.stop();audio.resetPosition?.();const part=game.history[index];audio.setTracks(part.tracks);audio.setSegment(part.segment);shader?.setTracks(part.tracks);shader?.setSegment(part.segment);try{await audio.start();if(token!==replayToken)return;updateAudio();$('footer-hint').textContent=`完整作品回放 · ${titles[index]}`;toast(`正在回放 ${index+1}/4 · ${titles[index]}`);index++;replayTimer=setTimeout(()=>{if(index<game.history.length)next();else{stopReplay();audio.stop();updateAudio();$('footer-hint').textContent='整首回放完成 · 得分未改变';}},LOOP_SECONDS*1000);}catch(e){stopReplay();toast('作品回放暂时无法启动，请点击音符后重试。');}};await next();}
function animate(){if(audio.playing)shader?.setTime(audio.currentTime);requestAnimationFrame(animate);}animate();
render();updateAudio();
window.addEventListener('pagehide',()=>{clearTimeout(recordingTimer);stopReplay();audio.destroy();shader?.destroy();});
