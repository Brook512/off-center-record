import { createNotes, LOOP_SECONDS } from './score.js';
import { INSTRUMENTS } from './content.js';

export const NOTE_COLUMNS = 256;
export const MAX_TRACKS = 7;
const STEPS = 64;
const TRACK_COLORS = Object.freeze({ melody: '#ce98e4', guitar: '#97e4ae', chords: '#97e4ae',
  synth: '#66c6ef', percussion: '#f58a7e', ...Object.fromEntries(INSTRUMENTS.map(item => [item.id, item.color])) });

function colorComponents(track) {
  const fallback = TRACK_COLORS[track.instrument] || TRACK_COLORS[track.role] || '#b7a1ed';
  let hex = /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(track.color) ? track.color : fallback;
  if (hex.length === 4) hex = '#' + [...hex.slice(1)].map(char => char + char).join('');
  return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255);
}

// Pure encoding allows meaningful validation without a DOM or a WebGL context.
// A quarter-sixteenth-note texture cell preserves short shaker/tom hits while
// held notes stay continuous; only actual onsets get a small visual gap.
export function buildTrackTexture(tracks, segment = 1) {
  const visibleTracks = tracks.slice(0, MAX_TRACKS);
  const pixels = new Uint8Array(NOTE_COLUMNS * MAX_TRACKS * 4);
  const trackMeta = new Float32Array(MAX_TRACKS * 4);
  const kinds = { melody: 0, drums: 1, percussion: 1, bass: 2, chords: 3, keys: 4, synth: 5 };
  visibleTracks.forEach((track, row) => {
    const active = track.active !== false;
    trackMeta.set([...colorComponents(track), active ? 1 : 0], row * 4);
    if (!active) return;
    const kind = track.instrument === 'guitar' ? 4 : track.role === 'keys' && [0, 3].includes(track.pattern ?? 0) ? 3 : (kinds[track.role] ?? 4);
    const notes = (Array.isArray(track.noteEvents) ? track.noteEvents : createNotes(track, segment))
      .filter(note => Number.isFinite(note.step) && Number.isFinite(note.duration) && note.duration > 0
        && Number.isFinite(note.pitch) && note.step < STEPS && note.step + note.duration > 0);
    const draw = (note, echo = false) => {
      const start = Math.max(0, Math.floor(note.step * NOTE_COLUMNS / STEPS));
      const end = Math.min(NOTE_COLUMNS, Math.ceil((note.step + note.duration) * NOTE_COLUMNS / STEPS));
      const base = track.role === 'melody' ? 60 : track.role === 'bass' ? 24 : 48;
      const range = track.role === 'melody' ? 24 : 36;
      const pitch = Math.round(Math.max(0, Math.min(1, (note.pitch - base) / range)) * 255);
      for (let column = start; column < end; column++) {
        const offset = (row * NOTE_COLUMNS + column) * 4;
        if (echo && pixels[offset + 3] > 0) continue;
        pixels[offset] = pitch;
        pixels[offset + 1] = column === start ? 255 : 0;
        pixels[offset + 2] = Math.round(kind / 7 * 255);
        pixels[offset + 3] = echo ? 75 : 255;
      }
    };
    notes.forEach(note => draw(note));
    if ((track.effects || []).some(effect => ['delay', 'echo', '延迟', '回声'].includes(typeof effect === 'string' ? effect : effect.id))) {
      notes.forEach(note => draw({ ...note, step: note.step + 3 }, true));
    }
  });
  return { pixels, trackMeta, rowCount: Math.max(1, visibleTracks.length), width: NOTE_COLUMNS, height: MAX_TRACKS };
}

