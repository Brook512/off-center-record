/** Procedural rain/light sits between the generated room and the paper hardware. */
const VERTEX = 'attribute vec2 a;varying vec2 uv;void main(){uv=(a+1.)*.5;gl_Position=vec4(a,0.,1.);}';
const FRAGMENT = `precision mediump float;varying vec2 uv;uniform vec4 u;
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){
 vec2 p=vec2(uv.x,1.-uv.y);float rain=0.;
 for(int i=0;i<2;i++){
  float layer=float(i),columns=84.+layer*55.;
  float x=(p.x+p.y*.13)*columns;float col=floor(x);float seed=hash(col+layer*341.);
  float phase=fract(p.y*(6.+seed*4.)-u.x*(.7+seed*.8)+seed*10.);
  float stroke=(1.-smoothstep(.015,.065,abs(fract(x)-.5)))*smoothstep(.76,.89,phase)*(1.-smoothstep(.96,1.,phase));
  rain+=stroke*(.15+layer*.08);
 }
 rain*=u.y*(1.-smoothstep(.69,.79,p.y));
 float lamp=exp(-length((p-vec2(.04,.20))*vec2(1.4,1.))*26.);
 float dy=p.y-.20;float cone=step(0.,dy)*(1.-smoothstep(.02+dy*.32,.03+dy*.37,abs(p.x-.04)))*exp(-dy*9.);
 float light=(lamp*.22+cone*.075)*u.z;
 float alpha=clamp(rain+light,0.,.5);
 vec3 color=(vec3(.56,.78,.96)*rain+vec3(1.,.65,.24)*light)/max(alpha,.001);
 gl_FragColor=vec4(color,alpha);
}`;

export class PaperAtmosphere {
  constructor(stage) {
    this.stage=stage; this.settings={menuRain:true,menuLights:true,reducedMotion:false}; this.active=true; this.last=0;
    this.canvas=document.createElement('canvas');this.canvas.id='paper-atmosphere';this.canvas.setAttribute('aria-hidden','true');
    this.canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;';
    stage.prepend(this.canvas);
    this.visibility=()=>this.schedule();document.addEventListener('visibilitychange',this.visibility);
    this.lost=event=>{event.preventDefault();this.lostContext=true;this.cancel();};
    this.restored=()=>{this.lostContext=false;this.init();this.resize();this.schedule();};
    this.canvas.addEventListener('webglcontextlost',this.lost);this.canvas.addEventListener('webglcontextrestored',this.restored);
    this.init();this.resize();this.schedule();
  }
  init(){
    try{
      const gl=this.canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
      const compile=(kind,source)=>{const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw new Error('weather shader');}return s;};
      const vert=compile(gl.VERTEX_SHADER,VERTEX),frag=compile(gl.FRAGMENT_SHADER,FRAGMENT),program=gl.createProgram();
      gl.attachShader(program,vert);gl.attachShader(program,frag);gl.linkProgram(program);gl.deleteShader(vert);gl.deleteShader(frag);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return;}
      this.gl=gl;this.program=program;gl.useProgram(program);
      this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
      const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);this.uniform=gl.getUniformLocation(program,'u');
    }catch { this.gl=null; }
  }
  resize(){if(!this.gl)return;const rect=this.stage.getBoundingClientRect();this.canvas.width=Math.max(2,Math.min(1920,Math.round(rect.width)));this.canvas.height=Math.max(2,Math.round(this.canvas.width*9/16));this.gl.viewport(0,0,this.canvas.width,this.canvas.height);this.schedule();}
  setSettings(settings){this.settings={...this.settings,...settings};this.schedule();}
  setActive(active){this.active=active;this.canvas.hidden=!active;this.schedule();}
  cancel(){if(this.frame)cancelAnimationFrame(this.frame);this.frame=null;}
  schedule(){this.cancel();if(!this.gl||this.lostContext||!this.active||document.hidden||this.destroyed)return;this.last=-Infinity;this.draw(performance.now());}
  draw(time){
    if(!this.gl||this.lostContext||!this.active||document.hidden||this.destroyed)return;
    if(time-this.last>=32||this.settings.reducedMotion){
      const gl=this.gl;gl.useProgram(this.program);gl.uniform4f(this.uniform,this.settings.reducedMotion?0:time/1000,this.settings.menuRain&&!this.settings.reducedMotion?1:0,this.settings.menuLights?1:0,0);gl.drawArrays(gl.TRIANGLES,0,6);this.last=time;
    }
    if(!this.settings.reducedMotion&&this.settings.menuRain)this.frame=requestAnimationFrame(t=>this.draw(t));
  }
  dispose(){this.destroyed=true;this.cancel();document.removeEventListener('visibilitychange',this.visibility);this.canvas.removeEventListener('webglcontextlost',this.lost);this.canvas.removeEventListener('webglcontextrestored',this.restored);if(this.gl){this.gl.deleteBuffer(this.buffer);this.gl.deleteProgram(this.program);}this.canvas.remove();}
}
