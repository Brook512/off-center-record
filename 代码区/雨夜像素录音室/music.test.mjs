import test from 'node:test';
import assert from 'node:assert/strict';
import { createNotes, HARMONY, BPM, LOOP_SECONDS, STEP_SECONDS, STEPS_PER_SEGMENT, SEGMENT_COUNT } from './dist/score.js';
import { MusicAudio } from './dist/audio.js';
import { TrackShader, NOTE_COLUMNS } from './dist/shader.js';

const track=(role,pattern=0)=>({role,instrument:role,pattern,active:true,effects:[]});
const signature=notes=>JSON.stringify(notes.map(({step,duration,pitch,drum})=>[step,duration,pitch,drum]));

test('five original phrases have distinct contours/rhythms, an ending cadence, and exact 40-second duration',()=>{
  assert.equal(BPM,120);assert.equal(LOOP_SECONDS,8);assert.equal(STEP_SECONDS,.125);
  assert.equal(SEGMENT_COUNT*STEPS_PER_SEGMENT*STEP_SECONDS,40);
  const phrases=Array.from({length:5},(_,i)=>createNotes(track('melody'),i+1));
  assert.equal(new Set(phrases.map(signature)).size,5);
  assert.ok(new Set(phrases.map(notes=>notes.map(note=>note.step).join(','))).size>=4);
  assert.deepEqual(HARMONY[4].slice(-3),['G7','Cm','Cm']);
  const closing=phrases[4].at(-1);assert.equal(closing.pitch,72);assert.equal(closing.step+closing.duration,64);
});

test('all 12 patterns remain different, deterministic, bounded, and harmonically compatible in all five sections',()=>{
  const chordPitchClasses={Cm:[0,3,7],Ab:[8,0,3],Eb:[3,7,10],Bb:[10,2,5],Fm:[5,8,0],G7:[7,11,2,5]};
  for(let segment=1;segment<=5;segment++){
    const all=[];
    for(const role of ['drums','bass','keys']){
      const patterns=Array.from({length:4},(_,pattern)=>createNotes(track(role,pattern),segment));
      assert.equal(new Set(patterns.map(signature)).size,4,`${role}: segment ${segment}`);
      patterns.forEach((notes,pattern)=>{
        assert.ok(notes.length>0);assert.deepEqual(notes,createNotes(track(role,pattern),segment));all.push(...notes);
        if(role!=='drums')notes.forEach(note=>assert.ok(chordPitchClasses[HARMONY[segment-1][Math.floor(note.step/16)]].includes(note.pitch%12),`${role} ${pattern}: ${note.pitch}`));
      });
    }
    all.push(...createNotes(track('melody'),segment));
    all.forEach(note=>{assert.ok(Number.isInteger(note.step)&&note.step>=0&&note.step<64);assert.ok(note.duration>0&&note.step+note.duration<=64);assert.ok(Number.isInteger(note.pitch)&&note.pitch>=24&&note.pitch<=96);assert.ok(note.velocity>0&&note.velocity<=1);});
  }
  assert.deepEqual(createNotes({...track('bass'),active:false}),[]);
});

test('pattern names correspond to materially different note density, sustain, rhythm, and response',()=>{
  const bass=Array.from({length:4},(_,pattern)=>createNotes(track('bass',pattern)));
  assert.equal(bass[0].length,4);assert.ok(bass[0].every(note=>note.duration>=12));
  assert.equal(bass[1].length,16);assert.ok(new Set(bass[1].slice(0,4).map(note=>note.pitch)).size===4);
  assert.ok(bass[2].every(note=>note.step%4===2&&note.duration<2));
  assert.ok(bass[3].some(note=>note.step%4===1));
  const drums=Array.from({length:4},(_,pattern)=>createNotes(track('drums',pattern)));
  assert.ok(drums[0].filter(note=>note.drum==='kick').every(note=>note.step%8===0));
  assert.ok(drums[1].some(note=>note.drum==='kick'&&note.step%4!==0));
  assert.ok(drums[2].length<drums[0].length);assert.ok(drums[2].filter(note=>note.drum==='snare').every(note=>note.step%16===8));
  assert.ok(drums[3].filter(note=>note.step>=48).length>drums[3].filter(note=>note.step<16).length*2);
  const keys=Array.from({length:4},(_,pattern)=>createNotes(track('keys',pattern)));
  assert.ok(keys[0].every(note=>note.duration===15));assert.equal(keys[1].length,32);assert.ok(keys[3].every(note=>note.step%4===2&&note.duration<2));
  for(let segment=1;segment<=5;segment++){
    const melody=createNotes(track('melody'),segment),response=createNotes(track('keys',2),segment);
    assert.ok(response.length<=8);
    response.forEach(answer=>assert.ok(melody.every(note=>answer.step>=note.step+note.duration||answer.step+answer.duration<=note.step),'keyboard answer overlaps the melody'));
  }
});

const parameter=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){}});
class TestAudio extends MusicAudio {
  constructor(){super();this.events=[];this.context={currentTime:0,resume:async()=>{},createGain:()=>({gain:parameter(),connect(){},disconnect(){}})};this.master={};}
  async init(){}
  playNote(note,part,bus,when){this.events.push({when,segment:this.bank.segment,role:part.role,pattern:part.pattern,note});}
  advance(seconds){this.context.currentTime=seconds;this.schedule();}
  async begin(){await this.start();clearInterval(this.timer);}
}

