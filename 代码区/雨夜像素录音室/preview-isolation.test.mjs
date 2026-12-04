import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { Game } from './dist/game.js';
import { BUILD_VERSION, SONG, INSTRUMENTS, CARDS, SEGMENTS, SPECIALIZATIONS } from './dist/content.js';
import { createNotes } from './dist/score.js';
import { PlaytestRecorder } from './dist/telemetry.js';
import { equipmentMarkup, handMarkup, instrumentImage } from './dist/workbench.js';
import { PREVIEW_INSTRUMENTS, createFullPreview } from './dist/preview-data.js';
import { MenuArt, menuIcon, menuButton } from './dist/menus.js';
import { ActivityClock } from './dist/activity-clock.js';
import { SHOP_ALBUMS, selectedShopAlbum } from './dist/shop-menu.js';
import { DEFAULT_ALBUM, resolveAlbum, applyAlbumTheme } from './dist/album-theme.js';
import { ArrangementPresentation } from './dist/arrangement-presentation.js';
import { SECTION_GOALS, scoreDifference, FirstSessionGuide } from './dist/guidance.js';

// Run the actual app lifecycle with an inert DOM and audio transport. Game state,
// journal accounting, preview handlers, render and all event handlers stay real.
const appSource = readFileSync(new URL('./dist/app.js', import.meta.url), 'utf8')
  .replace(/^import .+;\r?$/gm, '');

function harness({quantizedAudio = false, deferredStart = false, initialStorage = []} = {}) {
  let clock = 0;
  let timerId = 0;
  let textureVisibility = () => {};
  const timers = new Map(), feedbackEvents = [], feedbackStates = [];
  const stored = new Map(initialStorage), elements = new Map(), documentListeners = new Map(), elementListeners = new Map();
  const storage = {getItem: key => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value), removeItem: key => stored.delete(key)};
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      id, tagName: 'BUTTON', isConnected: true, hidden: id === 'modal', disabled: false, innerHTML: '', textContent: '', dataset: {}, attributes: new Map(),
      style: {setProperty() {}, removeProperty() {}},
      classList: {add() {}, remove() {}, toggle() {}},
      setAttribute(name, value) { this.attributes.set(name, String(value)); },
      getAttribute(name) { return this.attributes.get(name) ?? null; },
      removeAttribute(name) { this.attributes.delete(name); },
      closest: () => null,
      addEventListener(type, callback) {
        const key = id + ':' + type;
        if (!elementListeners.has(key)) elementListeners.set(key, []);
        elementListeners.get(key).push(callback);
      },
      focus() { document.activeElement = this; }, append() {}, click() {}, remove() {},
      querySelector: selector => element(id + '/' + selector), querySelectorAll: () => [],
    });
    return elements.get(id);
  };
  const document = {
    hidden: false, visibilityState: 'visible', activeElement: element('focus'), body: element('body'),
    getElementById: element, querySelector: element, createElement: element,
    addEventListener: (type, callback) => documentListeners.set(type, callback),
  };
  class AudioTransport {
    playing = false; currentTime = 0; pending = null; studioEffects = {delay: false, reverb: false};
    deferred = []; startVersion = 0; startRequests = [];
    setVolume() {}
    setArrangement(tracks, segment, {quantize = true, onApplied} = {}) {
      if (this.work) this.stop();
      const request = {tracks: JSON.parse(JSON.stringify(tracks)), segment, onApplied};
      if (quantizedAudio && this.playing && quantize) {
        this.deferred.push(request); this.pending = request;
        return {queued: true};
      }
      this.pending = null; this.tracks = request.tracks; this.segment = segment;
      onApplied?.({tracks: request.tracks, segment});
      return {queued: false};
    }
    preparePending() { this.pending = null; }
    emitApplied(index = this.deferred.length - 1) {
      const request = this.deferred[index];
      assert.ok(request, 'a quantized arrangement was requested');
      this.pending = null; this.tracks = request.tracks; this.segment = request.segment;
      request.onApplied?.({tracks: request.tracks, segment: request.segment});
    }
    async start() {
      const version = ++this.startVersion;
      if (deferredStart) await new Promise(resolve => this.startRequests.push(resolve));
      if (version === this.startVersion) this.playing = true;
    }
    releaseStart() { this.startRequests.splice(0).forEach(resolve => resolve()); }
    stop() { this.startVersion++; this.playing = false; this.pending = null; this.work = null; this.onWorkSegment = null; }
    resetPosition(position) { this.stop(); this.currentTime = position; }
    async playWork(history, {onSegment}) {
      // The real audio callback carries transport data, never scoring bonuses.
      this.work = history.map(({segment, tracks}) => ({segment, tracks}));
      this.onWorkSegment = onSegment; this.playing = true; this.emitWorkSegment(0);
    }
    emitWorkSegment(index) { this.onWorkSegment?.({...this.work[index], index}); }
    setStudioEffect(id, value) { this.studioEffects[id] = value; }
    getOutputLevel() { return 0; }
  }
  const sandbox = {
    Game, BUILD_VERSION, SONG, INSTRUMENTS, CARDS, SEGMENTS, SPECIALIZATIONS, createNotes,
    SECTION_GOALS, scoreDifference, FirstSessionGuide,
    equipmentMarkup, handMarkup, instrumentImage, PREVIEW_INSTRUMENTS, createFullPreview,
    MenuArt, menuIcon, menuButton, SHOP_ALBUMS, selectedShopAlbum, ArrangementPresentation,
    DEFAULT_ALBUM, resolveAlbum, applyAlbumTheme,
    MenuScene: class {mount() {} unmount() {} setSettings() {} resize() {} dispose() {}},
    PaperAtmosphere: class {setSettings() {} setActive() {} resize() {} dispose() {}},
    ActivityClock: class extends ActivityClock { constructor() { super(() => clock); } },
    PlaytestRecorder: class extends PlaytestRecorder { constructor(options) { super({...options, storage, now: () => clock}); } },
    MusicAudio: AudioTransport,
    // Phrase scheduling is covered by phrase-audition.test.mjs; this lifecycle
    // harness only needs its independent start/stop state and UI notifications.
    PhraseAudition: class {
      playing = false; pending = false; key = null;
      constructor({onState}) { this.onState = onState; }
      async start(track, segment, key) {
        if(this.playing && this.key === key) { this.stop('toggle'); return false; }
        this.playing = true; this.key = key;
        this.onState({playing:true,pending:false,key,progress:0});
        return true;
      }
      stop() {
        const wasPlaying = this.playing;
        this.playing = false; this.pending = false; this.key = null;
        if(wasPlaying)this.onState({playing:false,pending:false,key:null,progress:0});
      }
      dispose() { this.stop(); }
    },
    InteractionFeedback: class {
      capture() { return {x: 0, y: 0, width: 100, height: 100, space: 'stage'}; }
      cue(type, detail) { feedbackEvents.push({type, detail}); return true; }
      syncState(state) { feedbackStates.push(JSON.parse(JSON.stringify(state))); }
      applySettings() {} setActive() {} cancelScope() {} dispose() {}
    },
    TrackShader: class {resize() {} setPlaying() {} setSegment() {} setTracks() {} setSelected() {} setTime() {} setFeedback() {} setReducedMotion() {} setActive() {}},
    Workbench: class {tracks = []; scheduleCables() {} update({tracks}) { this.tracks = tracks; } meter() {}},
    initTextures: async options => { textureVisibility = options.onVisibilityChange; },
    document, localStorage: storage, performance: {now: () => clock},
    matchMedia: () => ({matches: false}), crypto: {getRandomValues: array => array.fill(321)},
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    setTimeout: (callback, delay = 0) => { const id = ++timerId; timers.set(id, {callback, at: clock + delay}); return id; },
    clearTimeout: id => timers.delete(id),
    addEventListener() {}, innerWidth: 1920, innerHeight: 1080, console,
  };
  vm.createContext(sandbox);
  vm.runInContext(appSource + `
    globalThis.testApp = {
      ensureRun() { ensureRun(); closeModal(true); },
      toggleFullPreview, playCard, submit, newRun, playWork,
      showHome, showLibrary, showPause, showSettings, showHelp, showGrowth,
      dismissMenu, resumeMenu, begin, chooseGrowth, requestNew,
      replaceGame(value) { game = value; },
      snapshot: () => JSON.stringify(game.toJSON()),
      get game() { return game; }, get preview() { return previewScene; },
      get audio() { return audio; }, get recorder() { return recorder; },
      get presentation() { return arrangementPresentation; },
      get workbench() { return workbench; },
      get menuKind() { return menuKind; }, get menuLocked() { return modalLocked; },
      get selectedAlbum() { return selectedAlbum; },
      get activeAlbum() { return activeAlbum; },
      get activityActive() { return activityClock.active; }
    };`, sandbox, {filename: 'dist/app.js'});
  return {
    app: sandbox.testApp, stored, element, feedbackEvents, feedbackStates,
    get activeElement() { return document.activeElement; },
    advance: milliseconds => { clock += milliseconds; },
    textureVisibility: open => textureVisibility(open),
    runTimers(milliseconds) {
      clock += milliseconds;
      for (const [id, timer] of [...timers]) if (timer.at <= clock) { timers.delete(id); timer.callback(); }
    },
    async stageClick(dataset) {
      const button = {...element('event-button'), dataset};
      for (const callback of elementListeners.get('stage:click') || []) {
        await callback({target: {closest: selector => selector === 'button' ? button : null}});
      }
    },
    keydown(key, code = key, options = {}) {
      const event = {key, code, target: {tagName: 'BODY'}, defaultPrevented: false,
        preventDefault() { this.defaultPrevented = true; }, ...options};
      documentListeners.get('keydown')(event);
      return event.defaultPrevented;
    },
    visibility(state) {
      document.hidden = state === 'hidden'; document.visibilityState = state;
      documentListeners.get('visibilitychange')();
    },
  };
}

