import { createNotes, LOOP_SECONDS, STEP_SECONDS, BAR_STEPS, STEPS_PER_SEGMENT, normalizeSegment } from './score.js';
export { createNotes, LOOP_SECONDS, STEP_SECONDS } from './score.js';

const cloneTracks = tracks => tracks.map(track=>({...track,effects:[...(track.effects||[])],...(Array.isArray(track.noteEvents)?{noteEvents:track.noteEvents.map(note=>({...note}))}:{})}));
const safeCall = (callback, value) => { try { callback?.(value); } catch(error) { console.error('Audio callback failed',error); } };

// One sample clock drives both normal loops and the entire five-part work.
// A bank caches its score and effects; notes are never regenerated per tick.
export class MusicAudio {
  constructor() {
    this.context=null;this.tracks=[{role:'melody',active:true,effects:[]}];this.segment=1;
    this.volume=.55;this.offset=0;this._playing=false;this.voices=new Set();this.banks=new Set();
    this.notifications=[];this.transportVersion=0;this.timer=null;this.pendingArrangement=null;this.work=null;
    this.studioEffects={delay:false,reverb:false};this.studioBuses=new Map();this.analyser=null;this.levelData=null;
  }
  get playing(){return this._playing;}
  get pending(){return Boolean(this.pendingArrangement);}
  get currentTime(){return this._playing ? Math.max(0,this.context.currentTime-this.origin)%LOOP_SECONDS : this.offset;}
  get workPlaying(){return Boolean(this.work)&&this._playing;}

  async init(){
    if(this.context)return;
    const AudioContextClass=globalThis.AudioContext||globalThis.webkitAudioContext;
    if(!AudioContextClass)throw new Error('当前浏览器不支持 Web Audio。');
    this.context=new AudioContextClass();const context=this.context;
    this.master=context.createGain();this.master.gain.value=this.volume*.45;
    this.limiter=context.createDynamicsCompressor();this.limiter.threshold.value=-12;this.limiter.knee.value=12;this.limiter.ratio.value=5;
    this.master.connect(this.limiter);
    if(typeof context.createAnalyser==='function'){
      this.analyser=context.createAnalyser();this.analyser.fftSize=256;this.analyser.smoothingTimeConstant=.65;
      this.levelData=new Float32Array(this.analyser.fftSize);
      this.limiter.connect(this.analyser);this.analyser.connect(context.destination);
    }else this.limiter.connect(context.destination);
    this.noise=context.createBuffer(1,context.sampleRate,context.sampleRate);
    const noise=this.noise.getChannelData(0);let seed=8726;
    for(let i=0;i<noise.length;i++){seed=(seed*1664525+1013904223)>>>0;noise[i]=seed/2147483648-1;}
    this.impulse=context.createBuffer(2,Math.floor(context.sampleRate*1.6),context.sampleRate);
    for(let channel=0;channel<2;channel++){
      const data=this.impulse.getChannelData(channel);
      for(let i=0;i<data.length;i++)data[i]=noise[(i+channel*7919)%noise.length]*Math.pow(1-i/data.length,2.6)*.5;
    }
  }