test('a selected accompaniment joins on the next bar and the shader callback waits for that audible boundary',async()=>{
  const audio=new TestAudio();let applied;
  try{
    audio.setArrangement([track('melody'),{...track('bass'),active:false}],1);
    await audio.begin();audio.advance(.61);
    const queued=audio.setArrangement([track('melody'),track('bass',2)],1,{onApplied:value=>{applied={...value,time:audio.context.currentTime};}});
    assert.equal(queued.queued,true);assert.equal(queued.at,2.03);assert.equal(audio.tracks[1].active,false);
    for(let time=.63;time<2;time+=.025)audio.advance(time);
    assert.equal(applied,undefined);assert.equal(audio.tracks[1].active,false);
    audio.advance(2.04);assert.equal(applied.tracks[1].pattern,2);assert.ok(applied.time>=queued.at);
    for(let time=2.06;time<2.4;time+=.025)audio.advance(time);
    const bass=audio.events.filter(event=>event.role==='bass');assert.ok(bass.length>0);assert.ok(bass.every(event=>event.when>=queued.at));
    assert.equal(bass[0].when,2.28);
  }finally{audio.stop();}
});

test('five snapshots schedule on one uninterrupted audio clock and complete at 40 seconds',async()=>{
  const audio=new TestAudio(),sections=[];let ended=0;
  try{
    const history=Array.from({length:5},(_,index)=>({segment:index+1,tracks:[track('melody'),track('drums',index%4),track('keys',index%4)]}));
    await audio.playWork(history,{onSegment:part=>sections.push({...part,time:audio.context.currentTime}),onEnded:()=>ended++});clearInterval(audio.timer);
    assert.equal(audio.currentTime,0);assert.equal(sections.length,0);
    for(let tick=1;tick<=4002;tick++)audio.advance(tick/100);
    assert.equal(audio.playing,true);assert.equal(ended,0);
    assert.deepEqual(sections.map(section=>section.segment),[1,2,3,4,5]);
    sections.forEach((section,index)=>{assert.ok(section.time>=.03+index*8-1e-9);assert.ok(section.time<=.04+index*8+1e-9);});
    history.forEach((part,index)=>{
      const actual=audio.events.filter(event=>event.segment===part.segment&&event.role==='melody');
      const expected=createNotes(part.tracks[0],part.segment);assert.equal(actual.length,expected.length);
      actual.forEach((event,noteIndex)=>assert.ok(Math.abs(event.when-(.03+index*8+expected[noteIndex].step*.125))<1e-8));
    });
    audio.advance(40.04);assert.equal(ended,1);assert.equal(audio.playing,false);assert.equal(audio.currentTime,0);assert.equal(audio.banks.size,0);
    audio.advance(41);assert.equal(ended,1);
  }finally{audio.stop();}
});

test('stop cancels queued changes and hidden-tab catch-up skips old onsets',async()=>{
  const audio=new TestAudio();let callbacks=0;
  try{
    audio.setArrangement([track('melody')],1);await audio.begin();
    audio.setArrangement([track('melody'),track('drums')],1,{onApplied:()=>callbacks++});audio.stop();audio.advance(10);assert.equal(callbacks,0);
    audio.offset=0;await audio.begin();const before=audio.events.length;audio.advance(19);
    assert.ok(audio.events.length-before<5,'returning to the tab must not schedule the last 19 seconds at once');
    assert.ok(audio.events.slice(before).every(event=>event.when>=19));
  }finally{audio.stop();}
});

test('shader displays exactly the current lane count and uses the same score as playback',()=>{
  const original={ResizeObserver:globalThis.ResizeObserver,requestAnimationFrame:globalThis.requestAnimationFrame,cancelAnimationFrame:globalThis.cancelAnimationFrame,devicePixelRatio:globalThis.devicePixelRatio};
  const uniforms=new Map();let texture,textureWidth;
  const gl=new Proxy({
    getShaderParameter:()=>true,getProgramParameter:()=>true,getUniformLocation:(_,name)=>name,
    texImage2D:(...args)=>{texture=args.at(-1);textureWidth=args[3];},uniform1f:(name,value)=>uniforms.set(name,value),
  },{get:(object,key)=>object[key]||(()=>({}))});
  globalThis.ResizeObserver=class{observe(){}disconnect(){}};globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};globalThis.devicePixelRatio=1;
  let shader;
  try{
    shader=new TrackShader({width:0,height:0,getContext:()=>gl,getBoundingClientRect:()=>({width:1200,height:320})});
    const initial=[track('melody'),track('drums'),track('bass')];
    shader.setTracks(initial);shader.render(100);assert.equal(uniforms.get('uRows'),3);assert.equal(shader.tracks.length,3);
    const firstTexture=texture.slice();shader.setSegment(4);shader.render(125);
    assert.equal(uniforms.get('uRows'),3);assert.notDeepEqual(texture,firstTexture);
    shader.setTracks([...initial,track('keys',3)]);shader.render(150);assert.equal(uniforms.get('uRows'),4);
    assert.equal(textureWidth,NOTE_COLUMNS);
    const encodedKindAt=step=>Math.round(texture[(3*NOTE_COLUMNS+step*NOTE_COLUMNS/64)*4+2]/255*7);
    assert.equal(encodedKindAt(2),3,'short chords must reach the GPU as stacked notes');
    const keysNotes=createNotes(track('keys',3),4);
    for(let column=0;column<NOTE_COLUMNS;column++){
      const step=column*64/NOTE_COLUMNS;
      const hasNote=keysNotes.some(note=>step>=note.step&&step<note.step+note.duration);
      assert.equal(texture[(3*NOTE_COLUMNS+column)*4+3]>0,hasNote);
    }
    shader.setTracks([...initial,track('keys',1)]);assert.equal(encodedKindAt(0),4,'arpeggios must reach the GPU as single notes');
  }finally{
    shader?.destroy();Object.entries(original).forEach(([key,value])=>{if(value===undefined)delete globalThis[key];else globalThis[key]=value;});
  }
});