// Read semantic controls from the rendered markup without simulating browser
// layout or replacing the real menu renderer with a matching test fixture.
function menuButtons(html) {
  return [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([, attributes, body]) => ({
    attributes: Object.fromEntries([...attributes.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])),
    body,
  }));
}
const runChoiceMetrics = app => {
  const {eventCount, ...metrics} = app.recorder.getRuns()[0].metrics;
  // Opening/switching menus may append presence events; those are not choices.
  return JSON.stringify(metrics);
};

test('fixed keys melody does not turn an unconnected piano card into a replacement', () => {
  const game = new Game({seed: 321}), card = CARDS.find(item => item.key === 'keys-chords');
  const render = tracks => handMarkup([{...card, id: 'piano-hint', held: false, discard: false}], {
    instrument: id => INSTRUMENTS.find(item => item.id === id), pianoRoll: () => '', tracks,
  });
  assert.match(render(game.tracks), /点击接入伴奏/);
  assert.doesNotMatch(render(game.tracks), /替换当前电钢琴/);
  const connected = [...game.tracks, {...card, active: true}];
  assert.match(render(connected), /替换当前电钢琴/);
});

test('preview card replacements leave the real hand, tracks, save and choice metrics intact', async () => {
  const {app, stored} = harness();
  app.ensureRun();
  const before = app.snapshot(), saved = stored.get('rainy-night-validation-v1-save');
  await app.toggleFullPreview();
  app.playCard(app.preview.hand[1].id);
  assert.equal(app.preview.tracks.find(track => track.instrument === 'keys').cardKey, 'keys-arp');
  assert.equal(app.snapshot(), before);
  assert.equal(stored.get('rainy-night-validation-v1-save'), saved);
  assert.equal(app.recorder.getSummary().runs[0].cardChoices, 0);
  await app.toggleFullPreview();
  assert.equal(app.preview, null);
  assert.equal(app.snapshot(), before);
  assert.equal(app.audio.tracks.length, 3);
});

test('preview and background time are excluded from the real run and decision timers', async () => {
  const {app, advance, visibility} = harness();
  app.ensureRun(); advance(1000);
  await app.toggleFullPreview(); advance(20000);
  visibility('hidden'); advance(40000); visibility('visible');
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 1000);
  await app.toggleFullPreview(); advance(2000);
  app.playCard(app.game.hand[0].id);
  await app.submit();
  const run = app.recorder.getRuns()[0];
  assert.equal(run.metrics.firstCardLatencyMs, 3000);
  assert.equal(run.metrics.submissions[0].activeDecisionMs, 3000);
  assert.equal(run.events.find(event => event.type === 'card_played').payload.decisionMs, 3000);
  assert.equal(run.events.find(event => event.type === 'segment_submit').payload.decisionMs, 3000);
});

test('leaving preview while hidden resumes the run clock only after the page returns', async () => {
  const {app, advance, visibility} = harness();
  app.ensureRun(); advance(1000); await app.toggleFullPreview();
  visibility('hidden'); advance(10000); await app.toggleFullPreview(); advance(20000);
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 1000);
  visibility('visible'); advance(2000);
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 3000);
});

test('new run from preview closes the old clock and starts normal recording', async () => {
  const {app, advance} = harness();
  app.ensureRun(); advance(1000); await app.toggleFullPreview(); advance(20000);
  await app.newRun(777); advance(2000);
  assert.equal(app.preview, null);
  assert.equal(app.game.seed, 777);
  const runs = app.recorder.getRuns();
  assert.equal(runs[0].status, 'abandoned');
  assert.equal(runs[0].metrics.activeMs, 1000);
  assert.equal(runs[1].metrics.activeMs, 2000);
  assert.equal(runs[1].timing.present, true);
  assert.equal(runs[1].metrics.listenMs, 2000);
});