const vertexSource = `attribute vec2 aPosition; varying vec2 vUv; void main(){vUv=(aPosition+1.0)*0.5;gl_Position=vec4(aPosition,0.,1.);}`;
const fragmentSource = `
precision highp float;
varying vec2 vUv;
uniform vec2 uResolution;
uniform float uTime;
uniform float uPlayhead;
uniform float uPlaying;
uniform float uSelected;
uniform float uRows;
uniform sampler2D uNotes;
// RGB is the instrument color, A is connection state. Packing avoids spending
// multiple uniform vectors per row on minimum-budget WebGL 1 devices.
uniform vec4 uTrack[7];
uniform vec4 uResponseA;
uniform vec4 uResponseB;
float band(float value,float center,float width){return 1.-step(width,abs(value-center));}
void main(){
 vec2 uv=vec2(vUv.x,1.-vUv.y);
 vec2 px=floor(uv*uResolution/2.)*2.;
 uv=px/uResolution;
 float row=floor(uv.y*uRows);
 float ry=fract(uv.y*uRows);
 float active=0.;vec3 tint=vec3(.55,.5,.6);
 float response=0.;
 if(row<.5)response=uResponseA.x;else if(row<1.5)response=uResponseA.y;else if(row<2.5)response=uResponseA.z;else if(row<3.5)response=uResponseA.w;else if(row<4.5)response=uResponseB.x;else if(row<5.5)response=uResponseB.y;else response=uResponseB.z;
 for(int i=0;i<7;i++){if(abs(float(i)-row)<.1){active=uTrack[i].a;tint=uTrack[i].rgb;}}
 vec3 color=mix(vec3(.105,.122,.205),vec3(.112,.131,.216),mod(row,2.));
 float grain=fract(sin(dot(floor(px),vec2(12.9898,78.233)))*43758.5453);
 color+=(grain-.5)*.035;
 if(abs(row-uSelected)<.1)color+=tint*.025;
 float gridX=mod(px.x,uResolution.x/64.);
 float beatX=mod(px.x,uResolution.x/16.);
 float barX=mod(px.x,uResolution.x/4.);
 color+=vec3(.014,.016,.025)*(1.-step(1.5,gridX));
 color+=vec3(.08,.065,.08)*(1.-step(1.5,beatX));
 color+=vec3(.13,.11,.12)*(1.-step(2.,barX));
 color+=vec3(.18,.14,.16)*step(.985,ry);
 color+=vec3(.018)*band(ry,.5,.007);
 float cell=min(255.,floor(uv.x*256.));
 vec4 data=texture2D(uNotes,vec2((cell+.5)/256.,(row+.5)/7.));
 float kind=floor(data.b*7.+.5);
 float pitchY=.72-data.r*.44;
 float note=band(ry,pitchY,.048);
 if(kind>2.5&&kind<3.5) note=max(note,max(band(ry,pitchY-.13,.028),band(ry,pitchY+.13,.028)));
 if(kind>.5&&kind<1.5) note=band(ry,.57,.085);
 float gap=step(min(.6,256./uResolution.x),fract(uv.x*256.));
 if(data.g<.1)gap=1.;
 note*=data.a*gap*active;
 float ghost=step(.01,data.a)*(1.-step(.7,data.a));
 float distanceToNote=abs(ry-pitchY);
 float glow=exp(-distanceToNote*30.)*data.a*active*.035;
 float head=abs(uv.x-uPlayhead);
 float flash=exp(-head*90.)*uPlaying*uResponseB.w;
 color+=tint*glow;
 color=mix(color,tint*(.96+flash*.24+response*.12)+(grain-.5)*.03,note);
 color+=tint*exp(-head*80.)*.07*active*uPlaying*uResponseB.w;
 if(active<.5){
   float dashed=step(.52,fract(uv.x*40.));
   color+=vec3(.045,.048,.07)*band(ry,.5,.006)*dashed;
 }
 float line=1.-step(1.1/uResolution.x,head);
 color+=vec3(.91,1.,.64)*(line*.85+exp(-head*300.)*.16);
 float marker=(1.-step(.025,uv.y))*step(head,(.025-uv.y)*.4);
 color=mix(color,vec3(.95,1.,.72),marker);
 gl_FragColor=vec4(color,1.);
}`;

