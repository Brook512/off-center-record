/** Deterministic, browser-independent state for the four-section arrangement prototype. */
import { createNotes } from './audio.js';
export const INSTRUMENTS = [
  { id: 'drums', name: '鼓组', roles: ['drums'], desc: '节奏 · 重音呼应' },
  { id: 'bass', name: '贝斯', roles: ['bass'], desc: '低频 · 稳定脉搏' },
  { id: 'guitar', name: '和弦吉他', roles: ['chords', 'keys'], desc: '和声 · 温暖铺底' },
  { id: 'keys', name: '电钢琴', roles: ['chords', 'keys'], desc: '清透 · 留白回应' },
  { id: 'synth', name: '合成器', roles: ['bass', 'chords', 'keys', 'synth'], desc: '氛围 · 声音变化' },
];
export const EFFECTS = [
  { id: 'delay', name: '延迟', desc: '空拍中的回声；接入占 1 格' },
  { id: 'reverb', name: '混响', desc: '延长空间尾音；接入占 1 格' },
  { id: 'chorus', name: '合唱', desc: '缓慢流动的宽阔声像；接入占 1 格' },
  { id: 'compressor', name: '压缩', desc: '收紧力度与瞬态；接入占 1 格' },
  { id: 'filter', name: '滤波', desc: '柔化高频、温暖音色；接入占 1 格' },
  { id: 'sparkle', name: '泛音', desc: '轻盈明亮的高次谐波；接入占 1 格' },
];

const PHRASES = [
  ['雨滴鼓点', 'drums', 0, '普通', '稳稳落下的四拍重音。'],
  ['夜行低音', 'bass', 0, '普通', '与鼓点相遇，托住整段旋律。'],
  ['窗边和弦', 'chords', 0, '稀有', '慢慢铺开的温暖和声。'],
  ['星光碎片', 'keys', 1, '稀有', '把空拍留给回声。'],
  ['流动琶音', 'keys', 2, '稀有', '明亮的音符沿雨窗流动。'],
  ['晚班节奏', 'drums', 1, '普通', '错落轻拍，适合松弛的段落。'],
  ['街角低音', 'bass', 1, '普通', '在重音间穿过的小小低音线。'],
  ['柔软云层', 'chords', 1, '普通', '淡淡的和声与安静呼吸。'],
  ['月色脉冲', 'synth', 0, '稀有', '缓慢闪烁的电子音色。'],
  ['雨后步伐', 'drums', 2, '普通', '更密集的节奏脉动。'],
  ['深蓝回声', 'keys', 1, '稀有', '稀疏的音符，宽阔的留白。'],
  ['屋檐和声', 'chords', 2, '普通', '带着轻微切分的和弦。'],
  ['远方信号', 'synth', 1, '稀有', '几声光点穿过深蓝雨夜。'],
  ['午夜漫步', 'bass', 2, '普通', '轻盈流动的低频步伐。'],
  ['轻敲玻璃', 'drums', 0, '普通', '克制而清晰的起音。'],
  ['灯下独奏', 'keys', 0, '普通', '温暖键声，回应固定旋律。'],
  ['最后一盏灯', 'chords', 0, '稀有', '长音和声留下温柔的余韵。'],
];

const DEFAULT_INSTRUMENT = { melody: 'keys', drums: 'drums', bass: 'bass', chords: 'guitar', keys: 'keys', synth: 'synth' };
const clone = (value) => JSON.parse(JSON.stringify(value));
const emptyTrack = () => ({ active: false, cardId: null, role: 'keys', pattern: 0, instrument: 'keys', effects: [] });

export class Game {
  constructor({ seed = Date.now(), demo = true } = {}) {
    this._seed = seed >>> 0;
    this._nextId = 1;
    this.segment = 1;
    this.q = demo ? 6 : 2;
    this.coins = 24;
    this.score = 0;
    this.target = 1600;
    this.handLimit = 5;
    this.awaitingGrowth = false;
    this.ended = false;
    this.history = [];
    this.upgrades = {};
    this.instruments = INSTRUMENTS.map(clone);
    this.effects = EFFECTS.map(clone);
    this.hand = PHRASES.slice(0, 5).map((p) => this._card(p));
    this.deck = this._shuffle(PHRASES.slice(5).map((p) => this._card(p)));
    this.discard = [];
    this.tracks = this._emptyTracks();
    if (demo) {
      this.hand.slice(0, 4).forEach((card, i) => this.place(card.id, i + 1));
      this.toggleEffect('reverb', 3);
      this.toggleEffect('delay', 4);
    }
  }