test('playing a completed work from preview restores real playback and journal accounting', async () => {
  const {app, advance} = harness(), completed = new Game({seed: 77});
  while (!completed.ended) {
    completed.playCard(completed.hand[0].id); completed.submit();
    if (!completed.ended) completed.chooseGrowth(completed.availableGrowth[0].id);
  }
  app.replaceGame(completed); app.ensureRun();
  const saved = app.snapshot();
  await app.toggleFullPreview(); advance(20000); await app.playWork(); advance(2000);
  assert.equal(app.preview, null);
  assert.equal(app.snapshot(), saved);
  assert.equal(app.audio.playing, true);
  assert.equal(app.audio.work.length, 5);
  const run = app.recorder.getRuns()[0];
  assert.equal(run.metrics.replayStarts, 1);
  assert.equal(run.metrics.replayListenMs, 2000);
  assert.equal(run.metrics.activeMs, 2000);
});

test('home and nested library menus create no run until the playable record starts', async () => {
  const {app, advance, stageClick, element} = harness();
  assert.equal(app.menuKind, 'home');
  assert.equal(app.activityActive, false);
  assert.equal(element('.workspace').inert, true);
  advance(10000);
  await stageClick({action: 'library'});
  advance(20000);
  await stageClick({action: 'settings'});
  await stageClick({action: 'help'});
  advance(30000);
  await app.dismissMenu();
  assert.equal(app.menuKind, 'library');
  await app.dismissMenu();
  assert.equal(app.menuKind, 'home');
  assert.equal(app.recorder.getRuns().length, 0);
  await stageClick({action: 'begin'});
  assert.equal(app.menuKind, '');
  assert.equal(element('modal').hidden, true);
  assert.equal(element('.workspace').inert, false);
  assert.equal(app.activityActive, true);
  assert.equal(app.audio.playing, true);
  advance(2000);
  app.playCard(app.game.hand[0].id);
  const run = app.recorder.getRuns()[0];
  assert.equal(run.metrics.firstCardLatencyMs, 2000);
  assert.equal(run.events.find(event => event.type === 'card_played').payload.decisionMs, 2000);
});

test('browsing all ten themes and paging preserves the active theme, current run, save and choice metrics', async () => {
  const {app, stored, stageClick, element, advance} = harness();
  await app.begin();
  app.playCard(app.game.hand[0].id); advance(1000);
  await stageClick({action: 'library'});
  const before = app.snapshot(), save = stored.get('rainy-night-validation-v1-save');
  const metrics = runChoiceMetrics(app);
  const covers = menuButtons(element('modal-content').innerHTML).filter(button => button.attributes['data-album']);
  assert.equal(covers.length, 10);
  assert.ok(covers.every(button => button.attributes['aria-label'].includes('美术主题可试玩')));
  const unchanged = () => {
    assert.equal(app.menuKind, 'library');
    assert.equal(app.snapshot(), before);
    assert.equal(stored.get('rainy-night-validation-v1-save'), save);
    assert.equal(runChoiceMetrics(app), metrics);
    assert.equal(app.recorder.getRuns().length, 1);
    assert.equal(app.audio.playing, false);
    assert.equal(app.activityActive, false);
    assert.equal(app.activeAlbum, DEFAULT_ALBUM);
    assert.equal(element('stage').dataset.albumTheme, DEFAULT_ALBUM);
  };
  for (const {attributes} of covers) {
    const id = attributes['data-album'];
    await stageClick({action: 'select-album', album: id}); advance(5000);
    assert.equal(app.selectedAlbum, id);
    const start = menuButtons(element('modal-content').innerHTML).find(button => button.attributes['data-action'] === 'begin');
    assert.equal(Object.hasOwn(start.attributes, 'disabled'), false);
    unchanged();
  }
  await stageClick({action: 'select-album', album: DEFAULT_ALBUM});
  for (const action of ['album-prev', 'album-next']) for (let step = 0; step < 10; step++) {
    await stageClick({action}); advance(1000); unchanged();
  }
  assert.equal(app.selectedAlbum, DEFAULT_ALBUM);
});

test('nested pause menus and overlapping background time stay outside both decision metrics', async () => {
  const {app, advance, visibility, stageClick} = harness();
  await app.begin(); advance(1000);
  app.showPause(); advance(10000);
  app.showSettings(); visibility('hidden'); advance(20000);
  app.showHelp(); visibility('visible'); advance(30000);
  assert.equal(app.activityActive, false);
  await app.dismissMenu();
  assert.equal(app.menuKind, 'pause');
  assert.equal(app.audio.playing, false);
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 1000);
  await stageClick({action: 'resume'}); advance(2000);
  assert.equal(app.audio.playing, true);
  app.playCard(app.game.hand[0].id); await app.submit();
  const run = app.recorder.getRuns()[0];
  assert.equal(run.metrics.firstCardLatencyMs, 3000);
  assert.equal(run.metrics.submissions[0].activeDecisionMs, 3000);
  assert.equal(run.events.find(event => event.type === 'card_played').payload.decisionMs, 3000);
  assert.equal(run.events.find(event => event.type === 'segment_submit').payload.decisionMs, 3000);
});

test('closing a menu while backgrounded does not resume the activity clock', async () => {
  const {app, advance, visibility} = harness();
  app.ensureRun(); advance(1000);
  app.showPause(); visibility('hidden'); advance(10000);
  await app.resumeMenu(); advance(20000);
  assert.equal(app.activityActive, false);
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 1000);
  visibility('visible'); advance(2000);
  app.playCard(app.game.hand[0].id);
  const run = app.recorder.getRuns()[0];
  assert.equal(run.metrics.firstCardLatencyMs, 3000);
  assert.equal(run.events.find(event => event.type === 'card_played').payload.decisionMs, 3000);
});

test('Escape pauses and resumes without turning a silent session into playback', async () => {
  const {app, keydown} = harness();
  app.ensureRun();
  const before = app.snapshot();
  keydown('Escape');
  assert.equal(app.menuKind, 'pause');
  assert.equal(app.audio.playing, false);
  keydown('Escape');
  assert.equal(app.menuKind, '');
  assert.equal(app.audio.playing, false);
  assert.equal(app.snapshot(), before);
});

