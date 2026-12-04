/** Browser-independent, seeded rules for the bounded five-section playtest. */
import { createNotes } from './score.js';
import { BUILD_VERSION, SONG, INSTRUMENTS, SPECIALIZATIONS, CARDS, SEGMENTS } from './content.js';
export { BUILD_VERSION, SONG, INSTRUMENTS, SPECIALIZATIONS, CARDS, SEGMENTS } from './content.js';

const SAVE_VERSION = 1;
const clone = (value) => JSON.parse(JSON.stringify(value));
const cardByKey = new Map(CARDS.map((card) => [card.key, card]));
const instrumentIds = INSTRUMENTS.map((item) => item.id);
const specializationById = new Map(SPECIALIZATIONS.map((item) => [item.id, item]));
const emptyTrack = () => ({ active: false, cardId: null, cardKey: null, role: null, pattern: 0, instrument: null, effects: [] });
const melodyTrack = () => ({ active: true, cardId: null, cardKey: null, role: 'melody', pattern: 0, instrument: 'keys', effects: [] });
const onsets = (notes) => [...new Set(notes.map((note) => note.step))];
const averageDuration = (notes) => notes.length ? notes.reduce((sum, note) => sum + note.duration, 0) / notes.length : 0;
const fraction = (values, predicate) => values.length ? values.filter(predicate).length / values.length : 0;

