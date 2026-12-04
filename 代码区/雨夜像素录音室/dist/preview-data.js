import { CARDS, INSTRUMENTS } from './content.js';
import { createNotes } from './score.js';

// This fixture never constructs or mutates a Game. Keep it outside saves and
// playtest telemetry: the extra three instruments are a layout/audio preview.
export const PREVIEW_INSTRUMENTS = Object.freeze([
  ...INSTRUMENTS.map(item => Object.freeze({ ...item })),
  Object.freeze({ id: 'guitar', name: '吉他', color: '#97e4ae', desc: '短促反拍和弦，让音型之间形成轻快的接力。' }),
  Object.freeze({ id: 'synth', name: '合成器', color: '#66c6ef', desc: '持续的柔和铺底，托住段落里的长线条。' }),
  Object.freeze({ id: 'percussion', name: '打击乐', color: '#f58a7e', desc: '沙锤与铃鼓的细碎颗粒，为鼓组补充轻盈的节拍。' }),
]);

function previewNotes(instrument, role, pattern, segment) {
  if (instrument === 'percussion') {
    return Array.from({ length: 4 }, (_, bar) => {
      const hits = bar === 3 ? [1, 3, 6, 9, 11, 12, 13, 14, 15] : [1, 3, 6, 9, 11, 14];
      return hits.map((step, index) => ({ step: bar * 16 + step, duration: .45, pitch: 42,
        velocity: .24 + (index % 3) * .09, drum: 'hat' }));
    }).flat();
  }
  const notes = createNotes({ active: true, role, pattern }, segment);
  if (instrument === 'guitar') return notes.map(note => ({ ...note, duration: 1.1, velocity: .32, pitch: note.pitch + 12 }));
  if (instrument === 'synth') return notes.map(note => ({ ...note, duration: 15.5, velocity: .22, pitch: note.pitch - 12 }));
  return notes;
}

export function createFullPreview() {
  const segment = 3;
  const definitions = [
    { instrument: 'drums', role: 'drums', cardKey: 'drums-steady', pattern: 0, name: '雨滴四拍' },
    { instrument: 'bass', role: 'bass', cardKey: 'bass-roots', pattern: 0, name: '长音地基' },
    { instrument: 'keys', role: 'keys', cardKey: 'keys-chords', pattern: 0, name: '窗边长和弦' },
    { instrument: 'guitar', role: 'chords', cardKey: 'preview-guitar-offbeat', pattern: 3, name: '弦上微光' },
    { instrument: 'synth', role: 'synth', cardKey: 'preview-synth-pad', pattern: 0, name: '夜色铺底' },
    { instrument: 'percussion', role: 'drums', cardKey: 'preview-percussion-shaker', pattern: 1, name: '檐下细雨' },
  ];
  const tracks = [
    { role: 'melody', instrument: 'melody', cardKey: 'preview-fixed-melody', name: '固定主旋律', pattern: 0,
      active: true, color: '#d5a2e9', effects: [], noteEvents: createNotes({ role: 'melody', active: true }, segment) },
    ...definitions.map(definition => ({ ...definition, active: true, effects: [],
      color: PREVIEW_INSTRUMENTS.find(item => item.id === definition.instrument).color,
      noteEvents: previewNotes(definition.instrument, definition.role, definition.pattern, segment) })),
  ];
  return {
    segment, score: 768, target: 900, tracks,
    instruments: PREVIEW_INSTRUMENTS.map(item => ({ ...item })),
    hand: ['drums-sync', 'keys-arp', 'preview-guitar-offbeat'].map((key, index) => {
      const card = CARDS.find(item => item.key === key) || {key, name:'弦上微光',instrument:'guitar',role:'chords',pattern:3,desc:'短促反拍和弦，在鼓点之间接力。',tags:['反拍','过门']};
      return { ...card, id: `preview-hand-${index}-${key}`, tags: [...card.tags], held: false, discard: false };
    }),
    deckCount: 2, discardCount: 1, historyCount: 2,
  };
}