test('growth rewards cannot be skipped through Escape, nested menus or resume', async () => {
  const ui = harness(), {app, advance, stageClick, keydown} = ui, awaiting = new Game({seed: 77});
  awaiting.playCard(awaiting.hand[0].id); awaiting.submit();
  app.replaceGame(awaiting);
  await app.begin();
  const before = app.snapshot();
  assert.equal(app.menuKind, 'growth');
  assert.equal(app.menuLocked, true);
  keydown('Escape');
  assert.equal(app.menuKind, 'growth');
  app.showSettings(); app.showHelp(); advance(40000);
  await app.dismissMenu();
  assert.equal(app.menuKind, 'growth');
  assert.equal(app.menuLocked, true);
  await stageClick({action: 'resume'});
  assert.equal(app.menuKind, 'growth');
  await stageClick({action: 'begin'});
  assert.equal(app.menuKind, 'growth');
  app.playCard(app.game.hand[0].id);
  assert.equal(app.snapshot(), before);
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 0);
  const growth = app.game.availableGrowth[0].id;
  await stageClick({growth});
  assert.equal(app.game.awaitingGrowth, false);
  assert.equal(app.game.segment, 2);
  assert.equal(app.menuKind, '');
  assert.equal(app.activityActive, true);
  assert.equal(ui.activeElement, ui.element('hand/[data-card]'), 'the next section starts at an actionable card');
  advance(2000); app.playCard(app.game.hand[0].id);
  const run = app.recorder.getRuns()[0];
  assert.equal(run.events.filter(event => event.type === 'growth_choice').length, 1);
  assert.equal(run.events.find(event => event.type === 'card_played').payload.decisionMs, 2000);
});

test('a new record replaces an existing run only after confirmation', async () => {
  const {app, stored, stageClick} = harness();
  await app.begin(); app.playCard(app.game.hand[0].id); app.showPause();
  const before = app.snapshot(), save = stored.get('rainy-night-validation-v1-save');
  await app.requestNew(777, 'test_restart');
  assert.equal(app.menuKind, 'confirm');
  assert.equal(app.snapshot(), before);
  assert.equal(stored.get('rainy-night-validation-v1-save'), save);
  assert.equal(app.recorder.getRuns().length, 1);
  await app.dismissMenu();
  assert.equal(app.menuKind, 'pause');
  assert.equal(app.snapshot(), before);
  await app.requestNew(888, 'test_restart');
  await stageClick({action: 'confirm-new'});
  assert.equal(app.game.seed, 888);
  assert.equal(app.menuKind, '');
  const runs = app.recorder.getRuns();
  assert.equal(runs.length, 2);
  assert.equal(runs[0].status, 'abandoned');
  assert.equal(runs[1].status, 'active');
});

test('deck, help and records inspection return to the current session without changing its state', async () => {
  const {app, element, stageClick, advance} = harness();
  app.ensureRun();
  const before = app.snapshot();
  element('draw-pile').onclick();
  assert.equal(app.menuKind, 'pile');
  advance(10000); await app.dismissMenu();
  await stageClick({action: 'help'});
  assert.equal(app.menuKind, 'help');
  advance(10000); await app.dismissMenu();
  await stageClick({action: 'records'});
  assert.equal(app.menuKind, 'records');
  advance(10000); await app.dismissMenu();
  assert.equal(app.menuKind, '');
  assert.equal(app.snapshot(), before);
  assert.equal(app.recorder.getSummary().runs[0].activeMs, 0);
});

test('returning from the preview pause menu closes it and restores the real session', async () => {
  const {app, stageClick, advance} = harness();
  await app.begin();
  const before = app.snapshot();
  await stageClick({action: 'full-preview'});
  app.showPause(); advance(10000);
  await stageClick({action: 'full-preview'});
  assert.equal(app.preview, null);
  assert.equal(app.menuKind, '');
  assert.equal(app.activityActive, true);
  assert.equal(app.audio.playing, true);
  assert.equal(app.snapshot(), before);
});

test('completed work returns to its result screen after settings without reopening game edits', async () => {
  const {app, stageClick, advance} = harness(), completed = new Game({seed: 77});
  while (!completed.ended) {
    completed.playCard(completed.hand[0].id); completed.submit();
    if (!completed.ended) completed.chooseGrowth(completed.availableGrowth[0].id);
  }
  app.replaceGame(completed); await app.begin();
  const before = app.snapshot();
  assert.equal(app.menuKind, 'result');
  await stageClick({action: 'settings'}); advance(10000);
  await app.dismissMenu();
  assert.equal(app.menuKind, 'result');
  assert.equal(app.activityActive, false);
  assert.equal(app.snapshot(), before);
  await stageClick({action: 'replay'}); advance(2000);
  assert.equal(app.menuKind, '');
  assert.equal(app.audio.work.length, 5);
  assert.equal(app.recorder.getRuns()[0].metrics.replayListenMs, 2000);
  assert.equal(app.snapshot(), before);
});

test('continuing through the library leaves the exhibition and resumes the saved real arrangement', async () => {
  const {app, stored, stageClick, advance} = harness();
  await app.begin(); app.playCard(app.game.hand[0].id); advance(1000);
  const before = app.snapshot(), save = stored.get('rainy-night-validation-v1-save');
  await stageClick({action: 'full-preview'});
  app.playCard(app.preview.hand[1].id); advance(10000);
  app.showPause(); await stageClick({action: 'library'}); advance(20000);
  assert.equal(app.menuKind, 'library');
  await stageClick({action: 'begin'});
  assert.equal(app.preview, null);
  assert.equal(app.menuKind, '');
  assert.equal(app.activityActive, true);
  assert.equal(app.audio.playing, true);
  assert.equal(app.audio.tracks.length, 3);
  assert.equal(app.snapshot(), before);
  assert.equal(stored.get('rainy-night-validation-v1-save'), save);
  advance(2000);
  const runs = app.recorder.getRuns();
  assert.equal(runs.length, 1);
  assert.equal(runs[0].metrics.activeMs, 3000);
  assert.equal(runs[0].metrics.cardChoices, 1);
});

test('full-slot replacement preserves the arrangement until selection and restores prior playback', async () => {
  for (const wasPlaying of [true, false]) {
    const {app, stageClick, advance} = harness(), grown = new Game({seed: 321});
    // Consume a card from the more common starter instrument, retaining both
    // starter instruments alongside the guaranteed keyboard card after growth.
    const drums = grown.hand.filter(card => card.instrument === 'drums');
    const bass = grown.hand.filter(card => card.instrument === 'bass');
    grown.playCard((drums.length > bass.length ? drums : bass)[0].id);
    grown.submit(); grown.chooseGrowth('keys');
    app.replaceGame(grown);
    if (wasPlaying) await app.begin(); else app.ensureRun();
    const drumCard = app.game.hand.find(card => card.instrument === 'drums');
    const bassCard = app.game.hand.find(card => card.instrument === 'bass');
    const keysCard = app.game.hand.find(card => card.instrument === 'keys');
    await stageClick({card: drumCard.id}); await stageClick({card: bassCard.id});
    const before = app.snapshot();
    advance(2000); await stageClick({card: keysCard.id});
    assert.equal(app.menuKind, 'replace');
    assert.equal(app.audio.playing, false);
    assert.equal(app.activityActive, false);
    assert.equal(app.snapshot(), before);
    advance(10000);
    await stageClick({replace: keysCard.id, replaceRow: '1'});
    assert.equal(app.menuKind, '');
    assert.equal(app.activityActive, true);
    assert.equal(app.audio.playing, wasPlaying);
    assert.equal(app.game.used, 2);
    assert.equal(app.game.tracks[1].cardKey, keysCard.key);
    assert.equal(app.game.tracks[2].cardKey, bassCard.key);
    const run = app.recorder.getRuns()[0];
    const replacement = run.events.find(event => event.type === 'card_replaced');
    assert.equal(replacement.payload.decisionMs, 2000);
    assert.equal(run.metrics.activeMs, 2000);
    assert.equal(run.events.filter(event => event.type === 'audio_start' && event.payload.reason === 'replacement').length, wasPlaying ? 1 : 0);
  }
});

