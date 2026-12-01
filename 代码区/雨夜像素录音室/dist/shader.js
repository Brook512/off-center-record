import { createNotes, LOOP_SECONDS } from './audio.js';

const vertexSource = `attribute vec2 aPosition; varying vec2 vUv; void main(){vUv=(aPosition+1.0)*0.5;gl_Position=vec4(aPosition,0.,1.);}`;
const fragmentSource = `
precision highp float;
varying vec2 vUv;
uniform vec2 uResolution;
uniform float uTime;
uniform float uPlayhead;
uniform float uPlaying;
uniform float uSelected;
uniform sampler2D uNotes;
uniform float uActive[7];
uniform float uKind[7];
vec3 palette(float r){
 if(r<.5)return vec3(.83,.51,.96);
 if(r<1.5)return vec3(1.,.57,.31);
 if(r<2.5)return vec3(.29,.76,.98);
 if(r<3.5)return vec3(.79,.48,.94);
 if(r<4.5)return vec3(.38,.90,.76);
 if(r<5.5)return vec3(.95,.76,.38);
 return vec3(.50,.63,.98);
}
float band(float value,float center,float width){return 1.-step(width,abs(value-center));}
void main(){
 vec2 uv=vec2(vUv.x,1.-vUv.y);
 vec2 px=floor(uv*uResolution/2.)*2.;
 uv=px/uResolution;
 float row=floor(uv.y*7.);
 float ry=fract(uv.y*7.);
 float active=0.;float kind=0.;
 for(int i=0;i<7;i++){if(abs(float(i)-row)<.1){active=uActive[i];kind=uKind[i];}}
 vec3 tint=palette(row);
 vec3 color=mix(vec3(.065,.077,.12),vec3(.085,.095,.155),mod(row,2.));
 color+=tint*.025*active;
 if(abs(row-uSelected)<.1)color+=tint*.08;
 float gridX=mod(px.x,uResolution.x/64.);
 float beatX=mod(px.x,uResolution.x/16.);
 float barX=mod(px.x,uResolution.x/4.);
 color+=vec3(.024,.026,.04)*(1.-step(1.5,gridX));
 color+=vec3(.035,.038,.055)*(1.-step(1.5,beatX));
 color+=vec3(.065,.065,.085)*(1.-step(2.,barX));
 color+=vec3(.09,.075,.12)*step(.98,ry);
 color+=vec3(.018)*band(ry,.5,.007);
 float cell=floor(uv.x*64.);
 vec4 data=texture2D(uNotes,vec2((cell+.5)/64.,(row+.5)/7.));
 float pitchY=.72-data.r*.44;
 float note=band(ry,pitchY,.035);
 if(kind>2.5&&kind<3.5) note=max(note,max(band(ry,pitchY-.13,.028),band(ry,pitchY+.13,.028)));
 if(kind>.5&&kind<1.5) note=band(ry,.57,.085);
 float gap=step(.10,fract(uv.x*64.));
 if(data.g<.1)gap=1.;
 note*=data.a*gap*active;
 float ghost=step(.01,data.a)*(1.-step(.7,data.a));
 float distanceToNote=abs(ry-pitchY);
 float glow=exp(-distanceToNote*30.)*data.a*active*.18;
 float head=abs(uv.x-uPlayhead);
 float flash=exp(-head*90.)*uPlaying;
 color+=tint*glow;
 color=mix(color,tint*(.85+flash*.35),note);
 color+=vec3(.3)*note*band(ry,pitchY-.018,.008)*(1.-ghost);
 color+=tint*exp(-head*80.)*.07*active;
 if(active<.5){
   float dashed=step(.52,fract(uv.x*40.));
   color+=vec3(.045,.048,.07)*band(ry,.5,.006)*dashed;
 }
 float line=1.-step(1.1/uResolution.x,head);
 color+=vec3(1.,.78,.44)*(line*.85+exp(-head*300.)*.22);
 color*=.985+.015*sin(uTime*.8+row);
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
    this.locations=Object.fromEntries(['uResolution','uTime','uPlayhead','uPlaying','uSelected','uNotes','uActive','uKind'].map(name=>[name,gl.getUniformLocation(this.program,name)]));
    this.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    this.playing=false;this.selected=-1;this.time=0;this.lastFrame=performance.now();this.segment=1;
    this.setTracks(Array.from({length:7},(_,i)=>({active:i===0,role:i===0?'melody':'keys',effects:[]})));
    this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(canvas);this.resize();
    this.frame=requestAnimationFrame(timestamp=>this.render(timestamp));
  }
  resize(){const rect=this.canvas.getBoundingClientRect();const dpr=Math.min(devicePixelRatio||1,2);const width=Math.max(2,Math.round(rect.width*dpr)),height=Math.max(2,Math.round(rect.height*dpr));if(this.canvas.width!==width||this.canvas.height!==height){this.canvas.width=width;this.canvas.height=height;this.gl.viewport(0,0,width,height);}}
  setTracks(tracks){
    this.tracks=Array.from({length:7},(_,i)=>tracks[i]||{active:false,role:'keys',effects:[]});
    const data=new Uint8Array(64*7*4),kinds={melody:0,drums:1,bass:2,chords:3,keys:4,synth:5};
    this.active=new Float32Array(this.tracks.map(t=>t.active===false?0:1));this.kinds=new Float32Array(this.tracks.map(t=>kinds[t.role]??4));
    this.tracks.forEach((track,row)=>{
      const notes=createNotes(track,this.segment);
      const draw=(note,echo=false)=>{for(let step=Math.floor(note.step);step<Math.min(64,note.step+note.duration);step++){
        const offset=(row*64+step)*4;if(echo&&data[offset+3]>0)continue;
        // Fit the melody's pitch contour to its lane instead of squeezing it
        // into the full accompaniment register. Texture remains 8-bit continuous.
        const isMelody=track.role==='melody';
        const pitch=isMelody&&this.segment===4?note.pitch-12:note.pitch;
        const base=isMelody?64:track.role==='bass'?24:48;
        const range=isMelody?18:36;
        const normalizedPitch=Math.max(0,Math.min(1,(pitch-base)/range));
        data[offset]=Math.round(normalizedPitch*255);
        data[offset+1]=step===Math.floor(note.step)?255:0;data[offset+2]=0;data[offset+3]=echo?75:255;
      }};
      notes.forEach(note=>draw(note));
      if((track.effects||[]).some(e=>['delay','echo','延迟','回声'].includes(typeof e==='string'?e:e.id)))notes.forEach(note=>draw({...note,step:note.step+3},true));
    });
    const gl=this.gl;gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,7,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
  }
  setPlaying(playing){this.playing=Boolean(playing);}
  setSelected(index){this.selected=Number(index);}
  setTime(seconds){this.time=Math.max(0,Number(seconds)||0)%LOOP_SECONDS;this.externalUntil=performance.now()+100;}
  setSegment(segment){this.segment=Number(segment)||1;this.setTracks(this.tracks);}
  render(timestamp){
    if(this.destroyed)return;const delta=Math.min(.1,(timestamp-this.lastFrame)/1000);this.lastFrame=timestamp;
    if(this.playing&&(!this.externalUntil||timestamp>this.externalUntil))this.time=(this.time+delta)%LOOP_SECONDS;
    const gl=this.gl,loc=this.locations;gl.useProgram(this.program);gl.uniform2f(loc.uResolution,this.canvas.width,this.canvas.height);gl.uniform1f(loc.uTime,timestamp/1000);gl.uniform1f(loc.uPlayhead,this.time/LOOP_SECONDS);gl.uniform1f(loc.uPlaying,this.playing?1:0);gl.uniform1f(loc.uSelected,this.selected);gl.uniform1fv(loc.uActive,this.active);gl.uniform1fv(loc.uKind,this.kinds);gl.uniform1i(loc.uNotes,0);gl.drawArrays(gl.TRIANGLES,0,6);
    this.frame=requestAnimationFrame(time=>this.render(time));
  }
  destroy(){this.destroyed=true;cancelAnimationFrame(this.frame);this.observer.disconnect();const gl=this.gl;gl.deleteTexture(this.texture);gl.deleteBuffer(this.buffer);gl.deleteProgram(this.program);}
}