  _card(phrase) {
    const [name, role, pattern, rarity, desc] = phrase;
    return { id: `phrase-${this._nextId++}`, name, role, pattern, rarity, desc, held: false, discard: false, level: 0 };
  }
  _random() {
    this._seed = (1664525 * this._seed + 1013904223) >>> 0;
    return this._seed / 4294967296;
  }
  _shuffle(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(this._random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  }
  _emptyTracks() {
    return [{ active: true, cardId: null, role: 'melody', pattern: 0, instrument: 'keys', effects: [] }, ...Array.from({ length: 6 }, emptyTrack)];
  }
  _editable() {
    if (this.ended) throw new Error('整首作品已完成，开启新一局继续编配。');
    if (this.awaitingGrowth) throw new Error('本段已锁定，请先选择段间成长。');
  }
  _row(row) {
    if (!Number.isInteger(row) || row < 1 || row > 6) throw new Error('请选择一条伴奏轨道；主旋律不能修改。');
    return this.tracks[row];
  }
  _handCard(id) {
    const card = this.hand.find((item) => item.id === id);
    if (!card) throw new Error('这张乐句不在当前手牌中。');
    return card;
  }
  get used() {
    return this.tracks.slice(1).reduce((sum, track) => sum + (track.active ? 1 + track.effects.length : 0), 0);
  }
  get availableGrowth() {
    return [
      { id: 'capacity', name: '扩展调音台', desc: '编配容量上限 +1', icon: 'synth' },
      { id: 'upgrade', name: '打磨音源', desc: '当前最常用音源升级；每段条件奖励 +24', icon: 'keys' },
      { id: 'card', name: '夜雨新乐句', desc: '一张稀有乐句混入抽牌堆，再补足手牌', icon: 'sparkle' },
    ];
  }
  assignedRow(cardId) { return this.tracks.findIndex((track) => track.cardId === cardId); }

  place(cardId, row) {
    this._editable();
    const card = this._handCard(cardId);
    const track = this._row(row);
    const assigned = this.assignedRow(cardId);
    if (assigned === row) return track;
    if (assigned !== -1) throw new Error('这张乐句已放在另一条轨道，请先撤回。');
    if (!track.active && this.used + 1 + track.effects.length > this.q) throw new Error('编配容量不足，请先撤回声部或断开效果器。');
    const previousInstrument = INSTRUMENTS.find((item) => item.id === track.instrument);
    Object.assign(track, { active: true, cardId, role: card.role, pattern: card.pattern,
      instrument: track.active && previousInstrument?.roles.includes(card.role) ? track.instrument : DEFAULT_INSTRUMENT[card.role] });
    card.held = false;
    card.discard = false;
    return track;
  }

  remove(row) {
    this._editable();
    const track = this._row(row);
    const card = this.hand.find((item) => item.id === track.cardId);
    track.cardId = null;
    track.active = false;
    // Effect instances stay assigned to this row, but are pending and consume no Q.
    return card || null;
  }

  toggleEffect(effect, row) {
    this._editable();
    if (!EFFECTS.some((item) => item.id === effect)) throw new Error('未找到这个效果器。');
    const target = this._row(row);
    const source = this.tracks.find((track) => track.effects.includes(effect));
    if (source === target) {
      target.effects = target.effects.filter((item) => item !== effect);
      return false;
    }
    if (!target.active) throw new Error('请先为这条轨道放入乐句。');
    const cost = 1 - (source?.active ? 1 : 0);
    if (this.used + cost > this.q) throw new Error('接入效果器需要 1 格容量，请先释放容量。');
    if (source) source.effects = source.effects.filter((item) => item !== effect);
    target.effects.push(effect);
    return true;
  }

  setInstrument(instrument, row) {
    this._editable();
    const track = this._row(row);
    if (!track.active) throw new Error('请先为这条轨道放入乐句。');
    const device = INSTRUMENTS.find((item) => item.id === instrument);
    if (!device || !device.roles.includes(track.role)) throw new Error('这个音源不能演奏当前类型的乐句，请选择适配的音源。');
    track.instrument = instrument;
    return track;
  }

  toggleHold(cardId) {
    this._editable();
    const card = this._handCard(cardId);
    if (this.assignedRow(cardId) !== -1) throw new Error('已编配的乐句将在录制后弃置，撤回后才可保留。');
    card.held = !card.held;
    if (card.held) card.discard = false;
    return card.held;
  }

  toggleDiscard(cardId) {
    this._editable();
    const card = this._handCard(cardId);
    if (this.assignedRow(cardId) !== -1) throw new Error('已编配的乐句将在录制后统一弃置。');
    card.discard = !card.discard;
    if (card.discard) card.held = false;
    return card.discard;
  }

  preview() {
    const active = this.tracks.slice(1).filter((track) => track.active);
    const base = 80 + active.length * 70;
    const bonuses = [];
    const events = [];
    const onsets = (track) => [...new Set(createNotes(track, this.segment).filter((note) => track.role !== 'drums' || note.drum !== 'hat').map((note) => note.step))];
    const drums = new Set(active.filter((track) => track.role === 'drums').flatMap(onsets));
    // One device instance can answer a given accent only once, even when reused by several rows.
    const accentsByInstrument = new Map();
    active.filter((track) => track.role === 'bass').forEach((track) => {
      const beats = accentsByInstrument.get(track.instrument) || new Set();
      onsets(track).filter((beat) => drums.has(beat)).forEach((beat) => beats.add(beat));
      accentsByInstrument.set(track.instrument, beats);
    });
    let accents = 0;
    for (const [instrument, beats] of accentsByInstrument) {
      accents += beats.size;
      beats.forEach((beat) => events.push({ kind: 'accent', beat, instrument, score: 6 }));
    }
    if (accents) bonuses.push({ name: '重音呼应', score: accents * 6, detail: `${accents} 次起音对齐` });
    active.forEach((track) => {
      if (track.effects.includes('delay')) {
        const notes = createNotes(track, this.segment);
        // Audio delay is 0.375 s = three 1/16 steps. Reward only echoes landing
        // in actual silence, with events deduplicated for polyphonic chords.
        const echoes = onsets(track).filter((beat) => beat + 3 < 64 && !notes.some((note) => note.step <= beat + 3 && note.step + note.duration > beat + 3));
        if (echoes.length) {
          bonuses.push({ name: '留白回应', score: echoes.length * 6, detail: `${echoes.length} 次空拍回声` });
          echoes.forEach((beat) => events.push({ kind: 'echo', beat: beat + 3, instrument: 'delay', score: 6 }));
        }
      }
      if (track.effects.includes('reverb') && track.role === 'chords' && track.pattern !== 2) {
        bonuses.push({ name: '和声余韵', score: 24, detail: '长音和声接入混响' });
      }
    });
    const usedInstruments = new Set(active.map((track) => track.instrument));
    for (const instrument of usedInstruments) {
      if (this.upgrades[instrument]) bonuses.push({ name: `${INSTRUMENTS.find((i) => i.id === instrument).name}调校`, score: this.upgrades[instrument] * 24, detail: '设备实例每段结算一次' });
    }
    return { score: base + bonuses.reduce((sum, bonus) => sum + bonus.score, 0), base, bonuses, events };
  }

  submit() {
    this._editable();
    if (this.used > this.q) throw new Error('当前编配超过容量上限，不能录制。');
    if (!this.tracks.slice(1).some((track) => track.active)) throw new Error('先放入至少一张伴奏乐句，再录制这一段。');
    const result = this.preview();
    const locked = { segment: this.segment, tracks: clone(this.tracks), ...clone(result) };
    this.history.push(locked);
    this.score += result.score;
    this.coins += 8;
    const usedIds = new Set(this.tracks.slice(1).map((track) => track.cardId).filter(Boolean));
    const discarded = this.hand.filter((card) => usedIds.has(card.id) || card.discard);
    discarded.forEach((card) => { card.held = false; card.discard = false; });
    this.discard.push(...discarded);
    this.hand = this.hand.filter((card) => !discarded.includes(card));
    this.ended = this.segment === 4;
    this.awaitingGrowth = !this.ended;
    return { ...result, segment: this.segment, total: this.score, coins: 8, ended: this.ended, won: this.ended && this.score >= this.target };
  }

  chooseGrowth(type) {
    if (this.ended || !this.awaitingGrowth) throw new Error('只有完成乐段后才能选择一次成长。');
    if (!['capacity', 'upgrade', 'card'].includes(type)) throw new Error('请选择一种有效成长。');
    let reward;
    if (type === 'capacity') { this.q += 1; reward = '编配容量 +1'; }
    if (type === 'upgrade') {
      const counts = {};
      this.tracks.slice(1).filter((track) => track.active).forEach((track) => { counts[track.instrument] = (counts[track.instrument] || 0) + 1; });
      const instrument = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || 'keys';
      this.upgrades[instrument] = (this.upgrades[instrument] || 0) + 1;
      reward = `${INSTRUMENTS.find((i) => i.id === instrument).name}升级`;
    }
    if (type === 'card') {
      const rares = PHRASES.filter((phrase) => phrase[3] === '稀有');
      const card = this._card(rares[Math.floor(this._random() * rares.length)]);
      this.deck.push(card);
      this._shuffle(this.deck);
      reward = `${card.name}已混入抽牌堆`;
    }
    this.segment += 1;
    this.tracks = this._emptyTracks();
    while (this.hand.length < this.handLimit) {
      if (!this.deck.length && this.discard.length) {
        this.deck = this._shuffle(this.discard.splice(0));
      }
      if (!this.deck.length) break;
      this.hand.push(this.deck.shift());
    }
    this.awaitingGrowth = false;
    return { type, reward, segment: this.segment };
  }
}