test('modal Tab wrapping includes focusable diagrams and excludes collapsed detail fields', () => {
  const ui = harness();
  ui.app.showSettings();
  const first = ui.element('focus-first'), summary = ui.element('focus-summary');
  const diagram = ui.element('focus-diagram'), field = ui.element('focus-collapsed-input');
  const disabled = ui.element('focus-disabled');
  first.tagName = disabled.tagName = 'BUTTON';
  summary.tagName = 'SUMMARY'; diagram.tagName = 'DIV'; field.tagName = 'INPUT';
  summary.closest = field.closest = selector => selector === 'details:not([open])' ? {} : null;
  disabled.disabled = true;
  ui.element('modal').querySelectorAll = selector => {
    assert.match(selector, /\[tabindex="0"\]/);
    return [first, summary, field, diagram, disabled];
  };
  first.focus();
  assert.equal(ui.keydown('Tab', 'Tab', {shiftKey: true}), true);
  assert.equal(ui.activeElement, diagram);
  assert.equal(ui.keydown('Tab'), true);
  assert.equal(ui.activeElement, first);
  // With no diagram, the collapsed details summary remains the last focus
  // stop; its hidden input and the disabled button must not receive focus.
  diagram.disabled = true;
  assert.equal(ui.keydown('Tab', 'Tab', {shiftKey: true}), true);
  assert.equal(ui.activeElement, summary);
  assert.equal(ui.keydown('Tab'), true);
  assert.equal(ui.activeElement, first);
});

test('replay ensemble details resolve scored bonuses from the current history segment', async () => {
  const {app, element} = harness(), completed = new Game({seed: 77});
  while (!completed.ended) {
    completed.playCard(completed.hand[0].id); completed.submit();
    if (!completed.ended) completed.chooseGrowth(completed.availableGrowth[0].id);
  }
  app.replaceGame(completed); await app.begin(); await app.playWork();
  app.audio.emitWorkSegment(2);
  const expected = completed.history[2].bonuses;
  assert.ok(expected.length > 0);
  assert.equal(app.audio.work[2].bonuses, undefined);
  assert.equal(element('segment').textContent, '03');
  assert.equal(element('combo-count').textContent, String(expected.length).padStart(2, '0'));
  element('combos-button').onclick();
  assert.equal(app.menuKind, 'combos');
  const html = element('modal-content').innerHTML;
  assert.equal((html.match(/class="ensemble-bonus"/g) || []).length, expected.length);
  const rows = [...html.matchAll(/<div class="ensemble-bonus"([\s\S]*?)<b>\+(\d+)<\/b><\/div>/g)];
  assert.equal(rows.length, expected.length);
  for (const [index, bonus] of expected.entries()) {
    assert.ok(rows[index][1].includes(`<span>${bonus.name}</span>`));
    assert.equal(Number(rows[index][2]), bonus.score);
    assert.ok(rows[index][1].includes(`<small>${bonus.detail}</small>`));
    assert.ok(rows[index][1].includes(`data-tip="${bonus.detail}"`));
  }
});

test('replay specialization badges follow historical sections, including callbacks with only transport data', async () => {
  for (const specialization of SPECIALIZATIONS) {
    const {app, element} = harness(), completed = new Game({seed: 77});
    while (!completed.ended) {
      completed.playCard(completed.hand[0].id); completed.submit();
      if (!completed.ended) completed.chooseGrowth(completed.segment === 3 ? specialization.id : completed.availableGrowth[0].id);
    }
    app.replaceGame(completed); await app.begin();
    const before = app.snapshot();
    await app.playWork();
    for (let index = 0; index < 5; index++) {
      assert.equal(app.audio.work[index].specialization, undefined, 'transport callbacks omit scoring and growth state');
      app.audio.emitWorkSegment(index);
      const chip = element('segment-objective/.specialization-chip');
      assert.equal(chip.hidden, index < 3, `${specialization.id}, section ${index + 1}`);
      assert.equal(chip.textContent, index < 3 ? '' : `${specialization.shortName} +0–12`);
      if(index >= 3)assert.equal(chip.title, specialization.desc);
    }
    assert.equal(app.snapshot(), before, 'replay explanations cannot change historical scoring');
  }
});

test('restarting the first-session guide from preview help returns to the unchanged real arrangement', async () => {
  const {app, element, stageClick} = harness();
  await app.begin();
  const original = app.snapshot();
  await app.toggleFullPreview();
  assert.ok(app.preview);
  app.showHelp();
  assert.equal(app.menuKind, 'help');
  await stageClick({action: 'restart-guide'});
  assert.equal(app.preview, null);
  assert.equal(app.snapshot(), original);
  assert.equal(app.menuKind, '');
  assert.equal(element('modal').hidden, true);
  assert.equal(element('guide-card').hidden, false);
  assert.equal(element('guide-card').dataset.step, 'choose');
  assert.match(element('guide-message').textContent, /选一张/);
});

test('starting a selected art theme keeps the real song and existing arrangement intact', async () => {
  for (const saved of [false, true]) {
    const {app, stored, stageClick, element, advance} = harness();
    if (saved) { await app.begin(); app.playCard(app.game.hand[0].id); }
    app.showLibrary();
    const before = app.snapshot(), save = stored.get('rainy-night-validation-v1-save');
    await stageClick({action: 'select-album', album: 'clair-de-lune'}); advance(20000);
    assert.equal(app.menuKind, 'library');
    assert.equal(app.activeAlbum, DEFAULT_ALBUM);
    assert.equal(app.snapshot(), before);
    assert.equal(stored.get('rainy-night-validation-v1-save'), save);
    assert.equal(app.recorder.getRuns().length, saved ? 1 : 0);
    assert.equal(app.audio.playing, false);
    const start = menuButtons(element('modal-content').innerHTML).find(button => button.attributes['data-action'] === 'begin');
    assert.equal(Object.hasOwn(start.attributes, 'disabled'), false);
    await stageClick({action: 'begin'});
    assert.equal(app.menuKind, '');
    assert.equal(app.preview, null);
    assert.equal(app.audio.playing, true);
    assert.equal(app.snapshot(), before);
    assert.equal(app.activeAlbum, 'clair-de-lune');
    assert.equal(element('stage').dataset.albumTheme, 'clair-de-lune');
    assert.equal(JSON.parse(stored.get('rainy-night-validation-v1-save')).themeId, 'clair-de-lune');
    assert.equal(JSON.parse(app.snapshot()).songId, SONG.id);
    const runs = app.recorder.getRuns();
    assert.equal(runs.length, 1);
    assert.equal(runs[0].status, 'active');
    assert.equal(runs[0].metrics.cardChoices, saved ? 1 : 0);
    assert.equal(runs[0].metrics.activeMs, 0);
    const applied = runs[0].events.filter(event => event.type === 'theme_applied').at(-1);
    assert.equal(applied.payload.themeId, 'clair-de-lune');
    assert.equal(applied.payload.songId, SONG.id);
  }
});