  // These monitor effects are post-volume parallel sends, separate from the
  // arrangement's track effects and scoring. Neither return feeds the master.
  createStudioBus(id){
    if(this.studioBuses.has(id))return this.studioBuses.get(id);
    const context=this.context;
    if(!context||!this.limiter||!this.master)return null;
    if(id==='delay'&&typeof context.createDelay!=='function')return null;
    if(id==='reverb'&&typeof context.createConvolver!=='function')return null;
    const send=context.createGain(),wet=context.createGain(),nodes=[send,wet];
    send.gain.value=0;wet.gain.value=0;
    if(id==='delay'){
      const delay=context.createDelay(2),feedback=context.createGain();
      delay.delayTime.value=.375;feedback.gain.value=.28;
      send.connect(delay);delay.connect(feedback);feedback.connect(delay);delay.connect(wet);
      nodes.push(delay,feedback);
    }else{
      const convolver=context.createConvolver();convolver.buffer=this.impulse;
      send.connect(convolver);convolver.connect(wet);nodes.push(convolver);
    }
    this.master.connect(send);wet.connect(this.limiter);
    const bus={send,wet,nodes,level:id==='delay'?.22:.2};this.studioBuses.set(id,bus);return bus;
  }
  syncStudioEffects(){
    if(!this._playing||!this.context)return;
    for(const [id,enabled] of Object.entries(this.studioEffects)){
      const bus=this.studioBuses.get(id)||(enabled?this.createStudioBus(id):null);
      if(!bus)continue;
      const now=this.context.currentTime;
      for(const [param,value] of [[bus.send.gain,enabled?1:0],[bus.wet.gain,enabled?bus.level:0]]){
        param.cancelScheduledValues?.(now);param.setTargetAtTime(value,now,.035);
      }
    }
  }
  setStudioEffect(id,enabled){
    if(!Object.hasOwn(this.studioEffects,id))return false;
    this.studioEffects[id]=Boolean(enabled);this.syncStudioEffects();return true;
  }
  disposeStudioEffects(){
    const now=this.context?.currentTime||0;
    for(const bus of this.studioBuses.values()){
      for(const param of [bus.send.gain,bus.wet.gain]){param.cancelScheduledValues?.(now);param.setValueAtTime(0,now);}
      try{this.master.disconnect(bus.send);}catch{}
      bus.nodes.forEach(node=>{try{node.disconnect();}catch{}});
    }
    this.studioBuses.clear();
  }
  getOutputLevel(){
    if(!this._playing||!this.analyser||this.context?.state==='suspended')return 0;
    if(typeof this.analyser.getFloatTimeDomainData==='function'){
      this.analyser.getFloatTimeDomainData(this.levelData);
    }else if(typeof this.analyser.getByteTimeDomainData==='function'){
      this.byteLevelData ||= new Uint8Array(this.analyser.fftSize);
      this.analyser.getByteTimeDomainData(this.byteLevelData);
      for(let i=0;i<this.levelData.length;i++)this.levelData[i]=(this.byteLevelData[i]-128)/128;
    }else return 0;
    let squareSum=0;
    for(const sample of this.levelData)if(Number.isFinite(sample))squareSum+=sample*sample;
    return Math.min(1,Math.sqrt(squareSum/this.levelData.length));
  }

