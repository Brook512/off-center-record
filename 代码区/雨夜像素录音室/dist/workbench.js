const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function instrumentImage(id, alt = '') {
  const source = './assets/paper-c-v1/icon-' + id + '.png';
  return '<img data-texture="icon.' + escapeHTML(id) + '" src="' + source + '" alt="' + escapeHTML(alt) + '">';
}
export function equipmentMarkup(items, owned, tracks) {
  return items.map(item => {
    const has = owned.includes(item.id), active = tracks.some((t, i) => i && t.active && t.instrument === item.id);
    const description = item.name + ' · ' + (active ? '已接入' : has ? '已拥有，待接入' : '尚未解锁');
    return '<button class="instrument ' + (has ? 'owned' : 'locked') + (active ? ' selected' : '') + '" data-equipment="' + item.id + '" style="--instrument-color:' + item.color + '" aria-label="查看' + escapeHTML(description) + '" title="' + escapeHTML(description + (item.desc ? '：' + item.desc : '')) + '">' +
      '<span class="device-surface"></span><i class="corner-screw screw-tl"></i><i class="corner-screw screw-tr"></i><i class="corner-screw screw-bl"></i><i class="corner-screw screw-br"></i><b class="device-name">' + item.name + '</b>' + instrumentImage(item.id) +
      '<span class="device-state"><i class="device-led"></i>' + (active ? '已接入' : has ? '待接入' : '未解锁') + '</span><span class="device-controls" aria-hidden="true"><i class="mini-knob"></i><i class="mini-knob"></i></span><span class="module-port ' + (active ? 'connected' : '') + '" data-port="' + item.id + '"></span><span class="port-caption" aria-hidden="true">LINE OUT</span></button>';
  }).join('');
}
export function handMarkup(cards, { instrument, pianoRoll, preview = false, tracks = [] } = {}) {
  const midpoint = (cards.length - 1) / 2;
  const shortNames = { 'drums-steady':'稳拍', 'drums-sync':'切分', 'drums-half':'半拍', 'drums-fill':'过门', 'bass-roots':'根音', 'bass-walking':'行进', 'bass-offbeat':'反拍', 'bass-answer':'回应', 'keys-chords':'和弦', 'keys-arp':'琶音', 'keys-answer':'问答', 'keys-stabs':'短奏' };
  return cards.map((card, index) => {
    const item = instrument(card.instrument), replacing = tracks.some((t, row) => row > 0 && t.active && t.instrument === card.instrument);
    const hint = preview ? '替换' + item.name : card.discard ? '本段后弃置' : card.held ? '标记待用' : replacing ? '替换当前' + item.name : '点击接入伴奏';
    const shortName = (card.key === 'preview-guitar-offbeat' ? '过门' : shortNames[card.key || card.cardKey]) || card.name;
    return '<div class="card-slot" style="--card-ink:' + item.color + ';--order:' + index + ';--card-width:' + (cards.length > 4 ? 190 : cards.length > 3 ? 210 : 232) + 'px;--fan-angle:' + ((index-midpoint)*2) + 'deg;--fan-y:' + (-Math.abs(index-midpoint)*2) + 'px;--card-z:' + (10-Math.round(Math.abs(index-midpoint))) + '"><button class="phrase-card" data-card="' + escapeHTML(card.id) + '" aria-label="' + escapeHTML(hint + '：' + card.name + '。' + card.desc) + '" title="' + escapeHTML(card.name + ' · ' + hint + '：' + card.desc) + '"><div class="card-front"><div class="card-name">' + escapeHTML(shortName) + '</div><div class="card-art"><span class="rarity">' + escapeHTML(card.tags.join(' / ')) + '</span>' + instrumentImage(card.instrument) + '</div><div class="card-pattern">' + pianoRoll(card) + '</div><div class="card-desc">' + escapeHTML(card.desc) + '</div><div class="card-kind">' + escapeHTML(hint) + '</div></div><div class="card-back"></div></button>' +
    (preview ? '' : '<div class="card-actions"><button data-hold="' + escapeHTML(card.id) + '" class="' + (card.held ? 'marked' : '') + '" aria-pressed="' + String(!!card.held) + '" aria-label="标记' + escapeHTML(card.name) + '待用" title="标记待用（未用牌默认留手）"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button><button data-discard="' + escapeHTML(card.id) + '" class="' + (card.discard ? 'marked' : '') + '" aria-pressed="' + String(!!card.discard) + '" aria-label="本段提交后弃置' + escapeHTML(card.name) + '" title="本段提交后弃置">弃</button></div>') + '</div>';
  }).join('');
}
export class Workbench {
  constructor(stage) {
    this.stage = stage; this.tracks = []; this.frame = null;
    this.observer = new ResizeObserver(() => this.scheduleCables()); this.observer.observe(stage);
    this.levels = [...stage.querySelectorAll('#level-bars i')];
    this.recordProxy = stage.querySelector('#paper-record-button');
    this.forwardRecord = () => document.getElementById('record-button').click();
    this.recordProxy?.addEventListener('click', this.forwardRecord);
  }
  update({tracks, segment, volume, deckCount, discardCount, preview, playing, busy, effects = {}}) {
    this.tracks = tracks;
    this.stage.classList.toggle('full-preview', preview);
    this.stage.classList.toggle('recording', busy);
    document.getElementById('preview-notice').hidden = !preview;
    document.getElementById('preview-button').setAttribute('aria-pressed', String(preview));
    const previewButton = document.getElementById('preview-button');
    previewButton.textContent = preview ? '↩' : '▦';
    previewButton.title = preview ? '返回试玩' : '满配预览';
    previewButton.setAttribute('aria-label', previewButton.title);
    document.getElementById('tape-segment').textContent = String(segment).padStart(2, '0') + ' / 05';
    document.getElementById('hardware-volume').value = volume;
    document.getElementById('volume-knob').style.setProperty('--knob-angle', (-135 + volume*270) + 'deg');
    document.getElementById('hardware-play').setAttribute('aria-pressed', String(playing));
    document.getElementById('hardware-play').title = playing ? '暂停试听' : '播放试听';
    document.getElementById('hardware-play').setAttribute('aria-label', playing ? '暂停试听' : '播放试听');
    if (this.recordProxy) {
      const source = document.getElementById('record-button');
      const label = source.querySelector('b').textContent;
      source.setAttribute('aria-label', label);
      source.title = label;
      this.recordProxy.disabled = source.disabled;
      this.recordProxy.setAttribute('aria-label', label);
      this.recordProxy.setAttribute('aria-busy', String(busy));
      this.recordProxy.title = label;
    }
    document.getElementById('draw-pile').classList.toggle('empty', deckCount === 0);
    document.getElementById('discard-pile').classList.toggle('empty', discardCount === 0);
    for (const id of ['delay', 'reverb']) {
      const pedal = document.getElementById('pedal-' + id), name = id === 'delay' ? '延迟' : '混响';
      pedal.setAttribute('aria-pressed', String(!!effects[id]));
      pedal.setAttribute('aria-label', (effects[id] ? '关闭' : '开启') + name + '效果');
    }
    document.getElementById('input-sockets').innerHTML = Array.from({length:6},(_,i) => '<i class="input-port" data-input="' + i + '"></i>').join('');
    this.scheduleCables();
  }
  scheduleCables() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => { this.frame = null; this.drawCables(); });
  }
  drawCables() {
    const stageBox = this.stage.getBoundingClientRect(), scale = stageBox.width/1920;
    if (!scale) return;
    const point = element => { const box = element.getBoundingClientRect(); return {x:(box.left+box.width/2-stageBox.left)/scale,y:(box.top+box.height/2-stageBox.top)/scale}; };
    const paths = [];
    this.tracks.slice(1).forEach((track, index) => {
      if (!track.active) return;
      const output = this.stage.querySelector('[data-port="' + track.instrument + '"]');
      const input = this.stage.querySelector('[data-input="' + index + '"]');
      if (!output || !input) return;
      const a=point(output), b=point(input), color=output.closest('.instrument').style.getPropertyValue('--instrument-color') || '#b08d69';
      const d='M '+a.x+' '+a.y+' C '+(a.x+35)+' '+a.y+','+(b.x-35)+' '+b.y+','+b.x+' '+b.y;
      paths.push('<path d="'+d+'" fill="none" stroke="#0b111b" stroke-width="10"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="6"/><path d="'+d+'" fill="none" stroke="#ffffff30" stroke-width="1.5"/>');
    });
    document.getElementById('patch-cables').innerHTML = paths.join('');
  }
  meter(level) {
    const count = Math.min(10, Math.ceil(Math.sqrt(Math.max(0, level))*16));
    this.levels.forEach((led, index) => led.classList.toggle('lit', index<count));
  }
  destroy() { this.observer.disconnect(); if(this.frame)cancelAnimationFrame(this.frame); this.recordProxy?.removeEventListener('click', this.forwardRecord); }
}