test('settings and help return to the same selected theme without applying it or starting music', async () => {
  const {app, stageClick, keydown, element} = harness();
  app.showLibrary(); await stageClick({action: 'select-album', album: 'spring'});
  for (const action of ['settings', 'help']) {
    await stageClick({action});
    assert.equal(app.menuKind, action);
    keydown('Escape');
    assert.equal(app.menuKind, 'library');
    assert.equal(app.selectedAlbum, 'spring');
    assert.equal(app.activeAlbum, DEFAULT_ALBUM);
    const selected = menuButtons(element('modal-content').innerHTML).filter(button => button.attributes['aria-pressed'] === 'true');
    assert.equal(selected.length, 1);
    assert.equal(selected[0].attributes['data-album'], 'spring');
    assert.match(selected[0].attributes['aria-label'], /美术主题可试玩/);
    assert.equal(app.audio.playing, false);
    assert.equal(app.recorder.getRuns().length, 0);
  }
});

test('home continue resumes the active theme despite a different cover selected in the library', async () => {
  const {app, stageClick, element} = harness();
  app.showLibrary(); await stageClick({action: 'select-album', album: 'the-swan'});
  await app.begin(); app.playCard(app.game.hand[0].id);
  const before = app.snapshot(), runId = app.recorder.activeRunId;
  app.showLibrary(); await stageClick({action: 'select-album', album: 'sugar-plum'});
  await stageClick({action: 'home'});
  assert.equal(app.menuKind, 'home');
  const entry = menuButtons(element('modal-content').innerHTML).find(button => button.attributes['data-action'] === 'begin');
  assert.ok(entry);
  assert.match(entry.attributes['aria-label'], /继续/);
  await stageClick({action: 'begin'});
  assert.equal(app.menuKind, '');
  assert.equal(app.audio.playing, true);
  assert.equal(app.snapshot(), before);
  assert.equal(app.recorder.activeRunId, runId);
  assert.equal(app.recorder.getRuns().length, 1);
  assert.equal(app.selectedAlbum, 'sugar-plum');
  assert.equal(app.activeAlbum, 'the-swan');
  assert.equal(element('stage').dataset.albumTheme, 'the-swan');
});

test('theme identity restores with the real save and legacy or unknown theme IDs fall back safely', async () => {
  const first = harness();
  first.app.showLibrary();
  await first.stageClick({action: 'select-album', album: 'blue-danube'});
  await first.app.begin();
  first.app.playCard(first.app.game.hand[0].id);
  first.app.showHome();
  const before = first.app.snapshot();
  for (const mode of ['saved', 'legacy', 'unknown']) {
    const copied = new Map(first.stored);
    const save = JSON.parse(copied.get('rainy-night-validation-v1-save'));
    if (mode === 'legacy') delete save.themeId;
    if (mode === 'unknown') save.themeId = 'removed-future-album';
    copied.set('rainy-night-validation-v1-save', JSON.stringify(save));
    const restored = harness({initialStorage: copied});
    const expected = mode === 'saved' ? 'blue-danube' : DEFAULT_ALBUM;
    assert.equal(restored.app.activeAlbum, expected);
    assert.equal(restored.app.selectedAlbum, expected);
    assert.equal(restored.element('stage').dataset.albumTheme, expected);
    assert.equal(restored.app.snapshot(), before);
    await restored.app.begin();
    assert.equal(restored.app.activeAlbum, expected);
    assert.equal(restored.app.recorder.activeRunId, first.app.recorder.activeRunId);
    assert.equal(restored.app.recorder.getRuns().length, 1);
    assert.equal(JSON.parse(restored.app.snapshot()).songId, SONG.id);
    const event = restored.app.recorder.getRuns()[0].events.filter(item => item.type === 'theme_applied').at(-1);
    assert.equal(event.payload.themeId, expected);
    assert.equal(event.payload.reason, 'restore');
  }
});

test('new-run confirmation preserves the active theme until confirming the selected replacement', async () => {
  const ui = harness();
  ui.app.showLibrary(); await ui.stageClick({action: 'select-album', album: 'fur-elise'});
  await ui.app.begin(); ui.app.playCard(ui.app.game.hand[0].id);
  ui.app.showLibrary(); await ui.stageClick({action: 'select-album', album: 'turkish-march'});
  const before = ui.app.snapshot(), runId = ui.app.recorder.activeRunId;
  const saved = ui.stored.get('rainy-night-validation-v1-save');
  ui.app.requestNew(777, 'theme_test');
  assert.equal(ui.app.menuKind, 'confirm');
  assert.ok(ui.element('modal-content').innerHTML.includes(resolveAlbum('turkish-march').cover));
  assert.equal(ui.app.activeAlbum, 'fur-elise');
  assert.equal(ui.app.snapshot(), before);
  assert.equal(ui.stored.get('rainy-night-validation-v1-save'), saved);
  await ui.stageClick({action: 'confirm-new'});
  assert.equal(ui.app.game.seed, 777);
  assert.equal(ui.app.activeAlbum, 'turkish-march');
  assert.equal(ui.app.selectedAlbum, 'turkish-march');
  assert.equal(ui.app.game.used, 0);
  assert.notEqual(ui.app.recorder.activeRunId, runId);
  assert.equal(ui.app.recorder.getRuns()[0].status, 'abandoned');
  assert.equal(JSON.parse(ui.stored.get('rainy-night-validation-v1-save')).themeId, 'turkish-march');
});