  createBank(tracks,segment,when=this.context.currentTime){
    const context=this.context,output=context.createGain();output.gain.setValueAtTime(1,when);output.connect(this.master);
    const bank={tracks:cloneTracks(tracks),segment,output,nodes:[output],lfos:[],bins:Array.from({length:STEPS_PER_SEGMENT},()=>[]),buses:[]};
    bank.tracks.forEach((track,index)=>{
      const input=context.createGain();input.gain.value=track.active===false?0:1;bank.nodes.push(input);bank.buses.push(input);let tail=input;
      const serial=node=>{tail.connect(node);tail=node;bank.nodes.push(node);};
      const effects=(track.effects||[]).map(effect=>typeof effect==='string'?effect:effect.id);
      for(const effect of effects){
        if(['filter','滤波'].includes(effect)){const node=context.createBiquadFilter();node.type='lowpass';node.frequency.value=1600;node.Q.value=1.4;serial(node);}
        if(['distortion','失真','saturation'].includes(effect)){
          const node=context.createWaveShaper(),curve=new Float32Array(512);for(let i=0;i<curve.length;i++){const x=i*2/(curve.length-1)-1;curve[i]=Math.tanh(x*2.2)/2.2;}node.curve=curve;node.oversample='2x';serial(node);
        }
        if(['compressor','压缩'].includes(effect)){const node=context.createDynamicsCompressor();node.threshold.value=-24;node.ratio.value=4;serial(node);}
        if(['sparkle','明亮'].includes(effect)){const node=context.createBiquadFilter();node.type='highshelf';node.frequency.value=2100;node.gain.value=5;serial(node);}
        if(['chorus','合唱'].includes(effect)){
          const delay=context.createDelay(.1),depth=context.createGain(),lfo=context.createOscillator();delay.delayTime.value=.018;depth.gain.value=.004;lfo.frequency.value=.7;lfo.connect(depth);depth.connect(delay.delayTime);lfo.start(when);bank.nodes.push(depth);bank.lfos.push(lfo);serial(delay);
        }
      }
      tail.connect(output);
      if(effects.some(effect=>['delay','echo','延迟','回声'].includes(effect))){
        const delay=context.createDelay(2),feedback=context.createGain(),wet=context.createGain();delay.delayTime.value=.375;feedback.gain.value=.28;wet.gain.value=.3;tail.connect(delay);delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(output);bank.nodes.push(delay,feedback,wet);
      }
      if(effects.some(effect=>['reverb','混响'].includes(effect))){
        const reverb=context.createConvolver(),wet=context.createGain();reverb.buffer=this.impulse;wet.gain.value=.25;tail.connect(reverb);reverb.connect(wet);wet.connect(output);bank.nodes.push(reverb,wet);
      }
      const notes=track.active===false?[]:Array.isArray(track.noteEvents)?track.noteEvents:createNotes(track,segment);
      notes.forEach(note=>{
        if(Number.isInteger(note.step)&&note.step>=0&&note.step<STEPS_PER_SEGMENT&&Number.isFinite(note.duration)&&note.duration>0&&Number.isFinite(note.pitch)&&Number.isFinite(note.velocity))bank.bins[note.step].push({note,track,index});
      });
    });
    this.banks.add(bank);return bank;
  }
  disposeBank(bank){
    if(!bank)return;
    bank.lfos.forEach(node=>{try{node.stop();node.disconnect();}catch{}});
    bank.nodes.forEach(node=>{try{node.disconnect();}catch{}});this.banks.delete(bank);
  }
  switchBank(tracks,segment,when,callback){
    const previous=this.bank;this.bank=this.createBank(tracks,segment,when);
    if(previous){previous.output.gain.setValueAtTime(1,when);previous.output.gain.linearRampToValueAtTime(0,when+.035);previous.disposeAt=when+.2;}
    this.notifications.push({when,apply:()=>{this.tracks=cloneTracks(tracks);this.segment=segment;safeCall(callback,{tracks:cloneTracks(tracks),segment});}});
  }
  setArrangement(tracks,segment=this.segment,{quantize=true,onApplied}={}){
    const arrangement={tracks:cloneTracks(tracks),segment:normalizeSegment(segment),onApplied};
    if(this._playing && !this.work && quantize){
      const step=Math.max(this.nextStep,Math.floor(Math.max(0,this.context.currentTime-this.origin)/STEP_SECONDS)+1);
      arrangement.atStep=Math.ceil(step/BAR_STEPS)*BAR_STEPS;
      this.pendingArrangement=arrangement;
      return {queued:true,at:this.origin+arrangement.atStep*STEP_SECONDS};
    }
    this.pendingArrangement=null;
    if(this.work)this.stop();
    this.notifications=[];
    this.tracks=arrangement.tracks;this.segment=arrangement.segment;
    if(this._playing){
      this.stopVoices();this.banks.forEach(bank=>this.disposeBank(bank));
      this.bank=this.createBank(this.tracks,this.segment);
      this.nextStep=Math.ceil(Math.max(0,this.context.currentTime-this.origin)/STEP_SECONDS);
    }
    safeCall(onApplied,{tracks:cloneTracks(this.tracks),segment:this.segment});return {queued:false};
  }
  setTracks(tracks){return this.setArrangement(tracks,this.segment,{quantize:false});}
  setSegment(segment){return this.setArrangement(this.tracks,segment,{quantize:false});}
  setVolume(value){this.volume=Math.max(0,Math.min(1,Number(value)||0));if(this.context)this.master.gain.setTargetAtTime(this.volume*.45,this.context.currentTime,.03);}
  resetPosition(seconds=0){const resume=this.playing;this.stop();this.offset=Math.max(0,Number(seconds)||0)%LOOP_SECONDS;if(resume)return this.start();}
  async restart(){this.stop();this.offset=0;return this.start();}
  async start(){
    if(this._playing)return;
    const version=++this.transportVersion;await this.init();await this.context.resume();if(version!==this.transportVersion)return;
    this.origin=this.context.currentTime-this.offset+.03;this.nextStep=Math.ceil(this.offset/STEP_SECONDS);
    this.bank=this.createBank(this.tracks,this.segment,this.context.currentTime);this._playing=true;this.syncStudioEffects();
    this.schedule();this.timer=setInterval(()=>this.schedule(),25);
  }
  async playWork(history,{onSegment,onEnded}={}){
    if(!Array.isArray(history)||!history.length)throw new Error('尚无可回放的音乐段落。');
    const parts=history.map((part,index)=>({tracks:cloneTracks(part.tracks||part.snapshot?.tracks||[]),segment:normalizeSegment(part.segment||index+1)}));
    if(parts.some(part=>!part.tracks.length))throw new Error('回放段落缺少轨道。');
    this.stop();const version=++this.transportVersion;await this.init();await this.context.resume();if(version!==this.transportVersion)return;
    this.work={parts,index:-1,onSegment,onEnded,totalSteps:parts.length*STEPS_PER_SEGMENT};
    this.origin=this.context.currentTime+.03;this.nextStep=0;this.offset=0;this._playing=true;this.syncStudioEffects();
    this.schedule();this.timer=setInterval(()=>this.schedule(),25);
  }
  stop(){
    this.transportVersion++;if(this._playing)this.offset=this.currentTime;
    this._playing=false;clearInterval(this.timer);this.timer=null;this.pendingArrangement=null;this.notifications=[];this.work=null;
    this.stopVoices();this.banks.forEach(bank=>this.disposeBank(bank));this.bank=null;this.disposeStudioEffects();
  }
  stopVoices(){this.voices.forEach(voice=>{try{voice.source.stop();}catch{}voice.nodes.forEach(node=>{try{node.disconnect();}catch{}});});this.voices.clear();}
  schedule(){
    if(!this._playing)return;
    const now=this.context.currentTime;
    // Suspended tabs skip expired onsets instead of bursting all of them.
    const elapsedStep=Math.floor(Math.max(0,now-this.origin)/STEP_SECONDS);
    if(this.nextStep<elapsedStep-1)this.nextStep=elapsedStep;
    while(this.origin+this.nextStep*STEP_SECONDS<now+.12){
      if(this.work&&this.nextStep>=this.work.totalSteps)break;
      const when=this.origin+this.nextStep*STEP_SECONDS;
      if(this.work){
        const index=Math.floor(this.nextStep/STEPS_PER_SEGMENT);
        if(index!==this.work.index){
          this.work.index=index;const part=this.work.parts[index],callback=this.work.onSegment;
          this.switchBank(part.tracks,part.segment,Math.max(now,when),value=>safeCall(callback,{...value,index}));
        }
      }else if(this.pendingArrangement&&this.nextStep>=this.pendingArrangement.atStep){
        const pending=this.pendingArrangement;this.pendingArrangement=null;
        this.switchBank(pending.tracks,pending.segment,Math.max(now,when),pending.onApplied);
      }
      if(when>=now-.03){
        this.bank?.bins[this.nextStep%STEPS_PER_SEGMENT].forEach(({note,track,index})=>this.playNote(note,track,this.bank.buses[index],Math.max(now,when)));
      }
      this.nextStep++;
    }
    const due=this.notifications.filter(event=>event.when<=now);
    this.notifications=this.notifications.filter(event=>event.when>now);
    due.forEach(event=>event.apply());
    this.banks.forEach(bank=>{if(bank.disposeAt<=now)this.disposeBank(bank);});
    if(this.work&&now>=this.origin+this.work.totalSteps*STEP_SECONDS){const callback=this.work.onEnded;this.stop();this.offset=0;safeCall(callback);}
  }
  playNote(note,track,bus,when){
    const context=this.context,duration=note.duration*STEP_SECONDS;
    const envelope=context.createGain(),filter=context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=track.role==='bass'?1600:5000;
    let source;
    if(note.drum==='hat'||note.drum==='snare'){
      source=context.createBufferSource();source.buffer=this.noise;
      filter.type='highpass';filter.frequency.value=note.drum==='hat'?6500:1200;
    }else{
      source=context.createOscillator();source.type=track.role==='bass'||note.drum?'sine':'triangle';
      source.frequency.setValueAtTime(440*2**((note.pitch-69)/12),when);
      if(note.drum==='kick'){source.frequency.setValueAtTime(145,when);source.frequency.exponentialRampToValueAtTime(39,when+.14);}
      if(note.drum==='tom'){source.frequency.setValueAtTime(150,when);source.frequency.exponentialRampToValueAtTime(75,when+.1);}
    }
    const peak=Math.max(.001,note.velocity*(track.role==='bass'?.5:track.role==='melody'?.36:.27));
    envelope.gain.setValueAtTime(.0001,when);envelope.gain.exponentialRampToValueAtTime(peak,when+.008);
    if(track.role==='keys'&&track.pattern===0){envelope.gain.setTargetAtTime(peak*.5,when+.09,.12);envelope.gain.setValueAtTime(peak*.5,when+Math.max(.1,duration-.1));}
    envelope.gain.exponentialRampToValueAtTime(.0001,when+duration+.06);
    source.connect(filter);filter.connect(envelope);envelope.connect(bus);
    const voice={source,nodes:[source,filter,envelope]};this.voices.add(voice);
    source.onended=()=>{voice.nodes.forEach(node=>{try{node.disconnect();}catch{}});this.voices.delete(voice);};
    source.start(when);source.stop(when+duration+.08);
  }
  destroy(){this.stop();if(this.context){this.master.disconnect();this.limiter.disconnect();this.analyser?.disconnect();void this.context.close();this.context=null;this.analyser=null;this.levelData=null;this.byteLevelData=null;}}
}
