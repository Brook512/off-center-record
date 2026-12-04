// Original composition: 雨夜行记. Time values are sixteenth-note steps.
// Shared by the audio engine, score analysis, and the GPU note texture.
export const BPM = 120;
export const STEPS_PER_SEGMENT = 64;
export const BAR_STEPS = 16;
export const STEP_SECONDS = 60 / BPM / 4;
export const LOOP_SECONDS = STEPS_PER_SEGMENT * STEP_SECONDS;
export const SEGMENT_COUNT = 5;

const CHORDS = {
  Cm: { root: 48, tones: [60, 63, 67] },
  Ab: { root: 44, tones: [56, 60, 63] },
  Eb: { root: 51, tones: [63, 67, 70] },
  Bb: { root: 46, tones: [58, 62, 65] },
  Fm: { root: 53, tones: [65, 68, 72] },
  G7: { root: 43, tones: [55, 59, 62, 65] },
};

export const HARMONY = Object.freeze([
  Object.freeze(['Cm', 'Ab', 'Eb', 'Bb']),
  Object.freeze(['Cm', 'Fm', 'Ab', 'G7']),
  Object.freeze(['Eb', 'Bb', 'Fm', 'G7']),
  Object.freeze(['Ab', 'Bb', 'Cm', 'G7']),
  Object.freeze(['Fm', 'G7', 'Cm', 'Cm']),
]);

// [offset within bar, duration, MIDI pitch]. Distinct rhythms and contours;
// the final dominant B resolves to C in the closing two bars.
const MELODY = [
  [ [[0,3,67],[4,5,72],[10,2,75],[12,3,72]], [[0,5,72],[6,3,68],[10,2,67],[12,3,63]], [[0,3,67],[4,3,70],[8,5,75],[14,2,70]], [[0,5,70],[6,3,65],[10,2,62],[12,4,65]] ],
  [ [[0,2,72],[3,2,75],[6,3,79],[10,5,75]], [[0,3,77],[4,3,75],[8,2,72],[12,4,68]], [[0,5,75],[6,3,72],[10,5,68]], [[0,3,67],[4,3,71],[8,5,74],[14,2,71]] ],
  [ [[2,3,70],[6,3,75],[10,5,79]], [[0,3,77],[4,5,74],[10,3,70]], [[2,3,72],[6,3,68],[10,2,65],[14,2,68]], [[0,5,71],[6,3,74],[10,3,77],[14,2,74]] ],
  [ [[0,2,75],[3,2,80],[6,2,79],[9,2,75],[12,3,72]], [[0,2,74],[3,2,77],[6,3,82],[10,2,77],[13,3,74]], [[0,3,79],[4,3,75],[8,3,72],[12,3,75]], [[0,3,74],[4,3,71],[8,3,67],[12,4,71]] ],
  [ [[0,5,72],[6,3,68],[10,5,65]], [[0,5,67],[6,3,74],[10,2,71],[12,4,71]], [[0,6,72],[8,3,67],[12,3,63]], [[0,16,72]] ],
];

export function normalizeSegment(segment) {
  return Math.max(1, Math.min(SEGMENT_COUNT, Math.trunc(Number(segment) || 1)));
}