test('completed themed work shows its selected cover through result and save restoration', async () => {
  const ui = harness();
  ui.app.showLibrary(); await ui.stageClick({action: 'select-album', album: 'nocturne-op9-2'});
  await ui.app.begin();
  for (let section = 1; section <= 5; section++) {
    ui.app.playCard(ui.app.game.hand[0].id);
    await ui.app.submit(); ui.runTimers(900);
    if (!ui.app.game.ended) ui.app.chooseGrowth(ui.app.game.availableGrowth[0].id);
  }
  assert.equal(ui.app.menuKind, 'result');
  assert.equal(ui.app.game.history.length, 5);
  assert.ok(ui.element('modal-content').innerHTML.includes(resolveAlbum('nocturne-op9-2').cover));
  const restored = harness({initialStorage: ui.stored});
  await restored.app.begin();
  assert.equal(restored.app.menuKind, 'result');
  assert.equal(restored.app.activeAlbum, 'nocturne-op9-2');
  assert.ok(restored.element('modal-content').innerHTML.includes(resolveAlbum('nocturne-op9-2').cover));
  assert.equal(restored.app.game.score, ui.app.game.score);
  assert.equal(restored.app.recorder.getRuns()[0].events.filter(event => event.type === 'run_complete').length, 1);
});

test('library arrow keys follow the five-column wall without applying a theme or starting a run', async () => {
  const ui = harness();
  ui.app.showLibrary();
  const before = ui.app.snapshot();
  const moves = [
    ['ArrowRight', 'fur-elise'], ['ArrowDown', 'spring'], ['ArrowLeft', 'clair-de-lune'],
    ['ArrowUp', 'canon-in-d'], ['ArrowLeft', 'the-entertainer'], ['ArrowRight', 'canon-in-d'],
  ];
  for (const [key, expected] of moves) {
    assert.equal(ui.keydown(key), true);
    assert.equal(ui.app.selectedAlbum, expected);
    assert.equal(ui.activeElement, ui.element(`modal-content/[data-album="${expected}"]`));
    const start = menuButtons(ui.element('modal-content').innerHTML).find(button => button.attributes['data-action'] === 'begin');
    assert.equal(Object.hasOwn(start.attributes, 'disabled'), false);
    assert.equal(ui.app.activeAlbum, DEFAULT_ALBUM);
    assert.equal(ui.app.snapshot(), before);
    assert.equal(ui.app.audio.playing, false);
    assert.equal(ui.app.recorder.getRuns().length, 0);
  }
  for (const tagName of ['INPUT', 'TEXTAREA']) {
    assert.equal(ui.keydown('ArrowRight', 'ArrowRight', {target: {tagName}}), false);
    assert.equal(ui.app.selectedAlbum, DEFAULT_ALBUM);
  }
  await ui.stageClick({action: 'select-album', album: 'unknown-album'});
  assert.equal(ui.app.selectedAlbum, DEFAULT_ALBUM);
  ui.app.showSettings();
  assert.equal(ui.keydown('ArrowDown'), false);
  assert.equal(ui.app.menuKind, 'settings');
  assert.equal(ui.app.selectedAlbum, DEFAULT_ALBUM);
});

test('shop menus expose separate scene layers, unique cover assets and named native controls', async () => {
  const {app, element, stageClick} = harness();
  const home = element('modal-content').innerHTML;
  for (const depth of ['far', 'mid', 'near']) assert.ok(home.includes(`data-texture="shop.home-${depth}"`));
  const homeButtons = menuButtons(home);
  for (const action of ['library', 'full-preview', 'settings', 'help']) {
    assert.ok(homeButtons.some(button => button.attributes['data-action'] === action));
  }
  assert.ok(homeButtons.every(button => button.attributes['aria-label']?.trim()));
  assert.doesNotMatch(home, /data-card=|data-row=/);
  await stageClick({action: 'library'});
  const library = element('modal-content').innerHTML;
  for (const depth of ['far', 'mid', 'near']) assert.ok(library.includes(`data-texture="shop.wall-${depth}"`));
  const buttons = menuButtons(library), covers = buttons.filter(button => button.attributes['data-album']);
  assert.equal(covers.length, 10);
  assert.deepEqual(covers.map(button => button.attributes['data-album']), SHOP_ALBUMS.map(album => album.id));
  assert.equal(covers.filter(button => button.attributes['aria-label'].includes('美术主题可试玩')).length, 10);
  assert.match(library, /经典曲目编曲制作中/);
  assert.ok(library.includes(`音乐：${SONG.title}（原创）`));
  assert.equal(covers.filter(button => button.attributes['aria-pressed'] === 'true').length, 1);
  assert.ok(buttons.every(button => button.attributes['aria-label']?.trim()));
  const images = covers.map(button => {
    const matches = [...button.body.matchAll(/<img\b[^>]*>/g)];
    assert.equal(matches.length, 1, 'each sleeve uses its own replaceable image');
    const src = /\bsrc="([^"]+)"/.exec(matches[0][0])?.[1];
    assert.ok(src?.startsWith('./assets/') && src.endsWith('.png'));
    return {src};
  });
  assert.equal(new Set(images.map(image => image.src)).size, 10);
  assert.equal(app.recorder.getRuns().length, 0);
});

test('recording waits for audible application even after the audio scheduler clears its queue', async () => {
  const {app, element, feedbackEvents} = harness({quantizedAudio: true});
  await app.begin();
  app.playCard(app.game.hand[0].id);
  const before = app.snapshot();
  assert.equal(app.audio.tracks[1].active, false, 'the preceding music remains audible');
  assert.equal(app.game.score, 0, 'accepting a card updates the estimate, never committed score');
  for (const id of ['record-button', 'paper-record-button']) assert.equal(element(id).disabled, true);
  assert.match(element('play-status').textContent, /下一小节/);
  app.audio.preparePending();
  assert.equal(app.audio.pending, null, 'the bank has been prepared but not heard');
  await app.submit();
  assert.equal(app.snapshot(), before);
  assert.equal(app.game.history.length, 0);
  assert.equal(feedbackEvents.filter(event => event.type === 'segment:recorded').length, 0);
  assert.equal(feedbackEvents.at(-1).type, 'action:rejected');
  app.audio.emitApplied();
  for (const id of ['record-button', 'paper-record-button']) assert.equal(element(id).disabled, false);
  await app.submit();
  assert.equal(app.game.history.length, 1);
  assert.ok(app.game.score > 0);
  assert.equal(feedbackEvents.filter(event => event.type === 'segment:recorded').length, 1);
});

test('rapid replacements only acknowledge the final request and keep recording locked across older callbacks', async () => {
  const {app, element, feedbackEvents} = harness({quantizedAudio: true});
  await app.begin();
  const candidates = ['drums', 'bass'].map(id => app.game.hand.filter(card => card.instrument === id)).find(cards => cards.length >= 2);
  const other = app.game.hand.find(card => card.instrument !== candidates[0].instrument);
  app.playCard(candidates[0].id); app.playCard(candidates[1].id); app.playCard(other.id);
  const audibleCues = () => feedbackEvents.filter(event => event.type === 'arrangement:applied' && event.detail.playing);
  const initialCues = audibleCues().length;
  for (const index of [0, 1]) {
    app.audio.emitApplied(index);
    assert.equal(element('record-button').disabled, true);
    assert.equal(audibleCues().length, initialCues);
    assert.equal(app.game.tracks[1].cardId, candidates[1].id);
    assert.equal(app.game.tracks[2].cardId, other.id);
  }
  app.audio.emitApplied(2);
  assert.equal(element('record-button').disabled, false);
  assert.equal(audibleCues().length, initialCues + 1);
  assert.equal(app.game.used, 2);
  assert.equal(app.game.hand.length, 5, 'replacing does not consume or redraw cards');
  assert.equal(app.game.score, 0);
});