export class Game {
  constructor({ seed = Date.now() } = {}) {
    if (!Number.isFinite(seed)) throw new Error('种子必须是有效数字。');
    this.seed = seed >>> 0;
    this._rngState = this.seed;
    this._nextId = 1;
    this.segment = 1;
    this.slotCount = 2;
    this.ownedInstruments = ['drums', 'bass'];
    this.specialization = null;
    this.handLimit = 5;
    this.score = 0;
    this.target = 900;
    this.awaitingGrowth = false;
    this.ended = false;
    this.history = [];
    this.hand = [];
    this.discard = [];
    this.deck = this._shuffle(CARDS.filter((card) => this.ownedInstruments.includes(card.instrument)).map((card) => this._card(card)));
    this._drawToLimit();
    // Five draws from four drum and four bass cards necessarily contain both.
    this.tracks = this._emptyTracks();
  }
  _card(definition) { return { ...clone(definition), id: `phrase-${this._nextId++}`, held: false, discard: false }; }
  _random() {
    this._rngState = (Math.imul(1664525, this._rngState) + 1013904223) >>> 0;
    return this._rngState / 4294967296;
  }
  _shuffle(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(this._random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  }
  _drawToLimit() {
    const drawn = [];
    while (this.hand.length < this.handLimit) {
      if (!this.deck.length) {
        if (!this.discard.length) break;
        this.deck = this._shuffle(this.discard.splice(0).map((card) => ({ ...card, held: false, discard: false })));
      }
      const card = this.deck.shift();
      this.hand.push(card);
      drawn.push(card.id);
    }
    return drawn;
  }
  _emptyTracks() { return [melodyTrack(), ...Array.from({ length: this.slotCount }, emptyTrack)]; }
  _editable() {
    if (this.ended) throw new Error('五段作品已完成，请开始下一次试玩。');
    if (this.awaitingGrowth) throw new Error('本段已提交，请先完成段间选择。');
  }
  _row(row) {
    if (!Number.isInteger(row) || row < 1 || row > this.slotCount) throw new Error('请选择已解锁的伴奏轨道。');
    return this.tracks[row];
  }
  _handCard(id) {
    const card = this.hand.find((item) => item.id === id);
    if (!card) throw new Error('这张乐句不在当前手牌中。');
    return card;
  }
  get used() { return this.tracks.slice(1).filter((track) => track.active).length; }
  get instruments() { return INSTRUMENTS.filter((item) => this.ownedInstruments.includes(item.id)); }
  assignedRow(id) { return this.tracks.findIndex((track, row) => row > 0 && track.active && track.cardId === id); }
  playCard(id, replaceRow = null) {
    this._editable();
    const card = this._handCard(id);
    if (!this.ownedInstruments.includes(card.instrument)) throw new Error('需要先获得对应乐器装备。');
    const sameInstrument = this.tracks.findIndex((track, row) => row > 0 && track.active && track.instrument === card.instrument);
    let row;
    if (sameInstrument > 0) row = sameInstrument;
    else if (replaceRow !== null) { this._row(replaceRow); row = replaceRow; }
    else row = this.tracks.findIndex((track, index) => index > 0 && !track.active);
    if (row < 1) return { needsReplacement: true, rows: Array.from({ length: this.slotCount }, (_, i) => i + 1) };
    const previousId = this.tracks[row].cardId;
    const replaced = previousId && previousId !== card.id ? clone(this.hand.find((item) => item.id === previousId)) : null;
    this.tracks[row] = { active: true, cardId: card.id, cardKey: card.key, role: card.role, pattern: card.pattern, instrument: card.instrument, effects: [] };
    card.held = false;
    card.discard = false;
    return { row, replaced, card: clone(card) };
  }
  remove(row) {
    this._editable();
    const previous = clone(this._row(row));
    this.tracks[row] = emptyTrack();
    return previous;
  }
  toggleHold(id) {
    this._editable();
    const card = this._handCard(id);
    if (this.assignedRow(id) > 0) throw new Error('已编配的乐句将在提交后弃置；请先撤下再保留。');
    card.held = !card.held;
    card.discard = false;
    return card.held;
  }
  toggleDiscard(id) {
    this._editable();
    const card = this._handCard(id);
    if (this.assignedRow(id) > 0) throw new Error('已编配的乐句将在提交后自动弃置。');
    card.discard = !card.discard;
    card.held = false;
    return card.discard;
  }
  /** These metrics explain arrangement choices; they do not rate musical beauty. */
  preview() {
    if ((this.awaitingGrowth || this.ended) && this.history.length) {
      const { score, base, bonuses, activeCount } = this.history.at(-1);
      return clone({ score, base, bonuses, activeCount });
    }
    const active = this.tracks.slice(1).filter((track) => track.active);
    if (!active.length) return { score: 0, base: 0, bonuses: [], activeCount: 0 };
    const phrases = active.map((track) => ({ track, notes: createNotes(track, this.segment) }));
    const melody = createNotes(this.tracks[0], this.segment);
    const allNotes = phrases.flatMap((item) => item.notes);
    const allOnsets = onsets(allNotes);
    const inGap = (step) => !melody.some((note) => step >= note.step && step < note.step + note.duration);
    const bonuses = [];
    const add = (name, score, detail) => { if (Math.round(score) > 0) bonuses.push({ name, score: Math.round(score), detail }); };
    // Coverage is normalized: adding a third instrument does not multiply it.
    const coverage = new Set(allOnsets.map((step) => Math.floor(step / 16))).size / 4;
    add('节奏支点', 24 * coverage, `覆盖 ${Math.round(coverage * 4)}/4 个小节，保持段落连贯`);
    const drums = phrases.find((item) => item.track.instrument === 'drums');
    const bass = phrases.find((item) => item.track.instrument === 'bass');
    const keys = phrases.find((item) => item.track.instrument === 'keys');
    if (drums && bass) {
      const accents = new Set(drums.notes.filter((note) => note.drum === 'kick' || note.drum === 'snare').map((note) => note.step));
      const starts = onsets(bass.notes);
      const aligned = fraction(starts, (step) => accents.has(step));
      add('重音呼应', 36 * aligned, `${Math.round(aligned * 100)}% 的低音起音与底鼓或军鼓重合`);
      const interlock = fraction(starts, (step) => !accents.has(step) && [...accents].some((accent) => Math.abs(accent - step) <= 2));
      add('切分接力', 24 * interlock, `${Math.round(interlock * 100)}% 的低音起音紧邻鼓重音，形成错拍`);
    }
    if (keys) {
      const gaps = fraction(onsets(keys.notes), inGap);
      add('留白回应', 32 * gaps, `${Math.round(gaps * 100)}% 的键盘起音落在主旋律空隙`);
      const sustain = Math.min(1, Math.max(0, (averageDuration(keys.notes) - 4) / 8));
      add('和声空间', 16 * sustain, '持续键音托住和声；短促与细密音型不会得到长音分');
    }
    let focus = 0;
    const focusName = SEGMENTS[this.segment - 1].focus;
    if (focusName === 'foundation') focus = coverage;
    if (focusName === 'offbeat') focus = Math.min(1, fraction(allOnsets, (step) => step % 4 !== 0) * 2);
    if (focusName === 'space') focus = Math.min(1, fraction(allOnsets, inGap) * 2);
    if (focusName === 'motion') {
      const first = allOnsets.filter((step) => step < 16).length;
      const last = allOnsets.filter((step) => step >= 48).length;
      focus = Math.max(Math.min(1, allOnsets.length / 24), last > first ? 1 : 0);
    }
    if (focusName === 'sustain') focus = Math.min(1, averageDuration(allNotes.filter((note) => !note.drum)) / 10);
    add('段落呼应', 24 * focus, `第 ${this.segment} 段「${SEGMENTS[this.segment - 1].title}」的音乐形态`);
    const previous = this.history.at(-1);
    if (previous && previous.segment < this.segment) {
      const familiar = active.some((track) => previous.tracks.some((old) => old.active && old.role === track.role));
      const changed = active.some((track) => {
        const old = previous.tracks.find((item) => item.active && item.role === track.role);
        return !old || JSON.stringify(onsets(createNotes(old, previous.segment))) !== JSON.stringify(onsets(createNotes(track, this.segment)));
      });
      if (familiar && changed) add('延续与变化', 16, '保留一种熟悉音色，同时改变伴奏的起音分布');
    }
    const specialization = this.segment >= 4 && specializationById.get(this.specialization);
    if (specialization) {
      // Count each onset once, including chords and simultaneous instruments.
      // A denser arrangement cannot multiply this bounded, proportion-based bonus.
      const matches = allOnsets.filter(this.specialization === 'space' ? inGap : (step) => step % 4 !== 0).length;
      const ratio = allOnsets.length ? matches / allOnsets.length : 0;
      const condition = this.specialization === 'space' ? '主旋律空隙' : '非正拍';
      add(specialization.bonusName, specialization.maxBonus * ratio,
        `${matches}/${allOnsets.length} 个伴奏起音落在${condition}（${Math.round(ratio * 100)}%）；比例 × ${specialization.maxBonus}，四舍五入，每段最多 +${specialization.maxBonus}`);
    }
    const base = 100;
    return { score: base + bonuses.reduce((sum, bonus) => sum + bonus.score, 0), base, bonuses, activeCount: active.length };
  }
  submit() {
    this._editable();
    if (!this.used) throw new Error('至少加入一张伴奏卡，再提交这一段。');
    const result = this.preview();
    this.score += result.score;
    this.history.push({ segment: this.segment, title: SEGMENTS[this.segment - 1].title, specialization: this.specialization, tracks: clone(this.tracks), ...clone(result) });
    const usedIds = new Set(this.tracks.slice(1).filter((track) => track.active).map((track) => track.cardId));
    const consumed = this.hand.filter((card) => usedIds.has(card.id) || card.discard);
    this.hand = this.hand.filter((card) => !usedIds.has(card.id) && !card.discard);
    this.discard.push(...consumed.map((card) => ({ ...card, held: false, discard: false })));
    this.ended = this.segment === SEGMENTS.length;
    this.awaitingGrowth = !this.ended;
    return { ok: true, ...clone(result), segment: this.segment, total: this.score, ended: this.ended, won: this.ended && this.score >= this.target };
  }
  get availableGrowth() {
    if (!this.awaitingGrowth || this.ended) return [];
    if (this.segment === 3 && !this.specialization) return SPECIALIZATIONS;
    if (this.segment >= 3) return [{ id: 'continue', name: '进入下一段', desc: '保留未使用的乐句，补齐五张手牌。' }];
    const choices = [];
    if (!this.ownedInstruments.includes('keys')) choices.push({ id: 'keys', name: '获得电钢琴', desc: '解锁四张键盘乐句；下一手保证至少一张新乐句。' });
    if (this.slotCount === 2) choices.push({ id: 'capacity', name: '扩充伴奏轨道', desc: '伴奏轨道从两条扩展为三条，可同时使用三件乐器。' });
    return choices;
  }
  chooseGrowth(id) {
    if (!this.availableGrowth.some((choice) => choice.id === id)) throw new Error('请选择当前可用的段间成长。');
    const unlocked = [];
    const drawn = [];
    if (id === 'keys') {
      this.ownedInstruments.push('keys');
      const added = this._shuffle(CARDS.filter((card) => card.instrument === 'keys').map((card) => this._card(card)));
      const guaranteed = added.shift();
      // Submission consumes at least one card, so this never exceeds five cards.
      this.hand.push(guaranteed);
      drawn.push(guaranteed.id);
      this.deck = this._shuffle([...this.deck, ...added]);
      unlocked.push('keys');
    }
    if (id === 'capacity') this.slotCount = 3;
    if (specializationById.has(id)) this.specialization = id;
    this.segment += 1;
    this.awaitingGrowth = false;
    this.tracks = this._emptyTracks();
    drawn.push(...this._drawToLimit());
    return { id, segment: this.segment, slotCount: this.slotCount, specialization: this.specialization, unlocked, drawn };
  }
  toJSON() {
    return clone({ version: SAVE_VERSION, build: BUILD_VERSION, songId: SONG.id, seed: this.seed, rngState: this._rngState, nextId: this._nextId,
      segment: this.segment, slotCount: this.slotCount, ownedInstruments: this.ownedInstruments, specialization: this.specialization,
      hand: this.hand, deck: this.deck, discard: this.discard, tracks: this.tracks, history: this.history,
      score: this.score, target: this.target, awaitingGrowth: this.awaitingGrowth, ended: this.ended });
  }
  serialize() { return JSON.stringify(this.toJSON()); }
  static fromJSON(input) {
    const data = typeof input === 'string' ? JSON.parse(input) : clone(input);
    const check = (condition, message) => { if (!condition) throw new Error(`存档无效：${message}`); };
    check(data && data.version === SAVE_VERSION && data.build === BUILD_VERSION && data.songId === SONG.id, '版本不兼容');
    for (const field of ['seed', 'rngState']) check(Number.isInteger(data[field]) && data[field] >= 0 && data[field] <= 0xffffffff, field);
    check(Number.isInteger(data.segment) && data.segment >= 1 && data.segment <= 5, '段落');
    // Optional v1 extension: missing fields mean the legacy run has no specialization.
    // Keep BUILD_VERSION and SAVE_VERSION so existing completed/late runs remain playable.
    const specialization = data.specialization === undefined ? null : data.specialization;
    check(specialization === null || specializationById.has(specialization), '专精');
    check(specialization === null || data.segment >= 4, '专精尚未解锁');
    check(data.slotCount === 2 || data.slotCount === 3, '轨道数量');
    check(typeof data.ended === 'boolean' && typeof data.awaitingGrowth === 'boolean' && !(data.ended && data.awaitingGrowth), '提交状态');
    check(!data.ended || data.segment === 5, '未完成五段');
    check(Array.isArray(data.ownedInstruments) && new Set(data.ownedInstruments).size === data.ownedInstruments.length && data.ownedInstruments.includes('drums') && data.ownedInstruments.includes('bass') && data.ownedInstruments.every((id) => instrumentIds.includes(id)), '乐器装备');
    const owned = data.ownedInstruments;
    if (data.segment === 1) check(owned.length === 2 && data.slotCount === 2, '初始成长');
    if (data.segment === 2) check((owned.length === 3) !== (data.slotCount === 3), '第一次成长');
    if (data.segment >= 3) check(owned.length === 3 && data.slotCount === 3, '第二次成长');
    check(Array.isArray(data.hand) && data.hand.length <= 5 && Array.isArray(data.deck) && Array.isArray(data.discard), '牌堆');
    check(data.awaitingGrowth || data.ended ? data.hand.length <= 4 : data.hand.length === 5, '手牌数量');
    const allCards = [...data.hand, ...data.deck, ...data.discard];
    const expected = CARDS.filter((card) => owned.includes(card.instrument));
    check(allCards.length === expected.length && new Set(allCards.map((card) => card.key)).size === expected.length, '牌库内容');
    const ids = new Set();
    const normalizeCard = (card) => {
      const def = cardByKey.get(card.key);
      check(def && owned.includes(def.instrument) && /^phrase-[1-9]\d*$/.test(card.id) && !ids.has(card.id), '卡牌');
      check(typeof card.held === 'boolean' && typeof card.discard === 'boolean' && !(card.held && card.discard), '保留状态');
      ids.add(card.id);
      return { ...clone(def), id: card.id, held: card.held, discard: card.discard };
    };
    const hand = data.hand.map(normalizeCard), deck = data.deck.map(normalizeCard), discard = data.discard.map(normalizeCard);
    check([...deck, ...discard].every((card) => !card.held && !card.discard), '牌堆标记');
    check(Number.isInteger(data.nextId) && data.nextId > Math.max(...allCards.map((card) => Number(card.id.slice(7)))), '卡牌序号');
    const cards = new Map([...hand, ...deck, ...discard].map((card) => [card.id, card]));
    const normalizeTracks = (tracks, count, current = false) => {
      check(Array.isArray(tracks) && tracks.length === count + 1 && tracks[0]?.role === 'melody' && tracks[0]?.active === true, '轨道');
      const used = new Set();
      return [melodyTrack(), ...tracks.slice(1).map((track) => {
        check(typeof track.active === 'boolean', '轨道状态');
        if (!track.active) return emptyTrack();
        const card = cards.get(track.cardId);
        check(card && track.cardKey === card.key && track.instrument === card.instrument && track.role === card.role && track.pattern === card.pattern && !used.has(card.instrument), '编配卡牌');
        if (current && !data.awaitingGrowth && !data.ended) check(hand.some((item) => item.id === card.id) && !card.held && !card.discard, '当前手牌编配');
        used.add(card.instrument);
        return { active: true, cardId: card.id, cardKey: card.key, role: card.role, pattern: card.pattern, instrument: card.instrument, effects: [] };
      })];
    };
    const tracks = normalizeTracks(data.tracks, data.slotCount, true);
    check(Array.isArray(data.history) && data.history.length === data.segment - (data.awaitingGrowth || data.ended ? 0 : 1), '历史段数');
    check(Number.isInteger(data.score) && data.score >= 0 && data.target === 900, '得分');
    const game = new Game({ seed: data.seed });
    game._rngState = data.rngState;
    game._nextId = data.nextId;
    game.slotCount = data.slotCount;
    game.ownedInstruments = [...owned];
    game.hand = hand; game.deck = deck; game.discard = discard;
    game.history = [];
    let total = 0;
    for (const [index, snapshot] of data.history.entries()) {
      check(snapshot.segment === index + 1 && [3, 4].includes(snapshot.tracks?.length), '历史顺序');
      game.segment = snapshot.segment;
      const historicalSpecialization = snapshot.specialization === undefined ? null : snapshot.specialization;
      check(historicalSpecialization === (game.segment >= 4 ? specialization : null), '历史专精');
      game.specialization = historicalSpecialization;
      game.tracks = normalizeTracks(snapshot.tracks, snapshot.tracks.length - 1);
      check(game.tracks.slice(1).some((track) => track.active), '空白历史');
      const recalculated = game.preview();
      check(recalculated.score === snapshot.score, '历史得分');
      // Validation uses the original section's choice, never the current choice.
      // Legacy history is checked with null and retains its original score.
      game.history.push({ segment: game.segment, title: SEGMENTS[index].title, specialization: historicalSpecialization, tracks: clone(game.tracks), ...recalculated });
      total += recalculated.score;
    }
    check(total === data.score, '总分');
    game.segment = data.segment;
    game.specialization = specialization;
    game.tracks = tracks;
    game.score = total;
    game.awaitingGrowth = data.awaitingGrowth;
    game.ended = data.ended;
    if (game.awaitingGrowth || game.ended) check(JSON.stringify(game.tracks) === JSON.stringify(game.history.at(-1).tracks), '锁定段落');
    return game;
  }
}
