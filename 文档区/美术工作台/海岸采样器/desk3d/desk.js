/*! Three.js r180 • MIT • see ../viewer/THREE-LICENSE.txt */
(()=>{var ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ef=0,Hh=1,Af=2;var Us=1,Rf=2,mi=3,$n=0,Vt=1,un=2,ki=0,ys=1,Ns=2,Gh=3,Wh=4,Mc=5,Ji=100,Cf=101,If=102,Pf=103,Df=104,ea=200,ta=201,Lf=202,Uf=203,Qa=204,ec=205,Nf=206,Ff=207,Of=208,Bf=209,kf=210,zf=211,Vf=212,Hf=213,Gf=214,Sc=0,wc=1,Tc=2,vs=3,Ec=4,Ac=5,Rc=6,Cc=7,Ic=0,Wf=1,Xf=2,ni=0,qf=1,Yf=2,Kf=3,Zf=4,jf=5,Jf=6,Pc=7,Ah="attached",$f="detached",Xh=300,Fs=301,Os=302,Dc=303,Lc=304,na=306,ln=1e3,Hn=1001,pr=1002,Pt=1003,Uc=1004;var Bs=1005;var St=1006,Lr=1007;var wn=1008;var dn=1009,qh=1010,Yh=1011,Ur=1012,Nc=1013,is=1014,fn=1015,Un=1016,Fc=1017,Oc=1018,Nr=1020,Kh=35902,Zh=35899,jh=1021,Jh=1022,Ht=1023,mr=1026,Fr=1027,Or=1028,Bc=1029,$h=1030,kc=1031;var zc=1033,ia=33776,sa=33777,ra=33778,oa=33779,Vc=35840,Hc=35841,Gc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Kc=37808,Zc=37809,jc=37810,Jc=37811,$c=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,cl=36492,ll=36494,hl=36495,ul=36283,dl=36284,fl=36285,pl=36286;var bs=2300,Ms=2301,$a=2302,Rh=2400,Ch=2401,Ih=2402,Qf=2500;var Qh=0,aa=1,Br=2,ep=3200,tp=3201;var ca=0,np=1,zi="",ut="srgb",Dt="srgb-linear",vo="linear",dt="srgb";var xs=7680;var Ph=519,ip=512,sp=513,rp=514,eu=515,op=516,ap=517,cp=518,lp=519,tc=35044,tu=35048;var nu="300 es",Jn=2e3,bo=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,dr=Math.PI/180,Ss=180/Math.PI;function Gn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function iu(i,e){return(i%e+e)%e}function xg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yg(i,e,t){return i!==e?(t-i)/(e-i):0}function _o(i,e,t){return(1-t)*i+t*e}function vg(i,e,t,n){return _o(i,e,1-Math.exp(-t*n))}function bg(i,e=1){return e-Math.abs(iu(i,e*2)-e)}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tg(i,e){return i+Math.random()*(e-i)}function Eg(i){return i*(.5-Math.random())}function Ag(i){i!==void 0&&(Od=i);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rg(i){return i*dr}function Cg(i){return i*Ss}function Ig(i){return(i&i-1)===0&&i!==0}function Pg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ot={DEG2RAD:dr,RAD2DEG:Ss,generateUUID:Gn,clamp:Qe,euclideanModulo:iu,mapLinear:xg,inverseLerp:yg,lerp:_o,damp:vg,pingpong:bg,smoothstep:Mg,smootherstep:Sg,randInt:wg,randFloat:Tg,randFloatSpread:Eg,seededRandom:Ag,degToRad:Rg,radToDeg:Cg,isPowerOfTwo:Ig,ceilPowerOfTwo:Pg,floorPowerOfTwo:Dg,setQuaternionFromProperEuler:Lg,normalize:ht,denormalize:jn},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*_,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,p*b);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let x=a*b;if(c=c*g+d*x,l=l*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new N,Bd=new en,et=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],b=s[1],y=s[4],x=s[7],R=s[2],T=s[5],D=s[8];return r[0]=o*_+a*b+c*R,r[3]=o*g+a*y+c*T,r[6]=o*p+a*x+c*D,r[1]=l*_+h*b+u*R,r[4]=l*g+h*y+u*T,r[7]=l*p+h*x+u*D,r[2]=d*_+f*b+m*R,r[5]=d*g+f*y+m*T,r[8]=d*p+f*x+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new et;function su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=gr("canvas");return i.style.display="block",i}var kd={};function _r(i){i in kd||(kd[i]=!0,console.warn(i))}function up(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let i={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dt]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:zd,fromXYZ:Vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:zd,fromXYZ:Vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),i}var rt=Ug();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=gr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,Ql=new N,kt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=St,o=wn,a=Ht,c=dn,l=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Gn(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Xh;kt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,R=(p+1)/2,T=(h+d)/4,D=(u+_)/4,L=(m+g)/4;return y>x&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=D/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=D/r,s=L/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yr=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),Sa.subVectors(this.max,ao),Qs.subVectors(e.a,ao),er.subVectors(e.b,ao),tr.subVectors(e.c,ao),Xi.subVectors(er,Qs),qi.subVectors(tr,er),ps.subVectors(Qs,tr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ps.z,ps.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ps.z,0,-ps.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ps.y,ps.x,0];return!eh(t,Qs,er,tr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,Qs,er,tr,Sa))?!1:(wa.crossVectors(Xi,qi),t=[wa.x,wa.y,wa.z],eh(t,Qs,er,tr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new N,new N,new N,new N,new N,new N,new N,new N],Yn=new N,Ma=new zt,Qs=new N,er=new N,tr=new N,Xi=new N,qi=new N,ps=new N,ao=new N,Sa=new N,wa=new N,ms=new N;function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Og=new zt,co=new N,th=new N,Mn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(th)),this.expandByPoint(co.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new N,nh=new N,Ta=new N,Yi=new N,ih=new N,Ea=new N,sh=new N,li=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nh.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Yi.dot(this.direction),c=-Yi.dot(Ta),l=Yi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(Ta,d),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){ih.subVectors(t,e),Ea.subVectors(n,e),sh.crossVectors(ih,Ea);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let c=a*this.direction.dot(Ea.crossVectors(Yi,Ea));if(c<0)return null;let l=a*this.direction.dot(ih.cross(Yi));if(l<0||c+l>o)return null;let h=-a*Yi.dot(sh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,kg)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ki.crossVectors(n,In),Ki.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ki.crossVectors(n,In)),Ki.normalize(),Aa.crossVectors(In,Ki),s[0]=Ki.x,s[4]=Aa.x,s[8]=In.x,s[1]=Ki.y,s[5]=Aa.y,s[9]=In.y,s[2]=Ki.z,s[6]=Aa.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],y=n[7],x=n[11],R=n[15],T=s[0],D=s[4],L=s[8],S=s[12],M=s[1],C=s[5],O=s[9],X=s[13],K=s[2],Z=s[6],H=s[10],F=s[14],q=s[3],ce=s[7],ue=s[11],pe=s[15];return r[0]=o*T+a*M+c*K+l*q,r[4]=o*D+a*C+c*Z+l*ce,r[8]=o*L+a*O+c*H+l*ue,r[12]=o*S+a*X+c*F+l*pe,r[1]=h*T+u*M+d*K+f*q,r[5]=h*D+u*C+d*Z+f*ce,r[9]=h*L+u*O+d*H+f*ue,r[13]=h*S+u*X+d*F+f*pe,r[2]=m*T+_*M+g*K+p*q,r[6]=m*D+_*C+g*Z+p*ce,r[10]=m*L+_*O+g*H+p*ue,r[14]=m*S+_*X+g*F+p*pe,r[3]=b*T+y*M+x*K+R*q,r[7]=b*D+y*C+x*Z+R*ce,r[11]=b*L+y*O+x*H+R*ue,r[15]=b*S+y*X+x*F+R*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],b=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,x=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,R=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,T=t*b+n*y+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return e[0]=b*D,e[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*D,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*D,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*D,e[4]=y*D,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*D,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*D,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*D,e[8]=x*D,e[9]=(m*u*r-h*_*r-m*n*f+t*_*f+h*n*p-t*u*p)*D,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*D,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*D,e[12]=R*D,e[13]=(h*_*s-m*u*s+m*n*d-t*_*d-h*n*g+t*u*g)*D,e[14]=(m*a*s-o*_*s-m*n*c+t*_*c+o*n*g-t*a*g)*D,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=c*l,y=c*h,x=c*u,R=n.x,T=n.y,D=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+x)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+y)*D,s[9]=(g-b)*D,s[10]=(1-(d+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let l=1/r,h=1/o,u=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===bo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Jn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===bo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new N,Kn=new Ze,Bg=new N(0,0,0),kg=new N(1,1,1),Ki=new N,Aa=new N,In=new N,Hd=new Ze,Gd=new en,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,Wd=new N,ir=new en,Ti=new Ze,Ra=new N,lo=new N,Vg=new N,Hg=new en,Xd=new N(1,0,0),qd=new N(0,1,0),Yd=new N(0,0,1),Kd={type:"added"},Gg={type:"removed"},sr={type:"childadded",child:null},rh={type:"childremoved",child:null},bt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Wn,n=new en,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new et}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(qd,e)}rotateZ(e){return this.rotateOnAxis(Yd,e)}translateOnAxis(e,t){return Wd.copy(e).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(qd,e)}translateZ(e){return this.translateOnAxis(Yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(lo,Ra,this.up):Ti.lookAt(Ra,lo,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ti),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new N(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new N,Ei=new N,oh=new N,Ai=new N,rr=new N,or=new N,Zd=new N,ah=new N,ch=new N,lh=new N,hh=new ct,uh=new ct,dh=new ct,Ci=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ei.subVectors(n,t),oh.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Ei),c=Zn.dot(oh),l=Ei.dot(Ei),h=Ei.dot(oh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return hh.setScalar(0),uh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ei.subVectors(e,t),Zn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Zn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),ah.subVectors(e,n);let c=rr.dot(ah),l=or.dot(ah);if(c<=0&&l<=0)return t.copy(n);ch.subVectors(e,s);let h=rr.dot(ch),u=or.dot(ch);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(rr,o);lh.subVectors(e,r);let f=rr.dot(lh),m=or.dot(lh);if(m>=0&&f<=m)return t.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(or,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Zd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Zd,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=iu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fh(o,r,e+1/3),this.g=fh(o,r,e),this.b=fh(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return rt.workingToColorSpace(an.copy(this),e),Math.round(Qe(an.r*255,0,255))*65536+Math.round(Qe(an.g*255,0,255))*256+Math.round(Qe(an.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=ut){rt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Ca);let n=_o(Zi.h,Ca.h,t),s=_o(Zi.s,Ca.s,t),r=_o(Zi.l,Ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Xe;Xe.NAMES=dp;var Wg=0,hn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=ys,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=ec,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ii=Xg();function Xg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function qg(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qe(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function Yg(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var $i=class{static toHalfFloat(e){return qg(e)}static fromHalfFloat(e){return Yg(e)}},Nt=new N,Ia=new be,Kg=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var So=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zg=0,zn=new Ze,ph=new bt,ar=new N,Pn=new zt,ho=new zt,Zt=new N,At=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(su(e)?wo:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Pn.min,ho.min),Pn.expandByPoint(Zt),Zt.addVectors(Pn.max,ho.max),Pn.expandByPoint(Zt)):(Pn.expandByPoint(ho.min),Pn.expandByPoint(ho.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),Zt.add(ar)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new N,c[L]=new N;let l=new N,h=new N,u=new N,d=new be,f=new be,m=new be,_=new N,g=new N;function p(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[L].add(_),a[S].add(_),a[M].add(_),c[L].add(g),c[S].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,S=b.length;L<S;++L){let M=b[L],C=M.start,O=M.count;for(let X=C,K=C+O;X<K;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new N,x=new N,R=new N,T=new N;function D(L){R.fromBufferAttribute(s,L),T.copy(R);let S=a[L];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(T,S);let C=x.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,S=b.length;L<S;++L){let M=b[L],C=M.start,O=M.count;for(let X=C,K=C+O;X<K;X+=3)D(e.getX(X+0)),D(e.getX(X+1)),D(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jd=new Ze,gs=new li,Pa=new Mn,Jd=new N,Da=new N,La=new N,Ua=new N,mh=new N,Na=new N,$d=new N,Fa=new N,Je=class extends bt{constructor(e=new At,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(mh.fromBufferAttribute(u,e),o?Na.addScaledVector(mh,h):Na.addScaledVector(mh.sub(t),h))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Pa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Pa,Jd)===null||gs.origin.distanceToSquared(Jd)>(e.far-e.near)**2))&&(jd.copy(r).invert(),gs.copy(e.ray).applyMatrix4(jd),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,R=y;x<R;x+=3){let T=a.getX(x),D=a.getX(x+1),L=a.getX(x+2);s=Oa(this,p,e,n,l,h,u,T,D,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Oa(this,o,e,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,R=y;x<R;x+=3){let T=x,D=x+1,L=x+2;s=Oa(this,p,e,n,l,h,u,T,D,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,y=g+1,x=g+2;s=Oa(this,o,e,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function jg(i,e,t,n,s,r,o,a){let c;if(e.side===Vt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$n,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:i}}function Oa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Da),i.getVertexPosition(c,La),i.getVertexPosition(l,Ua);let h=jg(i,e,t,n,Da,La,Ua,$d);if(h){let u=new N;Ci.getBarycoord($d,Da,La,Ua,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,c,l,u,new be)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,c,l,u,new be)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};Ci.getNormal(Da,La,Ua,d.normal),h.face=d,h.barycoord=u}return h}var hi=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function m(_,g,p,b,y,x,R,T,D,L,S){let M=x/D,C=R/L,O=x/2,X=R/2,K=T/2,Z=D+1,H=L+1,F=0,q=0,ce=new N;for(let ue=0;ue<H;ue++){let pe=ue*C-X;for(let Ce=0;Ce<Z;Ce++){let Le=Ce*M-O;ce[_]=Le*b,ce[g]=pe*y,ce[p]=K,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[g]=0,ce[p]=T>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ce/D),u.push(1-ue/L),F+=1}}for(let ue=0;ue<L;ue++)for(let pe=0;pe<D;pe++){let Ce=d+pe+Z*ue,Le=d+pe+Z*(ue+1),We=d+(pe+1)+Z*(ue+1),Ue=d+(pe+1)+Z*ue;c.push(Ce,Le,Ue),c.push(Le,We,Ue),q+=6}a.addGroup(f,q,S),f+=q,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var fp={clone:ks,merge:pn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new N,Qd=new be,ef=new be,jt=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,ef),t.subVectors(ef,Qd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=-90,lr=1,sc=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(cr,lr,e,t);s.layers=this.layers,this.add(s);let r=new jt(cr,lr,e,t);r.layers=this.layers,this.add(r);let o=new jt(cr,lr,e,t);o.layers=this.layers,this.add(o);let a=new jt(cr,lr,e,t);a.layers=this.layers,this.add(a);let c=new jt(cr,lr,e,t);c.layers=this.layers,this.add(c);let l=new jt(cr,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Eo=class extends kt{constructor(e=[],t=Fs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hi(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:ki});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=St),new sc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cn=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Dn=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new N,Sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var tf=new N,nf=new ct,sf=new ct,t0=new N,rf=new Ze,Ba=new N,gh=new Mn,of=new Ze,_h=new li,Ao=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(s),e.ray.intersectsSphere(gh)!==!1&&(of.copy(s).invert(),_h.copy(e.ray).applyMatrix4(of),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nf.fromBufferAttribute(s.attributes.skinIndex,e),sf.fromBufferAttribute(s.attributes.skinWeight,e),tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sf.getComponent(r);if(o!==0){let a=nf.getComponent(r);rf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(t0.copy(tf).applyMatrix4(rf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Pt,h=Pt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new Ze,n0=new Ze,Ro=class i{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:n0;af.multiplyMatrices(a,t[r]),af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,Ht,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wr),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Qi=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Ze,cf=new Ze,ka=[],lf=new zt,i0=new Ze,uo=new Je,fo=new Mn,ws=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),lf.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),fo.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),cf.multiplyMatrices(n,hr),uo.matrixWorld=cf,uo.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,t.push(c)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Or,fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xh=new N,s0=new N,r0=new et,Vn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xh.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),s=this.coplanarPoint(xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Mn,o0=new be(.5,.5),za=new N,Tr=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],y=r[13],x=r[14],R=r[15];if(s[0].setComponents(l-o,f-h,p-m,R-b).normalize(),s[1].setComponents(l+o,f+h,p+m,R+b).normalize(),s[2].setComponents(l+a,f+u,p+_,R+y).normalize(),s[3].setComponents(l-a,f-u,p-_,R-y).normalize(),n)s[4].setComponents(c,d,g,x).normalize(),s[5].setComponents(l-c,f-d,p-g,R-x).normalize();else if(s[4].setComponents(l-c,f-d,p-g,R-x).normalize(),t===Jn)s[5].setComponents(l+c,f+d,p+g,R+x).normalize();else if(t===bo)s[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=o0.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var es=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new N,ac=new N,hf=new Ze,po=new li,Va=new Mn,yh=new N,uf=new N,Ts=class extends bt{constructor(e=new At,t=new es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)oc.fromBufferAttribute(t,s-1),ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oc.distanceTo(ac);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;hf.copy(s).invert(),po.copy(e.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=h.getX(_),b=h.getX(_+1),y=Ha(this,e,po,c,p,b,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=Ha(this,e,po,c,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=Ha(this,e,po,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ha(this,e,po,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ha(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(oc.fromBufferAttribute(a,s),ac.fromBufferAttribute(a,r),t.distanceSqToSegment(oc,ac,yh,uf)>n)return;yh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yh);if(!(l<e.near||l>e.far))return{distance:l,point:uf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var df=new N,ff=new N,Es=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)df.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+df.distanceTo(ff);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Co=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new Ze,Dh=new li,Ga=new Mn,Wa=new N,Io=class extends bt{constructor(e=new At,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;pf.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=l.getX(m);Wa.fromBufferAttribute(u,g),mf(Wa,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Wa.fromBufferAttribute(u,m),mf(Wa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(i,e,t,n,s,r,o){let a=Dh.distanceSqToPoint(i);if(a<t){let c=new N;Dh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var As=class extends kt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class extends kt{constructor(e,t,n=is,s,r,o,a=Pt,c=Pt,l,h=mr,u=1){if(h!==mr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xa=new N,qa=new N,vh=new N,Ya=new Ci,Do=class extends At{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(dr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:g,c:p}=Ya;if(_.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ya.getNormal(vh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let y=(b+1)%3,x=u[b],R=u[y],T=Ya[h[b]],D=Ya[h[y]],L=`${x}_${R}`,S=`${R}_${x}`;S in d&&d[S]?(vh.dot(d[S].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(D.x,D.y,D.z)),d[S]=null):L in d||(d[L]={index0:l[b],index1:l[y],normal:vh.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:g}=d[m];Xa.fromBufferAttribute(a,_),qa.fromBufferAttribute(a,g),f.push(Xa.x,Xa.y,Xa.z),f.push(qa.x,qa.y,qa.z)}this.setAttribute("position",new ot(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new be:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Ze;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cc=class extends Ar{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ka=new N,bh=new ou,Mh=new ou,Sh=new ou,Rr=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ka.subVectors(s[0],s[1]).add(s[0]),l=Ka);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),bh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),Mh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),Sh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Mh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Sh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(bh.calc(c),Mh.calc(c),Sh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function a0(i,e){let t=1-i;return t*t*e}function c0(i,e){return 2*(1-i)*i*e}function l0(i,e){return i*i*e}function xo(i,e,t,n){return a0(i,e)+c0(i,t)+l0(i,n)}function h0(i,e){let t=1-i;return t*t*t*e}function u0(i,e){let t=1-i;return 3*t*t*i*e}function d0(i,e){return 3*(1-i)*i*i*e}function f0(i,e){return i*i*i*e}function yo(i,e,t,n,s){return h0(i,e)+u0(i,t)+d0(i,n)+f0(i,s)}var Lo=class extends Ln{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Ln{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y),yo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends Ln{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Ln{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Ln{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Ln{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y),xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,c.x,l.x,h.x,u.x),gf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:Rr,CubicBezierCurve:Lo,CubicBezierCurve3:lc,EllipseCurve:Ar,LineCurve:Uo,LineCurve3:hc,QuadraticBezierCurve:No,QuadraticBezierCurve3:Fo,SplineCurve:Oo}),dc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uc[s.type]().fromJSON(s))}return this}},Bo=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new No(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Lo(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ar(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Bo{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Bo().fromJSON(s))}return this}};function p0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=pp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=y0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ko(r,o,t,a,c,l,0),o}function pp(i,e,t,n,s){let r;if(s===I0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_f(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_f(o/n|0,i[o],i[o+1],r);return r&&Cr(r,r.next)&&(Vo(r),r=r.next),r}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Cr(t,t.next)||Et(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(i,e,t,n,s,r,o){if(!i)return;!o&&r&&w0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?g0(i,n,s,r):m0(i)){e.push(c.i,i.i,l.i),Vo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=_0(Rs(i),e),ko(i,e,t,n,s,r,2)):o===2&&x0(i,e,t,n,s,r):ko(Rs(i),e,t,n,s,r,1);break}}}function m0(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&go(s,a,r,c,o,l,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function g0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Et(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),p=Lh(f,m,e,t,n),b=Lh(_,g,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=b;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&go(a,h,c,u,l,d,y.x,y.y)&&Et(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&go(a,h,c,u,l,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&go(a,h,c,u,l,d,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&go(a,h,c,u,l,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function _0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Cr(n,s)&&gp(n,t,t.next,s)&&zo(n,s)&&zo(s,n)&&(e.push(n.i,t.i,s.i),Vo(t),Vo(t.next),t=i=s),t=t.next}while(t!==i);return Rs(t)}function x0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&A0(o,a)){let c=_p(o,a);o=Rs(o,o.next),c=Rs(c,c.next),ko(o,e,t,n,s,r,0),ko(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function y0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=pp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(E0(l))}s.sort(v0);for(let r=0;r<s.length;r++)t=b0(s[r],t);return t}function v0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function b0(i,e){let t=M0(i,e);if(!t)return e;let n=_p(t,i);return Rs(n,n.next),Rs(t,t.next)}function M0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Cr(i,t))return t;do{if(Cr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&mp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);zo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&S0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function S0(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function w0(i,e,t,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T0(s)}function T0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function E0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function go(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&mp(i,e,t,n,s,r,o,a)}function A0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!R0(i,e)&&(zo(i,e)&&zo(e,i)&&C0(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Cr(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cr(i,e){return i.x===e.x&&i.y===e.y}function gp(i,e,t,n){let s=ja(Et(i,e,t)),r=ja(Et(i,e,n)),o=ja(Et(t,n,i)),a=ja(Et(t,n,e));return!!(s!==r&&o!==a||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||o===0&&Za(t,i,n)||a===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ja(i){return i>0?1:i<0?-1:0}function R0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zo(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function C0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _p(i,e){let t=Uh(i.i,i.x,i.y),n=Uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _f(i,e,t,n){let s=Uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nh=class{static triangulate(e,t,n=2){return p0(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xf(e),yf(n,e);let o=e.length;t.forEach(xf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,yf(n,t[c]);let a=Nh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function xf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ho=class i extends At{constructor(e=new Li([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:P0,y,x=!1,R,T,D,L;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new N,D=new N,L=new N),d||(g=0,f=0,m=0,_=0);let S=a.extractPoints(l),M=S.shape,C=S.holes;if(!oi.isClockWise(M)){M=M.reverse();for(let j=0,Y=C.length;j<Y;j++){let z=C[j];oi.isClockWise(z)&&(C[j]=z.reverse())}}function X(j){let z=10000000000000001e-36,U=j[0];for(let I=1;I<=j.length;I++){let B=I%j.length,$=j[B],ge=$.x-U.x,Te=$.y-U.y,w=ge*ge+Te*Te,v=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(U.x),Math.abs(U.y)),G=z*v*v;if(w<=G){j.splice(B,1),I--;continue}U=$}}X(M),C.forEach(X);let K=C.length,Z=M;for(let j=0;j<K;j++){let Y=C[j];M=M.concat(Y)}function H(j,Y,z){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Y,z)}let F=M.length;function q(j,Y,z){let U,I,B,$=j.x-Y.x,ge=j.y-Y.y,Te=z.x-j.x,w=z.y-j.y,v=$*$+ge*ge,G=$*w-ge*Te;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(v),se=Math.sqrt(Te*Te+w*w),ie=Y.x-ge/Q,Ee=Y.y+$/Q,P=z.x-w/se,re=z.y+Te/se,oe=((P-ie)*w-(re-Ee)*Te)/($*w-ge*Te);U=ie+$*oe-j.x,I=Ee+ge*oe-j.y;let te=U*U+I*I;if(te<=2)return new be(U,I);B=Math.sqrt(te/2)}else{let Q=!1;$>Number.EPSILON?Te>Number.EPSILON&&(Q=!0):$<-Number.EPSILON?Te<-Number.EPSILON&&(Q=!0):Math.sign(ge)===Math.sign(w)&&(Q=!0),Q?(U=-ge,I=$,B=Math.sqrt(v)):(U=$,I=ge,B=Math.sqrt(v/2))}return new be(U/B,I/B)}let ce=[];for(let j=0,Y=Z.length,z=Y-1,U=j+1;j<Y;j++,z++,U++)z===Y&&(z=0),U===Y&&(U=0),ce[j]=q(Z[j],Z[z],Z[U]);let ue=[],pe,Ce=ce.concat();for(let j=0,Y=K;j<Y;j++){let z=C[j];pe=[];for(let U=0,I=z.length,B=I-1,$=U+1;U<I;U++,B++,$++)B===I&&(B=0),$===I&&($=0),pe[U]=q(z[U],z[B],z[$]);ue.push(pe),Ce=Ce.concat(pe)}let Le;if(g===0)Le=oi.triangulateShape(Z,C);else{let j=[],Y=[];for(let z=0;z<g;z++){let U=z/g,I=f*Math.cos(U*Math.PI/2),B=m*Math.sin(U*Math.PI/2)+_;for(let $=0,ge=Z.length;$<ge;$++){let Te=H(Z[$],ce[$],B);ee(Te.x,Te.y,-I),U===0&&j.push(Te)}for(let $=0,ge=K;$<ge;$++){let Te=C[$];pe=ue[$];let w=[];for(let v=0,G=Te.length;v<G;v++){let Q=H(Te[v],pe[v],B);ee(Q.x,Q.y,-I),U===0&&w.push(Q)}U===0&&Y.push(w)}}Le=oi.triangulateShape(j,Y)}let We=Le.length,Ue=m+_;for(let j=0;j<F;j++){let Y=d?H(M[j],Ce[j],Ue):M[j];x?(D.copy(R.normals[0]).multiplyScalar(Y.x),T.copy(R.binormals[0]).multiplyScalar(Y.y),L.copy(y[0]).add(D).add(T),ee(L.x,L.y,L.z)):ee(Y.x,Y.y,0)}for(let j=1;j<=h;j++)for(let Y=0;Y<F;Y++){let z=d?H(M[Y],Ce[Y],Ue):M[Y];x?(D.copy(R.normals[j]).multiplyScalar(z.x),T.copy(R.binormals[j]).multiplyScalar(z.y),L.copy(y[j]).add(D).add(T),ee(L.x,L.y,L.z)):ee(z.x,z.y,u/h*j)}for(let j=g-1;j>=0;j--){let Y=j/g,z=f*Math.cos(Y*Math.PI/2),U=m*Math.sin(Y*Math.PI/2)+_;for(let I=0,B=Z.length;I<B;I++){let $=H(Z[I],ce[I],U);ee($.x,$.y,u+z)}for(let I=0,B=C.length;I<B;I++){let $=C[I];pe=ue[I];for(let ge=0,Te=$.length;ge<Te;ge++){let w=H($[ge],pe[ge],U);x?ee(w.x,w.y+y[h-1].y,y[h-1].x+z):ee(w.x,w.y,u+z)}}}ae(),le();function ae(){let j=s.length/3;if(d){let Y=0,z=F*Y;for(let U=0;U<We;U++){let I=Le[U];k(I[2]+z,I[1]+z,I[0]+z)}Y=h+g*2,z=F*Y;for(let U=0;U<We;U++){let I=Le[U];k(I[0]+z,I[1]+z,I[2]+z)}}else{for(let Y=0;Y<We;Y++){let z=Le[Y];k(z[2],z[1],z[0])}for(let Y=0;Y<We;Y++){let z=Le[Y];k(z[0]+F*h,z[1]+F*h,z[2]+F*h)}}n.addGroup(j,s.length/3-j,0)}function le(){let j=s.length/3,Y=0;Me(Z,Y),Y+=Z.length;for(let z=0,U=C.length;z<U;z++){let I=C[z];Me(I,Y),Y+=I.length}n.addGroup(j,s.length/3-j,1)}function Me(j,Y){let z=j.length;for(;--z>=0;){let U=z,I=z-1;I<0&&(I=j.length-1);for(let B=0,$=h+g*2;B<$;B++){let ge=F*B,Te=F*(B+1),w=Y+U+ge,v=Y+I+ge,G=Y+I+Te,Q=Y+U+Te;W(w,v,G,Q)}}}function ee(j,Y,z){c.push(j),c.push(Y),c.push(z)}function k(j,Y,z){ye(j),ye(Y),ye(z);let U=s.length/3,I=b.generateTopUV(n,s,U-3,U-2,U-1);A(I[0]),A(I[1]),A(I[2])}function W(j,Y,z,U){ye(j),ye(Y),ye(U),ye(Y),ye(z),ye(U);let I=s.length/3,B=b.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);A(B[0]),A(B[1]),A(B[3]),A(B[1]),A(B[2]),A(B[3])}function ye(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function A(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return D0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uc[s.type]().fromJSON(s)),new i(n,e.options)}},P0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new be(r,o),new be(a,c),new be(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-u),new be(d,1-m),new be(_,1-p)]:[new be(a,1-c),new be(h,1-u),new be(f,1-m),new be(g,1-p)]}};function D0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qn=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let y=0;y<l;y++){let x=y*u-r;m.push(x,-b,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let y=b+l*p,x=b+l*(p+1),R=b+1+l*(p+1),T=b+1+l*p;f.push(y,x,T),f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class i extends At{constructor(e=new Li([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];oi.isClockWise(b)===!0&&(m[g]=b.reverse())}let _=oi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=_.length;g<p;g++){let b=_[g],y=b[0]+u,x=b[1]+u,R=b[2]+u;n.push(y,x,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return L0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function L0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Pr=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let b=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+x,1-y),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],x=h[p][b],R=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(y,x,T),(p!==n-1||c<Math.PI)&&f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Go=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(_,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wo=class i extends At{constructor(e=new Fo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new be,h=new N,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),b(),p()}function g(y){h=e.getPointAt(y/t,h);let x=o.normals[y],R=o.binormals[y];for(let T=0;T<=s;T++){let D=T/s*Math.PI*2,L=Math.sin(D),S=-Math.cos(D);c.x=S*x.x+L*R.x,c.y=S*x.y+L*R.y,c.z=S*x.z+L*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let R=(s+1)*(y-1)+(x-1),T=(s+1)*y+(x-1),D=(s+1)*y+x,L=(s+1)*(y-1)+x;m.push(R,T,L),m.push(T,D,L)}}function b(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var sn=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xo=class extends hn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},qo=class extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function N0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function xp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,a=2*t-n;break;case Ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:o=e,c=2*n-t;break;case Ih:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+b*o[l+R]+y*o[c+R]+x*o[u+R];return r}},gc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},_c=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case Ms:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&U0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ms;var Ni=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=bs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="color";var di=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};di.prototype.ValueTypeName="number";var xc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},fi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=bs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};pi.prototype.ValueTypeName="vector";var Ko=class{constructor(e="",t=-1,n=[],s=Qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=N0(c);c=vf(c,1,h),l=vf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new di(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,_){if(f.length!==0){let g=[],p=[];xp(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(let _ in f){let g=[],p=[];for(let b=0;b!==d[m].morphTargets.length;++b){let y=d[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}s.push(new di(".morphTargetInfluence["+_+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(pi,f+".position",d,"pos",s),n(fi,f+".quaternion",d,"rot",s),n(pi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function F0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Yo;case"quaternion":return fi;case"bool":case"boolean":return Ni;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F0(i.type);if(i.times===void 0){let t=[],n=[];xp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yp=new yc,ei=class{constructor(e){this.manager=e!==void 0?e:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Fh=class extends Error{constructor(e,t){super(e),this.response=t}},Cs=class extends ei{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){b();function b(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let T=0,D=h.length;T<D;T++){let L=h[T];L.onProgress&&L.onProgress(R)}p.enqueue(x),b()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Fh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ai.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,vc=class extends ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ur.get(o);u===void 0&&(u=[],ur.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=gr("img");function c(){h(),t&&t(this);let u=ur.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ai.remove(`image:${e}`);let d=ur.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Zo=class extends ei{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new ui,a=new Cs(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Hn,o.wrapT=l.wrapT!==void 0?l.wrapT:Hn,o.magFilter=l.magFilter!==void 0?l.magFilter:St,o.minFilter=l.minFilter!==void 0?l.minFilter:St,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=wn),l.mipmapCount===1&&(o.minFilter=St),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},Is=class extends ei{constructor(e){super(e)}load(e,t,n,s){let r=new kt,o=new vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ps=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ds=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wh=new Ze,bf=new N,Mf=new N,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oh=class extends jo{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jo=class extends Ps{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sf=new Ze,mo=new N,Th=new N,Bh=class extends jo{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),Th.copy(n.position),Th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Th),n.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),Sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf,n.coordinateSystem,n.reversedDepth)}},Oi=class extends Ps{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yn=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kh=class extends jo{constructor(){super(new yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new kh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eh=new WeakMap,$o=class extends ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Eh.has(o)===!0)s&&s(Eh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Eh.set(c,l),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var bc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var au="\\[\\]\\.:\\/",B0=new RegExp("["+au+"]","g"),cu="[^"+au+"]",k0="[^"+au.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",cu),V0=/(WCOD+)?/.source.replace("WCOD",k0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),W0=new RegExp("^"+z0+V0+H0+G0+"$"),X0=["material","materials","bones","map"],zh=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=zh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var wf=new Ze,Ls=class{constructor(e,t,n=0,s=1/0){this.ray=new li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,n=[]){return Vh(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vh(e[s],this,n,t);return n.sort(Tf),n}};function Tf(i,e){return i.distance-e.distance}function Vh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],e,t,!0)}}var Dr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qo=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function lu(i,e,t,n){let s=q0(n);switch(t){case jh:return i*e;case Or:return i*e/s.components*s.byteLength;case Bc:return i*e/s.components*s.byteLength;case $h:return i*e*2/s.components*s.byteLength;case kc:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Ht:return i*e*4/s.components*s.byteLength;case zc:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q0(i){switch(i){case dn:case qh:return{byteLength:1,components:1};case Ur:case Yh:case Un:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case is:case Nc:case fn:return{byteLength:4,components:1};case Kh:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function K0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,c_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,l_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,x_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,v_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T_="gl_FragColor = linearToOutputTexel( gl_FragColor );",E_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,V_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,H_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,K_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ty=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ny=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,iy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,my=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,by=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ey=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:Z0,alphahash_pars_fragment:j0,alphamap_fragment:J0,alphamap_pars_fragment:$0,alphatest_fragment:Q0,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:s_,begin_vertex:r_,beginnormal_vertex:o_,bsdfs:a_,iridescence_fragment:c_,bumpmap_pars_fragment:l_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:u_,clipping_planes_pars_vertex:d_,clipping_planes_vertex:f_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:__,common:x_,cube_uv_reflection_fragment:y_,defaultnormal_vertex:v_,displacementmap_pars_vertex:b_,displacementmap_vertex:M_,emissivemap_fragment:S_,emissivemap_pars_fragment:w_,colorspace_fragment:T_,colorspace_pars_fragment:E_,envmap_fragment:A_,envmap_common_pars_fragment:R_,envmap_pars_fragment:C_,envmap_pars_vertex:I_,envmap_physical_pars_fragment:V_,envmap_vertex:P_,fog_vertex:D_,fog_pars_vertex:L_,fog_fragment:U_,fog_pars_fragment:N_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:O_,lights_lambert_fragment:B_,lights_lambert_pars_fragment:k_,lights_pars_begin:z_,lights_toon_fragment:H_,lights_toon_pars_fragment:G_,lights_phong_fragment:W_,lights_phong_pars_fragment:X_,lights_physical_fragment:q_,lights_physical_pars_fragment:Y_,lights_fragment_begin:K_,lights_fragment_maps:Z_,lights_fragment_end:j_,logdepthbuf_fragment:J_,logdepthbuf_pars_fragment:$_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:ex,map_fragment:tx,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ox,morphinstance_vertex:ax,morphcolor_vertex:cx,morphnormal_vertex:lx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:bx,opaque_fragment:Mx,packing:Sx,premultiplied_alpha_fragment:wx,project_vertex:Tx,dithering_fragment:Ex,dithering_pars_fragment:Ax,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Px,shadowmap_vertex:Dx,shadowmask_pars_fragment:Lx,skinbase_vertex:Ux,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:Bx,specularmap_pars_fragment:kx,tonemapping_fragment:zx,tonemapping_pars_fragment:Vx,transmission_fragment:Hx,transmission_pars_fragment:Gx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Yx,background_vert:Kx,background_frag:Zx,backgroundCube_vert:jx,backgroundCube_frag:Jx,cube_vert:$x,cube_frag:Qx,depth_vert:ey,depth_frag:ty,distanceRGBA_vert:ny,distanceRGBA_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:oy,linedashed_frag:ay,meshbasic_vert:cy,meshbasic_frag:ly,meshlambert_vert:hy,meshlambert_frag:uy,meshmatcap_vert:dy,meshmatcap_frag:fy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:_y,meshphysical_vert:xy,meshphysical_frag:yy,meshtoon_vert:vy,meshtoon_frag:by,points_vert:My,points_frag:Sy,shadow_vert:wy,shadow_frag:Ty,sprite_vert:Ey,sprite_frag:Ay},Ne={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},gi={basic:{uniforms:pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([Ne.points,Ne.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([Ne.common,Ne.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([Ne.sprite,Ne.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:pn([Ne.common,Ne.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:pn([Ne.lights,Ne.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};gi.physical={uniforms:pn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ml={r:0,b:0,g:0},zs=new Wn,Ry=new Ze;function Cy(i,e,t,n,s,r,o){let a=new Xe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,R=m(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let R=m(x);R&&(R.isCubeTexture||R.mapping===na)?(h===void 0&&(h=new Je(new hi(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ks(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zs.copy(x.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(zs)),h.material.toneMapped=rt.getTransfer(R.colorSpace)!==dt,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Je(new Qn(2,2),new Ft({name:"BackgroundMaterial",uniforms:ks(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(R.colorSpace)!==dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(ml,ru(i)),n.buffers.color.setClear(ml.r,ml.g,ml.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:g,dispose:b}}function Iy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,O,X,K){let Z=!1,H=u(X,O,C);r!==H&&(r=H,l(r.object)),Z=f(M,X,O,K),Z&&m(M,X,O,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(M,C,O,X),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,O){let X=O.wireframe===!0,K=n[M.id];K===void 0&&(K={},n[M.id]=K);let Z=K[C.id];Z===void 0&&(Z={},K[C.id]=Z);let H=Z[X];return H===void 0&&(H=d(c()),Z[X]=H),H}function d(M){let C=[],O=[],X=[];for(let K=0;K<t;K++)C[K]=0,O[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:X,object:M,attributes:{},index:null}}function f(M,C,O,X){let K=r.attributes,Z=C.attributes,H=0,F=O.getAttributes();for(let q in F)if(F[q].location>=0){let ue=K[q],pe=Z[q];if(pe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),ue===void 0||ue.attribute!==pe||pe&&ue.data!==pe.data)return!0;H++}return r.attributesNum!==H||r.index!==X}function m(M,C,O,X){let K={},Z=C.attributes,H=0,F=O.getAttributes();for(let q in F)if(F[q].location>=0){let ue=Z[q];ue===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let pe={};pe.attribute=ue,ue&&ue.data&&(pe.data=ue.data),K[q]=pe,H++}r.attributes=K,r.attributesNum=H,r.index=X}function _(){let M=r.newAttributes;for(let C=0,O=M.length;C<O;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let O=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;O[M]=1,X[M]===0&&(i.enableVertexAttribArray(M),X[M]=1),K[M]!==C&&(i.vertexAttribDivisor(M,C),K[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let O=0,X=C.length;O<X;O++)C[O]!==M[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function y(M,C,O,X,K,Z,H){H===!0?i.vertexAttribIPointer(M,C,O,K,Z):i.vertexAttribPointer(M,C,O,X,K,Z)}function x(M,C,O,X){_();let K=X.attributes,Z=O.getAttributes(),H=C.defaultAttributeValues;for(let F in Z){let q=Z[F];if(q.location>=0){let ce=K[F];if(ce===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){let ue=ce.normalized,pe=ce.itemSize,Ce=e.get(ce);if(Ce===void 0)continue;let Le=Ce.buffer,We=Ce.type,Ue=Ce.bytesPerElement,ae=We===i.INT||We===i.UNSIGNED_INT||ce.gpuType===Nc;if(ce.isInterleavedBufferAttribute){let le=ce.data,Me=le.stride,ee=ce.offset;if(le.isInstancedInterleavedBuffer){for(let k=0;k<q.locationSize;k++)p(q.location+k,le.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let k=0;k<q.locationSize;k++)g(q.location+k);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let k=0;k<q.locationSize;k++)y(q.location+k,pe/q.locationSize,We,ue,Me*Ue,(ee+pe/q.locationSize*k)*Ue,ae)}else{if(ce.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)p(q.location+le,ce.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let le=0;le<q.locationSize;le++)g(q.location+le);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let le=0;le<q.locationSize;le++)y(q.location+le,pe/q.locationSize,We,ue,pe*Ue,pe/q.locationSize*le*Ue,ae)}}else if(H!==void 0){let ue=H[F];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(q.location,ue);break;case 3:i.vertexAttrib3fv(q.location,ue);break;case 4:i.vertexAttrib4fv(q.location,ue);break;default:i.vertexAttrib1fv(q.location,ue)}}}}b()}function R(){L();for(let M in n){let C=n[M];for(let O in C){let X=C[O];for(let K in X)h(X[K].object),delete X[K];delete C[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let O in C){let X=C[O];for(let K in X)h(X[K].object),delete X[K];delete C[O]}delete n[M.id]}function D(M){for(let C in n){let O=n[C];if(O[M.id]===void 0)continue;let X=O[M.id];for(let K in X)h(X[K].object),delete X[K];delete O[M.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Py(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Ht&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let L=D===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==dn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==fn&&!L)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function Ly(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,y=b*4,x=p.clippingState||null;c.value=x,x=h(m,d,y,f);for(let R=0;R!==y;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Uy(i){let e=new WeakMap;function t(o,a){return a===Dc?o.mapping=Fs:a===Lc&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dc||a===Lc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zr=4,vp=[.125,.215,.35,.446,.526,.582],Gs=20,hu=new yn,bp=new Xe,uu=null,du=0,fu=0,pu=!1,Hs=(1+Math.sqrt(5))/2,kr=1/Hs,Mp=[new N(-Hs,kr,0),new N(Hs,kr,0),new N(-kr,0,Hs),new N(kr,0,Hs),new N(0,Hs,-kr),new N(0,Hs,kr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Ny=new N,ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ny}=r;uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,du,fu),this._renderer.xr.enabled=pu,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:Un,format:Ht,colorSpace:Dt,depthBuffer:!1},s=Sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fy(r)),this._blurMaterial=Oy(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,n,s,r){let c=new jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bp),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new nn({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new Je(new hi,_),p=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(bp),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;gl(s,x*R,y>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;gl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,hu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mp[(s-r-1)%Mp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let p=[],b=0;for(let D=0;D<Gs;++D){let L=D/_,S=Math.exp(-L*L/2);p.push(S),D===0?b+=S:D<g&&(b+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let x=this._sizeLods[s],R=3*x*(s>y-zr?s-y+zr:0),T=4*(this._cubeSize-x);gl(t,R,T,3*x,2*x),c.setRenderTarget(t),c.render(u,hu)}};function Fy(i){let e=[],t=[],n=[],s=i,r=i-zr+1+vp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-zr?c=vp[o-i+zr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let T=0;T<f;T++){let D=T%3*2/3-1,L=T>2?0:-1,S=[D,L,0,D+2/3,L,0,D+2/3,L+1,0,D,L,0,D+2/3,L+1,0,D,L+1,0];b.set(S,_*m*T),y.set(d,g*m*T);let M=[T,T,T,T,T,T];x.set(M,p*m*T)}let R=new At;R.setAttribute("position",new Ct(b,_)),R.setAttribute("uv",new Ct(y,g)),R.setAttribute("faceIndex",new Ct(x,p)),e.push(R),s>zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sp(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Oy(i,e,t){let n=new Float32Array(Gs),s=new N(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function wp(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Tp(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function By(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Dc||c===Lc,h=c===Fs||c===Os;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ss(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ss(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ky(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let y=0,x=b.length;y<x;y+=3){let R=b[y+0],T=b[y+1],D=b[y+2];d.push(R,T,T,D,D,R)}}else if(m!==void 0){let b=m.array;_=m.version;for(let y=0,x=b.length/3-1;y<x;y+=3){let R=y+0,T=y+1,D=y+2;d.push(R,T,T,D,D,R)}}else return;let g=new(su(d)?wo:So)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gy(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*R*4*u),D=new Mo(T,x,R,u);D.type=fn,D.needsUpdate=!0;let L=y*4;for(let M=0;M<u;M++){let C=g[M],O=p[M],X=b[M],K=x*R*4*M;for(let Z=0;Z<C.count;Z++){let H=Z*L;f===!0&&(s.fromBufferAttribute(C,Z),T[K+H+0]=s.x,T[K+H+1]=s.y,T[K+H+2]=s.z,T[K+H+3]=0),m===!0&&(s.fromBufferAttribute(O,Z),T[K+H+4]=s.x,T[K+H+5]=s.y,T[K+H+6]=s.z,T[K+H+7]=0),_===!0&&(s.fromBufferAttribute(X,Z),T[K+H+8]=s.x,T[K+H+9]=s.y,T[K+H+10]=s.z,T[K+H+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new be(x,R)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Wp=new kt,Ep=new Di(1,1),Xp=new Mo,qp=new yr,Yp=new Eo,Ap=[],Rp=[],Cp=new Float32Array(16),Ip=new Float32Array(9),Pp=new Float32Array(4);function Gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ap[s];if(r===void 0&&(r=new Float32Array(s),Ap[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=Rp[e];t===void 0&&(t=new Int32Array(e),Rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Pp.set(n),i.uniformMatrix2fv(this.addr,!1,Pp),Wt(t,n)}}function jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),Wt(t,n)}}function Jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),Wt(t,n)}}function $y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ep.compareFunction=eu,r=Ep):r=Wp,t.setTexture2D(e||r,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qp,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yp,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xp,s)}function hv(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Ky;case 35674:return Zy;case 35675:return jy;case 35676:return Jy;case 5124:case 35670:return $y;case 35667:case 35671:return Qy;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(i,e){i.uniform1fv(this.addr,e)}function dv(i,e){let t=Gr(e,this.size,2);i.uniform2fv(this.addr,t)}function fv(i,e){let t=Gr(e,this.size,3);i.uniform3fv(this.addr,t)}function pv(i,e){let t=Gr(e,this.size,4);i.uniform4fv(this.addr,t)}function mv(i,e){let t=Gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gv(i,e){let t=Gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _v(i,e){let t=Gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xv(i,e){i.uniform1iv(this.addr,e)}function yv(i,e){i.uniform2iv(this.addr,e)}function vv(i,e){i.uniform3iv(this.addr,e)}function bv(i,e){i.uniform4iv(this.addr,e)}function Mv(i,e){i.uniform1uiv(this.addr,e)}function Sv(i,e){i.uniform2uiv(this.addr,e)}function wv(i,e){i.uniform3uiv(this.addr,e)}function Tv(i,e){i.uniform4uiv(this.addr,e)}function Ev(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Wp,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qp,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Yp,r[o])}function Cv(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xp,r[o])}function Iv(i){switch(i){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return bv;case 5125:return Mv;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iv(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Dp(i,e){i.seq.push(e),i.map[e.id]=e}function Pv(i,e,t){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dp(t,l===void 0?new gu(a,i,e):new _u(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new xu(a),Dp(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Pv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Lp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dv=37297,Lv=0;function Uv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Up=new et;function Nv(i){rt._getMatrix(Up,rt.workingColorSpace,i);let e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Np(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Uv(i.getShaderSource(e),a)}else return r}function Fv(i,e){let t=Nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ov(i,e){let t;switch(e){case qf:t="Linear";break;case Yf:t="Reinhard";break;case Kf:t="Cineon";break;case Zf:t="ACESFilmic";break;case Jf:t="AgX";break;case Pc:t="Neutral";break;case jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new N;function Bv(){rt.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function zv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function Fp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Hv,Wv)}var Gv=new Map;function Wv(i,e){let t=tt[e];if(t===void 0){let n=Gv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(i){return i.replace(Xv,qv)}function qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Us?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Kv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(e="ENVMAP_MODE_REFRACTION"),e}function jv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Wf:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function Jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $v(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Yv(t),l=Kv(t),h=Zv(t),u=jv(t),d=Jv(t),f=kv(t),m=zv(r),_=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),p.length>0&&(p+=`
`)):(g=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==ni?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Fv("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=yu(o),o=Fp(o,t),o=Op(o,t),a=yu(a),a=Fp(a,t),a=Op(a,t),o=Bp(o),a=Bp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+o,x=b+p+a,R=Lp(s,s.VERTEX_SHADER,y),T=Lp(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(R)||"",K=s.getShaderInfoLog(T)||"",Z=O.trim(),H=X.trim(),F=K.trim(),q=!0,ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let ue=Np(s,R,"vertex"),pe=Np(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+ue+`
`+pe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(H===""||F==="")&&(ce=!1);ce&&(C.diagnostics={runnable:q,programLog:Z,vertexShader:{log:H,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(R),s.deleteShader(T),L=new Vr(s,_),S=Vv(s,_)}let L;this.getUniforms=function(){return L===void 0&&D(this),L};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Dv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var Qv=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}};function eb(i,e,t,n,s,r,o){let a=new vr,c=new vu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,O,X){let K=O.fog,Z=X.geometry,H=S.isMeshStandardMaterial?O.environment:null,F=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),q=F&&F.mapping===na?F.image.height:null,ce=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pe=ue!==void 0?ue.length:0,Ce=0;Z.morphAttributes.position!==void 0&&(Ce=1),Z.morphAttributes.normal!==void 0&&(Ce=2),Z.morphAttributes.color!==void 0&&(Ce=3);let Le,We,Ue,ae;if(ce){let lt=gi[ce];Le=lt.vertexShader,We=lt.fragmentShader}else Le=S.vertexShader,We=S.fragmentShader,c.update(S),Ue=c.getVertexShaderID(S),ae=c.getFragmentShaderID(S);let le=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ee=X.isInstancedMesh===!0,k=X.isBatchedMesh===!0,W=!!S.map,ye=!!S.matcap,A=!!F,j=!!S.aoMap,Y=!!S.lightMap,z=!!S.bumpMap,U=!!S.normalMap,I=!!S.displacementMap,B=!!S.emissiveMap,$=!!S.metalnessMap,ge=!!S.roughnessMap,Te=S.anisotropy>0,w=S.clearcoat>0,v=S.dispersion>0,G=S.iridescence>0,Q=S.sheen>0,se=S.transmission>0,ie=Te&&!!S.anisotropyMap,Ee=w&&!!S.clearcoatMap,P=w&&!!S.clearcoatNormalMap,re=w&&!!S.clearcoatRoughnessMap,oe=G&&!!S.iridescenceMap,te=G&&!!S.iridescenceThicknessMap,fe=Q&&!!S.sheenColorMap,ve=Q&&!!S.sheenRoughnessMap,xe=!!S.specularMap,Se=!!S.specularColorMap,De=!!S.specularIntensityMap,V=se&&!!S.transmissionMap,me=se&&!!S.thicknessMap,Ae=!!S.gradientMap,ke=!!S.alphaMap,we=S.alphaTest>0,_e=!!S.alphaHash,Ve=!!S.extensions,$e=ni;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&($e=i.toneMapping);let vt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:Le,fragmentShader:We,defines:S.defines,customVertexShaderID:Ue,customFragmentShaderID:ae,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:k,batchingColor:k&&X._colorsTexture!==null,instancing:ee,instancingColor:ee&&X.instanceColor!==null,instancingMorph:ee&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Dt,alphaToCoverage:!!S.alphaToCoverage,map:W,matcap:ye,envMap:A,envMapMode:A&&F.mapping,envMapCubeUVHeight:q,aoMap:j,lightMap:Y,bumpMap:z,normalMap:U,displacementMap:d&&I,emissiveMap:B,normalMapObjectSpace:U&&S.normalMapType===np,normalMapTangentSpace:U&&S.normalMapType===ca,metalnessMap:$,roughnessMap:ge,anisotropy:Te,anisotropyMap:ie,clearcoat:w,clearcoatMap:Ee,clearcoatNormalMap:P,clearcoatRoughnessMap:re,dispersion:v,iridescence:G,iridescenceMap:oe,iridescenceThicknessMap:te,sheen:Q,sheenColorMap:fe,sheenRoughnessMap:ve,specularMap:xe,specularColorMap:Se,specularIntensityMap:De,transmission:se,transmissionMap:V,thicknessMap:me,gradientMap:Ae,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:ke,alphaTest:we,alphaHash:_e,combine:S.combine,mapUv:W&&_(S.map.channel),aoMapUv:j&&_(S.aoMap.channel),lightMapUv:Y&&_(S.lightMap.channel),bumpMapUv:z&&_(S.bumpMap.channel),normalMapUv:U&&_(S.normalMap.channel),displacementMapUv:I&&_(S.displacementMap.channel),emissiveMapUv:B&&_(S.emissiveMap.channel),metalnessMapUv:$&&_(S.metalnessMap.channel),roughnessMapUv:ge&&_(S.roughnessMap.channel),anisotropyMapUv:ie&&_(S.anisotropyMap.channel),clearcoatMapUv:Ee&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:P&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(S.sheenRoughnessMap.channel),specularMapUv:xe&&_(S.specularMap.channel),specularColorMapUv:Se&&_(S.specularColorMap.channel),specularIntensityMapUv:De&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:me&&_(S.thicknessMap.channel),alphaMapUv:ke&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(U||Te),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Z.attributes.uv&&(W||ke),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:X.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:W&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:B&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===un,flipSided:S.side===Vt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&S.extensions.multiDraw===!0||k)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=m[S.type],C;if(M){let O=gi[M];C=fp.clone(O.uniforms)}else C=S.uniforms;return C}function R(S,M){let C;for(let O=0,X=h.length;O<X;O++){let K=h[O];if(K.cacheKey===M){C=K,++C.usedTimes;break}}return C===void 0&&(C=new $v(i,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function D(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:L}}function tb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||nb),n.length>1&&n.sort(d||zp),s.length>1&&s.sort(d||zp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ib(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function rb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ob=0;function ab(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cb(i){let e=new sb,t=rb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Ze,o=new Ze;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,y=0,x=0,R=0,T=0,D=0;l.sort(ab);for(let S=0,M=l.length;S<M;S++){let C=l[S],O=C.color,X=C.intensity,K=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*X,u+=O.g*X,d+=O.b*X;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],X);D++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,q=t.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=H,f++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(O).multiplyScalar(X),H.distance=K,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;let F=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,F.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=F.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Z,x++}_++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(O).multiplyScalar(X),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=H,g++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let F=C.shadow,q=t.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,q.shadowCameraNear=F.camera.near,q.shadowCameraFar=F.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=H,m++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(X),H.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==R||L.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=R,L.numLightProbes=D,n.version=ob++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Hp(i){let e=new cb(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hp(i),e.set(s,[a])):r>=o.length?(a=new Hp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function db(i,e,t){let n=new Tr,s=new be,r=new be,o=new ct,a=new fc({depthPacking:tp}),c=new pc,l={},h=t.maxTextureSize,u={[$n]:Vt,[Vt]:$n,[un]:un},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(T,D,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ki),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=p!==mi&&this.type===mi,K=p===mi&&this.type!==mi;for(let Z=0,H=T.length;Z<H;Z++){let F=T[Z],q=F.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ce=q.getFrameExtents();if(s.multiply(ce),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,q.mapSize.y=r.y)),q.map===null||X===!0||K===!0){let pe=this.type!==mi?{minFilter:Pt,magFilter:Pt}:{};q.map!==null&&q.map.dispose(),q.map=new tn(s.x,s.y,pe),q.map.texture.name=F.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ue=q.getViewportCount();for(let pe=0;pe<ue;pe++){let Ce=q.getViewport(pe);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),O.viewport(o),q.updateMatrices(F,pe),n=q.getFrustum(),x(D,L,q.camera,F,this.type)}q.isPointLightShadow!==!0&&this.type===mi&&b(q,L),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function b(T,D){let L=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,L,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,L,f,_,null)}function y(T,D,L,S){let M=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let O=M.uuid,X=D.uuid,K=l[O];K===void 0&&(K={},l[O]=K);let Z=K[X];Z===void 0&&(Z=M.clone(),K[X]=Z,D.addEventListener("dispose",R)),M=Z}if(M.visible=D.visible,M.wireframe=D.wireframe,S===mi?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=L}return M}function x(T,D,L,S,M){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===mi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let X=e.update(T),K=T.material;if(Array.isArray(K)){let Z=X.groups;for(let H=0,F=Z.length;H<F;H++){let q=Z[H],ce=K[q.materialIndex];if(ce&&ce.visible){let ue=y(T,ce,S,M);T.onBeforeShadow(i,T,D,L,X,ue,q),i.renderBufferDirect(L,null,X,ue,T,q),T.onAfterShadow(i,T,D,L,X,ue,q)}}}else if(K.visible){let Z=y(T,K,S,M);T.onBeforeShadow(i,T,D,L,X,Z,null),i.renderBufferDirect(L,null,X,Z,T,null),T.onAfterShadow(i,T,D,L,X,Z,null)}}let O=T.children;for(let X=0,K=O.length;X<K;X++)x(O[X],D,L,S,M)}function R(T){T.target.removeEventListener("dispose",R);for(let L in l){let S=l[L],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var fb={[Sc]:wc,[Tc]:Rc,[Ec]:Cc,[vs]:Ac,[wc]:Sc,[Rc]:Tc,[Cc]:Ec,[Ac]:vs};function pb(i,e){function t(){let V=!1,me=new ct,Ae=null,ke=new ct(0,0,0,0);return{setMask:function(we){Ae!==we&&!V&&(i.colorMask(we,we,we,we),Ae=we)},setLocked:function(we){V=we},setClear:function(we,_e,Ve,$e,vt){vt===!0&&(we*=$e,_e*=$e,Ve*=$e),me.set(we,_e,Ve,$e),ke.equals(me)===!1&&(i.clearColor(we,_e,Ve,$e),ke.copy(me))},reset:function(){V=!1,Ae=null,ke.set(-1,0,0,0)}}}function n(){let V=!1,me=!1,Ae=null,ke=null,we=null;return{setReversed:function(_e){if(me!==_e){let Ve=e.get("EXT_clip_control");_e?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),me=_e;let $e=we;we=null,this.setClear($e)}},getReversed:function(){return me},setTest:function(_e){_e?le(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(_e){Ae!==_e&&!V&&(i.depthMask(_e),Ae=_e)},setFunc:function(_e){if(me&&(_e=fb[_e]),ke!==_e){switch(_e){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=_e}},setLocked:function(_e){V=_e},setClear:function(_e){we!==_e&&(me&&(_e=1-_e),i.clearDepth(_e),we=_e)},reset:function(){V=!1,Ae=null,ke=null,we=null,me=!1}}}function s(){let V=!1,me=null,Ae=null,ke=null,we=null,_e=null,Ve=null,$e=null,vt=null;return{setTest:function(lt){V||(lt?le(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(lt){me!==lt&&!V&&(i.stencilMask(lt),me=lt)},setFunc:function(lt,Mi,ri){(Ae!==lt||ke!==Mi||we!==ri)&&(i.stencilFunc(lt,Mi,ri),Ae=lt,ke=Mi,we=ri)},setOp:function(lt,Mi,ri){(_e!==lt||Ve!==Mi||$e!==ri)&&(i.stencilOp(lt,Mi,ri),_e=lt,Ve=Mi,$e=ri)},setLocked:function(lt){V=lt},setClear:function(lt){vt!==lt&&(i.clearStencil(lt),vt=lt)},reset:function(){V=!1,me=null,Ae=null,ke=null,we=null,_e=null,Ve=null,$e=null,vt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,y=null,x=null,R=null,T=null,D=new Xe(0,0,0),L=0,S=!1,M=null,C=null,O=null,X=null,K=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,F=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=F>=1):q.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=F>=2);let ce=null,ue={},pe=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Le=new ct().fromArray(pe),We=new ct().fromArray(Ce);function Ue(V,me,Ae,ke){let we=new Uint8Array(4),_e=i.createTexture();i.bindTexture(V,_e),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Ae;Ve++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(me+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return _e}let ae={};ae[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(vs),z(!1),U(Hh),le(i.CULL_FACE),j(ki);function le(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Me(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ee(V,me){return u[V]!==me?(i.bindFramebuffer(V,me),u[V]=me,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function k(V,me){let Ae=f,ke=!1;if(V){Ae=d.get(me),Ae===void 0&&(Ae=[],d.set(me,Ae));let we=V.textures;if(Ae.length!==we.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ve=we.length;_e<Ve;_e++)Ae[_e]=i.COLOR_ATTACHMENT0+_e;Ae.length=we.length,ke=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ae)}function W(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let ye={[Ji]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};ye[Pf]=i.MIN,ye[Df]=i.MAX;let A={[ea]:i.ZERO,[ta]:i.ONE,[Lf]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function j(V,me,Ae,ke,we,_e,Ve,$e,vt,lt){if(V===ki){_===!0&&(Me(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),V!==Mc){if(V!==g||lt!==S){if((p!==Ji||x!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,x=Ji),lt)switch(V){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,R=null,T=null,D.set(0,0,0),L=0,g=V,S=lt}return}we=we||me,_e=_e||Ae,Ve=Ve||ke,(me!==p||we!==x)&&(i.blendEquationSeparate(ye[me],ye[we]),p=me,x=we),(Ae!==b||ke!==y||_e!==R||Ve!==T)&&(i.blendFuncSeparate(A[Ae],A[ke],A[_e],A[Ve]),b=Ae,y=ke,R=_e,T=Ve),($e.equals(D)===!1||vt!==L)&&(i.blendColor($e.r,$e.g,$e.b,vt),D.copy($e),L=vt),g=V,S=!1}function Y(V,me){V.side===un?Me(i.CULL_FACE):le(i.CULL_FACE);let Ae=V.side===Vt;me&&(Ae=!Ae),z(Ae),V.blending===ys&&V.transparent===!1?j(ki):j(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ke=V.stencilWrite;a.setTest(ke),ke&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),B(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function U(V){V!==Ef?(le(i.CULL_FACE),V!==C&&(V===Hh?i.cullFace(i.BACK):V===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),C=V}function I(V){V!==O&&(H&&i.lineWidth(V),O=V)}function B(V,me,Ae){V?(le(i.POLYGON_OFFSET_FILL),(X!==me||K!==Ae)&&(i.polygonOffset(me,Ae),X=me,K=Ae)):Me(i.POLYGON_OFFSET_FILL)}function $(V){V?le(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ge(V){V===void 0&&(V=i.TEXTURE0+Z-1),ce!==V&&(i.activeTexture(V),ce=V)}function Te(V,me,Ae){Ae===void 0&&(ce===null?Ae=i.TEXTURE0+Z-1:Ae=ce);let ke=ue[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},ue[Ae]=ke),(ke.type!==V||ke.texture!==me)&&(ce!==Ae&&(i.activeTexture(Ae),ce=Ae),i.bindTexture(V,me||ae[V]),ke.type=V,ke.texture=me)}function w(){let V=ue[ce];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function P(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(V){Le.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Le.copy(V))}function ve(V){We.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),We.copy(V))}function xe(V,me){let Ae=l.get(me);Ae===void 0&&(Ae=new WeakMap,l.set(me,Ae));let ke=Ae.get(V);ke===void 0&&(ke=i.getUniformBlockIndex(me,V.name),Ae.set(V,ke))}function Se(V,me){let ke=l.get(me).get(V);c.get(me)!==ke&&(i.uniformBlockBinding(me,ke,V.__bindingPointIndex),c.set(me,ke))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,ue={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,y=null,x=null,R=null,T=null,D=new Xe(0,0,0),L=0,S=!1,M=null,C=null,O=null,X=null,K=null,Le.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Me,bindFramebuffer:ee,drawBuffers:k,useProgram:W,setBlending:j,setMaterial:Y,setFlipSided:z,setCullFace:U,setLineWidth:I,setPolygonOffset:B,setScissorTest:$,activeTexture:ge,bindTexture:Te,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:oe,texImage3D:te,updateUBOMapping:xe,uniformBlockBinding:Se,texStorage2D:P,texStorage3D:re,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ee,scissor:fe,viewport:ve,reset:De}}function mb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return f?new OffscreenCanvas(w,v):gr("canvas")}function _(w,v,G){let Q=1,se=Te(w);if((se.width>G||se.height>G)&&(Q=G/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ie=Math.floor(Q*se.width),Ee=Math.floor(Q*se.height);u===void 0&&(u=m(ie,Ee));let P=v?m(ie,Ee):u;return P.width=ie,P.height=Ee,P.getContext("2d").drawImage(w,0,0,ie,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ie+"x"+Ee+")."),P}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,v,G,Q,se=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=v;if(v===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),v===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),v===i.RGBA){let Ee=se?vo:rt.getTransfer(Q);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=Ee===dt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(w,v){let G;return w?v===null||v===is||v===Nr?G=i.DEPTH24_STENCIL8:v===fn?G=i.DEPTH32F_STENCIL8:v===Ur&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===is||v===Nr?G=i.DEPTH_COMPONENT24:v===fn?G=i.DEPTH_COMPONENT32F:v===Ur&&(G=i.DEPTH_COMPONENT16),G}function R(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pt&&w.minFilter!==St?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function T(w){let v=w.target;v.removeEventListener("dispose",T),L(v),v.isVideoTexture&&h.delete(v)}function D(w){let v=w.target;v.removeEventListener("dispose",D),M(v)}function L(w){let v=n.get(w);if(v.__webglInit===void 0)return;let G=w.source,Q=d.get(G);if(Q){let se=Q[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(w),Object.keys(Q).length===0&&d.delete(G)}n.remove(w)}function S(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let G=w.source,Q=d.get(G);delete Q[v.__cacheKey],o.memory.textures--}function M(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let se=0;se<v.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(v.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=w.textures;for(let Q=0,se=G.length;Q<se;Q++){let ie=n.get(G[Q]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(w)}let C=0;function O(){C=0}function X(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function K(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Z(w,v){let G=n.get(w);if(w.isVideoTexture&&$(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(G,w,v);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function H(w,v){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){ae(G,w,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function F(w,v){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){ae(G,w,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function q(w,v){let G=n.get(w);if(w.version>0&&G.__version!==w.version){le(G,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let ce={[ln]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},ue={[Pt]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},pe={[ip]:i.NEVER,[lp]:i.ALWAYS,[sp]:i.LESS,[eu]:i.LEQUAL,[rp]:i.EQUAL,[cp]:i.GEQUAL,[op]:i.GREATER,[ap]:i.NOTEQUAL};function Ce(w,v){if(v.type===fn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===St||v.magFilter===Lr||v.magFilter===Bs||v.magFilter===wn||v.minFilter===St||v.minFilter===Lr||v.minFilter===Bs||v.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ce[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ce[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ce[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ue[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ue[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==Bs&&v.minFilter!==wn||v.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Le(w,v){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",T));let Q=v.source,se=d.get(Q);se===void 0&&(se={},d.set(Q,se));let ie=K(v);if(ie!==w.__cacheKey){se[ie]===void 0&&(se[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[ie].usedTimes++;let Ee=se[w.__cacheKey];Ee!==void 0&&(se[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(v)),w.__cacheKey=ie,w.__webglTexture=se[ie].texture}return G}function We(w,v,G){return Math.floor(Math.floor(w/G)/v)}function Ue(w,v,G,Q){let ie=w.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,Q,v.data);else{ie.sort((te,fe)=>te.start-fe.start);let Ee=0;for(let te=1;te<ie.length;te++){let fe=ie[Ee],ve=ie[te],xe=fe.start+fe.count,Se=We(ve.start,v.width,4),De=We(fe.start,v.width,4);ve.start<=xe+1&&Se===De&&We(ve.start+ve.count-1,v.width,4)===Se?fe.count=Math.max(fe.count,ve.start+ve.count-fe.start):(++Ee,ie[Ee]=ve)}ie.length=Ee+1;let P=i.getParameter(i.UNPACK_ROW_LENGTH),re=i.getParameter(i.UNPACK_SKIP_PIXELS),oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let te=0,fe=ie.length;te<fe;te++){let ve=ie[te],xe=Math.floor(ve.start/4),Se=Math.ceil(ve.count/4),De=xe%v.width,V=Math.floor(xe/v.width),me=Se,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,De,V,me,Ae,G,Q,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,P),i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function ae(w,v,G){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let se=Le(w,v),ie=v.source;t.bindTexture(Q,w.__webglTexture,i.TEXTURE0+G);let Ee=n.get(ie);if(ie.version!==Ee.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let P=rt.getPrimaries(rt.workingColorSpace),re=v.colorSpace===zi?null:rt.getPrimaries(v.colorSpace),oe=v.colorSpace===zi||P===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let te=_(v.image,!1,s.maxTextureSize);te=ge(v,te);let fe=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),xe=y(v.internalFormat,fe,ve,v.colorSpace,v.isVideoTexture);Ce(Q,v);let Se,De=v.mipmaps,V=v.isVideoTexture!==!0,me=Ee.__version===void 0||se===!0,Ae=ie.dataReady,ke=R(v,te);if(v.isDepthTexture)xe=x(v.format===Fr,v.type),me&&(V?t.texStorage2D(i.TEXTURE_2D,1,xe,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,xe,te.width,te.height,0,fe,ve,null));else if(v.isDataTexture)if(De.length>0){V&&me&&t.texStorage2D(i.TEXTURE_2D,ke,xe,De[0].width,De[0].height);for(let we=0,_e=De.length;we<_e;we++)Se=De[we],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,ve,Se.data):t.texImage2D(i.TEXTURE_2D,we,xe,Se.width,Se.height,0,fe,ve,Se.data);v.generateMipmaps=!1}else V?(me&&t.texStorage2D(i.TEXTURE_2D,ke,xe,te.width,te.height),Ae&&Ue(v,te,fe,ve)):t.texImage2D(i.TEXTURE_2D,0,xe,te.width,te.height,0,fe,ve,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){V&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,xe,De[0].width,De[0].height,te.depth);for(let we=0,_e=De.length;we<_e;we++)if(Se=De[we],v.format!==Ht)if(fe!==null)if(V){if(Ae)if(v.layerUpdates.size>0){let Ve=lu(Se.width,Se.height,v.format,v.type);for(let $e of v.layerUpdates){let vt=Se.data.subarray($e*Ve/Se.data.BYTES_PER_ELEMENT,($e+1)*Ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,$e,Se.width,Se.height,1,fe,vt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,te.depth,fe,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,xe,Se.width,Se.height,te.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,te.depth,fe,ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,xe,Se.width,Se.height,te.depth,0,fe,ve,Se.data)}else{V&&me&&t.texStorage2D(i.TEXTURE_2D,ke,xe,De[0].width,De[0].height);for(let we=0,_e=De.length;we<_e;we++)Se=De[we],v.format!==Ht?fe!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,we,xe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ae&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,ve,Se.data):t.texImage2D(i.TEXTURE_2D,we,xe,Se.width,Se.height,0,fe,ve,Se.data)}else if(v.isDataArrayTexture)if(V){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,xe,te.width,te.height,te.depth),Ae)if(v.layerUpdates.size>0){let we=lu(te.width,te.height,v.format,v.type);for(let _e of v.layerUpdates){let Ve=te.data.subarray(_e*we/te.data.BYTES_PER_ELEMENT,(_e+1)*we/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,te.width,te.height,1,fe,ve,Ve)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,ve,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,te.width,te.height,te.depth,0,fe,ve,te.data);else if(v.isData3DTexture)V?(me&&t.texStorage3D(i.TEXTURE_3D,ke,xe,te.width,te.height,te.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,ve,te.data)):t.texImage3D(i.TEXTURE_3D,0,xe,te.width,te.height,te.depth,0,fe,ve,te.data);else if(v.isFramebufferTexture){if(me)if(V)t.texStorage2D(i.TEXTURE_2D,ke,xe,te.width,te.height);else{let we=te.width,_e=te.height;for(let Ve=0;Ve<ke;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,xe,we,_e,0,fe,ve,null),we>>=1,_e>>=1}}else if(De.length>0){if(V&&me){let we=Te(De[0]);t.texStorage2D(i.TEXTURE_2D,ke,xe,we.width,we.height)}for(let we=0,_e=De.length;we<_e;we++)Se=De[we],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,fe,ve,Se):t.texImage2D(i.TEXTURE_2D,we,xe,fe,ve,Se);v.generateMipmaps=!1}else if(V){if(me){let we=Te(te);t.texStorage2D(i.TEXTURE_2D,ke,xe,we.width,we.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,ve,te)}else t.texImage2D(i.TEXTURE_2D,0,xe,fe,ve,te);g(v)&&p(Q),Ee.__version=ie.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function le(w,v,G){if(v.image.length!==6)return;let Q=Le(w,v),se=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let ie=n.get(se);if(se.version!==ie.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let Ee=rt.getPrimaries(rt.workingColorSpace),P=v.colorSpace===zi?null:rt.getPrimaries(v.colorSpace),re=v.colorSpace===zi||Ee===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,fe=[];for(let _e=0;_e<6;_e++)!oe&&!te?fe[_e]=_(v.image[_e],!0,s.maxCubemapSize):fe[_e]=te?v.image[_e].image:v.image[_e],fe[_e]=ge(v,fe[_e]);let ve=fe[0],xe=r.convert(v.format,v.colorSpace),Se=r.convert(v.type),De=y(v.internalFormat,xe,Se,v.colorSpace),V=v.isVideoTexture!==!0,me=ie.__version===void 0||Q===!0,Ae=se.dataReady,ke=R(v,ve);Ce(i.TEXTURE_CUBE_MAP,v);let we;if(oe){V&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,De,ve.width,ve.height);for(let _e=0;_e<6;_e++){we=fe[_e].mipmaps;for(let Ve=0;Ve<we.length;Ve++){let $e=we[Ve];v.format!==Ht?xe!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,$e.width,$e.height,xe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,De,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,$e.width,$e.height,xe,Se,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,De,$e.width,$e.height,0,xe,Se,$e.data)}}}else{if(we=v.mipmaps,V&&me){we.length>0&&ke++;let _e=Te(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,De,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(te){V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe[_e].width,fe[_e].height,xe,Se,fe[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,De,fe[_e].width,fe[_e].height,0,xe,Se,fe[_e].data);for(let Ve=0;Ve<we.length;Ve++){let vt=we[Ve].image[_e].image;V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,vt.width,vt.height,xe,Se,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,De,vt.width,vt.height,0,xe,Se,vt.data)}}else{V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,xe,Se,fe[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,De,xe,Se,fe[_e]);for(let Ve=0;Ve<we.length;Ve++){let $e=we[Ve];V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,xe,Se,$e.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,De,xe,Se,$e.image[_e])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),ie.__version=se.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Me(w,v,G,Q,se,ie){let Ee=r.convert(G.format,G.colorSpace),P=r.convert(G.type),re=y(G.internalFormat,Ee,P,G.colorSpace),oe=n.get(v),te=n.get(G);if(te.__renderTarget=v,!oe.__hasExternalTextures){let fe=Math.max(1,v.width>>ie),ve=Math.max(1,v.height>>ie);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ie,re,fe,ve,v.depth,0,Ee,P,null):t.texImage2D(se,ie,re,fe,ve,0,Ee,P,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),B(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,te.__webglTexture,0,I(v)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,te.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(w,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let Q=v.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,ie=x(v.stencilBuffer,se),Ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=I(v);B(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,ie,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,P,ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,w)}else{let Q=v.textures;for(let se=0;se<Q.length;se++){let ie=Q[se],Ee=r.convert(ie.format,ie.colorSpace),P=r.convert(ie.type),re=y(ie.internalFormat,Ee,P,ie.colorSpace),oe=I(v);G&&B(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,re,v.width,v.height):B(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,re,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,re,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function k(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(v.depthTexture);Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let se=Q.__webglTexture,ie=I(v);if(v.depthTexture.format===mr)B(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(v.depthTexture.format===Fr)B(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function W(w){let v=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=Q}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Q=w.texture.mipmaps;Q&&Q.length>0?k(v.__webglFramebuffer[0],w):k(v.__webglFramebuffer,w)}else if(G){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),ee(v.__webglDepthbuffer[Q],w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ie)}}else{let Q=w.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ee(v.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(w,v,G){let Q=n.get(w);v!==void 0&&Me(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&W(w)}function A(w){let v=w.texture,G=n.get(w),Q=n.get(v);w.addEventListener("dispose",D);let se=w.textures,ie=w.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,o.memory.textures++),ie){G.__webglFramebuffer=[];for(let P=0;P<6;P++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[P]=[];for(let re=0;re<v.mipmaps.length;re++)G.__webglFramebuffer[P][re]=i.createFramebuffer()}else G.__webglFramebuffer[P]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let P=0;P<v.mipmaps.length;P++)G.__webglFramebuffer[P]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let P=0,re=se.length;P<re;P++){let oe=n.get(se[P]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&B(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let P=0;P<se.length;P++){let re=se[P];G.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[P]);let oe=r.convert(re.format,re.colorSpace),te=r.convert(re.type),fe=y(re.internalFormat,oe,te,re.colorSpace,w.isXRRenderTarget===!0),ve=I(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,G.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,v);for(let P=0;P<6;P++)if(v.mipmaps&&v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)Me(G.__webglFramebuffer[P][re],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,re);else Me(G.__webglFramebuffer[P],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);g(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let P=0,re=se.length;P<re;P++){let oe=se[P],te=n.get(oe),fe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,te.__webglTexture),Ce(fe,oe),Me(G.__webglFramebuffer,w,oe,i.COLOR_ATTACHMENT0+P,fe,0),g(oe)&&p(fe)}t.unbindTexture()}else{let P=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Q.__webglTexture),Ce(P,v),v.mipmaps&&v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)Me(G.__webglFramebuffer[re],w,v,i.COLOR_ATTACHMENT0,P,re);else Me(G.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,P,0);g(v)&&p(P),t.unbindTexture()}w.depthBuffer&&W(w)}function j(w){let v=w.textures;for(let G=0,Q=v.length;G<Q;G++){let se=v[G];if(g(se)){let ie=b(w),Ee=n.get(se).__webglTexture;t.bindTexture(ie,Ee),p(ie),t.unbindTexture()}}}let Y=[],z=[];function U(w){if(w.samples>0){if(B(w)===!1){let v=w.textures,G=w.width,Q=w.height,se=i.COLOR_BUFFER_BIT,ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(w),P=v.length>1;if(P)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let re=w.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[oe]);let te=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,se,i.NEAREST),c===!0&&(Y.length=0,z.length=0,Y.push(i.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Y.push(ie),z.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[oe]);let te=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function I(w){return Math.min(s.maxSamples,w.samples)}function B(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function ge(w,v){let G=w.colorSpace,Q=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Dt&&G!==zi&&(rt.getTransfer(G)===dt?(Q!==Ht||se!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=F,this.setTextureCube=q,this.rebindTextures=ye,this.setupRenderTarget=A,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=B}function gb(i,e){function t(n,s=zi){let r,o=rt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Ht)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Or)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===$h)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Hc||n===Gc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===Zc||n===jc||n===Jc||n===$c||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===ll||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:_b,fragmentShader:xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Mu,p={},b=t.getContextAttributes(),y=null,x=null,R=[],T=[],D=new be,L=null,S=new jt;S.viewport=new ct;let M=new jt;M.viewport=new ct;let C=[S,M],O=new bc,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let le=R[ae];return le===void 0&&(le=new br,R[ae]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ae){let le=R[ae];return le===void 0&&(le=new br,R[ae]=le),le.getGripSpace()},this.getHand=function(ae){let le=R[ae];return le===void 0&&(le=new br,R[ae]=le),le.getHandSpace()};function Z(ae){let le=T.indexOf(ae.inputSource);if(le===-1)return;let Me=R[le];Me!==void 0&&(Me.update(ae.inputSource,ae.frame,l||o),Me.dispatchEvent({type:ae.type,data:ae.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",F);for(let ae=0;ae<R.length;ae++){let le=T[ae];le!==null&&(T[ae]=null,R[ae].disconnect(le))}X=null,K=null,g.reset();for(let ae in p)delete p[ae];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ee=null,k=null;b.depth&&(k=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?Fr:mr,ee=b.stencil?Nr:is);let W={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(W),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new tn(d.textureWidth,d.textureHeight,{format:Ht,type:dn,depthTexture:new Di(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new tn(f.framebufferWidth,f.framebufferHeight,{format:Ht,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(ae){for(let le=0;le<ae.removed.length;le++){let Me=ae.removed[le],ee=T.indexOf(Me);ee>=0&&(T[ee]=null,R[ee].disconnect(Me))}for(let le=0;le<ae.added.length;le++){let Me=ae.added[le],ee=T.indexOf(Me);if(ee===-1){for(let W=0;W<R.length;W++)if(W>=T.length){T.push(Me),ee=W;break}else if(T[W]===null){T[W]=Me,ee=W;break}if(ee===-1)break}let k=R[ee];k&&k.connect(Me)}}let q=new N,ce=new N;function ue(ae,le,Me){q.setFromMatrixPosition(le.matrixWorld),ce.setFromMatrixPosition(Me.matrixWorld);let ee=q.distanceTo(ce),k=le.projectionMatrix.elements,W=Me.projectionMatrix.elements,ye=k[14]/(k[10]-1),A=k[14]/(k[10]+1),j=(k[9]+1)/k[5],Y=(k[9]-1)/k[5],z=(k[8]-1)/k[0],U=(W[8]+1)/W[0],I=ye*z,B=ye*U,$=ee/(-z+U),ge=$*-z;if(le.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(ge),ae.translateZ($),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),k[10]===-1)ae.projectionMatrix.copy(le.projectionMatrix),ae.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Te=ye+$,w=A+$,v=I-ge,G=B+(ee-ge),Q=j*A/w*Te,se=Y*A/w*Te;ae.projectionMatrix.makePerspective(v,G,Q,se,Te,w),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function pe(ae,le){le===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(le.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let le=ae.near,Me=ae.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),O.near=M.near=S.near=le,O.far=M.far=S.far=Me,(X!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,K=O.far),O.layers.mask=ae.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let ee=ae.parent,k=O.cameras;pe(O,ee);for(let W=0;W<k.length;W++)pe(k[W],ee);k.length===2?ue(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),Ce(ae,O,ee)};function Ce(ae,le,Me){Me===null?ae.matrix.copy(le.matrixWorld):(ae.matrix.copy(Me.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(le.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(le.projectionMatrix),ae.projectionMatrixInverse.copy(le.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ss*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ae){c=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(ae){return p[ae]};let Le=null;function We(ae,le){if(h=le.getViewerPose(l||o),m=le,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ee=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,ee=!0);for(let A=0;A<Me.length;A++){let j=Me[A],Y=null;if(f!==null)Y=f.getViewport(j);else{let U=u.getViewSubImage(d,j);Y=U.viewport,A===0&&(e.setRenderTargetTextures(x,U.colorTexture,U.depthStencilTexture),e.setRenderTarget(x))}let z=C[A];z===void 0&&(z=new jt,z.layers.enable(A),z.viewport=new ct,C[A]=z),z.matrix.fromArray(j.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(j.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Y.x,Y.y,Y.width,Y.height),A===0&&(O.matrix.copy(z.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ee===!0&&O.cameras.push(z)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let A=u.getDepthInformation(Me[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(k&&k.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<Me.length;A++){let j=Me[A].camera;if(j){let Y=p[j];Y||(Y=new Po,p[j]=Y);let z=u.getCameraImage(j);Y.sourceTexture=z}}}}for(let Me=0;Me<R.length;Me++){let ee=T[Me],k=R[Me];ee!==null&&k!==void 0&&k.update(ee,le,l||o)}Le&&Le(ae,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Ue=new Gp;Ue.setAnimationLoop(We),this.setAnimationLoop=function(ae){Le=ae},this.dispose=function(){}}},Vs=new Wn,yb=new Ze;function vb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ru(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,x=b.envMapRotation;y&&(g.envMap.value=y,Vs.copy(x),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),g.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(Vs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let x=y.program;n.uniformBlockBinding(b,x)}function l(b,y){let x=s[b.id];x===void 0&&(m(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(b,R);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let y=u();b.__bindingPointIndex=y;let x=i.createBuffer(),R=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],x=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,D=x.length;T<D;T++){let L=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=L.length;S<M;S++){let C=L[S];if(f(C,T,S,R)===!0){let O=C.__offset,X=Array.isArray(C.value)?C.value:[C.value],K=0;for(let Z=0;Z<X.length;Z++){let H=X[Z],F=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+K,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,K),K+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,x,R){let T=b.value,D=y+"_"+x;if(R[D]===void 0)return typeof T=="number"||typeof T=="boolean"?R[D]=T:R[D]=T.clone(),!0;{let L=R[D];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[D]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(b){let y=b.uniforms,x=0,R=16;for(let D=0,L=y.length;D<L;D++){let S=Array.isArray(y[D])?y[D]:[y[D]];for(let M=0,C=S.length;M<C;M++){let O=S[M],X=Array.isArray(O.value)?O.value:[O.value];for(let K=0,Z=X.length;K<Z;K++){let H=X[K],F=_(H),q=x%R,ce=q%F.boundary,ue=q+ce;x+=ce,ue!==0&&R-ue<F.storage&&(x+=R-ue),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=F.storage}}}let T=x%R;return T>0&&(x+=R-T),b.__size=x,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Hr=class{constructor(e={}){let{canvas:t=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=ut;let T=0,D=0,L=null,S=-1,M=null,C=new ct,O=new ct,X=null,K=new Xe(0),Z=0,H=t.width,F=t.height,q=1,ce=null,ue=null,pe=new ct(0,0,H,F),Ce=new ct(0,0,H,F),Le=!1,We=new Tr,Ue=!1,ae=!1,le=new Ze,Me=new N,ee=new ct,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function ye(){return L===null?q:1}let A=n;function j(E,J){return t.getContext(E,J)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",we,!1),A===null){let J="webgl2";if(A=j(J,E),A===null)throw j(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Y,z,U,I,B,$,ge,Te,w,v,G,Q,se,ie,Ee,P,re,oe,te,fe,ve,xe,Se,De;function V(){Y=new ky(A),Y.init(),xe=new gb(A,Y),z=new Dy(A,Y,e,xe),U=new pb(A,Y),z.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),I=new Hy(A),B=new tb,$=new mb(A,Y,U,B,z,xe,I),ge=new Uy(x),Te=new By(x),w=new K0(A),Se=new Iy(A,w),v=new zy(A,w,I,Se),G=new Wy(A,v,w,I),te=new Gy(A,z,$),P=new Ly(B),Q=new eb(x,ge,Te,Y,z,Se,P),se=new vb(x,B),ie=new ib,Ee=new lb(Y),oe=new Cy(x,ge,Te,U,G,f,c),re=new db(x,G,z),De=new bb(A,I,z,U),fe=new Py(A,Y,I),ve=new Vy(A,Y,I),I.programs=Q.programs,x.capabilities=z,x.extensions=Y,x.properties=B,x.renderLists=ie,x.shadowMap=re,x.state=U,x.info=I}V();let me=new Su(x,A);this.xr=me,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let E=Y.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Y.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(H,F,!1))},this.getSize=function(E){return E.set(H,F)},this.setSize=function(E,J,he=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,F=J,t.width=Math.floor(E*q),t.height=Math.floor(J*q),he===!0&&(t.style.width=E+"px",t.style.height=J+"px"),this.setViewport(0,0,E,J)},this.getDrawingBufferSize=function(E){return E.set(H*q,F*q).floor()},this.setDrawingBufferSize=function(E,J,he){H=E,F=J,q=he,t.width=Math.floor(E*he),t.height=Math.floor(J*he),this.setViewport(0,0,E,J)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,J,he,de){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,J,he,de),U.viewport(C.copy(pe).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,J,he,de){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,J,he,de),U.scissor(O.copy(Ce).multiplyScalar(q).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){U.setScissorTest(Le=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(E=!0,J=!0,he=!0){let de=0;if(E){let ne=!1;if(L!==null){let Re=L.texture.format;ne=Re===zc||Re===kc||Re===Bc}if(ne){let Re=L.texture.type,Oe=Re===dn||Re===is||Re===Ur||Re===Nr||Re===Fc||Re===Oc,He=oe.getClearColor(),ze=oe.getClearAlpha(),Ke=He.r,je=He.g,qe=He.b;Oe?(m[0]=Ke,m[1]=je,m[2]=qe,m[3]=ze,A.clearBufferuiv(A.COLOR,0,m)):(_[0]=Ke,_[1]=je,_[2]=qe,_[3]=ze,A.clearBufferiv(A.COLOR,0,_))}else de|=A.COLOR_BUFFER_BIT}J&&(de|=A.DEPTH_BUFFER_BIT),he&&(de|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",we,!1),oe.dispose(),ie.dispose(),Ee.dispose(),B.dispose(),ge.dispose(),Te.dispose(),G.dispose(),Se.dispose(),De.dispose(),Q.dispose(),me.dispose(),me.removeEventListener("sessionstart",ri),me.removeEventListener("sessionend",Pd),ds.stop()};function Ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=I.autoReset,J=re.enabled,he=re.autoUpdate,de=re.needsUpdate,ne=re.type;V(),I.autoReset=E,re.enabled=J,re.autoUpdate=he,re.needsUpdate=de,re.type=ne}function we(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){let J=E.target;J.removeEventListener("dispose",_e),Ve(J)}function Ve(E){$e(E),B.remove(E)}function $e(E){let J=B.get(E).programs;J!==void 0&&(J.forEach(function(he){Q.releaseProgram(he)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,J,he,de,ne,Re){J===null&&(J=k);let Oe=ne.isMesh&&ne.matrixWorld.determinant()<0,He=dg(E,J,he,de,ne);U.setMaterial(de,Oe);let ze=he.index,Ke=1;if(de.wireframe===!0){if(ze=v.getWireframeAttribute(he),ze===void 0)return;Ke=2}let je=he.drawRange,qe=he.attributes.position,st=je.start*Ke,pt=(je.start+je.count)*Ke;Re!==null&&(st=Math.max(st,Re.start*Ke),pt=Math.min(pt,(Re.start+Re.count)*Ke)),ze!==null?(st=Math.max(st,0),pt=Math.min(pt,ze.count)):qe!=null&&(st=Math.max(st,0),pt=Math.min(pt,qe.count));let Rt=pt-st;if(Rt<0||Rt===1/0)return;Se.setup(ne,de,He,he,ze);let Mt,xt=fe;if(ze!==null&&(Mt=w.get(ze),xt=ve,xt.setIndex(Mt)),ne.isMesh)de.wireframe===!0?(U.setLineWidth(de.wireframeLinewidth*ye()),xt.setMode(A.LINES)):xt.setMode(A.TRIANGLES);else if(ne.isLine){let Ye=de.linewidth;Ye===void 0&&(Ye=1),U.setLineWidth(Ye*ye()),ne.isLineSegments?xt.setMode(A.LINES):ne.isLineLoop?xt.setMode(A.LINE_LOOP):xt.setMode(A.LINE_STRIP)}else ne.isPoints?xt.setMode(A.POINTS):ne.isSprite&&xt.setMode(A.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))xt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ye=ne._multiDrawStarts,wt=ne._multiDrawCounts,at=ne._multiDrawCount,Rn=ze?w.get(ze).bytesPerElement:1,Js=B.get(de).currentProgram.getUniforms();for(let Cn=0;Cn<at;Cn++)Js.setValue(A,"_gl_DrawID",Cn),xt.render(Ye[Cn]/Rn,wt[Cn])}else if(ne.isInstancedMesh)xt.renderInstances(st,Rt,ne.count);else if(he.isInstancedBufferGeometry){let Ye=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,wt=Math.min(he.instanceCount,Ye);xt.renderInstances(st,Rt,wt)}else xt.render(st,Rt)};function vt(E,J,he){E.transparent===!0&&E.side===un&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,ba(E,J,he),E.side=$n,E.needsUpdate=!0,ba(E,J,he),E.side=un):ba(E,J,he)}this.compile=function(E,J,he=null){he===null&&(he=E),p=Ee.get(he),p.init(J),y.push(p),he.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),E!==he&&E.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights();let de=new Set;return E.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Re=ne.material;if(Re)if(Array.isArray(Re))for(let Oe=0;Oe<Re.length;Oe++){let He=Re[Oe];vt(He,he,ne),de.add(He)}else vt(Re,he,ne),de.add(Re)}),p=y.pop(),de},this.compileAsync=function(E,J,he=null){let de=this.compile(E,J,he);return new Promise(ne=>{function Re(){if(de.forEach(function(Oe){B.get(Oe).currentProgram.isReady()&&de.delete(Oe)}),de.size===0){ne(E);return}setTimeout(Re,10)}Y.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let lt=null;function Mi(E){lt&&lt(E)}function ri(){ds.stop()}function Pd(){ds.start()}let ds=new Gp;ds.setAnimationLoop(Mi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(E){lt=E,me.setAnimationLoop(E),E===null?ds.stop():ds.start()},me.addEventListener("sessionstart",ri),me.addEventListener("sessionend",Pd),this.render=function(E,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(J),J=me.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,J,L),p=Ee.get(E,y.length),p.init(J),y.push(p),le.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),We.setFromProjectionMatrix(le,Jn,J.reversedDepth),ae=this.localClippingEnabled,Ue=P.init(this.clippingPlanes,ae),g=ie.get(E,b.length),g.init(),b.push(g),me.enabled===!0&&me.isPresenting===!0){let Re=x.xr.getDepthSensingMesh();Re!==null&&Kl(Re,J,-1/0,x.sortObjects)}Kl(E,J,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ce,ue),W=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,W&&oe.addToRenderList(g,E),this.info.render.frame++,Ue===!0&&P.beginShadows();let he=p.state.shadowsArray;re.render(he,E,J),Ue===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=g.opaque,ne=g.transmissive;if(p.setupLights(),J.isArrayCamera){let Re=J.cameras;if(ne.length>0)for(let Oe=0,He=Re.length;Oe<He;Oe++){let ze=Re[Oe];Ld(de,ne,E,ze)}W&&oe.render(E);for(let Oe=0,He=Re.length;Oe<He;Oe++){let ze=Re[Oe];Dd(g,E,ze,ze.viewport)}}else ne.length>0&&Ld(de,ne,E,J),W&&oe.render(E),Dd(g,E,J);L!==null&&D===0&&($.updateMultisampleRenderTarget(L),$.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,J),Se.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Ue===!0&&P.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Kl(E,J,he,de){if(E.visible===!1)return;if(E.layers.test(J.layers)){if(E.isGroup)he=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(J);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||We.intersectsSprite(E)){de&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(le);let Oe=G.update(E),He=E.material;He.visible&&g.push(E,Oe,He,he,ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||We.intersectsObject(E))){let Oe=G.update(E),He=E.material;if(de&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ee.copy(Oe.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(le)),Array.isArray(He)){let ze=Oe.groups;for(let Ke=0,je=ze.length;Ke<je;Ke++){let qe=ze[Ke],st=He[qe.materialIndex];st&&st.visible&&g.push(E,Oe,st,he,ee.z,qe)}}else He.visible&&g.push(E,Oe,He,he,ee.z,null)}}let Re=E.children;for(let Oe=0,He=Re.length;Oe<He;Oe++)Kl(Re[Oe],J,he,de)}function Dd(E,J,he,de){let ne=E.opaque,Re=E.transmissive,Oe=E.transparent;p.setupLightsView(he),Ue===!0&&P.setGlobalState(x.clippingPlanes,he),de&&U.viewport(C.copy(de)),ne.length>0&&va(ne,J,he),Re.length>0&&va(Re,J,he),Oe.length>0&&va(Oe,J,he),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Ld(E,J,he,de){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new tn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Un:dn,minFilter:wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let Re=p.state.transmissionRenderTarget[de.id],Oe=de.viewport||C;Re.setSize(Oe.z*x.transmissionResolutionScale,Oe.w*x.transmissionResolutionScale);let He=x.getRenderTarget(),ze=x.getActiveCubeFace(),Ke=x.getActiveMipmapLevel();x.setRenderTarget(Re),x.getClearColor(K),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),W&&oe.render(he);let je=x.toneMapping;x.toneMapping=ni;let qe=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),Ue===!0&&P.setGlobalState(x.clippingPlanes,de),va(E,he,de),$.updateMultisampleRenderTarget(Re),$.updateRenderTargetMipmap(Re),Y.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Rt=J.length;pt<Rt;pt++){let Mt=J[pt],xt=Mt.object,Ye=Mt.geometry,wt=Mt.material,at=Mt.group;if(wt.side===un&&xt.layers.test(de.layers)){let Rn=wt.side;wt.side=Vt,wt.needsUpdate=!0,Ud(xt,he,de,Ye,wt,at),wt.side=Rn,wt.needsUpdate=!0,st=!0}}st===!0&&($.updateMultisampleRenderTarget(Re),$.updateRenderTargetMipmap(Re))}x.setRenderTarget(He,ze,Ke),x.setClearColor(K,Z),qe!==void 0&&(de.viewport=qe),x.toneMapping=je}function va(E,J,he){let de=J.isScene===!0?J.overrideMaterial:null;for(let ne=0,Re=E.length;ne<Re;ne++){let Oe=E[ne],He=Oe.object,ze=Oe.geometry,Ke=Oe.group,je=Oe.material;je.allowOverride===!0&&de!==null&&(je=de),He.layers.test(he.layers)&&Ud(He,J,he,ze,je,Ke)}}function Ud(E,J,he,de,ne,Re){E.onBeforeRender(x,J,he,de,ne,Re),E.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ne.onBeforeRender(x,J,he,de,E,Re),ne.transparent===!0&&ne.side===un&&ne.forceSinglePass===!1?(ne.side=Vt,ne.needsUpdate=!0,x.renderBufferDirect(he,J,de,ne,E,Re),ne.side=$n,ne.needsUpdate=!0,x.renderBufferDirect(he,J,de,ne,E,Re),ne.side=un):x.renderBufferDirect(he,J,de,ne,E,Re),E.onAfterRender(x,J,he,de,ne,Re)}function ba(E,J,he){J.isScene!==!0&&(J=k);let de=B.get(E),ne=p.state.lights,Re=p.state.shadowsArray,Oe=ne.state.version,He=Q.getParameters(E,ne.state,Re,J,he),ze=Q.getProgramCacheKey(He),Ke=de.programs;de.environment=E.isMeshStandardMaterial?J.environment:null,de.fog=J.fog,de.envMap=(E.isMeshStandardMaterial?Te:ge).get(E.envMap||de.environment),de.envMapRotation=de.environment!==null&&E.envMap===null?J.environmentRotation:E.envMapRotation,Ke===void 0&&(E.addEventListener("dispose",_e),Ke=new Map,de.programs=Ke);let je=Ke.get(ze);if(je!==void 0){if(de.currentProgram===je&&de.lightsStateVersion===Oe)return Fd(E,He),je}else He.uniforms=Q.getUniforms(E),E.onBeforeCompile(He,x),je=Q.acquireProgram(He,ze),Ke.set(ze,je),de.uniforms=He.uniforms;let qe=de.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=P.uniform),Fd(E,He),de.needsLights=pg(E),de.lightsStateVersion=Oe,de.needsLights&&(qe.ambientLightColor.value=ne.state.ambient,qe.lightProbe.value=ne.state.probe,qe.directionalLights.value=ne.state.directional,qe.directionalLightShadows.value=ne.state.directionalShadow,qe.spotLights.value=ne.state.spot,qe.spotLightShadows.value=ne.state.spotShadow,qe.rectAreaLights.value=ne.state.rectArea,qe.ltc_1.value=ne.state.rectAreaLTC1,qe.ltc_2.value=ne.state.rectAreaLTC2,qe.pointLights.value=ne.state.point,qe.pointLightShadows.value=ne.state.pointShadow,qe.hemisphereLights.value=ne.state.hemi,qe.directionalShadowMap.value=ne.state.directionalShadowMap,qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,qe.spotShadowMap.value=ne.state.spotShadowMap,qe.spotLightMatrix.value=ne.state.spotLightMatrix,qe.spotLightMap.value=ne.state.spotLightMap,qe.pointShadowMap.value=ne.state.pointShadowMap,qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=je,de.uniformsList=null,je}function Nd(E){if(E.uniformsList===null){let J=E.currentProgram.getUniforms();E.uniformsList=Vr.seqWithValue(J.seq,E.uniforms)}return E.uniformsList}function Fd(E,J){let he=B.get(E);he.outputColorSpace=J.outputColorSpace,he.batching=J.batching,he.batchingColor=J.batchingColor,he.instancing=J.instancing,he.instancingColor=J.instancingColor,he.instancingMorph=J.instancingMorph,he.skinning=J.skinning,he.morphTargets=J.morphTargets,he.morphNormals=J.morphNormals,he.morphColors=J.morphColors,he.morphTargetsCount=J.morphTargetsCount,he.numClippingPlanes=J.numClippingPlanes,he.numIntersection=J.numClipIntersection,he.vertexAlphas=J.vertexAlphas,he.vertexTangents=J.vertexTangents,he.toneMapping=J.toneMapping}function dg(E,J,he,de,ne){J.isScene!==!0&&(J=k),$.resetTextureUnits();let Re=J.fog,Oe=de.isMeshStandardMaterial?J.environment:null,He=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Dt,ze=(de.isMeshStandardMaterial?Te:ge).get(de.envMap||Oe),Ke=de.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,je=!!he.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),qe=!!he.morphAttributes.position,st=!!he.morphAttributes.normal,pt=!!he.morphAttributes.color,Rt=ni;de.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Rt=x.toneMapping);let Mt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,xt=Mt!==void 0?Mt.length:0,Ye=B.get(de),wt=p.state.lights;if(Ue===!0&&(ae===!0||E!==M)){let _n=E===M&&de.id===S;P.setState(de,E,_n)}let at=!1;de.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==wt.state.version||Ye.outputColorSpace!==He||ne.isBatchedMesh&&Ye.batching===!1||!ne.isBatchedMesh&&Ye.batching===!0||ne.isBatchedMesh&&Ye.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ye.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ye.instancing===!1||!ne.isInstancedMesh&&Ye.instancing===!0||ne.isSkinnedMesh&&Ye.skinning===!1||!ne.isSkinnedMesh&&Ye.skinning===!0||ne.isInstancedMesh&&Ye.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ye.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ye.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ye.instancingMorph===!1&&ne.morphTexture!==null||Ye.envMap!==ze||de.fog===!0&&Ye.fog!==Re||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==P.numPlanes||Ye.numIntersection!==P.numIntersection)||Ye.vertexAlphas!==Ke||Ye.vertexTangents!==je||Ye.morphTargets!==qe||Ye.morphNormals!==st||Ye.morphColors!==pt||Ye.toneMapping!==Rt||Ye.morphTargetsCount!==xt)&&(at=!0):(at=!0,Ye.__version=de.version);let Rn=Ye.currentProgram;at===!0&&(Rn=ba(de,J,ne));let Js=!1,Cn=!1,oo=!1,Tt=Rn.getUniforms(),Bn=Ye.uniforms;if(U.useProgram(Rn.program)&&(Js=!0,Cn=!0,oo=!0),de.id!==S&&(S=de.id,Cn=!0),Js||M!==E){U.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(A,"projectionMatrix",E.projectionMatrix),Tt.setValue(A,"viewMatrix",E.matrixWorldInverse);let bn=Tt.map.cameraPosition;bn!==void 0&&bn.setValue(A,Me.setFromMatrixPosition(E.matrixWorld)),z.logarithmicDepthBuffer&&Tt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Tt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Cn=!0,oo=!0)}if(ne.isSkinnedMesh){Tt.setOptional(A,ne,"bindMatrix"),Tt.setOptional(A,ne,"bindMatrixInverse");let _n=ne.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Tt.setValue(A,"boneTexture",_n.boneTexture,$))}ne.isBatchedMesh&&(Tt.setOptional(A,ne,"batchingTexture"),Tt.setValue(A,"batchingTexture",ne._matricesTexture,$),Tt.setOptional(A,ne,"batchingIdTexture"),Tt.setValue(A,"batchingIdTexture",ne._indirectTexture,$),Tt.setOptional(A,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Tt.setValue(A,"batchingColorTexture",ne._colorsTexture,$));let kn=he.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&te.update(ne,he,Rn),(Cn||Ye.receiveShadow!==ne.receiveShadow)&&(Ye.receiveShadow=ne.receiveShadow,Tt.setValue(A,"receiveShadow",ne.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Bn.envMap.value=ze,Bn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&J.environment!==null&&(Bn.envMapIntensity.value=J.environmentIntensity),Cn&&(Tt.setValue(A,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&fg(Bn,oo),Re&&de.fog===!0&&se.refreshFogUniforms(Bn,Re),se.refreshMaterialUniforms(Bn,de,q,F,p.state.transmissionRenderTarget[E.id]),Vr.upload(A,Nd(Ye),Bn,$)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Vr.upload(A,Nd(Ye),Bn,$),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Tt.setValue(A,"center",ne.center),Tt.setValue(A,"modelViewMatrix",ne.modelViewMatrix),Tt.setValue(A,"normalMatrix",ne.normalMatrix),Tt.setValue(A,"modelMatrix",ne.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let _n=de.uniformsGroups;for(let bn=0,Zl=_n.length;bn<Zl;bn++){let fs=_n[bn];De.update(fs,Rn),De.bind(fs,Rn)}}return Rn}function fg(E,J){E.ambientLightColor.needsUpdate=J,E.lightProbe.needsUpdate=J,E.directionalLights.needsUpdate=J,E.directionalLightShadows.needsUpdate=J,E.pointLights.needsUpdate=J,E.pointLightShadows.needsUpdate=J,E.spotLights.needsUpdate=J,E.spotLightShadows.needsUpdate=J,E.rectAreaLights.needsUpdate=J,E.hemisphereLights.needsUpdate=J}function pg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,J,he){let de=B.get(E);de.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),B.get(E.texture).__webglTexture=J,B.get(E.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:he,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,J){let he=B.get(E);he.__webglFramebuffer=J,he.__useDefaultFramebuffer=J===void 0};let mg=A.createFramebuffer();this.setRenderTarget=function(E,J=0,he=0){L=E,T=J,D=he;let de=!0,ne=null,Re=!1,Oe=!1;if(E){let ze=B.get(E);if(ze.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(A.FRAMEBUFFER,null),de=!1;else if(ze.__webglFramebuffer===void 0)$.setupRenderTarget(E);else if(ze.__hasExternalTextures)$.rebindTextures(E,B.get(E.texture).__webglTexture,B.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qe=E.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&B.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(E)}}let Ke=E.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Oe=!0);let je=B.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(je[J])?ne=je[J][he]:ne=je[J],Re=!0):E.samples>0&&$.useMultisampledRTT(E)===!1?ne=B.get(E).__webglMultisampledFramebuffer:Array.isArray(je)?ne=je[he]:ne=je,C.copy(E.viewport),O.copy(E.scissor),X=E.scissorTest}else C.copy(pe).multiplyScalar(q).floor(),O.copy(Ce).multiplyScalar(q).floor(),X=Le;if(he!==0&&(ne=mg),U.bindFramebuffer(A.FRAMEBUFFER,ne)&&de&&U.drawBuffers(E,ne),U.viewport(C),U.scissor(O),U.setScissorTest(X),Re){let ze=B.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+J,ze.__webglTexture,he)}else if(Oe){let ze=J;for(let Ke=0;Ke<E.textures.length;Ke++){let je=B.get(E.textures[Ke]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ke,je.__webglTexture,he,ze)}}else if(E!==null&&he!==0){let ze=B.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ze.__webglTexture,he)}S=-1},this.readRenderTargetPixels=function(E,J,he,de,ne,Re,Oe,He=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze){U.bindFramebuffer(A.FRAMEBUFFER,ze);try{let Ke=E.textures[He],je=Ke.format,qe=Ke.type;if(!z.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=E.width-de&&he>=0&&he<=E.height-ne&&(E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+He),A.readPixels(J,he,de,ne,xe.convert(je),xe.convert(qe),Re))}finally{let Ke=L!==null?B.get(L).__webglFramebuffer:null;U.bindFramebuffer(A.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(E,J,he,de,ne,Re,Oe,He=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze)if(J>=0&&J<=E.width-de&&he>=0&&he<=E.height-ne){U.bindFramebuffer(A.FRAMEBUFFER,ze);let Ke=E.textures[He],je=Ke.format,qe=Ke.type;if(!z.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,st),A.bufferData(A.PIXEL_PACK_BUFFER,Re.byteLength,A.STREAM_READ),E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+He),A.readPixels(J,he,de,ne,xe.convert(je),xe.convert(qe),0);let pt=L!==null?B.get(L).__webglFramebuffer:null;U.bindFramebuffer(A.FRAMEBUFFER,pt);let Rt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await up(A,Rt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,st),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Re),A.deleteBuffer(st),A.deleteSync(Rt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,J=null,he=0){let de=Math.pow(2,-he),ne=Math.floor(E.image.width*de),Re=Math.floor(E.image.height*de),Oe=J!==null?J.x:0,He=J!==null?J.y:0;$.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,he,0,0,Oe,He,ne,Re),U.unbindTexture()};let gg=A.createFramebuffer(),_g=A.createFramebuffer();this.copyTextureToTexture=function(E,J,he=null,de=null,ne=0,Re=null){Re===null&&(ne!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=ne,ne=0):Re=0);let Oe,He,ze,Ke,je,qe,st,pt,Rt,Mt=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(he!==null)Oe=he.max.x-he.min.x,He=he.max.y-he.min.y,ze=he.isBox3?he.max.z-he.min.z:1,Ke=he.min.x,je=he.min.y,qe=he.isBox3?he.min.z:0;else{let kn=Math.pow(2,-ne);Oe=Math.floor(Mt.width*kn),He=Math.floor(Mt.height*kn),E.isDataArrayTexture?ze=Mt.depth:E.isData3DTexture?ze=Math.floor(Mt.depth*kn):ze=1,Ke=0,je=0,qe=0}de!==null?(st=de.x,pt=de.y,Rt=de.z):(st=0,pt=0,Rt=0);let xt=xe.convert(J.format),Ye=xe.convert(J.type),wt;J.isData3DTexture?($.setTexture3D(J,0),wt=A.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($.setTexture2DArray(J,0),wt=A.TEXTURE_2D_ARRAY):($.setTexture2D(J,0),wt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,J.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,J.unpackAlignment);let at=A.getParameter(A.UNPACK_ROW_LENGTH),Rn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Js=A.getParameter(A.UNPACK_SKIP_PIXELS),Cn=A.getParameter(A.UNPACK_SKIP_ROWS),oo=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Mt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Mt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ke),A.pixelStorei(A.UNPACK_SKIP_ROWS,je),A.pixelStorei(A.UNPACK_SKIP_IMAGES,qe);let Tt=E.isDataArrayTexture||E.isData3DTexture,Bn=J.isDataArrayTexture||J.isData3DTexture;if(E.isDepthTexture){let kn=B.get(E),_n=B.get(J),bn=B.get(kn.__renderTarget),Zl=B.get(_n.__renderTarget);U.bindFramebuffer(A.READ_FRAMEBUFFER,bn.__webglFramebuffer),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,Zl.__webglFramebuffer);for(let fs=0;fs<ze;fs++)Tt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,B.get(E).__webglTexture,ne,qe+fs),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,B.get(J).__webglTexture,Re,Rt+fs)),A.blitFramebuffer(Ke,je,Oe,He,st,pt,Oe,He,A.DEPTH_BUFFER_BIT,A.NEAREST);U.bindFramebuffer(A.READ_FRAMEBUFFER,null),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(ne!==0||E.isRenderTargetTexture||B.has(E)){let kn=B.get(E),_n=B.get(J);U.bindFramebuffer(A.READ_FRAMEBUFFER,gg),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,_g);for(let bn=0;bn<ze;bn++)Tt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,kn.__webglTexture,ne,qe+bn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,kn.__webglTexture,ne),Bn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_n.__webglTexture,Re,Rt+bn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_n.__webglTexture,Re),ne!==0?A.blitFramebuffer(Ke,je,Oe,He,st,pt,Oe,He,A.COLOR_BUFFER_BIT,A.NEAREST):Bn?A.copyTexSubImage3D(wt,Re,st,pt,Rt+bn,Ke,je,Oe,He):A.copyTexSubImage2D(wt,Re,st,pt,Ke,je,Oe,He);U.bindFramebuffer(A.READ_FRAMEBUFFER,null),U.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Bn?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(wt,Re,st,pt,Rt,Oe,He,ze,xt,Ye,Mt.data):J.isCompressedArrayTexture?A.compressedTexSubImage3D(wt,Re,st,pt,Rt,Oe,He,ze,xt,Mt.data):A.texSubImage3D(wt,Re,st,pt,Rt,Oe,He,ze,xt,Ye,Mt):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Re,st,pt,Oe,He,xt,Ye,Mt.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Re,st,pt,Mt.width,Mt.height,xt,Mt.data):A.texSubImage2D(A.TEXTURE_2D,Re,st,pt,Oe,He,xt,Ye,Mt);A.pixelStorei(A.UNPACK_ROW_LENGTH,at),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Rn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Js),A.pixelStorei(A.UNPACK_SKIP_ROWS,Cn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,oo),Re===0&&J.generateMipmaps&&A.generateMipmap(wt),U.unbindTexture()},this.initRenderTarget=function(E){B.get(E).__webglFramebuffer===void 0&&$.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$.setTextureCube(E,0):E.isData3DTexture?$.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$.setTexture2DArray(E,0):$.setTexture2D(E,0),U.unbindTexture()},this.resetState=function(){T=0,D=0,L=null,U.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Mb=new yn(-1,1,1,-1,0,1),Eu=class extends At{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},Sb=new Eu,Wr=class{constructor(e){this._mesh=new Je(Sb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Mb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ha={off:{pixelSize:1},soft:{pixelSize:2,pixelPalette:"coast",pixelGrade:.53,pixelEdge:.46,pixelDither:.2,pixelProtect:1},arcade:{pixelSize:4,pixelPalette:"coast",pixelGrade:.9,pixelEdge:.8,pixelDither:.32,pixelProtect:1},retro:{pixelSize:6,pixelPalette:"plum",pixelGrade:.94,pixelEdge:.87,pixelDither:.46,pixelProtect:.96}},ua={...ha.arcade,...ha.off},yl=(i,e)=>({key:i,label:e,min:0,max:1,step:.01}),vl=[{key:"pixelSize",label:"像素边长 · px",min:1,max:8,step:1},{key:"pixelPalette",label:"调色板",options:{coast:"海盐汽水",plum:"暮色磁带",native:"沿用底色"}},yl("pixelGrade","色阶强度"),yl("pixelEdge","物件描边"),yl("pixelDither","网点抖色"),yl("pixelProtect","谱面与印字保护")],wb={coast:["12192f 23213c 322b47 514052 766074 a48694 d0afae f6d8c3 fff5dd fffef0","432b3d 6d4141 905443 b8704e d9905c eba769 fabd7c ffd393 ffe4b2 fff0cd","50213b 842d41 ab3440 dc4136 f65939 ff7c41 ff9951 ffad5b fdc867 ffdf71 fff59e","142139 162f3b 174045 1e5550 237064 298979 38a183 54db99 83f9ac c4ffca","1d303c 2b4f4a 437252 6e9b5c 8bbc59 a1d368 c6e47a e7f39d","8e491a ae6122 d5861f f5a325 ffb633 ffd451 ffeb86","213153 275174 337f9e 39a9be 5cd4da 87f8ea d9fff3","38275b 583779 844bad a35cca c879e6 e99af9 febcff f8e3ff","57223e 8d3556 b6546a e9707c ff9890 ffb49d ffd0b7"],plum:["130f2d 281c40 423052 624060 905676 c27d8b e69e9b f9ba9d ffdeb2 fff2cf fffbea","432140 71374a 98514c cd6a4c ec8a53 f9ab63 fbc579 ffea91 e98127 f59c39","631d48 9a284a d43756 f4494f fc6654 ff855d ffa979","151b38 222b4d 243c59 2e5362 387080 3f958b 5fc8a5 92ebad c8ffd2","28415a 456659 719052 9fc65b c2df72 edf5ac","2e2856 493981 6356b9 9075df b59aff e2c0fc","47204e 77366c a94293 d465bb f485da fdb4f5 fedcfb","272444 354375 536daa 688fc4 80bbdc b2e7e8"]};function Tb(i){let e=wb[i].join(" ").split(" ").map(r=>[0,2,4].map(o=>parseInt(r.slice(o,o+2),16))),t=40,n=new Uint8Array(t*t*t*4);for(let r=0,o=0;r<t;r++)for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(c+.5)*255/t,h=(a+.5)*255/t,u=(r+.5)*255/t,d=1/0,f=0;for(let _=0;_<e.length;_++){let g=e[_],p=l-g[0],b=h-g[1],y=u-g[2],x=.26*p+.6*b+.14*y,R=.28*p*p+.44*b*b+.28*y*y+.43*x*x;R<d&&(d=R,f=_)}let m=e[f];n[o++]=m[0],n[o++]=m[1],n[o++]=m[2],n[o++]=255}let s=new yr(n,t,t,t);return s.format=Ht,s.type=dn,s.magFilter=s.minFilter=Pt,s.needsUpdate=!0,s}var Eb=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,Kp=`
uniform highp sampler3D palette;
uniform float dither,theme;
float yOf(vec3 v){return dot(v,vec3(.26,.60,.14));}
float bayer(ivec2 cell){
 const float thresholds[16]=float[16](
  0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
 return (thresholds[(cell.x&3)+4*(cell.y&3)]+.5)/16.-.5;
}
vec3 pigment(vec3 c,float n){
 float l=yOf(c);
 if(theme<.5){
   float v=l*8.+n*dither;
   return clamp(c+(floor(v+.50)-l*8.)*.121,0.,1.);
 }
 float dark=1.-smoothstep(.06,.72,l);
 if(theme>1.5){
   c=c*vec3(1.06,.93,.88)+vec3(.018,-.012,.040);
   c+=vec3(.018,-.034,.096)*dark;
 }else{
   c=mix(vec3(l),c,1.07);
   c+=dark*vec3(.008,-.012,.042)+vec3(.024,.004,-.025)*(1.-dark);
 }
 // Fixed ordered dither in cell space. The pitch never depends on clock time.
 float middle=.35+.65*smoothstep(.06,.28,l)*(1.-smoothstep(.68,.93,l));
 return texture(palette,clamp(c+n*dither*.152*middle,.001,.999)).rgb;
}
`,Ab=`${Kp}
uniform sampler2D src,zMap;
uniform float sizePx,ink,strength,span;
uniform vec2 pitch;
void main(){
 vec2 stepUV=pitch*sizePx;
 vec2 uv=gl_FragCoord.xy*stepUV;
 vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
 vec2 a=(dx+dy)*.31,b=(dx-dy)*.31;
 vec3 center=texture2D(src,uv).rgb;
 vec3 taps=(texture2D(src,uv-a).rgb+texture2D(src,uv+a).rgb+
            texture2D(src,uv-b).rgb+texture2D(src,uv+b).rgb)*.25;
 vec3 c=mix(taps,center,.69);
 // Preserve small brass glints and do not average sharp key edges into grey.
 c=clamp(c+strength*.14*(center-taps),0.,1.);
 vec3 outColor=mix(c,pigment(c,bayer(ivec2(gl_FragCoord.xy))),strength);
 // Outline only the nearer surface on significant depth jumps. Suppress
 // first-order slope so the angled deck and keys don't acquire black stripes.
 float z=texture2D(zMap,uv).r;
 vec4 dz=(vec4(texture2D(zMap,uv-dx).r,texture2D(zMap,uv+dx).r,
               texture2D(zMap,uv-dy).r,texture2D(zMap,uv+dy).r)-z)*span;
 float edge=max(max(dz.x,dz.y)+min(0.,min(dz.x,dz.y)),max(dz.z,dz.w)+min(0.,min(dz.z,dz.w)));
 float weight=smoothstep(.028,.125,edge);
 vec3 line=theme>1.5?vec3(.114,.070,.192):vec3(.062,.101,.176);
 outColor=mix(outColor,min(outColor,line+.12*outColor),weight*ink*.93);
 gl_FragColor=vec4(outColor,1.);
}`,Rb=`${Kp}
uniform sampler2D src,tiles;
uniform float sizePx,protect,cut,strength;
uniform vec2 pitch;
varying vec2 vUv;
void main(){
 vec4 full=texture2D(src,vUv);
 if(vUv.x<cut){gl_FragColor=vec4(full.rgb,1.);return;}
 ivec2 cell=ivec2(floor(gl_FragCoord.xy/sizePx));
 vec3 coarse=texelFetch(tiles,cell,0).rgb;
 if(full.a<.98&&protect>.001){
   // Score and printed labels have different minimum feature sizes.
   // Keep subcell coverage of thin strokes and of the moving playhead.
   float scale=full.a<.25?min(sizePx,2.):1.;
   vec2 xy=(floor(gl_FragCoord.xy/scale)+.5)*scale*pitch;
   vec3 fine=mix(texture2D(src,xy).rgb,full.rgb,full.a<.25?.29:.90);
   if(full.a<.25){
     // Quiet display glass gets a lightly banded tint. Keep the lit notes bright.
     vec3 tint=theme>1.5?vec3(.025,-.022,.048):vec3(-.010,-.006,.014);
     if(theme>.5)fine+=tint*strength;
     fine=mix(fine,floor(fine*20.+.5)/20.,.38*strength);
   }else{
     // Apply the SAME ramp and threshold as the housing. Native glyph edges,
     // but no telltale rectangle of ungraded paint behind the lettering.
     fine=mix(fine,pigment(fine,bayer(cell)),strength);
   }
   coarse=mix(coarse,fine,protect);
 }
 gl_FragColor=vec4(coarse,1.);
}`;function Cb(i,e,t){let n=[];i.traverse(u=>{if(!u.isMesh)return;let d=u.userData.part||"",f=u.userData.control==="Screen";if(!f&&!/^(Print •|Backlit meter)/.test(d))return;let m=u.geometry;m.boundingBox||m.computeBoundingBox();let{min:_,max:g}=m.boundingBox,p=(T,D)=>f?new N(T,D,0):new N(T,g.y,D),b=f?-.025:.074,y=(f?_.y:_.z)-b,x=(f?g.y:g.z)+b,R=[p(_.x-b,y),p(g.x+b,y),p(g.x+b,x),p(_.x-b,x)];n.push({o:u,verts:R,screen:f})});let s=new At,r=new ot(new Float32Array(n.length*18),3);s.setAttribute("position",r);let o=new Float32Array(n.length*6);n.forEach(({screen:u},d)=>o.fill(u?.05:.56,d*6,d*6+6)),s.setAttribute("code",new ot(o,1));let a=new Ft({uniforms:{zMap:{value:e},pitch:{value:t}},vertexShader:`attribute float code;varying float mask;
    void main(){mask=code;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D zMap;uniform vec2 pitch;varying float mask;
    void main(){
     float delta=texture2D(zMap,gl_FragCoord.xy*pitch).r-gl_FragCoord.z;
     if(delta<-.0016||delta>.0026)discard;
     gl_FragColor=vec4(0.,0.,0.,mask);
    }`,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:un,blending:Mc,blendSrc:ea,blendDst:ta,blendSrcAlpha:ta,blendDstAlpha:ea});a.forceSinglePass=!0;let c=new Je(s,a),l=new Dn,h=new N;return l.add(c),c.frustumCulled=!1,{draw(u,d){let f=0;for(let{o:_,verts:g}of n)for(let p of[0,1,2,0,2,3])h.copy(g[p]).applyMatrix4(_.matrixWorld),r.setXYZ(f++,h.x,h.y,h.z);r.needsUpdate=!0;let m=u.autoClear;u.autoClear=!1;try{u.render(l,d)}finally{u.autoClear=m}},dispose(){s.dispose(),a.dispose()}}}function Zp(i,e,t){let n=(m=!1)=>new tn(1,1,{depthBuffer:!1,type:dn,...m?{minFilter:Pt,magFilter:Pt}:{}}),s=n(),r=n(!0),o=new be,a=new Map,c=Object.fromEntries(Object.entries({src:s.texture,tiles:r.texture,zMap:t,pitch:o,palette:null,sizePx:4,ink:0,strength:1,dither:0,span:61,protect:1,cut:0,theme:1}).map(([m,_])=>[m,{value:_}])),l=m=>new Ft({uniforms:c,fragmentShader:m,vertexShader:Eb,toneMapped:!1,depthWrite:!1,depthTest:!1}),h=l(Ab),u=l(Rb),d=Cb(e,t,o),f=new Wr(h);return{prepare(m,_,g,p,b,y){let x=Math.round(g.pixelSize);o.set(1/b,1/y),s.setSize(b,y),r.setSize(Math.ceil(b/x),Math.ceil(y/x));let R=g.pixelPalette==="plum"?"plum":"coast";return a.has(R)||a.set(R,Tb(R)),c.palette.value=a.get(R),c.sizePx.value=x,c.ink.value=g.pixelEdge,c.strength.value=g.pixelGrade,c.dither.value=g.pixelDither,c.span.value=_.far-_.near,c.protect.value=g.pixelProtect,c.cut.value=p??0,c.theme.value=g.pixelPalette==="native"?0:R==="plum"?2:1,i.setRenderTarget(s),m.render(i),g.pixelProtect>0&&d.draw(i,_),i.setRenderTarget(r),f.material=h,f.render(i),f.material=u,f},dispose(){f.dispose(),d.dispose(),h.dispose(),u.dispose(),s.dispose(),r.dispose(),a.forEach(m=>m.dispose())}}}function jp({lights:i,block:e,control:t,btn:n,syncFields:s,invalidate:r,changeTab:o}){let a=T=>document.getElementById(T),c=i.params,l=e(a("look"),"像素着色","选一档画风，再点「左右对比」拖动分界线。");l.id="px-panel";let h=document.createElement("div");h.id="px-picks";let u=document.createElement("div");u.id="px-divider",u.hidden=!0,u.innerHTML='<span>原画</span><span>像素</span><b></b><input id="px-cut" type="range" min="0" max="100" value="50" aria-label="拖动分界线比较像素效果">',a("frame").append(u);let d=document.createElement("div");d.id="px-detail";let f=document.createElement("div");f.className="bar",f.id="px-result",l.append(h,f,d);let m=document.createElement("span");f.append(m);let _=n(f,"左右对比",()=>p(u.hidden));_.id="px-compare";let g=a("px-cut");function p(T){u.hidden=!T,u.style.setProperty("--split",g.value+"%"),i.pixelSplit=T?+g.value/100:null,_.setAttribute("aria-pressed",String(T)),_.textContent=T?"退出对比":"左右对比",r(!1)}g.oninput=()=>p(!0);function b(T){Object.assign(c,ha[T]),s(),r(!1)}let y=Object.entries({off:"原画",soft:"细腻",arcade:"街机",retro:"复古"});for(let[T,D]of y){let L=n(h,D,()=>b(T));L.dataset.px=T;let S=document.createElement("i");S.setAttribute("aria-hidden","true"),L.prepend(S)}let x=n(a("da-grade"),"像素风 · 去调节",()=>{o("look"),c.pixelSize===1&&b("arcade")});x.id="px-open",x.className="wide";function R(){let T=c.pixelSize,D=T>1;d.hidden=_.disabled=!D,!D&&!u.hidden&&p(!1);for(let L of h.children){let S=ha[L.dataset.px];L.setAttribute("aria-pressed",String(Object.keys(S).every(M=>c[M]===S[M])))}m.textContent=D?T+" px  ·  "+Math.ceil(1920/T)+" × "+Math.ceil(1080/T)+" 色块":"原画  ·  1920 × 1080",x.textContent=D?"调节像素风 · "+T+" px":"试试像素风"}for(let T of vl)t(d,c,T,()=>{R(),r(!1)});return R(),{choose:b,refresh:R,close:()=>{u.hidden||p(!1)}}}var Jp=[{id:"soft",name:"奶油柔光",back:"#31565e",contact:.77,params:{preset:"soft",env:.73,turn:0,exposure:-.06,box:2.6,width:1,strip:5.8,band:1,card:1.55,flag:.94,angle:-131,height:56,color:"#fff0da",power:2.5,fill:.36,rimColor:"#d8edff",rim:1.12,shadow:.83,softness:3.3}},{id:"strip",name:"高反差条灯",back:"#7890ac",contact:.93,params:{preset:"strip",env:.9,turn:-28,exposure:-.1,box:3.1,width:.74,strip:11.8,band:1.08,card:.85,flag:1,angle:119,height:43,color:"#e0eeff",power:3.15,fill:.2,rimColor:"#c0e5ff",rim:1.8,shadow:.88,softness:1.85}},{id:"sunset",name:"日落金辉",back:"#91513f",contact:.8,params:{preset:"sunset",env:.83,turn:32,exposure:.12,box:3.8,width:1.26,strip:4.6,band:1.3,card:1.2,flag:.85,angle:-107,height:36,color:"#ffbb70",power:3.35,fill:.31,rimColor:"#ffeaca",rim:1.3,shadow:.82,softness:4}},{id:"neon",name:"蓝紫夜景",back:"#473780",contact:.88,params:{preset:"neon",env:.89,turn:-17,exposure:-.18,box:3.7,width:.88,strip:8.4,band:1.22,card:1.1,flag:.97,angle:-86,height:42,color:"#48c8ff",power:3.6,fill:.12,rimColor:"#ff44bd",rim:3.4,shadow:.92,softness:2.75}}];var Pe=i=>document.querySelector(i),Xr=i=>[...document.querySelectorAll(i)],_i=(i,e)=>i.setAttribute("aria-pressed",String(e)),Qp="coast.booth.completed.1",Au=[["metal","金属感","塑料","金属","向右拉出金属反光"],["gloss","光泽","哑光","镜面","向右让倒影更清晰"],["soft","高光柔和","锐利","柔和","只调表面漆层的亮斑，玩具漆感为零时先提高漆感"],["toy","玩具漆感","原色","亮漆","向右加强表面透明漆层的光泽"],["vivid","色彩鲜艳","淡雅","鲜艳","保留零件的原有色相，灰白色请先选一个颜色"]],Ru=[["珊瑚红","#ed5842"],["杏橙","#ff9d58"],["金黄","#ffd064"],["薄荷绿","#4dd5ae"],["海蓝","#69aaf2"],["紫罗兰","#b885f5"],["米白","#fff1d7"],["墨黑","#29253a"]];function $p(i,e,t){let n=document.createElement("button");return n.type="button",n.title=e,n.setAttribute("aria-label",e),n.onclick=t,i.append(n),n}function Ib(i){i.style.setProperty("--pct",(i.value-i.min)/(i.max-i.min)*100+"%")}function qr(i,e){let t=i.parentElement.querySelector("output");e!==void 0&&(i.value=e),Ib(i),t.value=Math.round((i.value-i.min)/(i.max-i.min)*100)}function Pb(){try{return localStorage.getItem(Qp)==="1"}catch{return!1}}function em({mats:i,view:e,names:t,message:n,syncFields:s,scheduleTiles:r,show:o,pane:a,select:c,active:l}){let{state:h,rig:u}=e,d=Pe("#booth"),f=Pe("#a-guide"),m=Pe("#a-part"),_=Pe("#a-exposure input"),g=new Map,p=[],b=!0,y=Pb()?-1:0,x=!1,R,T=null,D=-1,L="",S=()=>t[h.index]||"乐器",M=()=>h.index>=0&&e.iconItems[h.index].includes(i.selected()),C=()=>b&&l(),O=ee=>ee.scope==="family"?"整件"+S():ee.name;function X(ee){b=ee,d.classList.toggle("artist",ee),_i(Pe("#a-simple"),ee),_i(Pe("#a-pro"),!ee),Pe(ee?"#a-download":"#b-export").append(Pe("#b-out"),Pe("#b-png")),Pe("#b-png").textContent=ee?"导出图片":"导出 PNG ↓",Pe("#b-png").title="下载当前视角的 PNG 图片",Pe("#b-apply").title="将本次修改带回三维录音台。需要下次继续编辑时，请先保存方案",Pe("#b-save").title="下载可重新编辑的方案文件，包含图片、材质与灯光",Pe("#b-load").title="从本地载入方案文件",Pe("#b-ab").textContent=ee?h.ab?"退出对比":"前后对比":"A / B 对照",Pe("#b-spin").textContent=h.spin?"暂停旋转":"自动旋转",Pe("#b-frame").title="仅恢复相机位置，保留材质和灯光",Pe("[data-obj=solo]").textContent=ee?"看乐器":"独立乐器",Pe("[data-obj=cart]").textContent=ee?"看卡匣":"连卡匣",ee&&(Pe("#b-pass").value=h.pass="pbr",e.sync()),ee||a("finish"),f.hidden=!ee||y<0,Z()}function K(ee){if(ee===b)return;let k=i.artistState();i.artistEnd();let W=i.selected(),ye=h.index;X(ee),ee&&!M()?o(ye<0?3:ye):ee&&["ball","part"].includes(h.mode)?o(ye,"solo",W):(i.filterParts(ye<0?null:ee||h.mode!=="cart"?e.iconItems[ye]:e.cartItems[ye]),i.pick(W),ee&&k.scope==="family"&&i.setScope("family"),!ee&&k.scope==="family"&&h.mode==="solo"&&i.setScope("family")),s(),Le(),e.invalidate()}function Z(){Xr(".a-nudge").forEach(Y=>Y.classList.remove("a-nudge")),f.hidden=!b||y<0;let ee=i.artistState();if(T&&T.key===L){let Y=Xr("[data-recipe]").find(z=>z.dataset.recipe===T.id);Y&&_i(Y,!0)}if(f.hidden)return;let k=[["换材质","已选"+O(ee)+"。点下方的「镜面铬」试试银色。","试试镜面铬","[data-recipe=chrome]"],["选灯光","选择一张灯光图，观察反光和阴影的变化。","试试日落","[data-look=sunset]"],["看对比","点「前后对比」，在相同灯光下看材质变化。","开启对比","#b-ab"],["完成","拖动分界线看差异。点「保存方案」下载文件，点「应用到录音台」看实机效果。","知道了",null]],[W,ye,A,j]=k[y];Pe("#a-step").textContent=(y<3?y+1+" / 3　":"✓　")+W,Pe("#a-tip").textContent=ye,Pe("#a-next").textContent=A,Pe("#a-skip").hidden=y===3,j&&Pe(j)?.classList.add("a-nudge")}function H(){y=-1,Z();try{localStorage.setItem(Qp,"1")}catch{}}function F(ee){!b||ee!==y||(y++,Z())}Pe("#a-skip").onclick=H,Pe("#a-next").onclick=()=>{y===0?(Pe("#b-tint").checked=!1,Pe("[data-recipe=chrome]")||(Pe("#b-cat").value="全部材质",Pe("#b-cat").dispatchEvent(new Event("change"))),Pe("[data-recipe=chrome]").click()):y===1?Pe("[data-look=sunset]").click():y===2?h.ab?F(2):Pe("#b-ab").click():H()},Pe("#a-tour").onclick=()=>{K(!0),y=0,Z(),f.scrollIntoView({block:"nearest"})},Pe("#a-pro").onclick=()=>K(!1),Pe("#a-simple").onclick=()=>K(!0);function q(ee){i.setScope(ee),ee==="one"&&e.highlight(i.selected()),Z()}Pe("#a-whole").onclick=()=>q("family"),Pe("#a-one").onclick=()=>q("one"),Pe("#a-zoom").onclick=()=>e.aim("macro",i.selected()),m.onchange=()=>{let ee=e.iconItems[h.index].find(k=>k.userData.part===m.value);ee&&c(ee)},Pe("#a-undo").onclick=()=>{i.undo(),n("已撤销上一次材质操作",1250)},Pe("#a-redo").onclick=()=>{i.redo(),n("已重做材质操作",1250)},Pe("#a-polish").onclick=()=>{q("family"),Pe("#b-sample").click(),F(0)},Pe("#a-reset").onclick=()=>{q("family"),Pe("#b-original").click()},window.addEventListener("keydown",ee=>{if(!C()||ee.defaultPrevented||ee.target.matches("input[type=text],textarea,select"))return;if(ee.key==="Escape"&&h.ab){Pe("#b-ab").click();return}if(!ee.ctrlKey&&!ee.metaKey)return;let k=ee.key.toLowerCase();k!=="z"&&k!=="y"||(ee.preventDefault(),Pe(k==="y"||ee.shiftKey?"#a-redo":"#a-undo").click())});for(let[ee,k,W,ye,A]of Au){let j=document.createElement("label");j.className="a-range",j.title=A,j.innerHTML="<span>"+k+"</span><small>"+W+" <i>—</i> "+ye+'</small><input type="range" min="0" max="100" step="1"><output></output>',Pe("#a-slides").append(j);let Y=j.querySelector("input");Y.dataset.feel=ee,Y.setAttribute("aria-label",k),g.set(ee,Y),Y.oninput=()=>{ee==="vivid"&&/^#([a-f\d]{2})\1\1$/i.test(i.artistState().color)&&n("灰白色没有色相，请先选一个颜色",1800),ee==="soft"&&!i.artistState().toy&&n("先增加「玩具漆感」，再看漆层的高光",2100),i.artistEdit(ee,+Y.value)},Y.onchange=Y.onblur=()=>{i.artistEnd(),Ce(i.artistState())}}for(let[ee,k]of Ru){let W=$p(Pe("#a-colors"),ee,()=>{i.artistEdit("color",k),i.artistEnd()});W.style.backgroundColor=k,W.dataset.paint=k}Pe("#a-color").oninput=ee=>i.artistEdit("color",ee.target.value),Pe("#a-color").onchange=Pe("#a-color").onblur=()=>i.artistEnd();function ce(){return{params:{...u.params},back:h.back,contact:h.contact,hdr:u.getHDR()}}function ue(ee){u.restoreHDR(ee.hdr||null),Object.assign(u.params,ee.params),h.back=ee.back,h.contact=ee.contact,u.update(),s(),e.invalidate(),r(!0),pe()}for(let ee of Jp){let k=$p(Pe("#a-looks"),ee.name,()=>{ue(ee),F(1)});k.dataset.look=ee.id;let W=document.createElement("img"),ye=document.createElement("span");W.alt="",ye.textContent=ee.name,k.append(W,ye),k.title=ee.name+" · 预览图为标准样板，选用后替换当前棚光与背景",p.push({b:k,img:W,look:ee})}function pe(){if(C()){for(let{b:ee,img:k,look:W}of p){let ye="lights/"+(h.index<0?3:h.index)+"-"+W.id+".webp",A=globalThis.coastOffline?.[ye]??ye;k.getAttribute("src")!==A&&(k.src=A),_i(ee,!u.getHDR()&&u.params.preset===W.id&&h.back===W.back)}Pe("#a-linked").textContent=[Pe("#b-score").checked?"乐谱图标":"",Pe("#b-transfer").checked?"环境反射":""].filter(Boolean).join("、")||"关闭",Pe("#a-music").checked=Pe("#b-score").checked,Pe("#a-environment").checked=Pe("#b-transfer").checked,qr(_,u.params.exposure)}}Pe("#a-relight").onclick=()=>{ue(R),n("已恢复入棚时的灯光与背景",1500)},_.oninput=()=>{u.params.exposure=+_.value,qr(_),e.invalidate(!1)},_.onchange=()=>{s(),r(!0)},Pe("#a-music").onchange=ee=>{Pe("#b-score").checked=ee.target.checked,pe()},Pe("#a-environment").onchange=ee=>{Pe("#b-transfer").checked=ee.target.checked,pe()},Pe("#a-sync details").ontoggle=ee=>{ee.target.open&&C()&&Pe("#a-sync").scrollIntoView({block:"nearest"})};function Ce(ee){if(!C()||x)return;let k=ee.scope==="family";_i(Pe("#a-whole"),k),_i(Pe("#a-one"),!k),Pe("#a-whole").textContent="整件"+S(),Pe("#a-parts").hidden=k,Pe("#a-count").textContent="将修改 "+ee.count+" 个零件",Pe("#a-dest").textContent="点选可更换"+(k?"整件"+S():"「"+ee.name+"」")+"的材质",Pe("#b-name").textContent=k?S()+"　·　整件":S()+"　/　"+ee.name,Pe("#a-title").textContent=S(),Pe("#a-polish").textContent="精修整件"+S(),Pe("#a-reset").textContent="还原整件"+S(),m.value=ee.part,Pe("#a-undo").disabled=!ee.undo,Pe("#a-redo").disabled=!ee.redo;for(let[W,ye]of g)qr(ye,ee[W]);Pe("#a-color").value=ee.color,Xr("[data-paint]").forEach(W=>_i(W,ee.color===W.dataset.paint)),L=JSON.stringify([ee.part,ee.scope,i.currentValues()]),T&&T.key!==L&&(Xr("[data-recipe][aria-pressed=true]").forEach(W=>_i(W,!1)),T=null)}function Le(){if(!(!C()||h.index<0)){if(D!==h.index){D=h.index;let ee=Xr("#material .mat3-pick option").filter(k=>k.title);m.replaceChildren(...ee.map(k=>new Option(k.textContent,k.title)))}pe(),Ce(i.artistState()),Z(),Pe("#a-gestures").textContent=h.ab?"拖动分界线看对比　·　退出对比后可选零件":"点选零件　·　拖动旋转　·　滚轮缩放",Pe("#b-ab").textContent=h.ab?"退出对比":"前后对比"}}function We(){if(!C())return;let ee=i.artistState();Pe("#a-side").scrollTop=0,e.highlight(i.selected()),n("只改「"+ee.name+"」　·　点「整件"+S()+"」可切回整体",1900)}function Ue(ee){x=!0,D=-1,T=null,X(ee),y>=0&&(y=0)}function ae(){R=ce(),x=!1,Le()}function le(ee){b&&(Xr("[data-recipe][aria-pressed=true]").forEach(k=>_i(k,!1)),T={id:ee.dataset.recipe,key:L},_i(ee,!0),F(0))}function Me(){h.ab?F(2):y===3&&H()}return i.onRefresh(Ce),{get simple(){return b},begin:Ue,ready:ae,piece:Le,selected:We,recipe:le,compared:Me,updateGuide:Z,switchMode:K}}function mn(i,e,t,n,s,r,o,a,c={}){return{id:i,name:e,group:t,values:{color:n,roughness:s,metalness:r,clearcoat:o,clearcoatRoughness:a,emissive:"#000000",emissiveIntensity:0,opacity:1,envMapIntensity:1,transmission:0,ior:1.5,thickness:0,surface:"stock",density:1,relief:.45,...c}}}var Xn=[mn("brass","抛光黄铜","金属","#ffbc4a",.18,1,.05,.17,{envMapIntensity:1.23}),mn("chrome","镜面铬","金属","#e5ecf6",.14,1,0,.1,{envMapIntensity:1.16}),mn("aluminium","拉丝铝","金属","#bed0df",.34,1,.04,.32,{surface:"brushed",density:1.14,relief:.19}),mn("copper","玫瑰铜","金属","#ffa57c",.235,1,.09,.12,{envMapIntensity:1.06}),mn("abs","奶油 ABS","塑料","#f1c997",.369,0,.14,.28,{surface:"grain",density:1.55,relief:.1}),mn("toy","薄荷玩具","塑料","#70d7ac",.258,0,.4,.18),mn("frost","磨砂塑料","塑料","#94b5fc",.56,0,.05,.52,{surface:"grain",density:1.34,relief:.29}),mn("ivory","象牙白键","塑料","#fff1d4",.253,0,.49,.21),mn("piano","紫晶烤漆","漆面","#af55e2",.165,0,.89,.093,{envMapIntensity:1.17}),mn("enamel","橘红珐琅","漆面","#ec5127",.23,0,.79,.125),mn("maple","清漆枫木","漆面","#e59a51",.36,0,.68,.21,{surface:"wood",density:1.6,relief:.145}),mn("rubber","石墨橡胶","软材","#262b32",.798,0,0,.53,{surface:"grain",density:1.15,relief:.19}),mn("skin","自然鼓皮","软材","#dfc198",.538,0,.04,.53,{surface:"linen",density:2.23,relief:.13}),mn("paper","纤维纸","软材","#eee1c5",.721,0,.01,.56,{surface:"grain",density:1.2,relief:.23}),mn("acrylic","海蓝亚克力","透光","#b7f9ee",.122,0,.3,.12,{transmission:.82,ior:1.49,thickness:.26}),mn("glass","烟色玻璃","透光","#aac5d5",.06,0,.57,.07,{transmission:.965,ior:1.52,thickness:.1})];function Db(i){let e=i==="wood-color",t=e?"wood":i,n=256,s=new Uint8Array(n*n*(e?4:1)),r=new Float32Array(n*n),o=90210;for(let l=0;l<r.length;l++)o=Math.imul(o,1664525)+1013904223>>>0,r[l]=o/2147483648-1;function a(l,h,u,d=u){l/=u,h/=d;let f=Math.floor(l),m=Math.floor(h),_=l-f,g=h-m,p=n/u,b=n/d,y=m*n,x=(m+1)%b*n,R=(f+1)%p;return(r[y+f]*(1-_)+r[y+R]*_)*(1-g)+(r[x+f]*(1-_)+r[x+R]*_)*g}for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=r[l*n+h],d;if(t==="brushed")d=.45*a(h,l,32,1)+.27*a(h,l,16,2)+.2*a(h,l,128,4)+.08*u;else if(t==="linen"){let f=Math.PI*h/4,m=Math.PI*l/4,_=.5+.5*Math.sin(f*.5)*Math.sin(m*.5);d=-.78*(_*Math.cos(f)+(1-_)*Math.cos(m))+.12*u+.1*a(h,l,4)}else if(t==="wood"){let f=(h+7*a(h,l,64,64)+1.5*a(h,l,16,64))/256,m=Math.PI*2*f,_=Math.sin(11*m+.9*a(h,l,32,64)),g=Math.pow(Math.max(0,Math.sin(24*m)),6);d=_*.27-g*.44+.17*a(h,l,2,32)+.07*u}else d=.5*a(h,l,2)+.26*a(h,l,4)+.24*u;if(!e)s[l*n+h]=Math.round((d*.5+.5)*255);else{let f=Math.max(0,Math.min(1,.35-d*.94)),m=4*(l*n+h);s[m]=255-95*f,s[m+1]=255-151*f,s[m+2]=255-176*f,s[m+3]=255}}let c=new ui(s,n,n,e?Ht:Or);return c.name="Coast / "+i,c.channel=1,c.wrapS=c.wrapT=ln,c.generateMipmaps=!0,c.magFilter=St,c.minFilter=wn,c.needsUpdate=!0,c}var da=new Map;function bl(i){da.has(i)||da.set(i,{texture:Db(i),refs:0});let e=da.get(i);return e.refs++,e.texture}function Ml(i){let e=da.get(i);e&&--e.refs===0&&(e.texture.dispose(),da.delete(i))}function tm(i={}){let e=new Jt;for(let r of["color","emissive"])typeof i[r]=="string"&&/^#[a-f0-9]{6}$/i.test(i[r])&&e[r].set(i[r]);for(let r of Object.keys(Xn[0].values))typeof i[r]=="number"&&Number.isFinite(i[r])&&typeof e[r]=="number"&&(e[r]=i[r]);e.transparent=e.opacity<1,e.depthWrite=!e.transparent;let{surface:t,density:n=1,relief:s=.45}=i;if(["brushed","wood","grain","linen"].includes(t)){let o=function(a){let c=bl(a).clone();return c.channel=0,c.repeat.set(1.8*n,n),c.needsUpdate=!0,r.push([a,c]),c},r=[];e.bumpMap=o(t),e.bumpScale=s,t==="wood"&&(e.map=o("wood-color")),e.addEventListener("dispose",()=>{for(let[a,c]of r.splice(0))c.dispose(),Ml(a)})}return e}var Lb={"Backlit meter":"电平表背光","VU arc":"表盘弧线","VU dot":"表盘刻度点","VU scale":"表盘刻度线","VU pointer":"电平表指针","Meter trim":"电平表边框",Bay:"海湾",Blacktop:"公路",Camper:"旅行车","Camper hub":"旅行车轮毂","Camper tire":"旅行车轮胎","Camper • body":"旅行车身","Camper • glass":"旅行车窗","Card well":"牌堆凹槽","Card face":"牌背",Checker:"棋盘格","Jukebox motif":"音符徽标","Music beam":"符梁","Music note":"音符","Music stem":"符干",Active:"选中标记","Active • trim":"选中标记边框","Cartridge • foot":"卡匣底座","Cartridge • shell":"卡匣外壳","Drum skin":"鼓皮",Drumstick:"鼓槌","Hoop • brass":"黄铜鼓圈","Hoop • chrome":"镀铬鼓圈",Membrane:"鼓膜",Pattern:"节奏灯条","Printed legend":"标题底板",Rhythm:"节奏窗","Snare • lacquer":"军鼓漆面",Subdivision:"节奏分隔线","Tension box":"鼓耳",Tick:"勾选图案","Tie rod":"拉杆","Wooden tip":"鼓槌尖","Bass • bridge":"琴桥","Bass • ferrule":"弦扣","Bass • fret":"品丝","Bass • headstock":"琴头","Bass • machine head":"调弦钮","Bass • maple":"枫木琴颈","Bass • peg":"弦轴","Bass • pickguard":"护板","Bass • pickup":"拾音器","Bass • pot":"音色旋钮","Bass • rosewood":"指板","Bass • sculpted body":"贝斯琴身","Bass • string":"琴弦","Synth • accidental":"黑键","Synth • enclosure":"琴壳","Synth • keybed":"键床","Synth • lower case":"琴底座","Synth • pad":"按键","Synth • vents":"音孔","Horn • stand":"支架",Rim:"边缘","Trumpet • bypass":"调音管","Trumpet • cup":"号嘴内杯","Trumpet • finger button":"指钮","Trumpet • flare":"喇叭口","Trumpet • inner reflection":"内壁","Trumpet • leadpipe":"导管","Trumpet • mouthpiece":"吹嘴","Trumpet • rolled edge":"卷边","Trumpet • valve":"活塞","Trumpet • valve cap":"活塞盖","Trumpet • valve stem":"活塞杆","Conga • maple staves":"康加鼓身","Stave seam":"木纹拼缝","Cassette well":"磁带槽",Cliffs:"悬崖",Cloud:"云朵","Cloud tuft":"云团",Countersink:"螺丝座","Cross recess":"十字槽","Destination slip":"委托单","Diorama • sky":"天空","Display gasket":"屏幕密封圈","Ear cup":"耳罩","Encoder tick":"旋钮刻度","Encoder • washer":"音量旋钮垫圈","Far hills":"远山","Fine rule":"细分隔线",Headlamp:"车灯",Headphones:"耳机","Jack plug":"插头","Key surround":"按键围边",Preset:"段落按键","Preset lamp":"段落指示灯","Preset lamp bezel":"指示灯边框","Encoder • flute":"旋钮防滑纹","Encoder • grip":"音量旋钮","Pointer inlay":"音量指示线","Lane stripe":"公路标线","LCD • removable":"屏幕玻璃","Leaf spring":"金属触点",Longboard:"冲浪板","Cycle arrow":"循环箭头","Cycle arrowhead":"循环箭头尖","Transport button":"播放控制键","Lower chassis":"下机壳","Lower deck • cartridge bay":"卡匣托盘","Palm frond":"棕榈叶","Palm trunk":"棕榈树干","Parting line":"机壳接缝","Patch cable":"连接线","Patch cable • stereo":"立体声线","Phillips • silver":"十字螺丝","Pause bars":"暂停符号","Plug grip":"插头护套","Port sleeve":"插座套管","Record • cap":"录制键帽","Record • gasket":"录制密封圈","Record • rim":"录制键外圈","Record • seat":"录制键底座","Road shoulder":"路肩","Rubber foot":"橡胶脚垫","Rubber side grip":"橡胶侧握把",Seabird:"海鸥","Side guard":"侧护板","Speaker grille":"扬声器网罩","Speaker slot":"扬声器开孔","Star • edge":"星标轮廓","Star • fill":"星标填充","Strain relief":"线缆护套",Sun:"太阳","Cassette shell":"磁带外壳","Cassette shell • lid":"磁带上盖","Cassette shell • lip":"磁带壳边","Guide collar":"导向环","Guide hole":"导向孔","Head access":"磁头开口","Racing stripe":"磁带色带","Reel seat":"卷盘底座","Tape leader":"引带","Tape window":"磁带窗","Tape • label":"磁带标签",Bobbins:"卷盘","Spindle teeth":"轴齿","Transport seat":"控制键底座",TRS:"耳机插孔","TRS • band":"插孔环","TRS • bore":"插孔内壁","TRS • ferrule":"插孔套管","TRS • lip":"插孔外沿","TRS • nickel ring":"插孔镍圈","TRS • seat":"插孔底座","Upper deck • beveled screen opening":"上机壳",Whitecaps:"白浪",Tabletop:"桌面"},Ub={"Lagoon • woven cotton":"海湾织物","LCD • live score":"乐谱玻璃","Postcard • ink":"明信片油墨","Bone • polished trim":"象牙包边","Vanilla • warm ABS":"奶油 ABS",Ceramic:"陶瓷","Sea glass":"海玻璃","Ivory lettering":"象牙印字","Spiced orange":"焦橙",Tangerine:"橘色",Sand:"沙色","Print • blue black":"蓝黑油墨","LCD • idle":"深绿屏底","LCD • grid":"网格绿","LCD • mango":"芒果橙灯","Pale gold":"浅金","Palm frond":"棕榈绿","Brushed silver":"拉丝银","Warm brass":"暖黄铜",Saffron:"金黄",Maple:"枫木",Pistachio:"果绿色","LCD • mint":"薄荷绿灯","Rubber • black coffee":"橡胶","Satin graphite":"石墨黑",Blackberry:"桑葚紫",Crocus:"兰紫","LCD • lilac":"丁香紫灯","Vintage brass":"旧黄铜","LCD • custard":"淡黄灯","Oxblood • surround":"深红围边",Coral:"珊瑚红","Persimmon • keycap":"柿红键帽","Sea-salt green":"海盐绿","LCD • ivory":"象牙白灯","Biscuit • lower shell":"饼干色外壳","Toffee • molded seams":"焦糖接缝","LCD • highlighted":"高亮屏底","Smoke acrylic":"烟灰亚克力",Clearwater:"浅天蓝","Turquoise bay":"海湾蓝","Tabletop • deep teal":"深青桌面",Lemon:"柠檬黄"};function Tl(i){let[,e,t]=i.match(/^(.*?)(?:\.(\d+))?$/);return/^Check \d+ · /.test(i)?"选中 · "+Tl(i.split(" · ").at(-1)):(Lb[e]||e.replace(/^Print • /,"印字 ").replace(/^Card /,"卡片 ").replace(/^Dock /,"卡槽 ").replace(/^Synth • ivory /,"白键 "))+(t?" · "+t:"")}var El=[["roughness","粗糙度",1],["metalness","金属度",1],["clearcoat","清漆强度",1],["clearcoatRoughness","漆面粗糙度",1],["opacity","不透明度",1],["emissiveIntensity","发光强度",5],["envMapIntensity","环境反射",3]],ma=[["transmission","透射率",1],["ior","折射率",2.33,1],["thickness","透光厚度",2]],ga=[["tiling","贴图重复",8,.1],["normalDepth","法线强度",2]],Yr={map:"底色",normalMap:"法线",roughnessMap:"粗糙度",metalnessMap:"金属度"},xi=Object.keys(Yr),rm=[["color","底色"],["emissive","发光色"]],nm={metal:"metalness",gloss:"roughness",soft:"clearcoatRoughness",toy:"clearcoat"},Sl=i=>Math.max(0,Math.min(1,i)),fa=i=>Math.round(Sl(i)*100),om={stock:"原始表面",grain:"磨砂颗粒",brushed:"金属拉丝",linen:"交织布纹",wood:"枫木纹理"},Al=[["density","纹理密度",4,.1],["relief","凹凸强度",2,0]],Cu=new Set(["surface","density","relief","tiling","normalDepth",...xi]);function Nb(i){let e=i.geometry,t=e.index?e.toNonIndexed():e.clone(),n=t.getAttribute("position"),s=new Float32Array(n.count*2),r=new N,o=new N,a=new N;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1).sub(r),a.fromBufferAttribute(n,l+2).sub(r);let h=o.cross(a),u=Math.abs(h.x),d=Math.abs(h.y),f=Math.abs(h.z),m=u>d&&u>f,_=!m&&d>=f;for(let g=l;g<l+3;g++)s[g*2]=m?n.getZ(g):n.getX(g),s[g*2+1]=_?n.getZ(g):n.getY(g)}let c=()=>new Ct(new Float32Array(s.length),2).setUsage(tu);return t.setAttribute("uv1",c()),t.setAttribute("uv2",c()),i.geometry=t,{original:e,geometry:t,uv:s,kind:null,density:0,tiling:0,bindings:{}}}var wl=4*1024*1024;function am(i){if(typeof i!="string"||i.length>Math.ceil(wl/3)*4+32)return null;let e=/^data:image\/(png|jpeg|webp);base64,/.exec(i);if(!e||i.length<=e[0].length)return null;let t;try{t=atob(i.slice(e[0].length))}catch{return null}if(t.length>wl)return null;let n=h=>t.charCodeAt(h),s=h=>n(h)*256+n(h+1),r=h=>n(h)+256*n(h+1),o=h=>r(h)+65536*n(h+2),a=0,c=0;if(e[1]==="png"&&t.startsWith(`PNG\r

`)&&t.slice(12,16)==="IHDR")a=s(16)*65536+s(18),c=s(20)*65536+s(22);else if(e[1]==="webp"&&t.slice(0,4)==="RIFF"&&t.slice(8,12)==="WEBP"){let h=t.slice(12,16);h==="VP8X"&&!(n(20)&2)?(a=o(24)+1,c=o(27)+1):h==="VP8 "?(a=r(26)&16383,c=r(28)&16383):h==="VP8L"&&n(20)===47&&(a=(r(21)&16383)+1,c=(o(22)>>6&16383)+1)}else if(e[1]==="jpeg"&&s(0)===65496)for(let h=2;h+8<t.length&&n(h)===255;){let u=n(h+1),d=s(h+2);if(u===255){h++;continue}if(d<2||u===218||u===217)break;if(u===192||u===193||u===194){a=s(h+7),c=s(h+5);break}h+=d+2}if(!(a>=1&&c>=1&&a<=2048&&c<=2048))return null;let l=2166136261;for(let h=0;h<t.length;h++)l=Math.imul(l^n(h),16777619);return{id:"img_"+(l>>>0).toString(16)+"_"+t.length,data:i,width:a,height:c,size:t.length}}function Fb(i){let e=new Map,t=new Map,n=0,s=0;function r(h){return h?e.has(h.id)?e.get(h.id).data===h.data:e.size>=48||n+h.size>wl*8||s+h.width*h.height>24*1024*1024?!1:(e.set(h.id,h),n+=h.size,s+=h.width*h.height,!0):!1}function o(h){for(let[u,d]of e)h.has(u)||(e.delete(u),n-=d.size,s-=d.width*d.height)}function a(h,u){let d=u+"_"+h;if(!t.has(d)){let m=e.get(h),_=new Is().load(m.data,()=>i(),void 0,()=>i());_.channel=2,_.wrapS=_.wrapT=ln,_.anisotropy=4,u==="map"&&(_.colorSpace=ut),t.set(d,{refs:0,texture:_})}let f=t.get(d);return f.refs++,f.texture}function c(h,u){let d=u+"_"+h,f=t.get(d);f&&--f.refs===0&&(f.texture.dispose(),t.delete(d))}function l(h){if(!(!h||typeof h!="object"||Array.isArray(h)))for(let[u,d]of Object.entries(h).slice(0,48)){let f=am(d);f?.id===u&&r(f)}}return{insert:r,prune:o,acquire:a,release:c,read:l,has:h=>e.has(h),get:h=>e.get(h)}}function im(i,e){let{mesh:t,source:n,copy:s,images:r}=i,{surface:o="stock",density:a=1,relief:c=.45,tiling:l=1,normalDepth:h=1}=e,u=o!=="stock"||xi.some(m=>e[m]);if(!i.surface&&!u)return;let d=i.surface||=Nb(t);function f(m,_){let g=d.geometry.getAttribute(m),p=g.array;for(let b=0;b<p.length;b++)p[b]=d.uv[b]*_;g.needsUpdate=!0}d.kind!==o&&(d.kind&&d.kind!=="stock"&&Ml(d.kind),d.kind==="wood"&&d.wood&&(Ml("wood-color"),d.wood=null),o==="wood"&&!n.map&&(d.wood=bl("wood-color")),s.bumpMap=o==="stock"?n.bumpMap:bl(o),d.kind=o,s.needsUpdate=!0),d.density!==a&&(f("uv1",.56*a),d.density=a),d.tiling!==l&&(f("uv2",l),d.tiling=l),s.bumpScale=o==="stock"?n.bumpScale:c;for(let m of xi){let _=d.bindings[m],g=e[m];_!==g&&(_&&r.release(_,m),g?s[m]=r.acquire(g,m):s[m]=n[m],d.bindings[m]=g,s.needsUpdate=!0)}!n.map&&!e.map&&(s.map=d.wood||null),s.normalScale.setScalar(h),u||(t.geometry=d.original,d.geometry.dispose(),i.surface=null)}var Rl=[...rm,...El,...Al,...ma,...ga,["surface"],...xi.map(i=>[i])].map(i=>i[0]),Ob=Object.fromEntries([...El,...Al,...ma,...ga].map(([i,,e])=>[i,e])),Bb=Object.fromEntries([...El,...Al,...ma,...ga].map(([i,,,e=0])=>[i,e])),Cl=i=>i==="color"||i==="emissive",cm=/^#[0-9a-f]{6}$/i,sm={磨砂塑料:[.58,0,.08,.45],"亮面 ABS":[.28,.01,.75,.13],陶瓷釉:[.24,.02,.93,.08],拉丝金属:[.36,.92,.11,.4],镜面金属:[.12,.98,.2,.09],橡胶:[.84,0,0,.7]};function kb(i){let e;return i.isMeshStandardMaterial&&!i.isMeshPhysicalMaterial?(e=new Jt,sn.prototype.copy.call(e,i),e.defines={...i.defines,STANDARD:"",PHYSICAL:""}):e=i.clone(),e.onBeforeCompile=i.onBeforeCompile,e.customProgramCacheKey=i.customProgramCacheKey,e}function zb(i){let e={};for(let t of Rl)e[t]=Cl(t)?"#"+(i[t]?.getHexString()??"000000"):i[t]??0;return{...e,surface:"stock",density:1,relief:.45,tiling:1,normalDepth:1,ior:i.ior??1.5}}function Vb(i,e){let t=e.base,n={};if(!i||typeof i!="object"||Array.isArray(i))return n;for(let s of Rl){let r=i[s];if(xi.includes(s)){typeof r=="string"&&e.images.has(r)&&!(s==="map"&&e.source.map)&&(n[s]=r);continue}if(s==="surface"){if(typeof r!="string"||!Object.hasOwn(om,r))continue}else if(Cl(s)){if(typeof r!="string"||!cm.test(r))continue;r=r.toLowerCase()}else if(!Number.isFinite(r)||r<Bb[s]||r>Ob[s])continue;r!==t[s]&&(n[s]=r)}return n.surface||(delete n.density,delete n.relief),xi.some(s=>n[s])||delete n.tiling,n.normalMap||delete n.normalDepth,n}function pa(i,e){let{mesh:t,source:n,base:s,patch:r}=i,o=Vb(e,i),a=Rl.filter(c=>r[c]!==o[c]);if(!a.length)return!1;if(!Object.keys(o).length)im(i,o),i.copy&&n.map&&i.copy.map!==n.map&&(n.map=i.copy.map,n.needsUpdate=!0),t.material=n,i.copy?.dispose(),i.copy=null;else{let c=i.copy||=kb(n);t.material=c,a.some(u=>Cu.has(u))&&im(i,o);for(let u of a){if(Cu.has(u))continue;let d=o[u];Cl(u)?d===void 0&&n[u]?c[u]?.copy(n[u]):c[u]?.set(d??s[u]):c[u]=d??s[u]}(a.includes("transmission")||a.includes("clearcoat"))&&(c.needsUpdate=!0);let l=c.opacity<1,h=l||n.transparent;c.transparent!==h&&(c.transparent=h,c.needsUpdate=!0),c.depthWrite=l?!1:n.depthWrite}return i.patch=o,!0}function lm({meshes:i,host:e,change:t,focus:n,select:s}){let r=Fb(t),o=new Map,a=new Map,c=new Map,l=(P,re,oe)=>{P.has(re)||P.set(re,[]),P.get(re).push(oe)},h=P=>P.toLowerCase().replace(/[\s•.·_-]/g,""),u=i.map((P,re)=>{let{part:oe=P.name,family:te="其它"}=P.userData,fe=P.material,ve=fe.name||"",xe=ve||fe.uuid,Se=Tl(oe),De=Ub[ve]||ve||"独立材质",V=h([te,Se,oe,De,ve].join(" ")),me={id:re,images:r,part:oe,family:te,mesh:P,source:fe,name:Se,finish:xe,caption:De,keywords:V,base:zb(fe),patch:{},copy:null};return l(a,te,me),l(c,xe,me),o.set(P,me),me});if(!u.length)throw Error("未找到可以调整材质的零件");let d=u.find(P=>P.part==="Upper deck • beveled screen opening")||u[0];e.innerHTML=`<style>
 .mat3{display:grid;gap:9px;min-width:0}
 .mat3 *{min-width:0}
 .mat3 .row{flex-wrap:nowrap}
 .mat3 button{white-space:nowrap}
 .mat3 select,.mat3 input[type=search]{width:100%;text-overflow:ellipsis}
 .mat3 .mat3-pick,.mat3 .mat3-scope{flex:1;min-width:0;width:100%}
 .mat3 input[type=range]{width:100%;grid-column:1/-1}
 .mat3 input[type=color]{cursor:pointer;padding:2px;width:100%;height:29px;max-width:100%;border-radius:6px}
 .mat3 .mat3-colors{display:grid;grid-template-columns:1fr 1fr;gap:12px}
 .mat3 .mat3-colors input{grid-column:1/-1}
 .mat3 .mat3-colors output{font-size:11px}
 .mat3 .mat3-badge{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
 .mat3 .mat3-meta{display:flex;gap:5px;align-items:center;justify-content:space-between}
 .mat3 .mat3-code{font-size:11px;line-height:1.45;opacity:.78}
 .mat3 .mat3-presets{width:100%}
 .mat3 .mat3-ranges{display:grid;gap:8px}
 .mat3 label.field{margin:0;line-height:1.4}
 .mat3 output{font-variant-numeric:tabular-nums}
 .mat3 .mat3-summary{display:flex;justify-content:space-between;align-items:center;gap:8px}
 .mat3 .mat3-summary button{font-size:12px;padding:4px 8px}
 .mat3 [hidden]{display:none!important}
 .mat3-extra{border-top:1px solid #a6e2db24;margin-top:3px;padding:9px 0 4px;font-size:13px}
 .mat3-extra summary{cursor:pointer;font-weight:600;color:var(--mint,#ace6ca)}
 .mat3-extra[open] summary{margin-bottom:11px}
 .mat3-images{display:grid;gap:6px;margin:7px 0 10px}
 .mat3-upload{display:grid;grid-template-columns:1fr 90px 52px;align-items:center;gap:5px;font-size:12px}
 .mat3-upload button{font-size:12px;padding:4px 5px;width:100%}
 .mat3-upload .mat3-image-label{display:flex;align-items:center;gap:6px}
 .mat3-upload img{width:24px;height:24px;object-fit:cover;border-radius:5px}
 .mat3-extra .mat3-extra-title{margin-top:13px;font-weight:600}
 .mat3-extra .mat3-message{color:var(--orange,#ffbb7c);font-size:12px}
 </style>
 <section class="block mat3">
  <div class="mat3-summary"><h3>场景零件</h3><span class="hint" data-total></span></div>
  <input type="search" aria-label="搜索零件或材质" placeholder="搜索零件、分区或原材质" autocomplete="off" spellcheck="false">
  <div class="row"><select class="mat3-pick" aria-label="选择零件"></select><button type="button" data-focus>聚焦</button></div>
  <div class="hint mat3-meta"><span class="mat3-badge" style="flex:1.6" data-current></span><span class="mat3-badge" style="text-align:right" data-original></span></div>
 </section>
 <section class="block mat3">
  <div class="mat3-summary"><h3>材质编辑</h3><span class="hint" data-count></span></div>
  <div class="row"><select class="mat3-scope" aria-label="编辑范围"><option value="one">单个零件</option><option value="finish">同款材质</option><option value="family">整个分区</option></select>
   <button type="button" data-revert>还原</button></div>
  <select class="mat3-presets" aria-label="表面预设"><option value="">表面预设 · 保留颜色</option></select>
  <select class="mat3-surface" data-material="surface" aria-label="微表面纹理">
   <option value="mixed" disabled hidden>微表面 · 多值</option>
  </select>
  <div class="mat3-micro mat3-ranges" hidden></div>
  <div class="mat3-colors"></div>
  <div class="mat3-ranges"></div>
  <details class="mat3-extra">
   <summary>透射与 PBR 贴图</summary>
   <div class="mat3-optics mat3-ranges"></div>
   <div class="mat3-extra-title">本地贴图</div>
   <div class="mat3-images"></div>
   <div class="mat3-map-scales mat3-ranges"></div>
   <div class="hint" data-images-help>支持 PNG、JPEG、WebP。单张最大 2048 × 2048，4 MiB。贴图与对应参数相乘，金属度或粗糙度为零时导入会设为 1。原有底图保留。法线采用 OpenGL 方向，会覆盖程序凹凸。</div>
   <div class="mat3-message" role="status" data-message></div>
  </details>
  <div class="hint mat3-code" data-help></div>
  <div class="mat3-summary"><span class="hint" data-changed></span><div class="row"><button type="button" data-undo>撤销</button><button type="button" data-redo>重做</button></div></div>
 </section>`;let f=P=>e.querySelector(P),m=f("input[type=search]"),_=f(".mat3-pick"),g=f(".mat3-scope"),p=f(".mat3-presets"),b=f("[data-undo]"),y=f("[data-redo]"),x=f("[data-revert]"),R=new Map,T=f(".mat3-surface");for(let[P,re]of Object.entries(om))T.add(new Option("微表面 · "+re,P));T.onchange=()=>Le("",P=>({...P.patch,surface:T.value}));for(let[P,re,oe,te=0]of[...rm,...El,...Al,...ma,...ga]){let fe=document.createElement("label");fe.className="field",fe.append(re);let ve=document.createElement("output"),xe=document.createElement("input");xe.type=oe?"range":"color",xe.setAttribute("aria-label",re),oe&&(xe.min=te,xe.max=oe,xe.step=".01"),xe.dataset.material=P,xe.addEventListener("input",()=>{let De=oe?Number(xe.value):xe.value;Le(P,V=>{let me={...V.patch,[P]:De};if(P==="emissiveIntensity"&&De>0&&M(V,"emissive")==="#000000"){let Ae=M(V,"color");me.emissive=Ae==="#000000"?"#ffffff":Ae}return P==="emissive"&&De!=="#000000"&&!M(V,"emissiveIntensity")&&(me.emissiveIntensity=1),me})}),xe.addEventListener("change",Ce),xe.addEventListener("blur",Ce),fe.append(ve,xe);let Se=ma.some(([De])=>P===De)?".mat3-optics":ga.some(([De])=>P===De)?".mat3-map-scales":Cu.has(P)?".mat3-micro":oe?".mat3-ranges:not(.mat3-micro)":".mat3-colors";f(Se).append(fe),R.set(P,{input:xe,output:ve})}for(let P in sm)p.add(new Option(P,P));p.onchange=()=>{let P=sm[p.value];P&&Le("",re=>({...re.patch,roughness:P[0],metalness:P[1],clearcoat:P[2],clearcoatRoughness:P[3]})),p.value=""};let D=null,L=P=>!D||D.has(P.mesh);function S(P){return D?P.filter(L):P}let M=(P,re)=>P.patch[re]??P.base[re],C=(P,re)=>re==="emissiveIntensity"&&M(P,"emissive")==="#000000"?0:M(P,re);function O(){return g.value==="finish"?S(c.get(d.finish)):g.value==="family"?S(a.get(d.family)):S([d])}let X=[];function K(){let P=m.value.trim().split(/\s+/).map(h),re=document.createDocumentFragment();X=[];for(let[te,fe]of a){let ve=document.createElement("optgroup");ve.label=te;for(let xe of fe){if(!L(xe)||!P.every(De=>xe.keywords.includes(De)))continue;let Se=new Option(xe.name,String(xe.id));Se.title=xe.part,ve.append(Se),X.push(xe)}ve.children.length&&re.append(ve)}if(_.replaceChildren(re),_.disabled=!X.length,X.includes(d))_.value=String(d.id);else{let te=new Option(X.length?"找到 "+X.length+" 件，选择零件":"没有匹配的零件","");te.disabled=!0,_.prepend(te),_.value=""}let oe=S(u).length;f("[data-total]").textContent=X.length===oe?oe+" 件":X.length+" / "+oe+" 件"}let Z=P=>{P&&s(P.mesh)};m.oninput=K,m.onkeydown=P=>{P.key==="Enter"&&(P.preventDefault(),Z(X[0]))},_.onchange=()=>{_.value!==""&&Z(u[+_.value])},f("[data-focus]").onclick=()=>n(d.mesh),g.onchange=()=>{Ce(),U()},x.onclick=()=>Le("",()=>({}));let H=[],F=[],q=new Set,ce=null,ue=null,pe=0;function Ce(){ce=null}function Le(P,re,oe=O()){let te=[];for(let fe of oe){let ve=fe.patch;pa(fe,re(fe))&&te.push([fe,ve,fe.patch])}if(te.length){(!ce||ce.key!==P||!P)&&(ce={key:P,changes:new Map},H.push(ce),H.length>35&&H.shift());for(let[fe,ve,xe]of te){let Se=ce.changes.get(fe)?.[0]??ve;ce.changes.set(fe,[Se,xe])}P||Ce(),F.length=0}return U(),te.length&&t(),te.length}function We(P,re,oe){Ce();let te=P.pop();if(te){for(let[fe,ve]of te.changes)pa(fe,ve[oe]);re.push(te),U(),t()}}b.onclick=()=>We(H,F,0),y.onclick=()=>We(F,H,1);let Ue=new WeakMap,ae=new Xe;function le(P,re){let oe=ae.set(re).getHSL({},ut);return oe.s>0?Ue.set(P,oe.h):oe.h=Ue.get(P)??null,oe}function Me(){let P=M(d,"color"),re=O();return{scope:g.value,count:re.length,part:d.part,name:d.name,original:d.caption,changed:re.some(oe=>oe.copy),undo:!!H.length,redo:!!F.length,color:P,metal:fa(M(d,"metalness")),gloss:fa(1-M(d,"roughness")),soft:fa(M(d,"clearcoatRoughness")),toy:fa(M(d,"clearcoat")),vivid:fa(le(d,P).s)}}function ee(P){return q.add(P),P(Me()),()=>q.delete(P)}function k(P,re){let oe="artist:"+P;if(P==="color")return typeof re!="string"||!cm.test(re)?0:Le(oe,me=>({...me.patch,color:re}));let te=P==="vivid";if(!te&&!Object.hasOwn(nm,P))return 0;let fe=Number(re);if(!Number.isFinite(fe))return 0;let ve=te?"color":nm[P],xe=me=>ce?.key===oe?ce.changes.get(me)?.[0]??me.patch:me.patch,Se=me=>xe(me)[ve]??me.base[ve],V=Sl((P==="gloss"?100-fe:fe)/100)-(te?le(d,Se(d)).s:Se(d));return Le(oe,me=>{let Ae=Se(me);if(Math.abs(V)<1e-10)return xe(me);if(te){let{h:ke,s:we,l:_e}=le(me,Ae);if(ke===null||_e===0||_e===1)return xe(me);let Ve="#"+ae.setHSL(ke,Sl(we+V),_e,ut).getHexString();return{...me.patch,color:Ve}}return{...me.patch,[ve]:+Sl(Ae+V).toFixed(8)}})}let W=new Map,ye=f("[data-message]");function A(P,re){return re==="map"?P.filter(oe=>!oe.source.map):P}function j(){let P=new Set;function re(te){for(let fe of xi)te[fe]&&P.add(te[fe])}for(let te of u)re(te.patch);if(ue)for(let te of ue.values.values())re(te);let oe=ue?[H,F,ue.past,ue.future]:[H,F];for(let te of oe)for(let fe of te)for(let ve of fe.changes.values())ve.forEach(re);r.prune(P)}async function Y(P,re){let oe=A(O(),re),te=pe;if(!(!P||!oe.length)){ye.textContent="";try{if(P.size>wl||!["image/png","image/jpeg","image/webp"].includes(P.type))throw Error("请选择不超过 4 MiB 的 PNG、JPEG 或 WebP。");let fe=await new Promise((De,V)=>{let me=new FileReader;me.onload=()=>De(me.result),me.onerror=()=>V(Error("读取文件失败。")),me.readAsDataURL(P)}),ve=am(fe);if(!ve)throw Error("请检查图像格式与尺寸，宽高均不能超过 2048 像素。");let xe=new Image;if(xe.src=fe,await xe.decode().catch(()=>{throw Error("无法解码此图片。")}),te!==pe)return;let Se=A(O(),re);if(Se.length!==oe.length||oe.some((De,V)=>De!==Se[V]))throw Error("编辑范围已更改，请重新选择贴图。");if(j(),!r.insert(ve))throw Error("贴图容量已满。含撤销记录最多 48 张、32 MiB、约 2500 万像素。保存后重新载入可清除历史。");Le("",De=>{let V={...De.patch,[re]:ve.id};return re==="metalnessMap"&&!M(De,"metalness")&&(V.metalness=1),re==="roughnessMap"&&!M(De,"roughness")&&(V.roughness=1),V},oe),ye.textContent=Yr[re]+" · "+ve.width+" × "+ve.height+" · "+oe.length+" 件"}catch(fe){ye.textContent=fe.message}}}for(let P of xi){let re=document.createElement("div");re.className="mat3-upload",re.innerHTML='<span class="mat3-image-label"><img alt="" hidden>'+Yr[P]+'</span><button type="button">导入</button><button type="button" disabled>移除</button><input hidden type="file" accept="image/png,image/jpeg,image/webp" data-map="'+P+'">';let[oe,te,fe,ve]=re.children,xe=oe.querySelector("img");ve.setAttribute("aria-label","导入"+Yr[P]+"贴图"),fe.setAttribute("aria-label","移除"+Yr[P]+"贴图"),te.onclick=()=>ve.click(),fe.onclick=()=>Le("",Se=>({...Se.patch,[P]:void 0}),A(O(),P)),ve.onchange=()=>{Y(ve.files[0],P),ve.value=""},W.set(P,{open:te,clear:fe,img:xe}),f(".mat3-images").append(re)}function z(P){ye.textContent="";let re=!1;for(let[oe,{open:te,clear:fe,img:ve}]of W){let xe=A(P,oe),Se=new Set(xe.map(V=>V.patch[oe])),De=Se.size===1&&r.get(Se.values().next().value);De&&ve.getAttribute("src")!==De.data&&(ve.src=De.data),De||ve.removeAttribute("src"),ve.hidden=!De,te.disabled=!xe.length,te.textContent=xe.length?De?"替换":Se.size>1?"多值 · 导入":"导入":"保留原图",te.title=xe.length<P.length?"保留已有底图，仅修改 "+xe.length+" 件":"导入"+Yr[oe]+"贴图",fe.disabled=!xe.some(V=>V.patch[oe]),re||=!fe.disabled}f(".mat3-map-scales").hidden=!re,R.get("normalDepth").input.parentElement.hidden=!P.some(oe=>oe.patch.normalMap)}function U(){let P=O(),re=S(a.get(d.family)),oe=S(c.get(d.finish)),te=f("[data-current]"),fe=f("[data-original]");te.textContent=d.family+" · "+d.name,te.title=d.part,fe.textContent=d.caption,fe.title=d.source.name,f("[data-count]").textContent="将修改 "+P.length+" 件",g.options[1].textContent="同款原材质 · "+oe.length+" 件",g.options[2].textContent="整个分区 · "+re.length+" 件";let ve=M(d,"surface"),xe=P.some(De=>M(De,"surface")!==ve);T.value=xe?"mixed":ve,f(".mat3-micro").hidden=xe||ve==="stock";for(let[De,{input:V,output:me}]of R){let Ae=C(d,De),ke=P.some(_e=>C(_e,De)!==Ae);xe||=ke;let we=Cl(De)?Ae.toUpperCase():Ae.toFixed(2);V.value=String(Ae),me.textContent=ke?"多值":we,me.title=ke?"当前零件 "+we:""}z(P);let Se=f("[data-help]");if(Se.textContent=xe?"多值表示零件参数不同。统一纹理后可批调密度和凹凸。":ve==="wood"?"枫木纹理与底色混合。已有底图的零件只叠加凹凸。":ve==="stock"?"在画面点选零件，或按名称搜索。表面预设保留原贴图。":"微表面只改变凹凸光影，保留原色彩图案。放大后转动光源看反射变化。",x.disabled=!P.some(De=>De.copy),x.title="还原当前范围内的 "+P.length+" 个零件",f("[data-changed]").textContent="已调整 "+S(u).reduce((De,V)=>De+ +!!V.copy,0)+" 件",b.disabled=!H.length,y.disabled=!F.length,q.size){let De=Me();for(let V of q)V(De)}}function I(P){let re=o.get(P);!re||!L(re)||(Ce(),d=re,g.value="one",X.includes(re)||(m.value="",K()),_.value=String(re.id),U())}function B(){let P={...d.base,...d.patch};for(let re of[...xi,"tiling","normalDepth"])delete P[re];return P}function $(P){return["one","finish","family"].includes(P)?(Ce(),g.value=P,U(),!0):!1}function ge(P){Ce(),D=P==null?null:new Set(P),m.value="",K(),!L(d)&&X.length&&(d=X[0],_.options[0]?.disabled&&_.options[0].remove()),L(d)&&(_.value=String(d.id)),g.value="one",U()}function Te(P){if(!P||typeof P!="object")return 0;let re=te=>P instanceof Map?P.has(te.part):Object.hasOwn(P,te.part),oe=te=>P instanceof Map?P.get(te.part):P[te.part];return Le("",te=>oe(te)===null?{}:{...te.patch,...oe(te)},S(u).filter(re))}function w(P){return!P||typeof P!="object"?0:Le("",re=>({...re.patch,...P}))}function v(){return ue?!1:(Ce(),pe++,ue={values:new Map(u.map(P=>[P,P.patch])),past:H.splice(0),future:F.splice(0)},U(),!0)}function G(P){if(!ue)return!1;Ce(),pe++;let re=new Map;for(let[oe,te]of ue.values){let fe=oe.patch;Rl.some(ve=>fe[ve]!==te[ve])&&(P?re.set(oe,[te,fe]):pa(oe,te))}return H.splice(0,H.length,...ue.past),F.splice(0,F.length,...ue.future),ue=null,re.size&&(H.push({key:"",changes:re}),H.length>35&&H.shift(),F.length=0),j(),U(),t(),!0}function Q(P){if(!ue)return 0;let re=new Set(P);return Le("",oe=>ue.values.get(oe),S(u).filter(oe=>re.has(oe.mesh)))}function se(){let P={},re={};for(let oe of u)if(oe.copy){P[oe.part]={...oe.patch};for(let te of xi){let fe=oe.patch[te];fe&&(re[fe]=r.get(fe).data)}}return Object.keys(re).length&&(P.$images=re),P}function ie(P){Ce(),pe++,H.length=0,F.length=0;let re=P&&typeof P=="object"&&!Array.isArray(P);for(let oe of u)pa(oe,{});if(j(),r.read(re?P.$images:null),re)for(let oe of u)Object.hasOwn(P,oe.part)&&pa(oe,P[oe.part]);g.value="one",U()}K(),I(d.mesh);function Ee(P){let re=[];try{for(let oe of u){if(!oe.copy)continue;let te=oe.mesh;re.push([te,te.material,te.geometry]),te.material=oe.source,oe.surface&&(te.geometry=oe.surface.original)}return P()}finally{for(let[oe,te,fe]of re)oe.material=te,oe.geometry=fe}}return{pick:I,save:se,load:ie,withStock:Ee,reset:()=>ie(null),selected:()=>d.mesh,currentValues:B,applyPreset:w,setParts:Te,setScope:$,filterParts:ge,beginStage:v,endStage:G,restoreParts:Q,artistState:Me,artistEdit:k,artistEnd:Ce,onRefresh:ee,undo:b.onclick,redo:y.onclick,revert:x.onclick}}function ft(i,e,t,n,s,r,o="stock",a=1,c=0){return{color:i,roughness:e,metalness:t,clearcoat:n,clearcoatRoughness:s,envMapIntensity:r,emissive:"#000000",emissiveIntensity:0,opacity:1,surface:o,density:a,relief:c}}var Kr=ft("#e5e4d9",.25,.94,.1,.19,1.15,"brushed",1,.045),Iu=ft("#dee7ec",.17,.98,.12,.14,1.2),hm=ft("#ffbc49",.22,.93,.24,.16,1.2),Zr=ft("#ffdb80",.17,.95,.25,.13,1.24),Pu=ft("#eca64b",.36,0,.47,.23,1,"wood",.8,.12),Du=ft("#262133",.48,.06,.12,.4,.84,"grain",1.25,.065),Hb={...ft("#dfc8ff",.31,0,.4,.22,1),emissive:"#bd87ff",emissiveIntensity:.38},Gb=ft("#ffdea0",.57,0,.07,.46,.85,"grain",.85,.16),fm={"Drum skin":ft("#e4bc80",.48,0,.18,.38,.94,"grain",1.2,.085),Drumstick:Pu,"Hoop • brass":Zr,"Hoop • chrome":Iu,Membrane:ft("#fff3d9",.5,0,.11,.38,.9,"grain",1.35,.09),"Snare • lacquer":ft("#ee4524",.29,0,.73,.16,1.04),"Tension box":Kr,"Tie rod":Iu,"Wooden tip":ft("#ffd58e",.39,0,.4,.24,1,"wood",1,.07),"Conga • maple staves":ft("#e4832d",.38,0,.64,.23,1.02,"wood",.65,.18),"Stave seam":ft("#814325",.44,0,.22,.32,.94),"Bass • bridge":Kr,"Bass • ferrule":Zr,"Bass • fret":Kr,"Bass • headstock":Pu,"Bass • machine head":Iu,"Bass • maple":Pu,"Bass • peg":Kr,"Bass • pickguard":ft("#fff4dd",.26,0,.58,.18,1),"Bass • pickup":Du,"Bass • pot":Zr,"Bass • rosewood":ft("#613325",.45,0,.26,.3,.9,"wood",.95,.16),"Bass • sculpted body":ft("#53d6ac",.31,0,.76,.16,1.04),"Bass • string":ft("#ffe3a3",.24,.88,.12,.18,1.2),"Synth • accidental":ft("#211e31",.29,0,.43,.2,.96),"Synth • enclosure":ft("#a17adc",.33,0,.55,.22,1,"grain",1.5,.035),"Synth • ivory":ft("#fff7e8",.23,0,.66,.15,1.02),"Synth • keybed":ft("#171428",.62,0,.04,.46,.77),"Synth • lower case":ft("#523477",.4,0,.28,.27,.96,"grain",1.35,.08),"Synth • pad":ft("#523773",.42,0,.16,.3,.94,"grain",1,.055),"Synth • vents":Du,"Horn • stand":Du,Rim:Zr,"Trumpet • bypass":ft("#f2a637",.26,.9,.27,.18,1.19),"Trumpet • cup":ft("#954219",.39,.81,.16,.23,.92),"Trumpet • finger button":ft("#ffefc4",.25,.08,.62,.16,1),"Trumpet • flare":ft("#ffc247",.19,.94,.34,.14,1.18),"Trumpet • inner reflection":ft("#e78f22",.27,.91,.22,.18,1.08),"Trumpet • leadpipe":hm,"Trumpet • mouthpiece":Kr,"Trumpet • rolled edge":Zr,"Trumpet • valve":hm,"Trumpet • valve cap":Zr,"Trumpet • valve stem":Kr};function Lu(i){return i.replace(/\.\d{3}$/,"").replace(/^Synth • ivory \d+$/,"Synth • ivory")}function jr(i){let{part:e,groupId:t}=i.userData;return!!e&&(!t||/^08\.[1-5]$/.test(t))&&Object.hasOwn(fm,Lu(e))}function pm(i){let e={};for(let t of i){if(!jr(t))continue;let{part:n,groupId:s}=t.userData,r=Lu(n),o=fm[r];r==="Membrane"&&s==="08.5"&&(o=Gb),r==="Synth • pad"&&/\.00[45]$/.test(n)&&(o=Hb),e[n]={...o}}return e}var um=[[1.095,.97,.955,0,0,-.015],[1.04,1.26,.93,0,-.015,.032],[1,1.34,.965,.04,0,.04],[1.02,.94,1.045,-.028,.035,.14],[1.065,.97,.948,0,.005,.005]],dm=new N(0,.53,-.22),Wb=new N(0,1,0);function Il(i,e,t=1){if(!um[e])return;let[n,s,r,o,a,c]=um[e],l=Math.max(0,Math.min(1,t)),h=new N(1+(n-1)*l,1+(s-1)*l,1+(r-1)*l),u=new en().setFromAxisAngle(Wb,o*l),d=new N(a*l,0,c*l);i.traverse(f=>{if(!f.isMesh||!jr(f))return;let{position:m,quaternion:_,scale:g,userData:p}=f,b=p.sampleBind??=[m.toArray(),_.toArray(),g.toArray()];if(m.fromArray(b[0]),_.fromArray(b[1]),g.fromArray(b[2]),l>0){let y=Lu(p.part);if(y==="Synth • accidental"||y==="Synth • pad"){let x=y==="Synth • accidental"?.82:.74;m.y+=(m.y-x)*.12*l,g.y*=1+.12*l}m.sub(dm).multiply(h).applyQuaternion(u).add(dm).add(d),_.premultiply(u),g.multiply(h)}f.updateMatrix()}),i.updateMatrixWorld(!0)}var mm=["小军鼓","电贝斯","电钢琴","小号","康加鼓"],Xb=["Snare • lacquer","Bass • sculpted body","Synth • enclosure","Trumpet • flare","Conga • maple staves"],qb=i=>i.userData.part.replace(/\.\d+$/,""),Uu=i=>{if(i.material?.visible===!1)return!1;for(let e=i;e;e=e.parent)if(e.visible===!1)return!1;return!0},Yb=new Map([["机壳面板",["Upper deck • beveled screen opening","Lower deck • cartridge bay"]],["音量旋钮",["Encoder • grip","Encoder • flute"]],["磁带外壳",["Cassette shell","Cassette shell • lid"]],["左右侧护板",["Side guard"]],["左右握把",["Rubber side grip"]],["扬声器网罩",["Speaker grille"]],["牌背格纹",["Checker"]],["牌背音符",["Music stem","Music note","Music beam"]],["循环图案",["Cycle arrow","Cycle arrowhead"]],["暂停图案",["Pause bars"]]].flatMap(([i,e])=>e.map(t=>[t,i])));function Kb(i,e){let{control:t}=i.userData;if(e.startsWith("Print • ")||e==="Printed legend"){if(t==="Record")return"Record • cap";if(t.startsWith("Cart_"))return"Cartridge • shell";if(t.startsWith("Key_"))return"Preset";if(t==="Tape")return"Tape • label";if(t==="Cover")return"Destination slip";if(e==="Print • VU")return"Backlit meter"}if(/^(播放三角|Pause bars|Cycle arrow)/.test(e))return"Transport button";if(e==="Pointer inlay")return"Encoder • grip";if(/^VU (scale|arc|dot)/.test(e))return"Backlit meter"}function gm(i){let{meshes:e}=i,t=new Map(i.slots.map(({joint:d},f)=>[d,f])),n=new Map,s=new Map,r=["碎拍","放克","分解","齐奏","切分"];for(let d of e){let f=qb(d),{control:m,family:_}=d.userData,g=t.get(d.parent),p=Tl(f),b=Yb.get(f);g!==void 0?jr(d)?(b=mm[g],p=b+" · "+p):(/^Cartridge • (shell|foot)$/.test(f)&&(b=r[g]+"卡匣"),f==="Rhythm"&&(p="节奏灯",b=r[g]+"节奏灯"),f==="Pattern"&&(p="节奏窗"),f==="Subdivision"&&(b=r[g]+"分隔线"),p=r[g]+" · "+p):m==="Play"&&f==="Transport button"?p="播放键":m==="Loop"&&f==="Transport button"?p="循环键":m.startsWith("Key_")&&f==="Preset"?p="段落键 "+m.slice(4):f.startsWith("Print • A ")?p="磁带印字":f==="LCD • removable"?p="屏幕底板":d===i.table?p="桌面织物":d===i.score.screen&&(p="乐谱屏幕");let y;if(b){let x=_+" / "+b;s.has(x)||s.set(x,[]),y=s.get(x),y.push(d)}n.set(d,{part:f,title:p,group:b||p,set:y||[d]})}function o(d,f=!1){let m=d.find(p=>n.has(p.object)&&Uu(p.object));if(!m||f)return m;let _=m.object,g=Kb(_,n.get(_).part);return g&&d.find(p=>n.get(p.object)?.part===g&&p.object.parent===_.parent&&Uu(p.object))||m}let a=d=>n.get(d)?.set.filter(Uu)||[],c=d=>n.get(d)?.title||"未选择",l=d=>n.get(d)?.group||"未选择",h=(d,f)=>e.find(m=>n.get(m).part===d&&(!f||m.parent===f)),u=[["机壳",i.body],["桌面",i.table],["音量钮",h("Encoder • grip")],["录制键",h("Record • cap")],["屏幕",i.score.screen],["卡匣",i.slots[0].shell],...Xb.map((d,f)=>[mm[f],h(d,i.slots[f].joint)]),["磁带",h("Cassette shell • lid")],["牌堆",h("Card face")],["播放键",h("Transport button",i.groups.Play)],["循环键",h("Transport button",i.groups.Loop)],["委托单",h("Destination slip")],["电平表",h("Backlit meter")]].filter(([,d])=>d).map(([d,f])=>({name:d,mesh:f}));return{pick:o,members:a,label:c,groupLabel:l,shortcuts:u}}var Pl=[["day","午后",{}],["sunset","日落",{color:"#ffbc83",power:3.9,angle:-107,height:28,fill:"#fff0dc",ambient:.52,env:.24,rimColor:"#ffd8cb",rim:1.2,shadow:.82,softness:3.8,exposure:-.21,sun:.95}],["cloud","阴天",{color:"#dcf2ff",power:1.62,height:72,fill:"#d2f2ff",env:.48,ambient:.71,rim:.82,shadow:.57,softness:4.8,sun:0,exposure:-.22}],["night","深夜",{color:"#829aff",power:.87,height:36,fill:"#928bff",env:.095,ambient:.39,rimColor:"#ff5995",rim:1.19,shadow:.91,sun:0,exposure:-.25}]],Ge=i=>document.querySelector(i),Nu=i=>[...document.querySelectorAll(i)],Jr=(i,e)=>i.setAttribute("aria-pressed",String(e)),_m="coast.desk.art.done.1";function Vi(i,e,t){let n=document.createElement(e);return t&&(n.textContent=t),i.append(n),n}function Fu(i,e,t,n,s,r){let o=Vi(i,"button");if(o.type="button",o.dataset[t]=n,o.title=e,o.setAttribute("aria-label",e),r){let a=Vi(o,"img");a.alt="",a.src=globalThis.coastOffline?.["desk-thumbs/"+r]??"desk-thumbs/"+r,Vi(o,"span",e)}return o.onclick=s,o}function xm(i,e,t,n,s="",r=""){let o=Vi(i,"label");o.className="a-range",o.title=n,Vi(o,"span",t),s&&Vi(o,"small",s+"  —  "+r);let a=Vi(o,"input");return Object.assign(a,{type:"range",min:0,max:100,step:1}),a.setAttribute("aria-label",t),a.dataset.dial=e,Vi(o,"output"),a}function ym({device:i,mats:e,lights:t,lightBase:n,choose:s,focus:r,applyView:o,play:a,syncFields:c,invalidate:l,toast:h}){let u=gm(i),d=u.shortcuts,f=new Map,m=new Map,_=Ge("#da-object"),g=Ge("#da-divider"),p=!1,b=!1,y=!1,x=[],R=0,T=null,D=!1;try{localStorage.getItem(_m)&&(R=-1)}catch{}function L(){let k=e.selected();return e.artistState().scope==="family"?u.groupLabel(k):u.label(k)}function S(){Ge("#instruction").textContent=b?"左右拖动分界线，退出对比后可点选物件":"点物件调材质　·　按住 Alt 可选印字"}function M(){let k=Ge("#da-guidance");if(Nu("main .da-prompt").forEach(z=>z.classList.remove("da-prompt")),k.hidden=R<0,R<0||!p)return;let[W,ye,A,j]=[["1 / 3　选物件","点台上的录制键试试。美术模式下只选物件，不会开始录音。","选录制键","#da-object"],["2 / 3　换材质","已选「"+L()+"」。点下方材质球，看看它在整台上的效果。","试试薄荷绿","[data-finish=toy]"],["3 / 3　换灯光","点一张灯光图，观察整台设备和桌面的变化。","试试日落","[data-sky=sunset]"],["✓　完成","改动已在录音台生效。可用「前后对比」检查，点「保存方案」留到下次。","知道了","#da-compare"]][R];Ge("#da-step").textContent=W,Ge("#da-hint").textContent=ye,Ge("#da-next").textContent=A,Ge("#da-skip").hidden=R===3;let Y=Ge(j);Y&&!Y.hidden&&Y.classList.add("da-prompt")}function C(k){R===k&&(R++,M())}function O(){R=-1,M();try{localStorage.setItem(_m,"1")}catch{}}Ge("#da-guide").onclick=()=>{le(!1),R=0,M(),Ge("#da-guidance").scrollIntoView({block:"nearest"})},Ge("#da-skip").onclick=O,Ge("#da-next").onclick=()=>{R?R===1?(Ge("#da-keep").checked=!1,Ge("#da-category").value="全部材质",Ce(),Ge("[data-finish=toy]").click()):R===2?Ge("[data-sky=sunset]").click():O():(o("front"),F(d.find(k=>k.name==="录制键").mesh))};function X(k){return t.lights.every(({key:W})=>t.params[W]===(k[W]??n[W]))}function K(k){for(let{key:W}of t.lights)t.params[W]=k[W]??n[W];c(),Z(),l()}function Z(){for(let[k,,W]of Pl)Jr(Ge("[data-sky="+k+"]"),X(W));for(let[k,W]of m)qr(W,t.params[k]),k==="angle"&&(W.parentElement.querySelector("output").value=W.value+"°");Ge("#da-style").value=t.params.style}function H(){if(e.selected()===i.table){o("desk");return}r(e.selected(),e.artistState().scope==="family"?x:null)}function F(k,W=!1,ye=!0,A=!0){if(!p||!k)return;y=!0;try{let Y=u.members(k);x=Y.includes(k)?Y:[k],e.filterParts(x),s(k,ye),!W&&!D&&x.length>1&&e.setScope("family")}finally{y=!1}let j=d.findIndex(Y=>Y.mesh===k);_.options[0].textContent=u.label(k),_.value=j<0?"picked":String(j),T=null,Ue(e.artistState()),A&&(C(0),Ge("#panels").scrollTop=0),M()}Vi(_,"option","所选物件").value="picked",_.options[0].disabled=!0,d.forEach(({name:k},W)=>_.add(new Option(k,String(W)))),_.onchange=()=>{let k=d[+_.value];k&&(le(!1),k.mesh===i.table&&o("desk"),F(k.mesh))},Ge("#da-focus").onclick=H;function q(k){D=!k,e.setScope(k?"family":"one"),k||s(e.selected()),M()}Ge("#da-whole").onclick=()=>q(!0),Ge("#da-single").onclick=()=>q(!1);function ce(k){e.artistEdit("color",k),e.artistEnd(),C(1)}for(let[k,W]of Ru){let ye=Fu(Ge("#da-paints"),k,"deskPaint",W,()=>ce(W));ye.style.backgroundColor=W}Ge("#da-color").oninput=k=>e.artistEdit("color",k.target.value),Ge("#da-color").onchange=Ge("#da-color").onblur=()=>{e.artistEnd(),C(1)};for(let[k,W,ye,A,j]of Au){let Y=xm(Ge("#da-knobs"),k,W,j,ye,A);f.set(k,Y),Y.oninput=()=>{k==="vivid"&&/^#([a-f\d]{2})\1\1$/i.test(e.artistState().color)&&h("灰白色请先选一个颜色",1500),k==="soft"&&!e.artistState().toy&&h("先增加玩具漆感，就能看到漆层高光",1600),e.artistEdit(k,+Y.value)},Y.onchange=()=>{e.artistEnd(),Ue(e.artistState()),C(1)},Y.onblur=e.artistEnd}function ue(k){k?e.undo():e.redo(),h(k?"已撤销上一次材质操作":"已重做材质操作",1150)}Ge("#da-undo").onclick=()=>ue(!0),Ge("#da-redo").onclick=()=>ue(!1),Ge("#da-revert").onclick=()=>{e.revert(),h("已还原「"+L()+"」的材质",1400)},window.addEventListener("keydown",k=>{if(!p||k.defaultPrevented)return;if(k.key==="Escape"&&b){k.preventDefault(),le(!1);return}if(!k.ctrlKey&&!k.metaKey)return;let W=k.key.toLowerCase();W!=="z"&&W!=="y"||(k.preventDefault(),Ge(W==="y"||k.shiftKey?"#da-redo":"#da-undo").click())});let pe=Ge("#da-category");for(let k of["全部材质",...new Set(Xn.map(W=>W.group))])pe.add(new Option(k,k));function Ce(){for(let k of Xn)Ge("[data-finish="+k.id+"]").hidden=pe.value!=="全部材质"&&pe.value!==k.group;M()}pe.onchange=Ce;function Le(){for(let k of Nu("[data-finish]"))Jr(k,k.dataset.finish===T?.id)}function We(){return JSON.stringify([e.selected().userData.part,e.artistState().scope,e.currentValues()])}for(let k of Xn){let{id:W,name:ye}=k;Fu(Ge("#da-swatches"),ye,"finish",W,()=>{let A={...k.values};Ge("#da-keep").checked&&delete A.color;let j=e.applyPreset(A);T={id:W,signature:We()},Le(),C(1),h(ye+"　·　"+(j?"已修改 "+j+" 个零件":"当前参数一致"),1300)},W+".png")}function Ue(k){if(!p||y)return;let W=e.selected(),ye=k.scope==="family",A=u.label(W);Ge("#da-name").textContent=A,Ge("#da-name").title=W.userData.part,Ge("#da-count").textContent="修改 "+k.count+" 件",Ge("#da-dest").textContent="点击应用到「"+(ye?u.groupLabel(W):A)+"」",Ge("#da-whole").textContent="整组 · "+u.groupLabel(W),Ge("#da-whole").title="一起修改 "+x.length+" 个零件",Ge("#da-scope").hidden=x.length<2,Jr(Ge("#da-whole"),ye),Jr(Ge("#da-single"),!ye),Ge("#da-color").value=k.color;for(let j of Nu("[data-desk-paint]"))Jr(j,j.dataset.deskPaint===k.color);Ge("#da-undo").disabled=!k.undo,Ge("#da-redo").disabled=!k.redo,Ge("#da-revert").disabled=!k.changed;for(let[j,Y]of f)qr(Y,k[j]);T?.signature!==We()&&(T=null),Le()}for(let[k,W,ye]of Pl)Fu(Ge("#da-lights"),W,"sky",k,()=>{K(ye),C(2)},k+".webp");for(let[k,W,ye]of[["exposure","画面亮度","让整个画面变暗或变亮"],["angle","光线方向","改变光源方位和投影方向"],["shadow","阴影浓度","调整投影深浅"],["mix","风格强度","调整当前全局风格的混合比例"]]){let A=[...t.lights,...t.styles].find(Y=>Y.key===k),j=xm(Ge(k==="mix"?"#da-mix":"#da-adjust"),k,W,ye);Object.assign(j,{min:A.min,max:A.max,step:A.step}),j.oninput=()=>{t.params[k]=+j.value,c(),Z(),l(k==="angle")},m.set(k,j)}let ae=t.styles.find(k=>k.key==="style").options;for(let[k,W]of Object.entries(ae))Ge("#da-style").add(new Option(W,k));Ge("#da-style").onchange=k=>{t.params.style=k.target.value,c(),l(!1)},Ge("#da-light-reset").onclick=()=>K({}),Ge("#da-audio").onclick=()=>a();function le(k){b=k,g.hidden=!k,Jr(Ge("#da-compare"),k),Ge("#da-compare").textContent=k?"退出对比":"前后对比",Ge("#tip").hidden=!0,S(),l()}Ge("#da-compare").onclick=()=>le(!b),Ge("#da-divider input").oninput=k=>{g.style.setProperty("--cut",k.target.value+"%"),l()},e.onRefresh(Ue);function Me(){if(p)return;p=!0;let k=e.selected();F(k.visible?k:i.body,!1,!1,!1),Z(),S(),M()}function ee(){p&&(p=!1,b&&le(!1),e.artistEnd(),e.filterParts(null))}return{enter:Me,leave:ee,select:F,focusCurrent:H,syncLights:Z,setLight:K,targets:u,get split(){return b?+Ge("#da-divider input").value/100:null},get active(){return p},cancelCompare:()=>le(!1)}}var vm={type:"change"},Bu={type:"start"},Mm={type:"end"},Dl=new li,bm=new Vn,Zb=Math.cos(70*Ot.DEG2RAD),Xt=new N,Tn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ou=1e-6,Ll=class extends Qo{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new en,this._lastTargetPosition=new N,this._quat=new en().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dr,this._sphericalDelta=new Dr,this._scale=1,this._panOffset=new N,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new N,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jb.bind(this),this._onPointerDown=jb.bind(this),this._onPointerUp=$b.bind(this),this._onContextMenu=rM.bind(this),this._onMouseWheel=tM.bind(this),this._onKeyDown=nM.bind(this),this._onTouchStart=iM.bind(this),this._onTouchMove=sM.bind(this),this._onMouseDown=Qb.bind(this),this._onMouseMove=eM.bind(this),this._interceptControlDown=oM.bind(this),this._interceptControlUp=aM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vm),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Dl.origin.copy(this.object.position),Dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dl.direction))<Zb?this.object.lookAt(this.target):(bm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dl.intersectPlane(bm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ou||this._lastTargetPosition.distanceToSquared(this.target)>Ou?(this.dispatchEvent(vm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function jb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Jb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $b(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mm),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Qb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Bu)}function eM(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function tM(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mm))}function nM(i){this.enabled!==!1&&this._handleKeyDown(i)}function iM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Bu)}function sM(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function rM(i){this.enabled!==!1&&i.preventDefault()}function oM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ul=class extends Zo{constructor(e){super(e),this.type=Un}parse(e){let o=function(L,S){switch(L){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},u=function(L,S,M){S=S||1024;let O=L.pos,X=-1,K=0,Z="",H=String.fromCharCode.apply(null,new Uint16Array(L.subarray(O,O+128)));for(;0>(X=H.indexOf(`
`))&&K<S&&O<L.byteLength;)Z+=H,K+=H.length,O+=128,H+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(O,O+128)));return-1<X?(M!==!1&&(L.pos+=K+X+1),Z+H.slice(0,X)):!1},d=function(L){let S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,O=/^\s*FORMAT=(\S+)\s*$/,X=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,K={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},Z,H;for((L.pos>=L.byteLength||!(Z=u(L)))&&o(1,"no header found"),(H=Z.match(S))||o(3,"bad initial token"),K.valid|=1,K.programtype=H[1],K.string+=Z+`
`;Z=u(L),Z!==!1;){if(K.string+=Z+`
`,Z.charAt(0)==="#"){K.comments+=Z+`
`;continue}if((H=Z.match(M))&&(K.gamma=parseFloat(H[1])),(H=Z.match(C))&&(K.exposure=parseFloat(H[1])),(H=Z.match(O))&&(K.valid|=2,K.format=H[1]),(H=Z.match(X))&&(K.valid|=4,K.height=parseInt(H[1],10),K.width=parseInt(H[2],10)),K.valid&2&&K.valid&4)break}return K.valid&2||o(3,"missing format specifier"),K.valid&4||o(3,"missing image size specifier"),K},f=function(L,S,M){let C=S;if(C<8||C>32767||L[0]!==2||L[1]!==2||L[2]&128)return new Uint8Array(L);C!==(L[2]<<8|L[3])&&o(3,"wrong scanline width");let O=new Uint8Array(4*S*M);O.length||o(4,"unable to allocate buffer space");let X=0,K=0,Z=4*C,H=new Uint8Array(4),F=new Uint8Array(Z),q=M;for(;q>0&&K<L.byteLength;){K+4>L.byteLength&&o(1),H[0]=L[K++],H[1]=L[K++],H[2]=L[K++],H[3]=L[K++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=C)&&o(3,"bad rgbe scanline format");let ce=0,ue;for(;ce<Z&&K<L.byteLength;){ue=L[K++];let Ce=ue>128;if(Ce&&(ue-=128),(ue===0||ce+ue>Z)&&o(3,"bad scanline data"),Ce){let Le=L[K++];for(let We=0;We<ue;We++)F[ce++]=Le}else F.set(L.subarray(K,K+ue),ce),ce+=ue,K+=ue}let pe=C;for(let Ce=0;Ce<pe;Ce++){let Le=0;O[X]=F[Ce+Le],Le+=C,O[X+1]=F[Ce+Le],Le+=C,O[X+2]=F[Ce+Le],Le+=C,O[X+3]=F[Ce+Le],X+=4}q--}return O},m=function(L,S,M,C){let O=L[S+3],X=Math.pow(2,O-128)/255;M[C+0]=L[S+0]*X,M[C+1]=L[S+1]*X,M[C+2]=L[S+2]*X,M[C+3]=1},_=function(L,S,M,C){let O=L[S+3],X=Math.pow(2,O-128)/255;M[C+0]=$i.toHalfFloat(Math.min(L[S+0]*X,65504)),M[C+1]=$i.toHalfFloat(Math.min(L[S+1]*X,65504)),M[C+2]=$i.toHalfFloat(Math.min(L[S+2]*X,65504)),M[C+3]=$i.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),b=p.width,y=p.height,x=f(g.subarray(g.pos),b,y),R,T,D;switch(this.type){case fn:D=x.length/4;let L=new Float32Array(D*4);for(let M=0;M<D;M++)m(x,M*4,L,M*4);R=L,T=fn;break;case Un:D=x.length/4;let S=new Uint16Array(D*4);for(let M=0;M<D;M++)_(x,M*4,S,M*4);R=S,T=Un;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:y,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case fn:case Un:o.colorSpace=Dt,o.minFilter=St,o.magFilter=St,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var ku=Ot.degToRad,wm={soft:"奶油柔光",strip:"高反差条灯",sunset:"日落金辉",neon:"蓝紫夜景"},gn=(i,e,t,n,s,r=.01)=>({group:i,key:e,label:t,min:n,max:s,step:r}),Nl="反射环境",$r="柔光箱",Ws="光源",Sm="投影",Tm=[{group:Nl,key:"preset",label:"棚景",options:wm},gn(Nl,"env","反射强度",0,2.5),gn(Nl,"turn","环境旋转 °",-180,180,1),gn(Nl,"exposure","曝光 EV",-2,2),gn($r,"box","主柔光箱",0,7,.05),gn($r,"width","柔光箱宽度",.12,2.1),gn($r,"strip","长条灯亮度",0,14,.1),gn($r,"band","条灯宽度",.12,3),gn($r,"card","白色反光板",0,3.5,.05),gn($r,"flag","黑旗遮光",0,1),gn(Ws,"angle","主光方位 °",-180,180,1),gn(Ws,"height","主光仰角 °",10,88,1),{group:Ws,key:"color",label:"主光颜色",type:"color"},gn(Ws,"power","主光亮度",0,6),gn(Ws,"fill","环境补光",0,2),{group:Ws,key:"rimColor",label:"轮廓光色",type:"color"},gn(Ws,"rim","轮廓光",0,4),gn(Sm,"shadow","投影浓度",0,1),gn(Sm,"softness","边缘柔度",.5,6,.05)],Em={preset:"soft",env:.73,turn:0,exposure:-.06,box:2.6,width:1,strip:5.8,band:1,card:1.55,flag:.94,angle:-131,height:56,color:"#fff0da",power:2.5,fill:.36,rimColor:"#d8edff",rim:1.12,shadow:.83,softness:3.3},cM=`
varying vec3 vDir;
void main(){
 vDir=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,lM=`
uniform sampler2D uSource;
uniform float uHDR,uBox,uWidth,uStrip,uBand,uBounce,uFlag;
uniform int uPreset;
varying vec3 vDir;
// Angular projection onto rectangular panels. The small diffusion margin
// keeps a polished highlight continuous at oblique viewing angles.
float panel(vec3 d,vec3 axis,vec2 halfWidth,float roll,float feather){
 vec3 n=normalize(axis);
 float face=dot(d,n);
 if(face<.01)return 0.;
 vec3 u=normalize(cross(vec3(0.,1.,0.),n));
 vec2 uv=vec2(dot(d,u),dot(d,cross(n,u)))/face;
 float c=cos(roll),s=sin(roll);
 uv=abs(mat2(c,s,-s,c)*uv)-halfWidth;
 return 1.-smoothstep(-feather,feather,max(uv.x,uv.y));
}
void main(){
 vec3 d=normalize(vDir);
 vec3 sky=vec3(.165,.194,.217),floorLight=vec3(.125,.10,.092);
 vec3 key=vec3(1.,.94,.83),rim=vec3(.86,.95,1.),bounce=vec3(.88,.95,1.);
 float broad=1.,line=1.,span=1.;
 if(uPreset==1){
   sky=vec3(.032,.037,.042);floorLight=vec3(.05,.04,.034);
   broad=.48;line=1.48;span=.52;
   key=vec3(.89,.96,1.);rim=vec3(1.,.97,.91);
 }else if(uPreset==2){
   sky=vec3(.25,.108,.074);floorLight=vec3(.11,.039,.03);
   key=vec3(1.4,.61,.24);rim=vec3(1.3,.73,.36);bounce=vec3(.35,.43,.82);
   span=1.42;
 }else if(uPreset==3){
   sky=vec3(.05,.028,.16);floorLight=vec3(.027,.008,.045);
   key=vec3(.13,.69,1.55);rim=vec3(1.6,.10,.57);bounce=vec3(.15,.37,1.44);
   line=1.22;span=.73;
 }
 vec3 base=mix(floorLight,sky,smoothstep(-.28,.55,d.y));
 if(uHDR>.5){
   vec2 uv=vec2(atan(d.z,d.x)*.159154943+.5,asin(clamp(d.y,-1.,1.))*.318309886+.5);
   base=min(texture2D(uSource,uv).rgb,vec3(220.));
 }
 float mainBox=panel(d,vec3(-.93,1.02,-.39),vec2(.62*uWidth,.48),-.16,.055);
 float card=panel(d,vec3(1.,.28,-.06),vec2(.45,.76),.04,.046);
 float front=panel(d,vec3(-.32,.31,1.),vec2(.79,.58),-.08,.051);
 float topStrip=panel(d,vec3(.24,.98,-.84),vec2(1.54,.092*uBand*span),-.10,.017);
 float rearStrip=panel(d,vec3(.17,.29,.97),vec2(1.66,.072*uBand*span),.10,.014);
 float sideStrip=panel(d,vec3(-1.,.015,.27),vec2(.085*uBand*span,.91),.145,.017);
 float flag=panel(d,vec3(-.09,.045,1.),vec2(1.75,.125),.104,.022);
 flag=max(flag,panel(d,vec3(.78,.39,-.64),vec2(.12,.93),.08,.017));
 vec3 c=base+mainBox*key*uBox*broad;
 c+=uBounce*(card*bounce+front*key*.39);
 c*=1.-uFlag*flag;
 c+=uStrip*line*(rim*topStrip+key*rearStrip*.82+bounce*sideStrip*.66);
 gl_FragColor=vec4(c,1.);
}`,hM=["preset","box","width","strip","band","card","flag"];function Fl(i){let e={...Em};if(!i||typeof i!="object"||Array.isArray(i))return e;for(let t of Tm){if(!Object.hasOwn(i,t.key))continue;let n=i[t.key];t.options?typeof n=="string"&&Object.hasOwn(t.options,n)&&(e[t.key]=n):t.type==="color"?typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n)&&(e[t.key]=n):Number.isFinite(n)&&(e[t.key]=Ot.clamp(n,t.min,t.max))}return e}function Am(i){if(!i.extensions.has("EXT_color_buffer_float")&&!i.extensions.has("EXT_color_buffer_half_float"))return{generate:()=>null,dispose(){}};let e=new ss(i),t=new Dn,n={uBox:"box",uWidth:"width",uStrip:"strip",uBand:"band",uBounce:"card",uFlag:"flag"},s={uPreset:{value:0},uHDR:{value:0},uSource:{value:null}};for(let o in n)s[o]={value:0};let r=new Je(new hi(8,8,8),new Ft({uniforms:s,vertexShader:cM,fragmentShader:lM,side:Vt,depthTest:!1,depthWrite:!1,toneMapped:!1}));return r.frustumCulled=!1,t.add(r),{generate(o,a=null){for(let[l,h]of Object.entries(n))s[l].value=o[h];s.uPreset.value=Math.max(0,Object.keys(wm).indexOf(o.preset)),s.uHDR.value=a?1:0,s.uSource.value=a;let c=e.fromScene(t,0,.1,12,{size:128});return c.texture.name="Coast / "+o.preset,c},dispose(){r.material.dispose(),r.geometry.dispose(),e.dispose()}}}function Rm(i,e,t){i.environment=e,i.environmentIntensity=t.env,i.environmentRotation.set(0,ku(t.turn),0)}var Vu=24*1024*1024,Hu="请选择不超过 24 MiB 的 Radiance .hdr 文件",zu="此图形设备不支持 HDR 环境贴图";function uM(i){let e=new Uint8Array(i);if(e.toBase64)return e.toBase64();let t=[];for(let n=0;n<e.length;n+=24576)t.push(btoa(String.fromCharCode(...e.subarray(n,n+24576))));return t.join("")}function Cm(i,e){let t=e?.data;if(typeof t!="string"||!t||typeof e.name!="string")throw Error("HDR 存档格式无效");if(t.length>Vu/3*4)throw Error(Hu);let n;try{if(/[^A-Za-z0-9+/=]/.test(t))throw Error();if(Uint8Array.fromBase64)n=Uint8Array.fromBase64(t).buffer;else{let s=atob(t),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);n=r.buffer}}catch{throw Error("无法解码 HDR 存档")}return Im(i,n,e.name)}function dM(i,e,t,n){let s=e;if(t<8||i[s]!==2||i[s+1]!==2||i[s+2]&128)return i.length-s===t*n*4;for(let r=0;r<n;r++){if(i[s]!==2||i[s+1]!==2||(i[s+2]<<8|i[s+3])!==t)return!1;s+=4;for(let o=t*4;o>0;){let a=i[s++];if(!a)return!1;let c=a>128?a-128:a;if(s+=a>128?1:c,s>i.length||c>o)return!1;o-=c}}return!0}function Im(i,e,t){if(e.byteLength>Vu)throw Error(Hu);let n=new TextDecoder("latin1").decode(e.slice(0,65536)),s=n.match(/^[ \t]*-Y[ \t]+(\d+)[ \t]+\+X[ \t]+(\d+)[ \t]*\r?\n/m);if(!s||!/^FORMAT=32-bit_rle_rgbe\s*$/m.test(n.slice(0,s.index)))throw Error("无法识别 Radiance HDR 文件头");let r=Number(s[2]),o=Number(s[1]);if(!r||!o||Math.max(r,o)>i.capabilities.maxTextureSize||r*o>33554432)throw Error("请使用设备支持的 HDR 分辨率，建议 4096 × 2048");if(!dM(new Uint8Array(e),s.index+s[0].length,r,o))throw Error("HDR 像素数据不完整");let a;try{a=new Ul().parse(e)}catch{throw Error("无法读取 HDR 图像，请检查文件格式与完整性")}if(a?.width!==r||a.height!==o||a.data?.length!==r*o*4)throw Error("HDR 像素数据不完整");let c=new ui(a.data,r,o,Ht,a.type);return c.name=String(t||"").split(/[\\/]/).pop().replace(/[\x00-\x1f<>"'&]/g,"").slice(0,255)||"Local HDR",c.colorSpace=Dt,c.flipY=!0,c.wrapS=ln,c.minFilter=c.magFilter=St,c.needsUpdate=!0,c}function Pm(i,e,t=null){let n=Fl(e),s=Am(i),r,o;try{if(t!=null&&(o=Cm(i,t)),r=s.generate(n,o),o&&!r)throw Error(zu)}finally{s.dispose(),o?.dispose()}let a=r?.texture||null;return{texture:a,apply:c=>Rm(c,a,n),dispose:()=>r?.dispose()}}function Dm(i,e,t=()=>{}){let n={...Em},s=Am(i),r={env:e.environment,envPower:e.environmentIntensity,turn:e.environmentRotation.clone(),tone:i.toneMapping,exposure:i.toneMappingExposure,space:i.outputColorSpace,shadows:i.shadowMap.enabled,type:i.shadowMap.type,auto:i.shadowMap.autoUpdate};i.toneMapping=Pc,i.outputColorSpace=ut,Object.assign(i.shadowMap,{enabled:!0,type:Us,autoUpdate:!1});let o=new ti,a=new ti,c=new Ds(16775150,14210265);o.name="柔光主灯",a.name="侧后轮廓灯",c.name="天空补光",o.target.position.set(0,.35,0),a.target.position.copy(o.target.position),a.position.set(3.5,2.7,-4.1),o.castShadow=!0;let l=Math.min(2048,i.capabilities.maxTextureSize);o.shadow.mapSize.set(l,l),Object.assign(o.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:2,far:18}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-8e-5,o.shadow.normalBias=.0035,e.add(o,o.target,c,a,a.target);let h=null,u=null,d=null,f="",m="",_=-1/0,g=0,p=0,b=!1;function y(C=!0){if(b)return;let O=n,X=performance.now(),K=hM.map(H=>O[H]).join("|");if(K!==f){let H=80-(X-_);if(!C&&f&&H>0)g||(g=setTimeout(()=>{g=0,b||t()},H+4));else{clearTimeout(g),g=0;let F=h;h=s.generate(O,u),F?.dispose(),_=X,f=K}}Rm(e,h?.texture||null,O),i.toneMappingExposure=2**O.exposure;let Z=O.angle+"|"+O.height;if(m!==Z){let H=ku(O.angle),F=ku(O.height);o.position.set(Math.sin(H)*Math.cos(F),Math.sin(F),Math.cos(H)*Math.cos(F)).multiplyScalar(8).add(o.target.position),i.shadowMap.needsUpdate=!0,m=Z}o.color.set(O.color),o.intensity=O.power,o.shadow.intensity=O.shadow,o.shadow.radius=O.softness,c.intensity=O.fill+(h?0:1.4*O.env),a.color.set(O.rimColor),a.intensity=O.rim}function x(C,O=!0){b||(y(!1),O&&(i.shadowMap.needsUpdate=!0),i.render(e,C))}function R(C,O){let X=u;u=C,f="";try{y()}catch(K){throw C?.dispose(),u=X,K}return d=C?{name:C.name,data:O}:null,X?.dispose(),t(),C?.name}async function T(C){if(typeof C?.arrayBuffer!="function")throw Error("请选择本地 Radiance .hdr 文件");if(C.size>Vu)throw Error(Hu);if(!h)throw Error(zu);let O=++p,X=await C.arrayBuffer();if(!(b||p!==O))return R(Im(i,X,C.name),uM(X))}function D(){return d&&{...d}}function L(C){if(C==null)return S();if(!b){if(p++,!h)throw Error(zu);return d&&d.data===C.data&&d.name===C.name?d.name:R(Cm(i,C),C.data)}}function S(){p++,!(!u||b)&&R(null,null)}function M(){b||(b=!0,p++,clearTimeout(g),e.remove(o,o.target,c,a,a.target),e.environment=r.env,e.environmentIntensity=r.envPower,e.environmentRotation.copy(r.turn),i.toneMapping=r.tone,i.toneMappingExposure=r.exposure,i.outputColorSpace=r.space,Object.assign(i.shadowMap,{enabled:r.shadows,type:r.type,autoUpdate:r.auto,needsUpdate:!0}),o.shadow.dispose(),s.dispose(),h?.dispose(),u?.dispose(),d=u=h=null)}return y(),{params:n,controls:Tm,render:x,update:y,dispose:M,setHDR:T,getHDR:D,restoreHDR:L,resetHDR:S,environment:()=>h?.texture||null}}var Gu=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},yi=new zt,rs=new N,vn=new N;function fM(){let i=Gu(768,768),e=i.getContext("2d"),t=e.createRadialGradient(372,370,3,384,384,360);t.addColorStop(0,"#ffffff"),t.addColorStop(.23,"#c8cfd1"),t.addColorStop(.66,"#7b898f"),t.addColorStop(1,"#454d52"),e.fillStyle=t,e.fillRect(0,0,768,768);let n=new As(i);n.colorSpace=ut;let s=new Je(new Qn(21,21),new sn({map:n,color:3694690,roughness:.94,envMapIntensity:.22}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.position.y=-.001,s}function pM(i,e){let t=new yn(-3,3,3,-3,.1,4.35);t.position.set(0,-.11,0),t.up.set(0,0,1),t.lookAt(0,0,0);let n=new tn(384,384,{depthTexture:new Di(384,384)}),s=new nn({side:un}),r=new Ft({transparent:!0,depthWrite:!1,uniforms:{mask:{value:n.depthTexture},power:{value:.64}},vertexShader:"varying vec2 p;void main(){p=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D mask;uniform float power;
 void main(){
  float o=0.;for(int i=0;i<28;i++){
   float fi=float(i)+.5;vec2 d=vec2(cos(fi*2.39996),sin(fi*2.39996))*fi/730.;
   float h=texture2D(mask,p+d).x;o+=exp(-h*19.)/28.;
  }gl_FragColor=vec4(.016,.011,.014,power*o);
 }`}),o=new Je(new Qn(6,6),r);return o.rotation.x=-Math.PI/2,o.position.y=.002,o.renderOrder=1,{layer:o,update(){let a=e.overrideMaterial,c=i.getRenderTarget(),l=i.shadowMap.enabled;e.overrideMaterial=s,i.shadowMap.enabled=!1,i.setRenderTarget(n),i.render(e,t),i.setRenderTarget(c),e.overrideMaterial=a,i.shadowMap.enabled=l}}}function mM(i,e,t){if(i==="pbr")return e;if(i==="clay")return t.clay;if(i==="n"){t.normals.has(e)||t.normals.set(e,new Xo);let o=t.normals.get(e);for(let a of["normalMap","bumpMap"])o[a]!==e[a]&&(o[a]=e[a]||null,o.needsUpdate=!0);return e.normalScale&&o.normalScale.copy(e.normalScale),o.bumpScale=e.bumpScale??1,o}if(i==="wire")return t.wire;t.per.has(e)||t.per.set(e,new nn({toneMapped:!1}));let n=t.per.get(e);i==="color"?n.color.copy(e.color):n.color.setScalar((i==="r"?e.roughness:e.metalness)??0);let s=i==="r"?"g":i==="m"?"b":"",r=i==="color"?e.map:i==="r"?e.roughnessMap:e.metalnessMap;return n.userData.channel!==s&&(n.userData.channel=s,n.customProgramCacheKey=()=>s,n.onBeforeCompile=o=>{s&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
 diffuseColor.rgb *= vec3(texture2D(map,vMapUv).`+s+`);
#endif`))},n.needsUpdate=!0),n.map!==r&&(n.map=r,n.needsUpdate=!0),n}function gM(i,e=i.geometry,t=i.material){let n=new Je(e,t);return n.userData={part:i.userData.part,family:i.userData.family},n.position.copy(i.position),n.quaternion.copy(i.quaternion),n.scale.copy(i.scale),n.receiveShadow=!0,n.castShadow=!0,n}function Lm(i,e,t,n){let s=new Hr({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});s.setPixelRatio(1),s.setSize(1920,1080,!1),s.setClearColor(0,0);let r=new Dn,o=new yn(-3.36,3.36,1.89,-1.89,.1,65),a=new Ll(o,i);a.enableDamping=!1,a.maxPolarAngle=Math.PI*.477,a.minPolarAngle=.001,a.minZoom=.36,a.maxZoom=9,a.zoomToCursor=!0;let c=fM(),l=pM(s,r),h=new cn;r.add(c,l.layer,h);let u={clay:new sn({color:14867664,roughness:.6}),normals:new Map,wire:new nn({wireframe:!0,color:11266770}),per:new Map},d={index:3,mode:"solo",pass:"pbr",ab:!1,split:.5,back:"#31565e",contact:.77,spin:!1,pose:"angled"},f=!1,m=!0,_=!0,g=!0,p=null,b=null,y=null,x=null,R=null,T=null,D=null,L=null,S=(I=!0)=>{m=!0,I&&(_=!0)},M=Dm(s,r,()=>S()),C=new Ls,O=new be,X=e.meshes,K=new Map(X.map(I=>[I.userData.part,I])),Z=new Map(X.map(I=>[I,t.get(I)])),H=e.slots.map(I=>X.filter(B=>B.parent===I.joint)),F=H.map(I=>I.filter(jr));function q(I=d.index,B=d.mode){return I<0||B==="part"?[T.selected()]:B==="cart"?H[I]:F[I]}function ce(I,B,$=!1){let ge=new cn,Te=new cn,w=new cn,v=[];ge.add(Te),Te.add(w);let G=($?x:R)[I];if(B==="ball"){let se=T.selected(),ie=$?D.get(se).mat:se.material;L||=new Pr(1.23,96,64),L.setAttribute("uv1",L.getAttribute("uv")),L.setAttribute("uv2",L.getAttribute("uv"));let Ee=new Je(L,ie);Ee.castShadow=Ee.receiveShadow=!0,w.add(Ee),v.push([Ee,se])}else{for(let se of q(I,B)){if(B==="cart"&&/^(Active|Tick|Check )/.test(se.userData.part)&&!se.visible)continue;let ie=$?D.get(se):null,Ee=gM(se,ie?.geom,ie?.mat),P=Z.get(se);Ee.position.copy(P.p),Ee.quaternion.copy(P.q),Ee.scale.copy(P.s),w.add(Ee),v.push([Ee,se])}G&&B!=="part"&&Il(w,I,G.weight)}yi.setFromObject(w),yi.getCenter(rs),yi.getSize(vn);let Q=B==="ball"?1:Math.min(3.92/Math.max(1e-4,vn.x),2.85/Math.max(1e-4,vn.z),2.55/Math.max(1e-4,vn.y));return w.position.set(-rs.x,-yi.min.y,-rs.z),Te.scale.setScalar(Q),ge.userData.height=vn.y*Q,{root:ge,links:v,before:$,mode:B}}function ue(I,B){for(let[$,ge]of I.links){let Te=I.before?D.get(ge):null;I.mode!=="ball"&&($.geometry=Te?.geom||ge.geometry),$.material=mM(B,Te?.mat||ge.material,u)}}let pe=document.createElement("div");pe.id="a-marker",pe.hidden=!0,i.after(pe);let Ce;function Le(I){let B=b?.links.find(se=>se[1]===I);if(!B||d.ab||d.spin)return;let $=B[0],ge=$.geometry.attributes.position;$.updateWorldMatrix(!0,!1),o.updateMatrixWorld();let Te=new Ze().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply($.matrixWorld),w=new zt,v=new N;for(let se=0;se<ge.count;se++)w.expandByPoint(v.fromBufferAttribute(ge,se).applyMatrix4(Te));let{min:G,max:Q}=w;pe.hidden=!1,Object.assign(pe.style,{left:(1+G.x)*50+"%",top:(1-Q.y)*50+"%",width:(Q.x-G.x)*50+"%",height:(Q.y-G.y)*50+"%"}),clearTimeout(Ce),Ce=setTimeout(()=>pe.hidden=!0,1150)}function We(){pe.hidden=!0,h.clear(),p=ce(d.index,d.mode,!0),b=ce(d.index,d.mode),h.add(b.root),g=!0,S()}function Ue(){g=!0,S()}function ae(I="angled",B=null){d.pose=I;let $=new N(0,b.root.userData.height*.44,0);if(B){let ge=b.links.find(Te=>Te[1]===B)?.[0];ge&&(yi.setFromObject(ge),yi.getCenter($),yi.getSize(vn))}a.target.copy($),o.position.copy($).add(new N(...I==="face"?[0,10,.02]:I==="macro"?[1.6,5.6,5.3]:[.4,8.1,3.54])),o.zoom=B?Ot.clamp(2.1/Math.max(vn.x,vn.y,vn.z),1.2,6):I==="macro"?1.47:1,o.updateProjectionMatrix(),a.update(),S(!1)}function le({transparent:I=!1,split:B=d.ab,pass:$=d.pass,force:ge=!1}={}){M.update(ge),r.background=I?null:new Xe(d.back).multiplyScalar(.55),c.material.color.set(d.back),l.layer.material.uniforms.power.value=d.contact;let Te=$==="pbr"||$==="clay",w=i.width,v=i.height;function G(Q,se,ie){se>=ie||(h.clear(),h.add(Q.root),ue(Q,$),(g||B)&&Te&&!I&&(c.visible=!1,l.layer.visible=!1,l.update()),c.visible=!I,l.layer.visible=!I&&Te,B&&(s.setScissor(se,0,ie-se,v),s.setScissorTest(!0)),M.render(o,B||_||ge),B&&s.setScissorTest(!1))}B&&G(p,0,Math.round(d.split*w)),G(b,B?Math.round(d.split*w):0,w),B&&(h.clear(),h.add(b.root)),!I&&Te&&(g=!1),m=!1,_=!1}function Me(I,B){let $=I/B;s.setSize(I,B,!1),o.left=-$*1.89,o.right=$*1.89,o.top=1.89,o.bottom=-1.89,o.updateProjectionMatrix()}function ee(I,B=!1){let $=I!==1920,ge=o.zoom;if($){Me(I,I),o.zoom=1,o.updateProjectionMatrix(),o.updateMatrixWorld(),b.root.updateWorldMatrix(!0,!0);let w=new zt,v=o.projectionMatrix.clone().multiply(o.matrixWorldInverse),G=new N;for(let[se]of b.links){let ie=new Ze().multiplyMatrices(v,se.matrixWorld),Ee=se.geometry.attributes.position;for(let P=0;P<Ee.count;P++)w.expandByPoint(G.fromBufferAttribute(Ee,P).applyMatrix4(ie))}w.getCenter(rs),w.getSize(vn),o.zoom=1.82/Math.max(.001,vn.x,vn.y);let Q=new N(rs.x*1.89,rs.y*1.89,0).applyQuaternion(o.quaternion);o.position.add(Q),o.updateProjectionMatrix(),le({transparent:!0,split:!1,force:!0,pass:B?"pbr":d.pass}),o.position.sub(Q)}else le({split:!1,force:!0});let Te=i.toDataURL("image/png");return $&&(o.zoom=ge,Me(1920,1080),o.updateMatrixWorld()),Ue(),Te}function k(I,B=!1,$=!1,ge=$){let Te=h.rotation.y,w=B?5:Math.min(I.length,8),v=Math.ceil(I.length/w);if(!I.length)return[];let G=$?512:B?256:130,Q=new yn(-w*2.5,w*2.5,v*2.5,-v*2.5,.05,100);Q.position.set(0,30,0),Q.up.set(0,0,-1),Q.lookAt(0,0,0);let se=new Pr(1.98,52,36),ie=[];c.visible=l.layer.visible=!1,h.clear(),h.rotation.y=0,r.background=null,I.forEach((te,fe)=>{let ve;if(B)ve=ce(fe,"solo").root,ve.rotation.x=.34;else{let xe=tm(te.values);ie.push(xe),ve=new Je(se,xe)}if(ve.position.set((fe%w-(w-1)/2)*5,0,(Math.floor(fe/w)-(v-1)/2)*5),B){yi.setFromObject(ve),yi.getCenter(rs),yi.getSize(vn);let xe=4.52/Math.max(vn.x,vn.z);ve.position.z-=rs.z*xe,ve.scale.setScalar(xe)}h.add(ve)}),s.setSize(w*G,v*G,!1);let Ee=s.shadowMap.enabled;s.shadowMap.enabled=!1,(!ge||!B)&&M.render(Q,!1);let P=Gu(G,G),re=P.getContext("2d"),oe;if(ge&&B){let te=h.children.slice(),fe=Gu(G*5,G),ve=fe.getContext("2d");s.shadowMap.enabled=Ee,s.setSize(G,G,!1),Q.left=-2.5,Q.right=2.5,Q.updateProjectionMatrix(),oe=te.map((xe,Se)=>{if(h.clear(),xe.position.x=0,h.add(xe),M.render(Q,!0),$)ve.drawImage(i,Se*G,0);else return i.toDataURL("image/png")}),$&&(oe=fe.toDataURL("image/png"))}else oe=I.map((te,fe)=>(re.clearRect(0,0,G,G),re.drawImage(i,fe%w*G,Math.floor(fe/w)*G,G,G,0,0,G,G),P.toDataURL("image/png")));return h.clear(),h.add(b.root),h.rotation.y=Te,s.shadowMap.enabled=Ee,Me(1920,1080),ie.forEach(te=>te.dispose()),se.dispose(),Ue(),oe}let W,ye=0,A;function j(I){f&&(document.hidden||(d.spin&&(h.rotation.y+=Math.min(.08,(I-ye)/1e3)*.48,Ue()),m&&le()),ye=I,A=requestAnimationFrame(j))}function Y(I){let B=i.getBoundingClientRect();O.set((I.clientX-B.left)/B.width*2-1,1-2*(I.clientY-B.top)/B.height),C.setFromCamera(O,o);let $=C.intersectObjects(b.links.map(ge=>ge[0]),!1)[0];return $&&b.links.find(([ge])=>ge===$.object)[1]}i.addEventListener("pointerdown",I=>{W=[I.clientX,I.clientY]}),i.addEventListener("pointerup",I=>{if(W&&I.button===0&&Math.hypot(I.clientX-W[0],I.clientY-W[1])<4&&d.mode!=="ball"){let B=Y(I);B&&n(B)}W=null}),i.addEventListener("dblclick",I=>{let B=Y(I);B&&ae("macro",B)}),a.addEventListener("change",()=>{pe.hidden=!0,S(!1)});function z(I){T=I.mats,R=I.forms,x=I.past,D=new Map;for(let B of X){let $=!!I.before[B.userData.part],ge=$&&!!B.geometry.getAttribute("uv2");D.set(B,{geom:ge?B.geometry.clone():B.geometry,mat:$?B.material.clone():B.material,frozen:$,copyGeom:ge})}h.rotation.y=0,f=!0,A=requestAnimationFrame(j)}function U(){f=!1,cancelAnimationFrame(A),d.spin=!1;for(let I of D?.values()||[])I.frozen&&(I.mat.dispose(),I.copyGeom&&I.geom.dispose());h.clear(),p=b=D=null;for(let I of[u.per,u.normals])I.forEach(B=>B.dispose()),I.clear()}return{state:d,rig:M,highlight:Le,contents:q,iconItems:F,cartItems:H,draw:le,aim:ae,tiles:k,start:z,stop:U,rebuild:We,capture:ee,sync:Ue,invalidate:S,renderer:s,resetYaw:()=>{h.rotation.y=0,Ue()}}}var Fe=i=>document.querySelector(i),Xs=i=>[...document.querySelectorAll(i)],as=["小军鼓","电贝斯","电钢琴","小号","康加鼓"],_M=["Snare • lacquer","Bass • sculpted body","Synth • enclosure","Trumpet • flare","Conga • maple staves"],Um=i=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):0,Nm=()=>as.map(()=>({weight:0}));function qt(i,e,t,n){let s=document.createElement(e);return t&&(s.textContent=t),n&&(s.className=n),i.append(s),s}function os(i,e){i.setAttribute("aria-pressed",String(e))}function Fm(i){let e={};for(let[t,n]of Object.entries(Xn[0].values)){let s=i?.[t];t==="surface"?e[t]=["wood","brushed","grain","linen","stock"].includes(s)?s:n:typeof n=="string"?e[t]=typeof s=="string"&&/^#[0-9a-f]{6}$/i.test(s)?s:n:e[t]=Number.isFinite(s)?Math.max(0,Math.min(16,s)):n}return e}function Ol(i){let e=Nm();e.forEach((s,r)=>s.weight=Um(i?.forms?.[r]?.weight));let t=(Array.isArray(i?.favorites)?i.favorites:[]).slice(0,32).map((s,r)=>({name:typeof s?.name=="string"?s.name.slice(0,18):"收藏 "+(r+1),values:Fm(s?.values),group:"我的收藏"})),n=Array.isArray(i?.pics)&&i.pics.length===5&&i.pics.every(s=>typeof s=="string"&&s.length<38e4&&/^data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEA[A-Za-z0-9+/=]+$/.test(s))?i.pics.slice():null;return{version:1,forms:e,favorites:t,score:i?.score!==!1,pics:n,rig:Fl(i?.rig),hdr:i?.hdr||null,transfer:i?.transfer!==!1,back:typeof i?.back=="string"&&/^#[0-9a-f]{6}$/i.test(i.back)?i.back:"#31565e",contact:Number.isFinite(i?.contact)?Um(i.contact):.77,index:Number.isInteger(i?.index)&&as[i.index]?i.index:3}}function Om({device:i,mats:e,lights:t,scene:n,renderer:s,invalidate:r,saveFile:o,leave:a}){let c=new Map(i.meshes.map(z=>[z,{p:z.position.clone(),q:z.quaternion.clone(),s:z.scale.clone()}])),l=n.environment,h=Fe("#material"),u=h.parentNode,d=h.nextSibling,f,m,_,g=null,p=null,b=!1,y=!1,x,R,T,D,L,S,M,C=[],O="solo",X=0,K=[],Z=0,H=()=>C.forEach(z=>z()),F=(z,U=2400)=>{clearTimeout(M),Fe("#b-msg").textContent=z,Fe("#b-msg").hidden=!1,M=setTimeout(()=>Fe("#b-msg").hidden=!0,U)};function q(){if(!b)return g;let z=Fe("#b-score").checked,U=z?m.tiles([0,1,2,3,4],!0,!1,!0):null;return Ol({forms:x,favorites:T,score:z,pics:U,rig:m.rig.params,hdr:m.rig.getHDR(),transfer:Fe("#b-transfer").checked,back:_.back,contact:_.contact,index:_.index})}function ce(z,U=!1){let I=z?Ol(z):null,B=I?.transfer?Pm(s,I.rig,I.hdr):null;B?.texture?(B.apply(n),U&&(t.params.env=I.rig.env,t.params.turn=I.rig.turn)):n.environment=l,p?.dispose(),p=B,g=I,i.score.icons(I?.score?I.pics:null,r),i.slots.forEach(($,ge)=>Il($.joint,ge,I?.forms[ge].weight||0))}function ue(z){Xs("[data-pane]").forEach(U=>{os(U,U.dataset.pane===z),Fe("#b-"+U.dataset.pane).hidden=U.dataset.pane!==z}),Fe("#b-scroll").scrollTop=0}function pe(z,U,I,B=()=>m.invalidate()){let $=qt(z,"label","","field");qt($,"span",I.label);let ge=document.createElement(I.options?"select":"input");ge.dataset.rig=I.key;let Te;if(I.options)for(let[v,G]of Object.entries(I.options))ge.add(new Option(G,v));else I.type==="color"?ge.type="color":(Object.assign(ge,{type:"range",min:I.min,max:I.max,step:I.step||.01}),Te=qt($,"output"));$.append(ge);let w=()=>{ge.value=U[I.key],Te&&(Te.value=String(+Number(U[I.key]).toFixed(3)))};return ge.oninput=()=>{U[I.key]=ge.type==="range"?+ge.value:ge.value,w(),B()},C.push(w),w(),ge}function Ce(){let z=Fe("#b-rig"),U=m.rig,I=w=>{let v=qt(z,"div","","block");return qt(v,"h3",w),v};I("反射来源").insertAdjacentHTML("beforeend",'<p id="b-hdr-name" class="hint"></p><input hidden id="b-hdr" type="file" accept=".hdr"><div class="row"><button id="b-environment">导入 HDR</button><button id="b-clear">内置棚景</button></div><label class="b-link"><input type="checkbox" id="b-transfer" checked> 同步反射环境到录音台</label><p class="hint">同步棚景、反射强度和方位。录音台保留原有灯光与后期，取消勾选可恢复原反射环境。</p>'),C.push(()=>Fe("#b-hdr-name").textContent=U.getHDR()?.name||"内置棚景　·　支持本地 .hdr ≤ 24 MiB"),Fe("#b-environment").onclick=()=>Fe("#b-hdr").click(),Fe("#b-hdr").onchange=async w=>{let v=w.target.files[0],G=Z;if(w.target.value="",!!v)try{let Q=await U.setHDR(v);if(!Q||G!==Z)return;H(),F("已载入 "+Q),Me()}catch(Q){F(Q.message,4200)}},Fe("#b-clear").onclick=()=>{U.resetHDR(),H(),Me()};let $,ge;for(let w of U.controls){$!==w.group&&($=w.group,ge=I($));let v=pe(ge,U.params,w);v.onchange=()=>{U.update(),ee(!0)}}let Te=I("摄影台面");pe(Te,_,{key:"back",label:"底色",type:"color"}),pe(Te,_,{key:"contact",label:"接触阴影",min:0,max:1}),qt(Te,"button","还原棚光与台面","wide").onclick=()=>{Object.assign(U.params,Fl()),_.back="#31565e",_.contact=.77,U.resetHDR(),U.update(),H(),Me()},pe(Fe("#b-geometry"),{get weight(){return x?.[_.index]?.weight||0},set weight(w){x?.[_.index]&&(x[_.index].weight=w)}},{key:"weight",label:"精修比例",min:0,max:1},()=>{m.rebuild(),ee()}),qt(Fe("#b-geometry"),"p","从原始造型平滑调到样板比例。切到「连卡匣」可检查轮廓与标签间距。","hint")}function Le(){let z=e.selected(),U=_.index,I=_.mode;Fe("#b-piece").textContent=Fe("#material [data-current]").textContent,Fe("#b-piece").title=z.userData.part,Fe("#b-alone").textContent=I==="part"&&U>=0?"看整体":"单独看",Fe("#b-alone").disabled=I==="part"&&U<0,Fe("#b-name").textContent=(as[U]||"其他零件")+"　/　"+{solo:"独立乐器",cart:"连卡匣",ball:"材质球",part:"单独零件"}[I],Fe("#b-readout").textContent=(I==="ball"?1:m.contents().length)+" 件　·　1920 × 1080",Fe("#b-readout").hidden=_.ab,Xs("[data-id]").forEach(B=>os(B,+B.dataset.id===U)),Xs("[data-obj]").forEach(B=>{os(B,B.dataset.obj===I),B.disabled=U<0&&B.dataset.obj!=="ball"});for(let B of["#b-sample","#b-original","[data-rig=weight]"])Fe(B).disabled=U<0;Fe("#b-geometry").hidden=U<0,f?.piece()}function We(z){m.aim("macro",z)}function Ue(z){if(f?.simple&&!m.iconItems[_.index]?.includes(z)){F("卡匣仅供预览。切到高级模式就能编辑卡匣。");return}e.pick(z),["part","ball"].includes(_.mode)&&(m.rebuild(),m.aim("angled")),Le(),f?.selected()}function ae(z,U="solo",I=null){let B=!I||z!==_.index||e.artistState().scope==="family";z<0&&U!=="ball"&&(U="part"),_.index=z,_.mode=U,["cart","solo"].includes(U)&&(O=U);let $=z<0?null:O==="cart"&&!f?.simple?m.cartItems[z]:m.iconItems[z];e.filterParts($);let ge=I&&(!$||$.includes(I))?I:$?.find(Te=>Te.userData.part.startsWith(_M[z]))||$?.[0]||i.body;e.pick(ge),f?.simple&&B&&e.setScope("family"),m.resetYaw(),m.rebuild(),m.aim("angled"),Fe("#b-mini").replaceChildren(),H(),Le()}function le(){let z=Fe("#b-cat").value,U=Fe("#b-swatches");U.replaceChildren();let I=z==="我的收藏";for(let[B,$]of(I?T:Xn).entries()){if(!I&&z!=="全部材质"&&z!==$.group)continue;let ge=qt(U,"button");ge.dataset.recipe=$.id||"user"+B;let Te=qt(ge,"img");if(Te.alt="",Te.src=K[I?Xn.length+B:B],qt(ge,"span",$.name),ge.title=$.name+" · 应用到当前编辑范围",ge.onclick=()=>{let w={...$.values};Fe("#b-tint").checked&&delete w.color;let v=e.applyPreset(w);f?.recipe(ge),F($.name+"　·　"+(v?"已调整 "+v+" 件":"当前参数一致"),1500)},I){let w=qt(ge,"span","×","del");w.title="移除收藏",w.onclick=v=>{v.stopPropagation(),T.splice(B,1),K.splice(B+Xn.length,1),le()}}}f?.updateGuide(),U.children.length||qt(U,"p",f?.simple?"在高级模式点「收藏材质」保存配方，就能在这里使用。":"选中一个零件，点击「收藏材质」保存当前参数。","hint")}function Me(z=!0){if(!b||y)return;clearTimeout(X),z&&(K=m.tiles(Xn.concat(T)),le());let U=m.tiles([0,1,2,3,4],!0);Xs(".b-shelf img").forEach((I,B)=>I.src=U[B]),m.draw()}function ee(z=!1){clearTimeout(X),X=setTimeout(()=>Me(z),480)}function k(){!b||y||(m.sync(),ee())}function W(z=!1){let U=_.index,I=e.selected(),B=z?m.iconItems.flat():m.iconItems[U],$=pm(B);for(let Te of Object.values($))Object.assign(Te,{transmission:0,thickness:0,ior:1.5});z&&e.filterParts(null);let ge=e.setParts($);for(let Te=0;Te<x.length;Te++)(z||Te===U)&&(x[Te].weight=1);z?ae(U,_.mode,I):(m.rebuild(),H()),y||ee(),y||F("已套用"+(z?"五件乐器":as[U])+"样板　·　更新 "+ge+" 件")}function ye(){Ce(),as.concat("其他零件").forEach((U,I)=>{let B=qt(Fe("#b-instruments"),"button");I<5&&(qt(B,"img","","mini").alt=""),qt(B,"span",U),B.dataset.id=I<5?I:-1,I===5&&(B.title="进入高级模式，选择录音台的其他零件"),B.onclick=()=>{I===5&&f.simple&&f.switchMode(!1),ae(+B.dataset.id,I===5?"part":O),I===5&&ue("finish"),f.simple&&(Fe("#a-side").scrollTop=0)}}),Xs("[data-obj]").forEach(U=>U.onclick=()=>ae(_.index,U.dataset.obj,e.selected())),Xs("[data-pane]").forEach(U=>U.onclick=()=>ue(U.dataset.pane)),Xs("[data-eye]").forEach(U=>U.onclick=()=>{m.resetYaw(),m.aim(U.dataset.eye)}),Fe("#b-alone").onclick=()=>ae(_.index,_.mode==="part"?O:"part",e.selected()),Fe("#b-ab").onclick=U=>{os(U.currentTarget,_.ab=!_.ab),Fe("#b-curtain").hidden=!_.ab,Le(),f.compared(),m.sync()},Fe("#b-curtain input").oninput=U=>{_.split=U.target.value/100,Fe("#b-curtain").style.setProperty("--split",U.target.value+"%"),m.invalidate()},Fe("#b-spin").onclick=U=>{os(U.currentTarget,_.spin=!_.spin),U.currentTarget.textContent=_.spin?"暂停旋转":"自动旋转"},Fe("#b-frame").onclick=()=>{_.spin=!1,os(Fe("#b-spin"),!1),Fe("#b-spin").textContent="自动旋转",m.resetYaw(),m.aim("angled")},Fe("#b-pass").onchange=U=>{_.pass=U.target.value,m.sync()};for(let U of["全部材质",...new Set(Xn.map(I=>I.group)),"我的收藏"])Fe("#b-cat").add(new Option(U,U));Fe("#b-cat").onchange=le,Fe("#b-collect").onclick=()=>{if(T.length>=32)return F("收藏已满，最多保存 32 个配方");let U=prompt("为材质配方命名。收藏随方案保存，外部贴图由零件单独管理。","材质 "+(T.length+1));U?.trim()&&(T.push({name:U.trim().slice(0,18),group:"我的收藏",values:Fm(e.currentValues())}),Fe("#b-cat").value="我的收藏",Me())},Fe("#b-refresh").onclick=()=>{let U=Fe("#b-mini");U.replaceChildren();for(let I of[48,96,144]){let B=qt(U,"span"),$=qt(B,"img");$.width=I,$.height=I,$.alt="预览",$.src=m.capture(I,!0),qt(B,"small",I+" px")}m.draw()},Fe("#b-atlas").onclick=()=>{let U=document.createElement("a");U.download="海岸采样器-五件图标-512.png",U.href=m.tiles([0,1,2,3,4],!0,!0),U.click(),m.draw(),F("已导出透明图集　·　5 × 512 px")},Fe("#b-png").onclick=()=>{let U=document.createElement("a"),I=+Fe("#b-out").value;U.download=(as[_.index]||"零件")+"-"+_.mode+"-"+_.pass+"-"+I+".png",U.href=m.capture(I),U.click(),m.draw(),F("已导出调整后画面　·　"+I+" × "+(I===1920?1080:I))},Fe("#b-sample").onclick=()=>W(),Fe("#b-every").onclick=()=>W(!0),Fe("#b-original").onclick=()=>{let U=_.index;e.restoreParts(O==="cart"?m.cartItems[U]:m.iconItems[U]),x[U].weight=R[U].weight,m.rebuild(),ee(),H(),F("已还原"+as[U]+(O==="cart"?"与卡匣":""))},Fe("#b-save").onclick=()=>{o(),m.draw(),F("已保存三维方案，包含摄影棚和录音台参数")};let z=qt(Fe("#booth"),"input");z.type="file",z.accept=".json",z.id="b-file",z.hidden=!0,Fe("#b-load").onclick=()=>z.click(),z.onchange=async()=>{let U=z.files[0],I=Z;if(z.value="",!!U)try{if(U.size>90*1024*1024)throw Error();let B=JSON.parse(await U.text());if(Z!==I||!b)return;if(B.type!=="coast-3d-1"||!B.materials||typeof B.materials!="object")throw Error();let $=Ol(B.icons);y=!0,A($),e.load(B.materials),ae($.index),y=!1,f.ready(),Me(),F("已载入全台材质和摄影棚设置，编曲与相机保持不变")}catch{y=!1,F("无法载入，请使用本工具保存的有效方案 JSON",4200)}},Fe("#b-discard").onclick=()=>Y(!1),Fe("#b-apply").onclick=()=>Y(!0)}function A(z){m.rig.restoreHDR(z.hdr),Object.assign(m.rig.params,z.rig),m.rig.update(),z.forms.forEach((U,I)=>x[I].weight=U.weight),T=z.favorites,_.back=z.back,_.contact=z.contact,Fe("#b-score").checked=z.score,Fe("#b-transfer").checked=z.transfer,Fe("#b-cat").value="全部材质"}function j(z=null){if(b)return;m||(m=Lm(Fe("#b-canvas"),i,c,Ue),_=m.state,ye(),f=em({mats:e,view:m,names:as,message:F,syncFields:H,scheduleTiles:ee,show:ae,pane:ue,select:Ue,active:()=>b}));let U=e.save(),I=Ol(g);D=h.hidden,L=e.selected(),S=window.scrollY,x=Nm(),R=I.forms.map(B=>({...B})),b=!0,y=!0,Z++,document.body.classList.add("inBooth"),Fe("#booth").hidden=!1,Fe("#b-finish").append(h),h.hidden=!1,e.beginStage();try{_.ab=!1,_.pass="pbr",_.spin=!1,_.split=.5,Fe("#b-pass").value="pbr",Fe("#b-curtain").hidden=!0,Fe("#b-curtain input").value="50",Fe("#b-curtain").style.setProperty("--split","50%"),Fe("#b-msg").hidden=!0,os(Fe("#b-spin"),!1),os(Fe("#b-ab"),!1),A(I),m.start({mats:e,forms:x,past:R,before:U}),O="solo";let B=z?m.cartItems.findIndex(ge=>ge.includes(z)):I.index,$=z?B<0?"part":m.iconItems[B].includes(z)?"solo":"cart":"solo";f.begin($==="solo"),ae(B,$,z),z&&e.setScope("one"),y=!1,ue("finish"),f.ready(),Me(),window.scrollTo(0,0)}catch(B){throw Y(!1),B}}function Y(z){if(b){if(z)try{ce(q(),!0)}catch(U){F("无法同步反射环境 · "+U.message,5100);return}Z++,y=!0,clearTimeout(X),clearTimeout(M),m.stop(),m.rig.resetHDR(),e.endStage(z),e.filterParts(null),e.pick(L),u.insertBefore(h,d),h.hidden=D,document.body.classList.remove("inBooth"),Fe("#booth").hidden=!0,b=!1,y=!1,a(z),window.scrollTo(0,S)}}return{get active(){return b},open:j,changed:k,select:Ue,focus:We,save:q,restore:ce}}function Wu(i,e){if(e===Qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Br||e===aa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Br)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Bl=class extends ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);o=Bi.resolveURL(l,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Cs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hm){try{o[nt.KHR_BINARY_GLTF]=new dd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new yd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new Zu;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new fd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new pd;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new md;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function xM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Xe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Dt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ti(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Oi(h),l.distance=u;break;case"spot":l=new Jo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Zu=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let s=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Dt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],Dt),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],Dt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ut)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},cd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ld=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},hd=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},ud=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let _=new Ze,g=new N,p=new en,b=new N(1,1,1),y=new ws(m.geometry,m.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,_.compose(g,p,b));for(let x in c)if(x==="_COLOR_0"){let R=c[x];y.instanceColor=new Qi(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);bt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Hm="glTF",_a=12,Bm={JSON:1313821514,BIN:5130562},dd=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_a,r=new DataView(e,_a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Bm.JSON){let l=new Uint8Array(e,_a+o,a);this.content=n.decode(l)}else if(c===Bm.BIN){let l=_a+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=_d[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=_d[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Qr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(f)},a,l,Dt,d)})})}},pd=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},md=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},kl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,_=m-l,g=-2*f+3*d,p=f-d,b=1-g,y=p-d+u;for(let x=0;x!==a;x++){let R=o[_+x+a],T=o[_+x+c]*h,D=o[m+x+a],L=o[m+x]*h;r[x]=b*R+y*T+g*D+p*L}return r}},yM=new en,gd=class extends kl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yM.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},km={9728:Pt,9729:St,9984:Uc,9985:Lr,9986:Bs,9987:wn},zm={33071:Hn,33648:pr,10497:ln},Xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vM={CUBICSPLINE:void 0,LINEAR:Ms,STEP:bs},qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function qs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function SM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wM(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yu(t.attributes):e=i.indices+":"+Yu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yu(i.targets[n]);return e}function Yu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function TM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var EM=new Ze,yd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Is(this.options.manager):this.textureLoader=new $o(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return qs(r,a,s),vi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xu[s.type],a=Qr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ct(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Xu[s.type],l=Qr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(b);y||(_=new l(a,p*f,s.count*f/h),y=new Mr(_,f/h),t.cache.add(b,y)),g=new Sr(y,c,d%f/h,m)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),g=new Ct(_,c,m);if(s.sparse!==void 0){let p=Xu.SCALAR,b=Qr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,R=new b(o[1],y,s.sparse.count*p),T=new l(o[2],x,s.sparse.count*c);a!==null&&(g=new Ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let D=0,L=R.length;D<L;D++){let S=R[D];if(g.setX(S,T[D*c]),c>=2&&g.setY(S,T[D*c+1]),c>=3&&g.setZ(S,T[D*c+2]),c>=4&&g.setW(S,T[D*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=km[d.magFilter]||St,h.minFilter=km[d.minFilter]||wn,h.wrapS=zm[d.wrapS]||ln,h.wrapT=zm[d.wrapT]||ln,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==St,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new kt(_);g.needsUpdate=!0,d(g)}),t.load(Bi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),vi(u,o),u.userData.mimeType=o.mimeType||TM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Er,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new es,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Dt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let h=r.alphaMode||qu.OPAQUE;if(h===qu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==nn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==nn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==nn){let u=r.emissiveFactor;a.emissive=new Xe().setRGB(u[0],u[1],u[2],Dt)}return r.emissiveTexture!==void 0&&o!==nn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ut)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&qs(s,u,r),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=wM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Vm(new At,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?bM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],g=o[f],p,b=l[f];if(g.mode===qn.TRIANGLES||g.mode===qn.TRIANGLE_STRIP||g.mode===qn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ao(_,b):new Je(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===qn.TRIANGLE_STRIP?p.geometry=Wu(p.geometry,aa):g.mode===qn.TRIANGLE_FAN&&(p.geometry=Wu(p.geometry,Br));else if(g.mode===qn.LINES)p=new Es(_,b);else if(g.mode===qn.LINE_STRIP)p=new Ts(_,b);else if(g.mode===qn.LINE_LOOP)p=new Co(_,b);else if(g.mode===qn.POINTS)p=new Io(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&SM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),g.extensions&&qs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&qs(s,u[0],r),u[0];let d=new cn;r.extensions&&qs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Ot.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new yn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ro(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,b=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let R=d[y],T=f[y],D=m[y],L=_[y],S=g[y];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let M=n._createAnimationTracks(R,T,D,L,S);if(M)for(let C=0;C<M.length;C++)p.push(M[C])}let b=new Ko(r,void 0,p);return vi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,EM)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new wr:l.length>1?h=new cn:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vi(h,r),r.extensions&&qs(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new cn;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&qs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof hn||d instanceof kt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];cs[r.path]===cs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(cs[r.path]){case cs.weights:l=di;break;case cs.rotation:l=fi;break;case cs.translation:case cs.scale:l=pi;break;default:n.itemSize===1?l=di:l=pi;break}let h=s.interpolation!==void 0?vM[s.interpolation]:Ms,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+cs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fi?gd:kl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function AM(i,e,t){let n=e.attributes,s=new zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=xd(Qr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=xd(Qr[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Vm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=_d[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return rt.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),vi(i,e),AM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?MM(i,e.targets,t):i})}async function Gm(i,e){let t=new Uint8Array(i),n=0,s=0,o=new ReadableStream({pull(a){if(n===e.length){a.close();return}let c=e[n];if(e[n++]=null,Uint8Array.fromBase64)a.enqueue(Uint8Array.fromBase64(c));else{let l=atob(c),h=new Uint8Array(l.length);for(let u=0;u<h.length;++u)h[u]=l.charCodeAt(u);a.enqueue(h)}}}).pipeThrough(new DecompressionStream("gzip")).getReader();for(;;){let{value:a,done:c}=await o.read();if(c)break;t.set(a,s),s+=a.byteLength}if(s!==i)throw new Error("模型数据不完整，请重新打包。");return t.buffer}function Wm(i,e){if(globalThis.coastOffline?.model?.[0]===i){let[,t,n]=globalThis.coastOffline.model;return delete globalThis.coastOffline.model,e(),Gm(t,n)}return new Promise((t,n)=>{let s=document.createElement("script"),r=!0,o=()=>{r=!1,s.remove(),delete globalThis.coastModel};globalThis.coastModel=(c,l,h)=>{if(o(),c!==i){n(new Error("模型文件名与内容不一致。"));return}e(),t(Gm(l,h))};let a=()=>{r&&(o(),n(new Error("无法读取 data/"+i+".js，检查离线包是否完整。")))};s.onerror=s.onload=a,s.src="./data/"+i+".js",document.head.appendChild(s)})}var Xm=globalThis.Coast,Nn=Math.PI,zl=(i,e=.48,t=0)=>new sn({color:i,roughness:e,metalness:t});function qm(i,e,t){let n=-i/2,s=-e/2,r=new Li;r.moveTo(n+t,s),r.lineTo(-n-t,s),r.quadraticCurveTo(-n,s,-n,s+t),r.lineTo(-n,-s-t),r.quadraticCurveTo(-n,-s,-n-t,-s),r.lineTo(n+t,-s),r.quadraticCurveTo(n,-s,n,-s-t),r.lineTo(n,s+t),r.quadraticCurveTo(n,s,n+t,s);let o=new Ir(r,10),a=o.attributes.position,c=o.attributes.uv;for(let l=0;l<a.count;l++)c.setXY(l,a.getX(l)/i+.5,a.getY(l)/e+.5);return o}var Ys=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function eo(i){let e=new As(i);return e.colorSpace=ut,e.anisotropy=4,e}function RM(){let i=Ys(512,512),e=i.getContext("2d"),t=e.createImageData(512,512),n=8119;for(let a=0;a<512;a++)for(let c=0;c<512;c++){let l=(a*512+c)*4;n=Math.imul(1664525,n)+1013904223>>>0;let h=Math.cos((c+a)*Nn/4)*Math.sin(a*Nn/2)*19+Math.cos((c-a)*Nn/2)*12,u=222+(n>>>26)-31+h;for(let d=0;d<3;d++)t.data[l+d]=Math.min(255,u);t.data[l+3]=255}e.putImageData(t,0,0);let s=eo(i);s.wrapS=s.wrapT=ln,s.repeat.set(24,24);let r=zl("#07716e",.9);r.name="Lagoon • woven cotton",r.map=r.bumpMap=s,r.bumpScale=.006;let o=new Je(new Qn(72,72),r);return o.rotation.x=-Nn/2,o.position.y=-.005,o}function vd(i,e,t,n){let s=new Je(new Qn(i,e),n);return s.rotation.x=-Nn/2,s.position.y=t,s}function to(i){return new nn({color:i,transparent:!0,depthWrite:!1,toneMapped:!1})}function CM(i){let e=new Li,t=.957,n=1.349,s=.269;e.moveTo(-t+s,-n),e.lineTo(t-s,-n),e.quadraticCurveTo(t,-n,t,-n+s),e.lineTo(t,n-s),e.quadraticCurveTo(t,n,t-s,n),e.lineTo(.355,n),e.bezierCurveTo(.21,n-.255,-.21,n-.255,-.355,n),e.lineTo(-t+s,n),e.quadraticCurveTo(-t,n,-t,n-s),e.lineTo(-t,-n+s),e.quadraticCurveTo(-t,-n,-t+s,-n);let r=new Rr(e.getPoints(10).slice(0,-1).map(d=>new N(d.x,.535,d.y-.02)),!0),o=to("#ffeaff"),a=new Je(new Wo(r,220,.014,6,!0),o),c=Ys(384,494),l=c.getContext("2d");l.translate(192,247),l.lineWidth=7,l.strokeStyle="white",l.shadowColor="white",l.beginPath(),r.getPoints(200).forEach(d=>l.lineTo(d.x*155,d.z*155)),l.closePath();for(let d of[22,12,6])l.shadowBlur=d,l.stroke();let h=to(16777215);h.map=eo(c),h.blending=Ns;let u=vd(384/155,494/155,.548,h);return a.renderOrder=4,u.renderOrder=3,i.add(a,u),[a,u]}function IM(i,e){let t=Ys(1974,810),n=Ys(1922,760),s=eo(n),r=zl("#172223",.54);r.envMapIntensity=.12,r.name="LCD • live score",r.emissive.setRGB(1,1,1),r.emissiveIntensity=1.18,r.emissiveMap=s,r.map=s;let o=new Je(qm(9.618,3.82,.315),r);o.rotation.x=-Nn/2,o.position.set(.15,.996,-1.52);let a=n.getContext("2d"),c=Ys(112,668),l=c.getContext("2d");l.shadowColor="#fffff9",l.shadowBlur=17,l.fillStyle="white";for(let T=0;T<2;T++)l.fillRect(53,19,6,620),l.fillRect(38,13,36,9);let h=to("#fffff2");h.map=eo(c),h.blending=Ns;let u=vd(.56,3.34,.998,h);u.position.z=-1.325,u.renderOrder=2;let d=Ys(160,256),f=d.getContext("2d"),m=f.createLinearGradient(0,0,160,0);for(let[T,D]of[[0,0],[.44,.1],[.75,.44],[1,0]])m.addColorStop(T,"rgba(211,255,250,"+D+")");f.fillStyle=m,f.fillRect(0,0,160,256);let _=to("#d6ffff");_.map=eo(d),_.blending=Ns;let g=vd(.63,3.067,.997,_);g.position.z=-1.317,g.renderOrder=1;let p="",b=null;function y(T,D){let L=[i.hover,...i.slots,"-",i.glow,i.recording,i.viz,i.accent].join(":");(p!==L||i.viz==="wave"&&i.wave!==b)&&(p=L,b=i.wave,Xm.render(t,e,i,"screen"),a.fillStyle="#051f1f",a.fillRect(0,0,1922,760),a.drawImage(t,24,24,1922,760,0,0,1922,760),s.needsUpdate=!0),u.position.x=-3.25+i.pos*.51,u.material.opacity=.9+T*.1,g.visible=i.playing&&D>0;let S=Math.min(.63,i.pos*.51);g.scale.x=S/.63,g.position.x=u.position.x-S*.5,g.material.opacity=D*(.26+.48*T)}let x=0;function R(T,D){let L=++x;if(e.liveIcons=null,p="",!T)return;let S=T.map(M=>{let C=new Image;return C.src=M,C});Promise.all(S.map(M=>M.decode())).then(()=>{L!==x||S.some(M=>M.width!==256||M.height!==256)||(e.liveIcons=S,p="",D())}).catch(()=>{})}return{screen:o,pointer:u,tail:g,update:y,icons:R}}async function PM(){let i={},e=globalThis.CoastTextures;for(let t of["highway","city","coast",...Xm.voices.map(n=>n.id)]){let n=new Image;i[t]=n,n.src=e[t]}return await Promise.all(Object.values(i).map(t=>t.decode())),globalThis.CoastTextures=null,i}function DM(i){let e={};for(let s of["highway","city","coast"]){let r=i[s],o=Ys(888,780),a=o.getContext("2d"),c=Math.max(888/r.width,780/r.height),l=r.width*c,h=r.height*c;a.drawImage(r,(888-l)/2,(780-h)/2,l,h),e[s]=eo(o)}let t=zl("#fff5e6",.7);t.name="Postcard • ink",t.map=e.highway;let n=new Je(qm(2.22,1.95,.09),t);return n.position.set(-6.2,1.012,-1.62),n.rotation.x=-Nn/2,{print:n,images:e}}async function Ym(i,e,t,n){let[s,r]=await Promise.all([Wm("sampler",()=>n("正在展开独立零件…")).then(W=>new Bl().parseAsync(W,"")),PM()]),o=s.scene.getObjectByName("Sampler");i.add(o);let a=[],c={},l=[],h=[],u=new Map,d=[],f=W=>o.getObjectByName(W),m=(W,ye)=>W.children.filter(A=>ye.test(A.userData.part)),_={"02":"机壳","03":"显示屏","04":"控制区","05":"委托单","06":"磁带","07":"卡槽"},g=["#ff9b1d","#79ffb7","#ff51ff","#ffc02c","#ff7554"],p=["碎拍 · 鼓","放克 · 贝斯","分解 · 键盘","齐奏 · 小号","切分 · 康加"],b=(W,ye,A,j="",Y=!0)=>(Object.assign(W.userData,{part:ye,family:A,control:j}),W.castShadow=Y,W.receiveShadow=!0,W.material.name||(W.material.name=ye),a.push(W),W),y=(W,ye,A,j="",Y=!0,z=o)=>(z.add(W),b(W,ye,A,j,Y));o.traverse(W=>{if(!W.isMesh){W!==o&&(c[W.name]=W);return}let{part:ye,groupId:A}=W.userData;/^Print •/.test(ye)&&(W.material=W.material.clone(),W.material.envMapIntensity=.1,W.material.roughness=.81,W.material.clearcoat&&(W.material.clearcoat=0),W.material.name.startsWith("Print")&&W.material.color.set("#092922"));let j=W.parent===o?"":W.parent.name;j.startsWith("Tape_")&&(j="Tape");let Y=_[A]||p[+A.slice(3)-1];if((j==="Cards"||ye==="Card well")&&(Y="牌堆",j="Cards"),(j==="Knob"||ye.startsWith("Encoder"))&&(Y="音量旋钮",j="Knob"),(j==="Record"||ye.startsWith("Record"))&&(Y="录制键",j="Record"),(j.startsWith("Key_")||ye.startsWith("Key surround"))&&(Y="段落键"),(j==="VU_Needle"||/^(VU |Backlit|Meter|Print • VU)/.test(ye))&&(Y="电平表"),/^Patch|^Jack plug|^Port sleeve|^Strain|^TRS/.test(ye)&&(Y="线材与插孔"),A==="05"&&(j="Cover",/^(Countersink|Cross recess|Destination slip|Fine rule|Phillips|Print|Star)/.test(ye)||(d.push(W),W.visible=!1,Y="浮雕明信片")),A==="07"){let z=W.position.x;j="Cart_"+(1+Math.max(0,Math.min(4,Math.round((z+4.32)/2.18))))}ye==="Backlit meter"&&(W.material=W.material.clone(),W.material.emissive.set("#ffe366"),W.material.emissiveIntensity=.27),b(W,ye,Y,j,!/^Print|^VU |^Pattern|^Rhythm|^Preset lamp|^Subdivision/.test(ye))});let x=y(RM(),"桌面 · 海湾织物","桌面","",!1,i),R=IM(e,r);y(R.screen,"实时乐谱 · 发光玻璃","显示屏","Screen",!1),o.add(R.pointer,R.tail);let{print:T,images:D}=DM(r);y(T,"印刷插画","委托单","Cover",!1);let L=m(c.Cart_1,/^(Active|Tick)/);for(let W=0;W<5;W++){let ye="Cart_"+(W+1),A=c[ye];if(W>1)for(let I of L){let B=I.clone();y(B,"Check "+(W+1)+" · "+I.userData.part,p[W],ye,!0,A)}l.push({joint:A,origin:A.position.clone(),i:W,flags:m(A,/^(Active|Tick|Check )/),glow:CM(A),notes:m(A,/^Rhythm/),shell:m(A,/^Cartridge • shell/)[0],factor:W===2?1:0,vel:0});let j=c["Key_"+(W+1)],Y=m(j,/^Preset(\.\d+)?$/)[0],z=m(j,/^Preset lamp(\.\d+)?$/)[0],U=m(j,/^Print/)[0];if(W===2){Y.material=h[0].cap.material,U.material=h[0].number.material;let I=m(o,/^Key surround/);I.length===5&&(I[2].material=I[0].material)}W===0?(z.material=zl("#124d3e",.36),z.material.name="LED • glass"):z.material=h[0].lamp.material,h.push({button:j,cap:Y,lamp:z,number:U})}let S=c.Play,M=m(S,/^Pause bars/),C=new Li;C.moveTo(-.081,-.122),C.lineTo(.125,0),C.lineTo(-.081,.122),C.closePath();let O=new Je(new Ho(C,{depth:.009,bevelSize:.01,bevelThickness:.005,bevelSegments:3}),M[0].material);O.rotation.x=-Nn/2,O.position.y=.185,y(O,"播放三角","控制区","Play",!1,S);let X=m(o,/^Upper deck/)[0],K=m(c.Record,/cap/)[0],Z=m(c.Loop,/^Cycle/),H=new Je(new Go(.786,.014,8,96),to("#ff5116"));H.rotation.x=-Nn/2,H.position.set(6.44,1.264,-.18),o.add(H);let F=new Je(new Ir(C),to("#ffffff"));F.rotation.set(-Nn/2,0,Nn/2),F.scale.set(1,1.42,1),o.add(F);let q=new Oi("#f523fc",0,2.4,1.7);i.add(q);let ce=["Record","Play","Loop","Key_1","Key_2","Key_3","Key_4","Key_5","Cards","Tape"];for(let W of ce)c[W].userData.rest=c[W].position.y;let ue=0,pe=1.035,Ce="";function Le(W){u.set(W,0)}function We(){if(e.cover!==Ce){Ce=e.cover,T.visible=e.cover!=="relief";for(let W of d)W.visible=!T.visible;T.visible&&(T.material.map=D[e.cover]||D.highway,T.material.needsUpdate=!0)}}let Ue=[],ae=new WeakMap(a.map(W=>[W,W.material]));function le(W,ye,A,j=0){if(!W?.isMesh||!W.visible)return;let Y=W.material,z=Y!==ae.get(W),U=W.userData.transient;(!U||U.type!==Y.type)&&(U?.dispose(),U=W.userData.transient=Y.clone());let I=["map","bumpMap","normalMap","roughnessMap","metalnessMap","transparent"].some(B=>U[B]!==Y[B])||!!U.clearcoat!=!!Y.clearcoat||!!U.transmission!=!!Y.transmission;U.copy(Y),I&&(U.needsUpdate=!0),z?(j=0,A*=.26,Me.copy(Y.color)):Me.set(ye),U.emissive.add(Me.clone().multiplyScalar(A)),U.emissiveIntensity=Math.max(1,Y.emissiveIntensity),j&&U.color.lerp(Me,j),Ue.push([W,Y]),W.material=U}let Me=new Xe;function ee(){for(let[W,ye]of Ue)W.material=ye;Ue.length=0}function k(W,ye,A){let j=!1;We(),R.update(A,t.beat);let Y=e.slots.length<3&&e.hover>=0&&!e.slots.includes(e.hover)?e.hover:-1,z=e.playing?Math.exp(-5*(e.pos%1)):0;for(let I of l){let{joint:B,origin:$,i:ge,flags:Te,glow:w,notes:v}=I,G=e.slots.includes(ge),Q=Y===ge?1:0;Te.forEach(Ee=>Ee.visible=G);let se=Math.min(W,.12);for(;se>0;){let Ee=Math.min(se,.008333333333333333),P=t.speed;I.vel+=((Q-I.factor)*P*P-2*P*(1-t.spring*.68)*I.vel)*Ee,I.factor+=I.vel*Ee,se-=Ee}Math.abs(I.factor-Q)<.001&&Math.abs(I.vel)<.025?(I.factor=Q,I.vel=0):j=!0;let ie=Math.max(0,I.factor);B.position.copy($),B.position.y+=ie*t.lift,B.position.z-=ie*Math.min(.61,.17+t.lift*.5),B.rotation.set(-ie*.043,ie*t.tilt*Nn/180,-ie*.026,"YZX"),w[0].visible=w[1].visible=ie>.01&&t.edge>0;for(let[Ee,P]of w.entries())P.material.color.set(g[ge]),Ee||P.material.color.lerp(new Xe("#fff8ff"),.77),P.material.opacity=ie*t.edge*(Ee?.86:1);if((G||Q)&&z>.01&&t.beat){let Ee=Math.floor(e.pos)%4;for(let P of v)Math.abs(P.position.x-(-.6+Ee*.4))<.25&&le(P,g[ge],t.beat*z)}}if(F.visible=Y>=0&&t.edge>0,Y>=0){let I=l[Y];F.position.set(Ot.clamp(I.origin.x,-4.28,4.58),1.08,.385),F.material.color.set(g[Y]).multiplyScalar(1.65),q.position.copy(I.joint.position),q.position.y+=.95,q.position.z-=1.33,q.color.set(g[Y]),q.intensity=t.edge*.26*Math.max(0,I.factor)}else q.intensity=0;for(let[I,B]of h.entries()){let $=I===e.section-1,ge=I<e.done&&!$;$&&(le(B.cap,"#ff7b00",.51+.16*z*t.beat,.99),le(B.number,"#fff8e6",.95,1)),($||ge)&&le(B.lamp,$?"#fff284":"#76ff20",$?1.6:1.45,.96)}for(let I of ce){let B=c[I],$=u.get(I),ge=0;if($!==void 0){let w=$*t.speed*.17;ge=Math.sin(Math.min(1,w)*Nn),w>=1?u.delete(I):(u.set(I,$+W),j=!0)}let Te=I==="Record"&&e.recording||I==="Play"&&e.playing||I==="Loop"&&e.loop;B.position.y=B.userData.rest+(["Tape","Cards"].includes(I)?.18:-t.press)*(Te?.52+.48*ge:ge)}if(O.visible=!e.playing,M.forEach(I=>I.visible=e.playing),H.visible=e.recording,e.recording&&(H.material.opacity=.73+.27*Math.sin(ye*7),le(K,"#ff350b",.18+.35*z*t.beat)),e.loop)for(let I of Z)le(I,"#08643f",.09);e.playing&&(ue+=W*t.reel*(e.bpm/112)*1.95),c.Tape_L.rotation.y=-ue,c.Tape_R.rotation.y=-ue*1.18,c.Knob.rotation.y=(.5-e.volume)*4.5;let U=1.035-(e.playing?Math.min(1.14,(.21+A*1.58)*t.needle):0);return pe=Ot.damp(pe,U,17,W),Math.abs(pe-U)>.003&&(j=!0),c.VU_Needle.position.x=6.24+.18*(1-pe),c.VU_Needle.rotation.y=pe,j}return{meshes:a,groups:c,slots:l,body:X,table:x,score:R,update:k,restore:ee,press:Le,print:T,setCover:We}}var Vl=class extends Dn{constructor(){super();let e=new hi;e.deleteAttribute("uv");let t=new sn({side:Vt}),n=new sn,s=new Oi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ws(e,n,6),a=new bt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Je(e,no(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Je(e,no(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Je(e,no(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Je(e,no(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Je(e,no(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Je(e,no(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function no(i){return new qo({color:0,emissive:16777215,emissiveIntensity:i})}var Km={toy:"精致玩具",cel:"海报描边",film:"暖调胶片",mint:"薄荷糖霜",night:"午夜霓虹"},Yt=(i,e,t,n,s=.01)=>({key:i,label:e,min:t,max:n,step:s}),bd=(i,e)=>({key:i,label:e,type:"color"}),LM=[Yt("exposure","曝光 EV",-2,2),bd("color","主光颜色"),Yt("power","主光强度",0,7),Yt("angle","主光方位 °",-180,180,1),Yt("height","主光仰角 °",10,88,1),Yt("shadow","投影浓度",0,1),Yt("softness","阴影柔度",.35,5,.05),Yt("contact","接触阴影",0,1.3),Yt("sun","斜窗日光",0,1.4),bd("fill","环境光颜色"),Yt("ambient","环境补光",0,2.5),Yt("env","环境反射",0,2.5),Yt("turn","反射方位 °",-180,180,1),bd("rimColor","轮廓光颜色"),Yt("rim","轮廓亮度",0,3)],UM=[{key:"style",label:"画面风格",options:Km},Yt("mix","风格强度",0,1),Yt("bloom","高光辉光",0,1.6),Yt("saturation","饱和度",0,1.8),Yt("contrast","对比度",.6,1.5),Yt("ink","轮廓描边",0,1),Yt("vignette","边角压暗",0,1),Yt("grain","胶片颗粒",0,1)],NM={color:"#fff0de",power:2.61,angle:-128,height:54,ambient:.26,fill:"#fff7ea",env:.285,turn:28,rimColor:"#dcefff",rim:.54,shadow:.82,softness:3.3,contact:1.03,sun:.42,exposure:-.28,style:"toy",mix:.86,bloom:.12,saturation:1.08,contrast:1.13,ink:0,vignette:.17,grain:.08},FM=`
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,OM=`
uniform sampler2D uColor;
uniform vec2 uPixel;
varying vec2 vUv;
vec3 bright(vec2 uv) {
  vec3 rgb = clamp(texture2D(uColor, uv).rgb, 0., 5.);
  float peak = max(max(rgb.r, rgb.g), rgb.b);
  // Keep saturated neon, while rejecting the flatter areas of the cream housing.
  float low = min(min(rgb.r, rgb.g), rgb.b);
  return rgb * smoothstep(.59, 1.48, peak + .48 * (peak-low));
}
void main(){
  vec2 d=uPixel*1.15;
  vec3 c=bright(vUv+d)+bright(vUv-d)+bright(vUv+vec2(d.x,-d.y))+bright(vUv+vec2(-d.x,d.y));
  gl_FragColor=vec4(c*.25,1.);
}`,BM=`
varying vec2 vUv;
uniform sampler2D uColor,uGlow,uDepth;
uniform vec2 uPixel;
uniform mat4 uToWorld;
uniform float uNear,uFar,uOrtho,uEV,uMix,uBloom,uSat,uContrast,uInk,uVignette,uGrain,uContact,uSun;
uniform int uMode;
float mono(vec3 c){return dot(c, vec3(.2126,.7152,.0722));}
float hash(vec2 p){
  vec3 h=fract(vec3(p.xyx)*.1031);
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float distanceAt(float z){
  if (uOrtho>.5) return z*(uFar-uNear)+uNear;
  return (uNear*uFar)/(uFar-z*(uFar-uNear));
}
float dz(vec2 delta,float z){
  return z-distanceAt(texture2D(uDepth,vUv+delta).r);
}
// Paired samples cancel the linear gradient of sloping planes. Suppress distant surfaces.
float shelter(vec2 delta,float z,float falloff){
  float a=dz(delta,z),b=dz(-delta,z);
  vec2 curve=max(vec2(a,b)+min(vec2(b,a),vec2(0.)),vec2(0.));
  vec2 o=smoothstep(vec2(falloff*.035),vec2(falloff*.35),curve)
        *(1.-smoothstep(vec2(falloff*2.),vec2(falloff*7.),curve));
  return o.x+o.y;
}
vec3 glow(vec2 uv,vec2 d){
  vec2 r=d*vec2(.707,.707);
  return texture2D(uGlow,uv).rgb*.2+
    (texture2D(uGlow,uv+vec2(d.x,0.)).rgb + texture2D(uGlow,uv-vec2(d.x,0.)).rgb+
     texture2D(uGlow,uv+vec2(0.,d.y)).rgb + texture2D(uGlow,uv-vec2(0.,d.y)).rgb)*.11+
    (texture2D(uGlow,uv+r).rgb + texture2D(uGlow,uv-r).rgb+
     texture2D(uGlow,uv+vec2(r.x,-r.y)).rgb + texture2D(uGlow,uv-vec2(r.x,-r.y)).rgb)*.09;
}
// Preserve the tone and chroma of low intensity display art. Compress only the shoulder.
vec3 shoulder(vec3 c){
  float p=max(max(c.r,c.g),c.b);
  float extra=max(0.,p-.78);
  float peak=min(.78,p)+.22*extra/(extra+.22);
  return mix(c*peak/max(p,.00001),vec3(peak),1.-1./(1.+.19*extra));
}
void main(){
  vec4 raw=texture2D(uColor,vUv);
  vec3 c=max(raw.rgb,vec3(0.));
  float depth=texture2D(uDepth,vUv).r;
  float dist=distanceAt(depth);
  vec4 p=uToWorld*vec4(vUv*2.-1.,depth*2.-1.,1.);
  vec3 world=p.xyz/p.w;
  // Scale the contact radius to the projected model size.
  vec2 d=uPixel*clamp(1./(uPixel.y*945.),.85,2.6);
  if(uContact>0. && depth<.99999){
    float corners=shelter(vec2(d.x*2.7,0.),dist,.085) + shelter(vec2(0.,d.y*2.7),dist,.085);
    float wide=shelter(d*vec2(5.,5.),dist,.17) + shelter(d*vec2(-5.,5.),dist,.17);
    float cavity=clamp(corners*.139+wide*.097,0.,.66);
    c*=max(.23,1.-uContact*cavity);
  }
  if(uSun>0. && depth<.99999){
    vec2 corner=world.xz+vec2(8.3,4.7);
    float fade=1.-smoothstep(1.12,4.4,length(corner));
    float pane=dot(corner,vec2(-.61,.8))+world.y*.27;
    float mullions=smoothstep(.07,.23,abs(pane-.5))*smoothstep(.025,.1,abs(pane+.37));
    c+=uSun*mullions*fade*vec3(1.,.62,.27)*(c*1.48+vec3(.1));
  }
  float halo=uBloom+(uMode==4?.34*uMix:0.);
  if(halo>.001)c+=glow(vUv,d*4.8)*halo*.62;
  c=sRGBTransferOETF(vec4(shoulder(c*uEV),1.)).rgb;

  float l=mono(c);
  float noise=hash(gl_FragCoord.xy)-.5;
  float edges=0.;
  if(uInk>0. || uMode==1) {
    vec2 dx=vec2(d.x,0.),dy=vec2(0.,d.y);
    float edgeZ = abs(dz(dx,dist)-dz(-dx,dist))+abs(dz(dy,dist)-dz(-dy,dist));
    float edgeL = abs(mono(texture2D(uColor,vUv+dx).rgb-texture2D(uColor,vUv-dx).rgb))
                + abs(mono(texture2D(uColor,vUv+dy).rgb-texture2D(uColor,vUv-dy).rgb));
    edges=max(smoothstep(.035,.19,edgeZ),smoothstep(.22,.74,edgeL)*.77);
  }
  vec3 grade=c;
  if(uMode==0){
    // Luminous enamel and cool teal shadows.
    grade=c+vec3(.01,.004,-.004)*smoothstep(.34,.80,l);
    grade+=vec3(-.006,.017,.012)*(1.-smoothstep(.11,.5,l));
    grade=mix(vec3(l),grade,1.045);
  }else if(uMode==1){
    float levels=l*6.;
    float q=(floor(levels)+smoothstep(.40,.60,fract(levels)))/6.;
    grade=(c-vec3(l))*1.12+q;
    grade=mix(grade,vec3(.049,.115,.128),.80*edges);
  }else if(uMode==2){
    grade=mix(vec3(l),c,.76)*vec3(.973,.875,.742)+vec3(.069,.079,.10);
    grade+=vec3(.057,.018,.0)*smoothstep(.18,.85,l)+noise*.054;
  }else if(uMode==3){
    grade=mix(vec3(l),c,.85);
    grade=1.-pow(max(vec3(0.),1.-grade),vec3(1.18,1.45,1.38));
    grade+=vec3(.07,.107,.112)*(1.-l);
    grade+=vec3(.055,-.027,.034)*smoothstep(.6,.95,l);
  }else{
    vec3 cyan=vec3(.034,.64,.92),pink=vec3(.94,.05,.56);
    vec3 neon=mix(cyan,pink,smoothstep(-.4,.42,c.r-c.b));
    float chroma=max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b);
    grade=pow(max(vec3(.0),c),vec3(1.48))*vec3(.57,.66,.87)+vec3(.039,.05,.125);
    grade+=neon*chroma*.84 + .08*smoothstep(.74,.93,l);
  }
  c=mix(c,grade,uMix);
  c=mix(c,vec3(.032,.087,.094),uInk*edges);
  c=mix(vec3(mono(c)),c,uSat);
  c=(c-.5)*uContrast+.5;
  vec2 lens=(vUv-.5)*vec2(1.26,1.);
  c*=1.-uVignette*smoothstep(.05,.75,dot(lens,lens))*.67;
  c+=noise*uGrain*.108;
  gl_FragColor=vec4(clamp(c,0.,1.),raw.a);
}`;function Zm({scene:i,renderer:e}){let t={...NM,...ua},n,s={environment:i.environment,env:i.environmentIntensity,turn:i.environmentRotation.clone(),tone:e.toneMapping,shadows:e.shadowMap.enabled,shadowType:e.shadowMap.type,auto:e.shadowMap.autoUpdate};e.toneMapping=ni,Object.assign(e.shadowMap,{enabled:!0,type:Us,autoUpdate:!1});let r=e.getContext(),o=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),a=r.getInternalformatParameter(r.RENDERBUFFER,o?r.RGBA16F:r.RGBA8,r.SAMPLES),c=Array.from(a||[]).find(O=>O<=4)||0,l=o?Un:dn,h=new tn(1,1,{type:l,samples:c,depthTexture:new Di(1,1)}),u=new tn(1,1,{type:l,depthBuffer:!1}),d;if(o){let O=new Vl,X=new ss(e);O.children.at(-1).position.set(-5,20,-4),d=X.fromScene(O,.032),i.environment=d.texture,O.dispose(),X.dispose()}let f=new ti,m=new ti,_=new Ds(16777215,13029318);f.castShadow=!0,f.name="暖阳",m.name="轮廓光",_.name="环境补光",f.target.position.set(0,.85,0),m.position.set(8,5,-10);let g=Math.min(2048,e.capabilities.maxTextureSize);f.shadow.mapSize.set(g,g),Object.assign(f.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:5,far:40}),f.shadow.camera.updateProjectionMatrix(),f.shadow.bias=-58e-6,f.shadow.normalBias=.007,i.add(f,f.target,m,m.target,_);let p=new be,b=(O,X)=>new Ft({vertexShader:FM,fragmentShader:O,uniforms:Object.fromEntries(Object.entries(X).map(([K,Z])=>[K,{value:Z}])),depthWrite:!1,depthTest:!1,toneMapped:!1}),y=b(OM,{uColor:h.texture,uPixel:p}),x={uColor:h.texture,uDepth:h.depthTexture,uGlow:u.texture,uPixel:p,uToWorld:new Ze,uNear:0,uFar:0,uOrtho:0,uEV:1,uMix:0,uBloom:0,uSat:0,uContrast:0,uInk:0,uVignette:0,uGrain:0,uContact:0,uSun:0,uMode:0},R=b(BM,x),T=new Wr(R),D=new be;e.getDrawingBufferSize(D);function L(O,X){let K=Math.max(1,Math.floor(O)),Z=Math.max(1,Math.floor(X));p.set(1/K,1/Z),h.setSize(K,Z),u.setSize(Math.ceil(K/4),Math.ceil(Z/4))}L(D.x,D.y);let S="";function M(O,X,K=!1,Z=null,H=null){let F=t,q=Ot.degToRad(F.angle),ce=Ot.degToRad(F.height),ue=F.angle+" / "+F.height;(ue!==S||K)&&(e.shadowMap.needsUpdate=!0),S=ue,f.position.set(Math.sin(q)*Math.cos(ce),Math.sin(ce),Math.cos(q)*Math.cos(ce)).multiplyScalar(21).add(f.target.position),f.intensity=F.power,f.color.set(F.color),f.shadow.intensity=F.shadow,f.shadow.radius=F.softness,m.intensity=F.rim,m.color.set(F.rimColor),_.intensity=F.ambient+(o?0:F.env*1.55),_.color.set(F.fill),i.environmentIntensity=F.env,i.environmentRotation.y=Ot.degToRad(F.turn),e.setRenderTarget(h),e.render(i,O);let pe=R.uniforms;pe.uToWorld.value.multiplyMatrices(O.matrixWorld,O.projectionMatrixInverse),pe.uNear.value=O.near,pe.uFar.value=O.far,pe.uOrtho.value=O.isOrthographicCamera?1:0,pe.uEV.value=2**F.exposure,pe.uMix.value=F.mix,pe.uBloom.value=F.bloom,pe.uSat.value=F.saturation,pe.uContrast.value=F.contrast,pe.uInk.value=F.ink,pe.uVignette.value=F.vignette,pe.uGrain.value=F.grain,pe.uContact.value=F.contact,pe.uSun.value=F.sun,pe.uMode.value=Math.max(0,Object.keys(Km).indexOf(F.style)),(F.bloom>.001||F.style==="night")&&(e.setRenderTarget(u),T.material=y,T.render(e)),T.material=R;let Ce=T;if(F.pixelSize>1&&(n??=Zp(e,i,h.depthTexture),Ce=n.prepare(T,O,F,H,h.width,h.height)),e.setRenderTarget(null),Z){let Le=e.domElement.width,We=e.domElement.height,Ue=Math.round(Le*Z[0]);e.setScissor(Ue,0,Math.round(Le*Z[1])-Ue,We),e.setScissorTest(!0)}try{Ce.render(e)}finally{Z&&e.setScissorTest(!1)}}function C(){i.remove(f,f.target,m,m.target,_),n?.dispose(),f.shadow.dispose(),T.dispose(),y.dispose(),R.dispose(),h.dispose(),u.dispose(),i.environment=s.environment,i.environmentIntensity=s.env,i.environmentRotation.copy(s.turn),d?.dispose(),e.toneMapping=s.tone,Object.assign(e.shadowMap,{enabled:s.shadows,type:s.shadowType,autoUpdate:s.auto})}return{params:t,lights:LM,styles:UM,pixelFields:vl,pixelSplit:null,render:M,resize:L,dispose:C}}function jm(i,e){let t=60*i,n=Math.PI*2,s=1/i,r=new Float32Array(512),o=new Float32Array(i),a=new Float32Array(i),c,l,h,u,d,f,m=!1,_=!1,g,p,b,y,x,R,T,D,L=0,S=0,M=1,C=0,O=Math.max(16,Math.round(i*.008));function X(F,q){let ce=Math.floor(u/t)%16,ue=ce%4,pe=Math.floor(ce/4),Ce=60/l.bpm,Le=(1-u%t/t)*Ce;function We(Ue,ae,le,Me,ee){let k=Math.min(Le+(Me-1)*Ce,Me*Ce);if(k<=.025)return;let W=440*Math.pow(2,(ae-69)/12),ye=Ue===0||Ue===4,A=ye?Math.min(k,.255):k;d.push({id:Ue,angle:0,delta:W*n*s,age:0,length:Math.round(A*i),attack:1/((ye?.002:Ue===3?.032:.009)*i),release:1/Math.min(A*i*.5,.075*i),amp:le,decay:Math.exp(-s*(ye?17:Ue===3?.9:Ue===1?2.1:2.9)),left:Math.sqrt(1-ee),right:Math.sqrt(1+ee),bend:1,fall:Math.exp(-s*(ye?44:10)),hit:ue})}q&&h.tune[ce]!=null&&We(-1,h.tune[ce],ue?.19:.223,.94,-.04);for(let Ue of F){let ae=h.voices[Ue];if(!ae||ae.midi[ue]==null)continue;let le=ae.midi[ue]+(Ue===0||Ue===4?0:h.offset[pe]),Me=ae.dur[ue];Ue===0&&We(0,ue===0?33:49,[.38,0,.254,.178][ue],Me,.015),Ue===1&&We(1,le,.237,Me,.01),Ue===2&&We(2,le-(pe===1&&ae.midi[ue]===64?1:0),.16,Me,.26),Ue===3&&(We(3,le,.058,Me,-.31),We(3,le+5,.046,Me,-.15),We(3,le+(pe===1?8:9),.036,Me,-.24)),Ue===4&&We(4,le-8,.24,Me,ue===1?-.36:.34)}}function K(){if(!p)return;let F=p===g.length?g:g.slice(0,p);e({id:c,block:F},[F.buffer]),p=0,g=null}function Z(F){if(F.type==="start"){c=F.id,l=F.settings,h=F.score,u=F.pos*t,d=[],m=!0,_=F.record,C=0,g=null,b=8981,y=R=p=x=D=T=f=0,o.fill(0),a.fill(0),r.fill(0),X(l.ids,!0);return}if(!(F.id!==c||!m)){if(F.type==="stop"){m=!1,_=!1,M=O,d=[],g=null;return}if(F.type==="settings"){let q=l.ids;l=F.settings;for(let ce of d)ce.id>=0&&!l.ids.includes(ce.id)&&(ce.length=Math.min(ce.length,ce.age+O),ce.release=1/O);X(l.ids.filter(ce=>!q.includes(ce)),!1)}}}function H(F,q,ce){let ue=F.length;if(!m){if(M>0)for(let A=0;A<ue&&M>0;A++){let j=--M/O;F[A]=L*j,q[A]=S*j}return}let{bpm:pe,loop:Ce,fx:Le,gain:We}=l,[Ue,ae,le,Me]=Le,ee=Math.min(i-1,Math.round(t/pe*.75)),k=Math.round(i*.051),W=Math.round(i*.097),ye=_||!Ce;for(let A=0;A<ue;A++){let j=0,Y=0;b=Math.imul(1664525,b)+1013904223|0;let z=b/2147483648;for(let Q=d.length-1;Q>=0;Q--){let se=d[Q];if(se.age>=se.length){d[Q]=d[d.length-1],d.pop();continue}let ie=se.angle,Ee=Math.min(1,se.age*se.attack,(se.length-se.age)*se.release)*se.amp,P;switch(se.id){case-1:P=Math.sin(ie+.34*se.bend*Math.sin(ie*2.001))+.15*Math.sin(ie*2);break;case 0:P=se.hit===0?Math.sin(ie)+.09*se.bend*z:.53*Math.sin(ie)+.74*z-.15*y;break;case 1:P=.9*Math.sin(ie)+.21*Math.sin(2*ie)+.13*se.bend*Math.sin(3*ie);break;case 2:P=Math.sin(ie+(.18+.68*se.bend)*Math.sin(3.002*ie))+.14*Math.sin(2*ie);break;case 3:P=Math.sin(ie)+.46*Math.sin(2*ie)+.27*Math.sin(3*ie)+.13*Math.sin(4*ie);break;default:P=Math.sin(ie)+.34*Math.sin(ie*1.57)+.2*se.bend*z}se.angle+=se.delta*(1+(se.id===0?1.8:se.id===4?.44:.001)*se.bend),se.age++,se.amp*=se.decay,se.bend*=se.fall,j+=Ee*P*se.left,Y+=Ee*P*se.right}y=z;let U=(x+i-ee)%i,I=(x+i-k)%i,B=(x+i-W)%i,$=(Ue?.33*a[U]:0)+(ae?.16*o[I]+.137*a[B]:0),ge=(Ue?.33*o[U]:0)+(ae?.16*a[B]+.137*o[I]:0);o[x]=j+$,a[x]=Y+ge,x=(x+1)%i,C+=(We-C)*(s*150);let Te=C*(ye?Math.max(0,Math.min(1,(t*16-u)/pe/(i*.017))):1),w=Me?5:le?2.65:1.45,v=Me?.48:le?.71:.92;L=F[A]=Te*v*Math.tanh((j+$)*w),S=q[A]=Te*v*Math.tanh((Y+ge)*w),T+=(L*L+S*S)*.5,r[R++%512]=Math.max(-1,Math.min(1,(L+S)*2.6)),_&&(g||(g=new Int16Array(16384)),g[p++]=Math.round(L*32767),g[p++]=Math.round(S*32767),p===g.length&&K());let G=Math.floor(u/t);if(u+=pe,u>=16*t){if(ye){_&&K(),m=!1,e({id:c,finished:!0,recorded:_});return}u-=16*t}G!==Math.floor(u/t)&&X(l.ids,!0)}if(f+=ue,f>=i/40){let A=Math.min(1,Math.sqrt(T/f)*4.35);D+=(A-D)*(A>D?.9:.28);let j=new Float32Array(512),Y=R%512;j.set(r.subarray(Y)),j.set(r.subarray(0,Y),512-Y),e({id:c,beat:u/t,wave:j,meter:D,time:ce+ue/i},[j.buffer]),T=f=0}}return{msg:Z,process:H}}function kM(i,e){let t=i.reduce((o,a)=>o+a.byteLength,0),n=new ArrayBuffer(44),s=new DataView(n),r=(o,a)=>[...a].forEach((c,l)=>s.setUint8(o+l,c.charCodeAt(0)));return r(0,"RIFF"),s.setUint32(4,t+36,!0),r(8,"WAVEfmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,2,!0),s.setUint32(24,e,!0),s.setUint32(28,e*4,!0),s.setUint16(32,4,!0),s.setUint16(34,16,!0),r(36,"data"),s.setUint32(40,t,!0),new Blob([n,...i],{type:"audio/wav"})}function Jm(i,e=()=>{}){let{voices:t,tune:n,offset:s}=globalThis.Coast,r={voices:t,tune:n,offset:s},o,a,c,l,h=0,u=0,d,f=!1,m,_,g=0,p=[],b=null,y,x=!1,R=(F,q,ce)=>Math.max(q,Math.min(ce,Number(F)||0));function T(F){if(!(!f||F.id!==u)){if(F.block){p.push(F.block);return}if(F.finished){F.recorded&&p.length&&(b={blob:kM(p,o.sampleRate),title:y}),p=[],f=!1,clearInterval(d),i.playing=i.recording=!1,i.wave=null,i.pos=g=0,e(F.recorded);return}_=F,i.wave=F.wave,i.pos=F.beat,g=F.meter}}async function D(){let F=o.sampleRate;if(o.audioWorklet&&globalThis.AudioWorkletNode){let q=`const make = (${jm.toString()});
class CoastProcessor extends AudioWorkletProcessor {
 constructor() {
  super()
  this.engine = make(sampleRate, (data, transfer = []) => this.port.postMessage(data, transfer))
  this.port.onmessage = e => this.engine.msg(e.data)
 }
 process(_, outputs) {
  this.engine.process(outputs[0][0], outputs[0][1], currentTime)
  return true
 }
}
registerProcessor('coast-engine', CoastProcessor)`,ce="data:text/javascript;charset=utf-8,"+encodeURIComponent(q);try{if(await o.audioWorklet.addModule(ce),x)return;a=new AudioWorkletNode(o,"coast-engine",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),a.port.onmessage=ue=>T(ue.data),c=ue=>a.port.postMessage(ue)}catch(ue){if(!o.createScriptProcessor)throw ue}}if(!a&&!x){let q=jm(F,T);a=o.createScriptProcessor(2048,0,2),a.onaudioprocess=ce=>q.process(ce.outputBuffer.getChannelData(0),ce.outputBuffer.getChannelData(1),ce.playbackTime),c=ce=>q.msg(ce)}x||a.connect(o.destination)}function L(){let F=i.slots.filter(q=>t[q]).slice(0,3);return!i.recording&&t[i.hover]&&!F.includes(i.hover)&&F.length<3&&F.push(i.hover),{ids:F,bpm:R(i.bpm,40,260),gain:R(i.volume,0,1),loop:!!i.loop,fx:[0,1,2,3].map(q=>!!i.selectedFx?.includes(q))}}function S(){if(!f)return;let F=L(),q=JSON.stringify(F);m!==q&&(m=q,c({id:u,type:"settings",settings:F}))}function M(F,q){let ce=++u;i.playing=f=!0,i.recording=F,F&&(i.hover=-1),y=(String(i.title||"海岸公路")+"-第"+i.section+"段").replace(/[\\/:*?"<>|]/g,"-");let ue=L();m=JSON.stringify(ue),_={beat:q,time:o.currentTime},i.pos=q,p=[],i.wave=null,g=0,c({id:ce,type:"start",pos:q,score:r,record:F,settings:ue}),clearInterval(d),d=setInterval(S,40)}async function C(F=!1){if(x)return;let q=++h;o||(o=new AudioContext({latencyHint:"interactive"})),o.state!=="running"&&await o.resume(),a||(l||(l=D().finally(()=>{l=null})),await l),!(q!==h||x)&&M(!!F,F||i.pos>=15.999?0:R(i.pos,0,15.999))}function O(){h++,f&&c({id:u,type:"stop"}),clearInterval(d),i.playing=i.recording=f=!1,g=0,i.wave=null,p=[]}function X(F){i.recording||(i.pos=R(F,0,15.999),f&&M(!1,i.pos))}function K(){if(!f)return 0;S();let F=R(o.currentTime-_.time,0,.05)*R(i.bpm,40,260)/60,q=_.beat+F;return i.pos=i.loop&&!i.recording?q%16:Math.min(15.999,q),g}function Z(){if(!b)return!1;let F=URL.createObjectURL(b.blob),q=document.createElement("a");return q.href=F,q.download=b.title+".wav",q.click(),setTimeout(()=>URL.revokeObjectURL(F),3e4),!0}function H(){x=!0,O(),a?.disconnect(),a?.port?.close(),o?.close(),b=null}return{play:C,stop:O,seek:X,tick:K,dispose:H,download:Z,hasTake:()=>!!b}}var Be=i=>document.querySelector(i),Gi=i=>[...document.querySelectorAll(i)],ii=globalThis.Coast,Bt=Be("canvas"),Ie=ii.initial(),Wl=Ot.degToRad,En=Ot.clamp,zM=["#ffad63","#93e7a6","#e3a4ff","#ffda65","#ff9888"],$t=(i,e,t,n,s=.01)=>({key:i,label:e,min:t,max:n,step:s}),Qm=[$t("lift","卡匣抬升",.25,1.6),$t("tilt","倾角 °",-12,12,.5),$t("speed","弹簧速度",6,32,1),$t("spring","回弹幅度",0,1),$t("press","按键行程",.01,.12,.005),$t("edge","卡匣边光",0,1.6),$t("glow","屏幕余辉",0,2),$t("beat","节拍亮度",0,2),$t("needle","表针灵敏度",0,2),$t("reel","卷盘速度",0,3)],bi={lift:.76,tilt:4,speed:17,spring:.47,press:.082,edge:1.05,glow:1,beat:.87,needle:1.18,reel:1},VM={...bi},eg={art:"美术师模式",jam:"乐句编排",material:"物件材质",light:"场景光照",look:"风格与后期",motion:"机械与光效"},HM={front:[0,-.09,11,0,16.97],desk:[0,-.17,27,-9,19.6],keys:[0,2.24,29,-5,11.9],deck:[5.75,-1.32,25,12,5.65]},gt={x:0,z:0,pitch:5,yaw:0,width:17.05},Ad=[{key:"viz",label:"屏幕标尺",options:{note:"节拍编号",wave:"实时波形"}},{key:"cover",label:"委托插画",options:{highway:"海岸公路",coast:"海湾晴昼",city:"雨夜山城",relief:"立体浮雕"}}],so,Qt,tg,An,xa,Ut,_t,si,Fn,Xl,Rd=!0,Sd=!0,it="jam",rn=!1,wd=0,$m,Md=0,Kt,ng=0,hs=new Dn,Hi=new yn(-8.5,8.5,4.78,-4.78,1,62);hs.background=new Xe(1195323);var ig=[],Td=i=>Be("#loader b").textContent=i;function It(i,e=2300){let t=Be("#toast");t.textContent=i,t.hidden=!1,clearTimeout($m),$m=setTimeout(()=>t.hidden=!0,e)}function Lt(i=!0){Rd=!0,i&&(Sd=!0)}function sg(){let i=Wl(gt.pitch),e=Wl(gt.yaw),t=gt.width,n=t*9/16;Object.assign(Hi,{left:-t/2,right:t/2,top:n/2,bottom:-n/2}),Hi.position.set(gt.x+25*Math.sin(i)*Math.sin(e),1+25*Math.cos(i),gt.z+25*Math.sin(i)*Math.cos(e)),Hi.up.set(-Math.cos(i)*Math.sin(e),Math.sin(i),-Math.cos(i)*Math.cos(e)),Hi.lookAt(gt.x,1,gt.z),Hi.updateProjectionMatrix(),Hi.updateMatrixWorld(),Lt(!1)}function ya(i){let[e,t,n,s,r]=HM[i];Object.assign(gt,{x:e,z:t,pitch:n,yaw:s,width:r}),sg(),Gi("[data-view]").forEach(o=>o.classList.toggle("chosen",o.dataset.view===i))}function ql(){Gi("[data-view]").forEach(i=>i.classList.remove("chosen")),sg()}function Yl(i,e=null){let t=new zt;for(let r of e||[i])t.expandByObject(r);let n=t.getCenter(new N),s=t.getSize(new N);Object.assign(gt,{x:En(n.x,-8,8),z:En(n.z,-5,5),pitch:18,yaw:-4,width:En(Math.max(s.x,s.z*1.77,s.y*2)*1.7,2,18)}),gt.z-=(n.y-1)*Math.tan(Wl(18)),ql()}function Ed(i,e=!0){if(i){if(!i.visible&&i.userData.family==="浮雕明信片"&&(Ie.cover="relief"),i===Ut.print&&Ie.cover==="relief"&&(Ie.cover="highway"),Ut.setCover(),si.pick(i),Kt&&(Kt.removeFromParent(),Kt.geometry.dispose(),Kt.material.dispose(),Kt=null),e&&i.visible&&i!==Ut.table){let t=new es({color:10813404,transparent:!0,opacity:.63,depthWrite:!1,depthTest:!1});Kt=new Es(new Do(i.geometry,32),t),i.add(Kt),Kt.renderOrder=50,ng=performance.now()+700}ro(),Lt()}}function io(i,e,t,n=()=>Lt()){let s=document.createElement("label");s.className="field";let r=document.createElement("span");r.textContent=t.label,s.append(r);let o=document.createElement(t.options?"select":"input");o.dataset.param=t.key;let a=document.createElement("output");if(t.options)for(let[l,h]of Object.entries(t.options))o.add(new Option(h,l));else t.type==="color"?o.type="color":(Object.assign(o,{type:"range",min:t.min,max:t.max,step:t.step}),s.append(a));let c=()=>{o.value=e[t.key],a.value=String(+Number(e[t.key]).toFixed(3))};o.oninput=()=>{e[t.key]=o.type==="range"?+o.value:o.value,c(),n(t.key)},s.append(o),i.append(s),ig.push(c),c()}function ro(){ig.forEach(i=>i()),so?.refresh()}function ls(i,e,t=""){let n=document.createElement("div");return n.className="block",n.innerHTML="<h3>"+e+"</h3>"+(t?'<p style="margin-top:7px" class="hint">'+t+"</p>":""),i.append(n),n}function Ks(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,i.append(n),n}function us(i){i!=="look"&&so?.close(),rn&&Wi(),i!=="art"&&Qt?.leave(),document.body.classList.toggle("desk-art",i==="art"),Be("#tip").hidden=!0,Be("#toast").hidden=!0,it=i,Gi("[data-tab]").forEach(e=>{e.classList.toggle("active",e.dataset.tab===i),e.setAttribute("aria-current",String(e.dataset.tab===i))}),Gi(".panel").forEach(e=>e.hidden=e.id!==i),Be("#panelTitle").textContent=eg[i],Be("#panels").scrollTop=0,Kt&&(Kt.visible=!1),Be("#instruction").textContent={art:"点物件调材质　·　按住 Alt 可选印字",jam:"悬停预览卡匣，点击装入或取下",material:"点选任意物件调材质，双击聚焦",light:"调整光源角度，观察机壳和卡匣投影",look:"风格作用于整个三维场景",motion:"悬停卡匣或按下录制键，实时检查动效"}[i],i==="art"&&Qt.enter(),ro(),Lt(!1)}function On(){let i=Ie.hover!==-1&&!Ie.slots.includes(Ie.hover)&&Ie.slots.length<3;Be("#trackCount").textContent=Ie.slots.length+" / 3",Gi(".voice").forEach((e,t)=>{let n=Ie.slots.includes(t),s=i&&t===Ie.hover;e.setAttribute("aria-pressed",n),e.classList.toggle("preview",s),e.querySelector("em").textContent=n?"✓ 轨道 "+(Ie.slots.indexOf(t)+1):s?"预览中":Ie.slots.length===3?"满轨":"＋ 装入"}),Be("#hoverInfo").textContent=Ie.recording?"正在录制已装入的伴奏，完成后可保存 WAV。":i?"预览「"+ii.voices[Ie.hover].title+"」，点击加入当前伴奏。":"主旋律已锁定，最多同时装入三张卡匣。",Be("#speed").textContent=Ie.bpm+" BPM",Be("#tempo").value=Ie.bpm,Be("#section").textContent="0"+Ie.section+"　"+ii.presets[Ie.section-1],Be("#play").textContent=Ie.playing?"Ⅱ 暂停":"▶ 试听",Be("#da-audio").textContent=Ie.recording?"■ 结束录制":Be("#play").textContent,Be("#play").disabled=Be("#seek").disabled=Ie.recording,Be("#rec").textContent=Ie.recording?"■ 取消":"● 录制",Be("#rec").classList.toggle("on",Ie.recording),Be("#loop").setAttribute("aria-pressed",Ie.loop),Be("#wav").hidden=!Fn.hasTake(),Gi("#sections button").forEach((e,t)=>e.setAttribute("aria-pressed",Ie.section===t+1)),Gi("#pedals button").forEach((e,t)=>e.setAttribute("aria-pressed",Ie.selectedFx.includes(t))),ro(),Lt()}function Zs(i){Ie.recording||Ie.hover===i||rn||(Ie.hover=i,On())}function Cd(i){if(Ie.recording)return It("录制时已锁定编配");if(Ie.slots.includes(i))Ie.slots=Ie.slots.filter(e=>e!==i);else{if(Ie.slots.length===3)return It("三条伴奏轨已满，请先取下已装入的卡匣");Ie.slots.push(i)}Ie.hover=-1,On()}function rg(i){if(Ie.recording)return It("请先结束录制");Fn.stop(),Ie.section=i+1,Ie.done=i,Ie.pos=0,Ut.press("Key_"+Ie.section),On()}async function js(i=!1){if(rn&&Wi(),!(Ie.recording&&!i)){Ut.press(i?"Record":"Play");try{if(Ie.playing&&(!i||Ie.recording)){let e=Ie.recording;Fn.stop(),e&&It("已取消本次录音")}else await Fn.play(i),i&&It("正在录制 16 拍，点击红色按键可取消")}catch(e){console.error(e),It("音频启动失败，请检查浏览器声音权限")}On()}}function og(){Ut.press("Loop"),Ie.loop=!Ie.loop,On()}function ag(i){Ie.volume=En(i,0,1),ro(),Lt()}function GM(i,e){if(i){if(i.startsWith("Cart_"))return Cd(+i.slice(5)-1);if(i.startsWith("Key_"))return rg(+i.slice(4)-1);if(i==="Play")return js();if(i==="Record")return js(!0);if(i==="Loop")return og();if(i==="Knob"&&(ag((Ie.volume+.09)%1.09),It("音量 "+Math.round(Ie.volume*100)+"%",850)),i==="Screen"&&e&&e.uv&&(Fn.seek((e.uv.x*961-141)/51),Lt(!1)),i==="Cover"){let t=Object.keys(Ad[1].options);Ie.cover=t[(t.indexOf(Ie.cover)+1)%t.length],On()}if(i==="Cards"){Ut.press(i);let t=ii.voices.findIndex((n,s)=>!Ie.slots.includes(s)&&s!==Ie.hover);Ie.slots.length===3?It("请先取下一张卡匣"):(Zs(t),It("预览「"+ii.voices[t].title+"」"))}i==="Tape"&&(Ut.press(i),us("jam"),Be("#pedals").scrollIntoView({block:"nearest"}),It("点选效果器，试听当前编配"))}}function Wi(){so?.close(),!rn&&Qt?.split!=null&&Qt.cancelCompare(),rn=!rn,Be("#v2").hidden=!rn,Be("#reference").textContent=rn?"返回 3D":"V2 原稿",rn&&(Be("#tip").hidden=!0)}function WM(){for(let[s,r]of ii.voices.entries()){let o=Ks(Be("#cards"),"",()=>Cd(s));o.className="voice",o.setAttribute("aria-label",r.title),o.style.setProperty("--tint",zM[s]),o.innerHTML="<i></i><b>"+r.title+"</b><span>"+r.instrument+"</span><em></em>",o.onpointerenter=()=>Zs(s),o.onpointerleave=()=>Zs(-1)}ii.presets.forEach((s,r)=>Ks(Be("#sections"),s,()=>rg(r))),["延迟","混响","压缩","失真"].forEach((s,r)=>Ks(Be("#pedals"),s,()=>{Ie.selectedFx=Ie.selectedFx.includes(r)?Ie.selectedFx.filter(o=>o!==r):Ie.selectedFx.concat(r),On()})),io(Be("#mix"),Ie,$t("volume","总音量",0,1)),Ad.forEach(s=>io(Be("#display"),Ie,s));let i,e=ls(Be("#light"),"光照预设"),t=document.createElement("div");t.className="presets lightSets",e.append(t);for(let[,s,r]of Pl)Ks(t,s,()=>Qt.setLight(r));for(let s of _t.lights){let r={exposure:"光源与曝光",shadow:"阴影与窗光",fill:"环境与轮廓"}[s.key];r&&(i=ls(Be("#light"),r)),io(i,_t.params,s)}so=jp({lights:_t,block:ls,control:io,btn:Ks,syncFields:ro,invalidate:Lt,changeTab:us});for(let s of _t.styles)s.key==="style"&&(i=ls(Be("#look"),"全局着色","实时合成场景色彩、深度轮廓与高光。")),s.key==="bloom"&&(i=ls(Be("#look"),"后期效果")),io(i,_t.params,s);for(let s of Qm)s.key==="lift"&&(i=ls(Be("#motion"),"卡匣与按压","在设备上悬停未装入的卡匣，或点下方按钮预演。")),s.key==="edge"&&(i=ls(Be("#motion"),"发光与节拍")),s.key==="needle"&&(i=ls(Be("#motion"),"表针与卷盘")),io(i,bi,s,r=>{Ie.glow=bi.glow,Lt()});let n=Ks(Be("#motion .block"),"预演插拔",()=>{if(Ie.recording||Ie.slots.length>=3)return It("请保留一个空轨并结束录制");let s=ii.voices.findIndex((r,o)=>!Ie.slots.includes(o));Zs(-1),setTimeout(()=>Zs(s),360)});n.className="wide",Ks(Be("#motion .block"),"试按录制键",()=>{Ut.press("Record"),Lt()}).className="wide",Be("#tempo").oninput=s=>{Ie.bpm=+s.target.value,Be("#speed").textContent=Ie.bpm+" BPM",Lt(!1)},Be("#play").onclick=()=>js(),Be("#rec").onclick=()=>js(!0),Be("#loop").onclick=og,Be("#seek").oninput=s=>{Fn.seek(+s.target.value),Lt(!1)},Be("#wav").onclick=()=>Fn.download(),Be("#reference").onclick=Be("#v2").onclick=Wi;for(let s of["click","input"])Be("main").addEventListener(s,r=>{rn&&it==="art"&&r.target.closest("#art,#da-library,#da-guidance,#da-compare")&&Wi()},!0);Be("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():Be("#frame").requestFullscreen(),Be("#sidebar").onclick=()=>{let s=Be("main").classList.toggle("collapsed");Be("#sidebar").textContent=s?"展开面板":"收起面板"},Gi("[data-tab]").forEach(s=>s.onclick=()=>{Be("main").classList.contains("collapsed")&&Be("#sidebar").click(),us(s.dataset.tab)}),Gi("[data-view]").forEach(s=>s.onclick=()=>{rn&&Wi(),ya(s.dataset.view)}),Be("#reset").onclick=()=>{if(it==="jam"&&(Fn.stop(),Object.assign(Ie,ii.initial(),{glow:bi.glow})),it==="material"){if(Object.keys(si.save()).length>0&&!confirm("还原全部物件的材质？已导出的方案仍可载入。"))return;si.reset()}if(it==="light"||it==="look")for(let s of _t[it==="light"?"lights":"styles"])_t.params[s.key]=Xl[s.key];it==="look"&&Object.assign(_t.params,ua),it==="motion"&&(Object.assign(bi,VM),Ie.glow=bi.glow),On(),It("已还原"+eg[it])}}function XM(){let i=null,e=-1,t=new Ls,n=new be,s=Be("#tip"),r=c=>{let l=Bt.getBoundingClientRect();n.set((c.clientX-l.left)/l.width*2-1,1-(c.clientY-l.top)/l.height*2),t.setFromCamera(n,Hi);let h=t.intersectObjects(Ut.meshes,!1);return it==="art"?Qt.targets.pick(h,c.altKey):h.find(u=>u.object.visible)},o={Record:"录制当前段",Play:"播放或暂停",Loop:"切换循环",Screen:"点选播放位置",Cover:"换明信片",Tape:"效果器",Cards:"预览卡匣",Knob:"上下拖动调音量"};function a(c,l){if(!l){s.hidden=!0;return}s.textContent=l,s.hidden=!1;let h=Be("#frame").getBoundingClientRect();s.style.left=En(c.clientX-h.left+15,5,h.width-s.offsetWidth-6)+"px",s.style.top=Math.max(4,c.clientY-h.top-40)+"px"}Bt.oncontextmenu=c=>c.preventDefault(),Bt.onpointerdown=c=>{if(rn)return;let l=r(c),h=l?.object.userData.control;i={x:c.clientX,y:c.clientY,p:{...gt},id:h,h:l,vol:Ie.volume,pan:c.button!==0||c.altKey&&it!=="art",exact:c.altKey,moved:!1},Bt.setPointerCapture(c.pointerId)},Bt.onpointermove=c=>{if(rn)return;if(i){let f=i,m=c.clientX-f.x,_=c.clientY-f.y;if(!f.moved&&Math.hypot(m,_)<4)return;if(f.moved=!0,s.hidden=!0,!f.pan&&it!=="material"&&it!=="art"&&f.id==="Knob"){ag(f.vol+(m-_)/190),a(c,"音量 "+Math.round(Ie.volume*100)+"%");return}if(f.pan){let g=gt.width/Bt.getBoundingClientRect().width,p=Wl(f.p.yaw);gt.x=En(f.p.x-g*(m*Math.cos(p)+_*Math.sin(p)),-9,9),gt.z=En(f.p.z-g*(_*Math.cos(p)-m*Math.sin(p)),-6,6)}else gt.yaw=En(f.p.yaw+m*.13,-70,70),gt.pitch=En(f.p.pitch+_*.15,0,70);Bt.style.cursor="grabbing",ql();return}let l=r(c)?.object,h=l?.userData.control||"",u=it==="art"||it==="material"||c.shiftKey,d=h.startsWith("Cart_")?+h.slice(5)-1:-1;Bt.style.cursor=u?"crosshair":h?"pointer":"grab",(it==="jam"||it==="motion"||it==="look")&&e!==d&&((d!==-1||e!==-1)&&Zs(d),e=d),it==="art"&&l?a(c,Qt.targets.label(l)):u&&l?a(c,l.userData.family+" · "+l.userData.part):a(c,d>=0?"":h.startsWith("Key_")?ii.presets[+h.slice(4)-1]:o[h])},Bt.onpointerleave=()=>{s.hidden=!0,!i&&e!==-1&&(e=-1,(it==="jam"||it==="motion"||it==="look")&&Zs(-1))},Bt.onpointercancel=()=>{i=null,s.hidden=!0},Bt.onpointerup=c=>{let l=i;if(i=null,s.hidden=!0,Bt.style.cursor="grab",!(!l||l.pan||l.moved||!l.h)){if(it==="art"){Qt.select(l.h.object,l.exact);return}it==="material"||c.shiftKey?(it!=="material"&&us("material"),Ed(l.h.object)):GM(l.id,l.h)}},Bt.ondblclick=c=>{let l=r(c);if(l&&it==="art"){Qt.focusCurrent();return}l&&l.object!==Ut.table&&(it==="material"||!l.object.userData.control)&&Yl(l.object)},Bt.addEventListener("wheel",c=>{c.preventDefault();let l=r(c),h=gt.width;gt.width=En(h*Math.exp(c.deltaY*.001),1.6,24),l&&(gt.x=En(gt.x+(l.point.x-gt.x)*(1-gt.width/h),-9,9),gt.z=En(gt.z+(l.point.z-gt.z)*(1-gt.width/h),-6,6)),ql()},{passive:!1}),window.addEventListener("keydown",c=>{if(!(An?.active||c.defaultPrevented)&&!(c.target.matches("input,select,textarea,button")||c.ctrlKey||c.metaKey)){if(c.code==="Space"&&(c.preventDefault(),js()),it==="art"){c.code==="KeyF"&&Qt.focusCurrent(),c.code==="Escape"&&(rn?Wi():ya("front"));return}c.code==="KeyR"&&js(!0),c.code==="Escape"&&(rn?Wi():ya("front")),c.code==="KeyF"&&it==="material"&&Yl(si.selected()),/^Digit[1-5]$/.test(c.code)&&Cd(+c.code.slice(5)-1)}})}function cg(i,e){let t=URL.createObjectURL(i),n=document.createElement("a");n.download=e,n.href=t,n.click(),setTimeout(()=>URL.revokeObjectURL(t),6e4)}function Hl(i,e,t){if(!(!e||typeof e!="object"))for(let n of t){let s=e[n.key];n.options?typeof s=="string"&&Object.hasOwn(n.options,s)&&(i[n.key]=s):n.type==="color"?typeof s=="string"&&/^#[\da-fA-F]{6}$/.test(s)&&(i[n.key]=s):Number.isFinite(s)&&(i[n.key]=En(s,n.min,n.max))}}function lg(){let{slots:i,hover:e,section:t,done:n,loop:s,volume:r,selectedFx:o,bpm:a,pos:c,cover:l,viz:h}=Ie,u={type:"coast-3d-1",icons:An.save(),pose:gt,settings:{..._t.params},fx:bi,materials:si.save(),session:{slots:i,hover:e,section:t,done:n,loop:s,volume:r,selectedFx:o,bpm:a,pos:c,cover:l,viz:h}};An.active&&u.icons?.transfer&&Object.assign(u.settings,{env:u.icons.rig.env,turn:u.icons.rig.turn}),cg(new Blob([JSON.stringify(u,null,2)],{type:"application/json"}),"海岸录音台-三维方案.json"),It("已导出材质、灯光、动效、编配和相机参数")}function qM(){Be("#save").onclick=lg,Be("#openBooth").onclick=()=>{if(Ie.recording)return It("请先结束录制");Ie.playing&&Fn.stop(),rn&&Wi(),Kt&&(Kt.visible=!1),On();let i=it==="art"||it==="material"?si.selected():null;it==="art"&&Qt.leave();try{An.open(i)}catch(e){it==="art"&&Qt.enter(),console.error(e),It("摄影棚加载失败 · "+e.message,8e3)}},Be("#load").onclick=()=>Be("#file").click(),Be("#file").onchange=async i=>{let e=i.target.files[0];if(e){try{if(e.size>90*1024*1024)throw Error();let t=JSON.parse(await e.text());if(t.type!=="coast-3d-1"||!t.session||!t.settings||!t.materials||!t.pose||!t.fx)throw Error();let n=(r,o)=>Array.isArray(r)?[...new Set(r.filter(a=>Number.isInteger(a)&&a>=0&&a<o))]:[],s=t.session;Fn.stop(),Object.assign(Ie,ii.initial(),{slots:n(s.slots,5).slice(0,3),selectedFx:n(s.selectedFx,4),loop:s.loop!==!1});for(let[r,o,a]of[["section",1,5],["done",0,5],["hover",-1,4],["bpm",65,156]])Number.isFinite(s[r])&&(Ie[r]=En(Math.round(s[r]),o,a));Hl(Ie,s,[...Ad,$t("volume","",0,1),$t("pos","",0,15.99)]),Hl(gt,t.pose,[$t("x","",-9,9),$t("z","",-6,6),$t("pitch","",0,70),$t("yaw","",-70,70),$t("width","",1.6,24)]),Object.assign(_t.params,ua),Hl(_t.params,t.settings,_t.lights.concat(_t.styles,_t.pixelFields)),_t.params.pixelSize=Math.round(_t.params.pixelSize),Hl(bi,t.fx,Qm),Ie.glow=bi.glow,An.restore(t.icons),Ut.setCover(),it==="art"&&Qt.leave(),si.load(t.materials),it==="art"&&Qt.enter(),ql(),On(),It("已载入三维方案")}catch{It("请选择此录音台导出的三维方案 JSON")}i.target.value=""}},Be("#export").onclick=()=>{rn&&Wi(),Kt&&(Kt.visible=!1),hg(1920,1080),Id(0,performance.now()/1e3,!0),Bt.toBlob(i=>{i&&(cg(i,"海岸录音台-3D-1920.png"),It("已导出 1920 × 1080 三维画面"))}),Gl(),(Qt.split!=null||_t.pixelSplit!=null)&&Lt()}}function hg(i,e){Bt.width===i&&Bt.height===e||(xa.setSize(i,e,!1),_t.resize(i,e),Lt())}function Gl(){hg(1920,1080)}function Id(i,e,t=!1){let n=t?null:Qt?.split,s=!1;if(n!=null&&n>0){let r={..._t.params},o=hs.environment;Kt&&(Kt.visible=!1),si.withStock(()=>{Object.assign(_t.params,Xl),hs.environment=tg;try{s=Ut.update(i,e,wd),_t.render(Hi,e,!0,[0,n])}finally{Ut.restore(),Object.assign(_t.params,r),hs.environment=o}})}s=Ut.update(n!=null&&n>0?0:i,e,wd)||s;try{n!==1&&_t.render(Hi,e,t||Sd||s||Ie.playing||n!=null,n!=null?[n,1]:null,t?null:_t.pixelSplit)}finally{Ut.restore()}Sd=s,Rd=s,Be("#seek").value=Ie.pos,Be("#beat").textContent=String(Math.floor(Ie.pos)+1).padStart(2,"0")+" / 16"}function ug(i){let e=Math.min(.1,(i-Md)/1e3);Kt&&Kt.visible&&i>ng&&(Kt.visible=!1,Lt(!1)),!An?.active&&!document.hidden&&(Rd||Ie.playing)&&i-Md>=14&&(Md=i,wd=Fn.tick(),Id(e,i/1e3)),requestAnimationFrame(ug)}async function YM(){xa=new Hr({canvas:Bt,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),xa.setSize(1920,1080,!1),_t=Zm({scene:hs,renderer:xa,change:Lt}),Xl={..._t.params},tg=hs.environment,Ut=await Ym(hs,Ie,bi,Td),Td("正在校准场景光照…"),Fn=Jm(Ie,i=>{i&&(Ie.done=Math.max(Ie.done,Ie.section),us("jam"),It("已录完第 "+Ie.section+" 段，可在编曲面板下载 WAV",4600)),On()}),si=lm({meshes:Ut.meshes,host:Be("#material"),focus:i=>An?.active?An.focus(i):Yl(i),select:i=>An?.active?An.select(i):Ed(i),change:()=>An?.active?An.changed():Lt()}),Qt=ym({device:Ut,mats:si,lights:_t,lightBase:Xl,choose:Ed,focus:Yl,applyView:ya,play:()=>js(Ie.recording),syncFields:ro,invalidate:Lt,toast:It}),An=Om({device:Ut,mats:si,lights:_t,scene:hs,renderer:xa,invalidate:Lt,saveFile:lg,leave:i=>{it==="art"&&Qt.enter(),On(),Lt(),It(i?"已应用摄影棚材质、造型与反射设置":"已取消，录音台保持入棚前设置")}}),ya("front"),Gl(),WM(),XM(),qM(),On(),location.hash==="#pixel"||!location.hash&&globalThis.coastOffline?(us("look"),so.choose("arcade")):location.hash!=="#jam"&&location.hash!=="#icons"&&us("art"),Be("#summary").textContent="海岸公路　/　"+Ut.meshes.length+" 件可编辑物件　·　WebGL 2",window.addEventListener("resize",Gl),new ResizeObserver(Gl).observe(Bt),Bt.addEventListener("webglcontextlost",i=>{i.preventDefault(),Fn.stop(),It("显卡连接已中断，请刷新页面重新载入。",45e3)}),window.addEventListener("hashchange",()=>{location.hash==="#pixel"&&!An.active&&(us("look"),so.choose("arcade"))}),Id(.016,performance.now()/1e3,!0),Be("#loader").hidden=!0,location.hash==="#icons"&&Be("#openBooth").click(),document.addEventListener("visibilitychange",()=>{document.hidden||Lt()}),requestAnimationFrame(ug)}YM().catch(i=>{console.error(i),Td("三维加载失败 · "+i.message+"　请用启用硬件加速的 Chrome 或 Edge 打开完整文件夹。")});})();