test('a saved segment locks controls and global shortcuts until the local recording transition completes', async () => {
  const {app, element, keydown, stageClick, runTimers, feedbackEvents} = harness();
  await app.begin(); app.playCard(app.game.hand[0].id); await app.submit();
  const committed = app.snapshot(), wasPlaying = app.audio.playing;
  assert.equal(app.game.history.length, 1, 'the save happens at commit, before the animation');
  for (const id of ['record-button', 'paper-record-button', 'audio-button', 'hardware-play', 'hardware-stop', 'preview-button', 'pause-button', 'pedal-delay', 'pedal-reverb']) {
    assert.equal(element(id).disabled, true, `${id} exposes the busy lock`);
  }
  keydown(' ', 'Space'); keydown('Escape');
  await app.submit(); await app.toggleFullPreview();
  await stageClick({card: app.game.hand[0].id});
  assert.equal(app.snapshot(), committed);
  assert.equal(app.audio.playing, wasPlaying);
  assert.equal(app.preview, null);
  assert.equal(app.menuKind, '');
  assert.equal(feedbackEvents.filter(event => event.type === 'segment:recorded').length, 1);
  runTimers(849);
  assert.equal(app.menuKind, '');
  runTimers(1);
  assert.equal(app.menuKind, 'growth');
  assert.equal(app.menuLocked, true);
  assert.equal(app.audio.playing, false);
  assert.equal(app.snapshot(), committed);
});

test('Space belongs to editable controls and modified or repeated key presses, not the global transport', async () => {
  const {app, keydown} = harness();
  app.ensureRun();
  const before = app.snapshot();
  for (const target of [{tagName: 'INPUT'}, {tagName: 'TEXTAREA'}, {tagName: 'SELECT'}, {tagName: 'BUTTON'}, {tagName: 'DIV', isContentEditable: true}]) {
    assert.equal(keydown(' ', 'Space', {target}), false);
    assert.equal(app.audio.playing, false);
  }
  for (const options of [{repeat: true}, {ctrlKey: true}, {metaKey: true}, {altKey: true}, {defaultPrevented: true}]) {
    keydown(' ', 'Space', options);
    assert.equal(app.audio.playing, false);
  }
  assert.equal(keydown(' ', 'Space'), true);
  await Promise.resolve();
  assert.equal(app.audio.playing, true);
  assert.equal(app.snapshot(), before);
});

test('leaving a preview with a queued phrase invalidates its late feedback and preserves the saved run', async () => {
  const {app, stored, element, feedbackEvents} = harness({quantizedAudio: true});
  await app.begin();
  const before = app.snapshot(), save = stored.get('rainy-night-validation-v1-save');
  await app.toggleFullPreview(); await app.submit();
  app.playCard(app.preview.hand[1].id);
  assert.equal(app.audio.deferred.length, 1);
  await app.toggleFullPreview();
  const cuesAfterExit = feedbackEvents.filter(event => event.type === 'arrangement:applied').length;
  const audibleAfterExit = JSON.stringify(app.presentation.audibleTracks);
  const audibleLogAfterExit = JSON.stringify(app.recorder.getRuns()[0].events.filter(event => event.type === 'arrangement_audible'));
  app.audio.emitApplied(0);
  assert.equal(feedbackEvents.filter(event => event.type === 'arrangement:applied').length, cuesAfterExit);
  assert.equal(JSON.stringify(app.presentation.audibleTracks), audibleAfterExit);
  assert.equal(JSON.stringify(app.recorder.getRuns()[0].events.filter(event => event.type === 'arrangement_audible')), audibleLogAfterExit);
  assert.equal(app.preview, null);
  assert.equal(app.snapshot(), before);
  assert.equal(stored.get('rainy-night-validation-v1-save'), save);
  assert.equal(app.recorder.getSummary().runs[0].cardChoices, 0);
  assert.doesNotMatch(element('play-status').textContent, /下一小节/);
});

test('pending cable routing remains audible after workbench rerenders, then follows the applied arrangement', async () => {
  const {app, stageClick} = harness({quantizedAudio: true});
  await app.begin();
  const before = JSON.stringify(app.presentation.audibleTracks);
  app.playCard(app.game.hand[0].id);
  assert.equal(JSON.stringify(app.workbench.tracks), before);
  await stageClick({row: '1'});
  assert.equal(JSON.stringify(app.workbench.tracks), before, 'selecting a lane must not route pending audio early');
  app.audio.emitApplied();
  assert.equal(JSON.stringify(app.workbench.tracks), JSON.stringify(app.game.tracks));
});

test('choosing a card outside a modal restores focus to its destination lane instead of a stale menu opener', async () => {
  const ui = harness(), {app, element} = ui;
  await app.begin();
  const card = app.game.hand[0], chosen = element('current-card');
  chosen.dataset = {card: card.id}; chosen.focus();
  // Model the browser behavior relevant to focus: replacing the hand detaches
  // its selected button; the selected card is no longer in the hand markup.
  let html = element('hand').innerHTML;
  Object.defineProperty(element('hand'), 'innerHTML', {get: () => html, set: value => {html = value; chosen.isConnected = false;}});
  const originalQuery = element('stage').querySelector;
  element('stage').querySelector = selector => selector === `[data-card="${card.id}"]` ? null : originalQuery(selector);
  app.playCard(card.id);
  const destination = element('track-labels/[data-row="1"]');
  assert.equal(chosen.isConnected, false);
  assert.equal(ui.activeElement, destination);
});

test('opening a modal or texture editor cancels a transport still awaiting browser audio permission', async () => {
  for (const surface of ['pause', 'texture']) {
    const ui = harness({deferredStart: true}), {app} = ui;
    const starting = app.begin();
    assert.equal(app.audio.playing, false);
    assert.equal(app.audio.startRequests.length, 1);
    if (surface === 'pause') app.showPause(); else ui.textureVisibility(true);
    assert.equal(ui.element('.workspace').inert, true);
    app.audio.releaseStart(); await starting;
    assert.equal(app.audio.playing, false, `${surface} must cancel an unfinished audio start`);
    assert.equal(app.recorder.getRuns()[0].events.filter(event => event.type === 'audio_start').length, 0);
  }
});