export class TrackShader {
  constructor(canvas) {
    this.canvas = canvas; this.gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!this.gl) throw new Error('当前浏览器未启用 WebGL，无法绘制乐曲轨道。请开启硬件加速。');
    const gl = this.gl;
    const compile = (type, source) => { const shader=gl.createShader(type); gl.shaderSource(shader,source); gl.compileShader(shader); if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader)); return shader; };
    const vertex = compile(gl.VERTEX_SHADER, vertexSource), fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    this.program=gl.createProgram();gl.attachShader(this.program,vertex);gl.attachShader(this.program,fragment);gl.linkProgram(this.program);
    if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(this.program));
    gl.deleteShader(vertex); gl.deleteShader(fragment); gl.useProgram(this.program);
    this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const attribute=gl.getAttribLocation(this.program,'aPosition');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
    this.locations=Object.fromEntries(['uResolution','uTime','uPlayhead','uPlaying','uSelected','uRows','uNotes','uResponseA','uResponseB'].map(name=>[name,gl.getUniformLocation(this.program,name)]));
    this.locations.uTrack=gl.getUniformLocation(this.program,'uTrack[0]');
    this.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    this.playing=false;this.selected=-1;this.time=0;this.lastFrame=performance.now();this.segment=1;this.active=true;this.responseUntil=new Float64Array(7);this.response=new Float32Array(8);this.reducedMotion=false;
    this.setTracks(Array.from({length:3},(_,i)=>({active:i===0,role:i===0?'melody':'keys',effects:[]})));
    this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(canvas);this.resize();
    this.requestDraw();
  }
  requestDraw(){if(!this.destroyed&&this.active&&!this.frame)this.frame=requestAnimationFrame(timestamp=>this.render(timestamp));}
  resize(){const rect=this.canvas.getBoundingClientRect();const dpr=Math.min(devicePixelRatio||1,2);const width=Math.max(2,Math.round(rect.width*dpr)),height=Math.max(2,Math.round(rect.height*dpr));if(this.canvas.width!==width||this.canvas.height!==height){this.canvas.width=width;this.canvas.height=height;this.gl.viewport(0,0,width,height);this.requestDraw();}}
  setTracks(tracks){
    this.tracks=tracks.slice(0,MAX_TRACKS).map(track=>({...track,effects:[...(track.effects||[])],
      ...(Array.isArray(track.noteEvents)?{noteEvents:track.noteEvents.map(note=>({...note}))}:{})}));
    const encoded=buildTrackTexture(this.tracks,this.segment);
    this.rowCount=encoded.rowCount;this.trackMeta=encoded.trackMeta;
    const gl=this.gl;gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,encoded.width,encoded.height,0,gl.RGBA,gl.UNSIGNED_BYTE,encoded.pixels);
    this.requestDraw();
  }
  setPlaying(playing){if(this.playing!==Boolean(playing)){this.playing=Boolean(playing);this.requestDraw();}}
  setSelected(index){if(this.selected!==Number(index)){this.selected=Number(index);this.requestDraw();}}
  setTime(seconds){const time=Math.max(0,Number(seconds)||0)%LOOP_SECONDS;this.externalUntil=performance.now()+100;if(time!==this.time){this.time=time;this.requestDraw();}}
  setFeedback(rows){if(this.reducedMotion)return;const until=performance.now()+180;for(const row of rows)if(row>=0&&row<7)this.responseUntil[row]=until;this.requestDraw();}
  setReducedMotion(value){if(this.reducedMotion!==!!value){this.reducedMotion=!!value;this.responseUntil.fill(0);this.requestDraw();}}
  setActive(value){this.active=!!value;if(!this.active){cancelAnimationFrame(this.frame);this.frame=null;this.responseUntil.fill(0);}else{this.lastFrame=performance.now();this.requestDraw();}}
  setSegment(segment){this.segment=Number(segment)||1;this.setTracks(this.tracks);}
  render(timestamp){
    this.frame=null;if(this.destroyed||!this.active)return;const delta=Math.min(.1,(timestamp-this.lastFrame)/1000);this.lastFrame=timestamp;
    if(this.playing&&(!this.externalUntil||timestamp>this.externalUntil))this.time=(this.time+delta)%LOOP_SECONDS;
    for(let i=0;i<7;i++)this.response[i]=this.reducedMotion?0:Math.max(0,Math.min(1,(this.responseUntil[i]-timestamp)/180));this.response[7]=this.reducedMotion?0:1;
    const gl=this.gl,loc=this.locations;gl.useProgram(this.program);gl.uniform2f(loc.uResolution,this.canvas.width,this.canvas.height);gl.uniform1f(loc.uTime,timestamp/1000);gl.uniform1f(loc.uPlayhead,this.time/LOOP_SECONDS);gl.uniform1f(loc.uPlaying,this.playing?1:0);gl.uniform1f(loc.uSelected,this.selected);gl.uniform1f(loc.uRows,this.rowCount);gl.uniform4fv(loc.uTrack,this.trackMeta);gl.uniform4fv(loc.uResponseA,this.response.subarray(0,4));gl.uniform4fv(loc.uResponseB,this.response.subarray(4,8));gl.uniform1i(loc.uNotes,0);gl.drawArrays(gl.TRIANGLES,0,6);
    if(this.playing||this.responseUntil.some(until=>until>timestamp))this.requestDraw();
  }
  destroy(){this.destroyed=true;cancelAnimationFrame(this.frame);this.observer.disconnect();const gl=this.gl;gl.deleteTexture(this.texture);gl.deleteBuffer(this.buffer);gl.deleteProgram(this.program);}
}