export function createNotes(track, segment = 1) {
  if (!track || track.active === false) return [];
  const section = normalizeSegment(segment) - 1;
  const pattern = Math.max(0, Math.min(3, Math.trunc(Number(track.pattern) || 0)));
  const role = track.role || track.instrument || 'keys';
  const notes = [];
  const add = (step, duration, pitch, velocity = .65, drum) => {
    if (step < 0 || step >= STEPS_PER_SEGMENT) return;
    const note = { step, duration: Math.min(duration, STEPS_PER_SEGMENT - step), pitch, velocity };
    if (drum) note.drum = drum;
    notes.push(note);
  };

  if (role === 'melody') {
    MELODY[section].forEach((bar, index) => bar.forEach(([step, duration, pitch]) => add(index * BAR_STEPS + step, duration, pitch, .69)));
  } else {
    HARMONY[section].forEach((chordName, bar) => {
      const chord = CHORDS[chordName], base = bar * BAR_STEPS;
      const root = chord.root - 12;
      const third = root + ((chordName === 'Cm' || chordName === 'Fm') ? 3 : 4);
      const fifth = root + 7;
      const hit = (step, drum, velocity, duration = 1) => add(base + step, duration, drum === 'kick' ? 36 : drum === 'snare' ? 38 : drum === 'tom' ? 45 : 42, velocity, drum);
      if (role === 'drums') {
        if (pattern === 0) {
          [0,8].forEach(step => hit(step,'kick',.83,1.5));
          [4,12].forEach(step => hit(step,'snare',.61));
          for (let step=0;step<16;step+=2) hit(step,'hat',step%4===0?.27:.39,.6);
        } else if (pattern === 1) {
          [0,7,10].forEach(step => hit(step,'kick',.75,1.5));
          [4,12].forEach(step => hit(step,'snare',.58));
          hit(11,'snare',.22,.65);
          [0,2,3,6,8,10,11,14].forEach(step => hit(step,'hat',step%4===2?.46:.24,.5));
        } else if (pattern === 2) {
          hit(0,'kick',.91,2); if(bar%2===1)hit(14,'kick',.6,1.5);
          hit(8,'snare',.75,1.5);
          [0,4,8,12].forEach(step => hit(step,'hat',.3,.8));
        } else if (bar < 3) {
          [0,6].forEach(step=>hit(step,'kick',.83,1.5));
          hit(8,'snare',.65);
          [2,6,10].forEach(step=>hit(step,'hat',.33,.6));
        } else {
          hit(0,'kick',.86,1.5); hit(8,'kick',.72,1.5);
          [4,6,8,9,10,11].forEach((step,index)=>hit(step,'snare',.35+index*.07,.65));
          [12,13,14,15].forEach((step,index)=>hit(step,'tom',.56+index*.08,.9));
          [0,2,4,6].forEach(step=>hit(step,'hat',.3,.5));
        }
      } else if (role === 'bass') {
        if (pattern === 0) add(base,14,root,.79);
        if (pattern === 1) [root,third,fifth,root+12].forEach((pitch,index)=>add(base+index*4,3.3,pitch,.68));
        if (pattern === 2) [2,6,10,14].forEach((step,index)=>add(base+step,1.35,index%2?fifth:root,.77));
        if (pattern === 3) {
          add(base+4,2.6,fifth,.66); add(base+9,1.5,root+12,.72);
          add(base+12,3,third,.64);
        }
      } else {
        const tones = chord.tones.map(pitch=>pitch+(pitch<60?12:0)).sort((a,b)=>a-b);
        if (pattern === 0) tones.forEach(pitch=>add(base,15,pitch,.36));
        if (pattern === 1) [0,1,2,1,0,2,1,2].forEach((index,step)=>add(base+step*2,1.7,tones[index]+(step>=4?12:0),.43));
        if (pattern === 2) {
          const phrase=MELODY[section][bar],gaps=[];let cursor=0;
          for(const [step,duration] of phrase){if(step>cursor)gaps.push({step:cursor,duration:step-cursor});cursor=step+duration;}
          if(cursor<16)gaps.push({step:cursor,duration:16-cursor});
          gaps.sort((a,b)=>b.duration-a.duration||b.step-a.step).slice(0,2).sort((a,b)=>a.step-b.step).forEach((gap,index)=>add(base+gap.step,Math.min(3,gap.duration),tones[index?1:2]+12,index?.52:.6));
        }
        if (pattern === 3) [2,6,10,14].forEach(step=>tones.forEach(pitch=>add(base+step,1.25,pitch,.34)));
      }
    });
  }
  return notes.sort((a,b)=>a.step-b.step || a.pitch-b.pitch);
}
