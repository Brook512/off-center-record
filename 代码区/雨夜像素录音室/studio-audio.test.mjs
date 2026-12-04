import test from 'node:test';
import assert from 'node:assert/strict';
import { MusicAudio } from './dist/audio.js';

class Parameter {
  constructor(){this.value=0;this.events=[];}
  setValueAtTime(value,time){this.value=value;this.events.push(['value',value,time]);}
  setTargetAtTime(value,time,constant){this.value=value;this.events.push(['target',value,time,constant]);}
  cancelScheduledValues(time){this.events.push(['cancel',time]);}
  linearRampToValueAtTime(value,time){this.value=value;this.events.push(['ramp',value,time]);}
}
class Node {
  constructor(kind){this.kind=kind;this.connections=new Set();for(const key of ['gain','delayTime','threshold','knee','ratio'])this[key]=new Parameter();}
  connect(node){this.connections.add(node);return node;}
  disconnect(node){if(node)this.connections.delete(node);else this.connections.clear();}
}
class AudioContextMock {
  constructor(){this.currentTime=0;this.sampleRate=64;this.state='running';this.destination=new Node('destination');}
  createGain(){return new Node('gain');}
  createDynamicsCompressor(){return new Node('limiter');}
  createDelay(){return new Node('delay');}
  createConvolver(){return new Node('convolver');}
  createBuffer(channels,length){const data=Array.from({length:channels},()=>new Float32Array(length));return {getChannelData:index=>data[index]};}
  createAnalyser(){const node=new Node('analyser');node.fftSize=256;node.amplitude=0;node.getFloatTimeDomainData=data=>data.fill(node.amplitude);return node;}
  async resume(){this.state='running';}
  async close(){this.state='closed';}
}
class AudioForTest extends MusicAudio {
  constructor(){super();this.events=[];}
  playNote(note,track,bus,when){this.events.push({note,track,when});}
}
async function withAudio(run,Context=AudioContextMock){
  const previous=globalThis.AudioContext;globalThis.AudioContext=Context;const audio=new AudioForTest();
  try{await run(audio);}finally{audio.destroy();if(previous===undefined)delete globalThis.AudioContext;else globalThis.AudioContext=previous;}
}
const phrase={role:'keys',active:true,pattern:0,effects:[],noteEvents:[{step:0,duration:4,pitch:67,velocity:.7}]};

test('output meter measures post-limiter RMS and returns zero for silent or paused transport',()=>withAudio(async audio=>{
  await audio.init();
  assert.ok(audio.limiter.connections.has(audio.analyser));
  assert.ok(audio.analyser.connections.has(audio.context.destination));
  assert.equal(audio.getOutputLevel(),0);
  audio.setTracks([phrase]);await audio.start();clearInterval(audio.timer);
  audio.analyser.amplitude=.25;assert.equal(audio.getOutputLevel(),.25);
  audio.analyser.amplitude=0;assert.equal(audio.getOutputLevel(),0);
  audio.analyser.amplitude=.25;audio.context.state='suspended';assert.equal(audio.getOutputLevel(),0);
  audio.context.state='running';audio.stop();assert.equal(audio.getOutputLevel(),0);
}));

test('monitor effects use independent bounded wet branches, smooth toggles and stop removes all tails',()=>withAudio(async audio=>{
  const before=JSON.stringify(audio.tracks);
  assert.deepEqual(audio.studioEffects,{delay:false,reverb:false});
  assert.equal(audio.setStudioEffect('unknown',true),false);
  audio.setStudioEffect('delay',true);audio.setStudioEffect('reverb',true);
  assert.equal(audio.studioBuses.size,0);
  await audio.start();clearInterval(audio.timer);
  assert.equal(JSON.stringify(audio.tracks),before);
  assert.equal(audio.studioBuses.size,2);
  const delay=audio.studioBuses.get('delay'),reverb=audio.studioBuses.get('reverb');
  assert.ok(audio.master.connections.has(delay.send));
  assert.ok(delay.wet.connections.has(audio.limiter));
  assert.ok(reverb.wet.connections.has(audio.limiter));
  assert.ok(reverb.nodes.some(node=>node.kind==='convolver'&&node.buffer===audio.impulse));
  const feedback=delay.nodes.find(node=>node.kind==='gain'&&node!==delay.send&&node!==delay.wet);
  assert.ok(feedback.gain.value>0&&feedback.gain.value<.5);
  audio.setStudioEffect('delay',false);
  assert.deepEqual(delay.wet.gain.events.at(-1),['target',0,0,.035]);
  assert.deepEqual(delay.send.gain.events.at(-1),['target',0,0,.035]);
  audio.stop();
  assert.equal(delay.wet.gain.value,0);assert.equal(reverb.wet.gain.value,0);
  assert.ok([...delay.nodes,...reverb.nodes].every(node=>node.connections.size===0));
  assert.ok(audio.master.connections.has(audio.limiter));
  assert.equal(audio.master.connections.size,1);assert.equal(audio.studioBuses.size,0);
  assert.deepEqual(audio.studioEffects,{delay:false,reverb:true});
  await audio.start();clearInterval(audio.timer);
  assert.equal(audio.studioBuses.has('delay'),false);
  assert.ok(audio.studioBuses.get('reverb')!==reverb);
}));

test('explicit noteEvents override score generation including empty arrays, and snapshot mutation cannot change a bank',()=>withAudio(async audio=>{
  const input={...phrase,noteEvents:phrase.noteEvents.map(note=>({...note}))};
  audio.setTracks([input,{...input,noteEvents:[]},{...input,active:false}]);
  input.noteEvents[0].pitch=99;
  await audio.start();clearInterval(audio.timer);
  assert.equal(audio.bank.bins.flat().length,1);
  assert.equal(audio.bank.bins[0][0].note.pitch,67);
  assert.equal(audio.events.length,1);assert.equal(audio.events[0].note.pitch,67);
  assert.equal(audio.events[0].track.role,'keys');
}));

test('audio contexts without an analyser remain compatible and report zero',()=>withAudio(async audio=>{
  audio.setTracks([phrase]);await audio.start();clearInterval(audio.timer);
  assert.equal(audio.analyser,null);assert.equal(audio.getOutputLevel(),0);
  assert.ok(audio.limiter.connections.has(audio.context.destination));
},class extends AudioContextMock {constructor(){super();this.createAnalyser=undefined;}}));

