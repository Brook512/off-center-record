/*! Three.js r180 • MIT • see ../viewer/THREE-LICENSE.txt */
(()=>{var ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xf=0,Uh=1,yf=2;var Ds=1,vf=2,mi=3,Jn=0,kt=1,Mn=2,ki=0,_s=1,Ls=2,Nh=3,Oh=4,bf=5,Ji=100,Mf=101,Sf=102,wf=103,Tf=104,Ef=200,Af=201,Rf=202,Cf=203,qa=204,Ya=205,If=206,Pf=207,Df=208,Lf=209,Uf=210,Nf=211,Of=212,Ff=213,Bf=214,gc=0,_c=1,xc=2,xs=3,yc=4,vc=5,bc=6,Mc=7,Sc=0,kf=1,zf=2,ni=0,Vf=1,Hf=2,Gf=3,Wf=4,Xf=5,qf=6,wc=7,yh="attached",Yf="detached",Fh=300,Us=301,Ns=302,Tc=303,Ec=304,Ko=306,cn=1e3,Vn=1001,dr=1002,Jt=1003,Ac=1004;var Os=1005;var Mt=1006,Ir=1007;var Sn=1008;var Pn=1009,Bh=1010,kh=1011,Pr=1012,Rc=1013,is=1014,hn=1015,Dn=1016,Cc=1017,Ic=1018,Dr=1020,zh=35902,Vh=35899,Hh=1021,Gh=1022,nn=1023,fr=1026,Lr=1027,Ur=1028,Pc=1029,Wh=1030,Dc=1031;var Lc=1033,Zo=33776,jo=33777,Jo=33778,$o=33779,Uc=35840,Nc=35841,Oc=35842,Fc=35843,Bc=36196,kc=37492,zc=37496,Vc=37808,Hc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Kc=37815,Zc=37816,jc=37817,Jc=37818,$c=37819,Qc=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,ol=36285,al=36286;var ys=2300,vs=2301,Xa=2302,vh=2400,bh=2401,Mh=2402,Kf=2500;var Xh=0,Qo=1,Nr=2,Zf=3200,jf=3201;var ea=0,Jf=1,zi="",ut="srgb",Ct="srgb-linear",po="linear",dt="srgb";var gs=7680;var Sh=519,$f=512,Qf=513,ep=514,qh=515,tp=516,np=517,ip=518,sp=519,Ka=35044,Yh=35048;var Kh="300 es",jn=2e3,mo=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,hr=Math.PI/180,bs=180/Math.PI;function Hn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function lg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hg(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function ug(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function dg(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function fg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gg(i,e){return i+Math.random()*(e-i)}function _g(i){return i*(.5-Math.random())}function xg(i){i!==void 0&&(Cd=i);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(i){return i*hr}function vg(i){return i*bs}function bg(i){return(i&i-1)===0&&i!==0}function Mg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lt={DEG2RAD:hr,RAD2DEG:bs,generateUUID:Hn,clamp:Qe,euclideanModulo:Zh,mapLinear:lg,inverseLerp:hg,lerp:ho,damp:ug,pingpong:dg,smoothstep:fg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:_g,seededRandom:xg,degToRad:yg,radToDeg:vg,isPowerOfTwo:bg,ceilPowerOfTwo:Mg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:wg,normalize:ht,denormalize:Zn},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),R=Math.atan2(C,p*S);g=Math.sin(g*R)/C,a=Math.sin(a*R)/C}let x=a*S;if(c=c*g+d*x,l=l*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new N,Id=new $t,et=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],v=s[4],x=s[7],C=s[2],R=s[5],L=s[8];return r[0]=o*_+a*S+c*C,r[3]=o*g+a*v+c*R,r[6]=o*p+a*x+c*L,r[1]=l*_+h*S+u*C,r[4]=l*g+h*v+u*R,r[7]=l*p+h*x+u*L,r[2]=d*_+f*S+m*C,r[5]=d*g+f*v+m*R,r[8]=d*p+f*x+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new et;function jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rp(){let i=pr("canvas");return i.style.display="block",i}var Pd={};function mr(i){i in Pd||(Pd[i]=!0,console.warn(i))}function op(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let i={enabled:!0,workingColorSpace:Ct,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ct]:{primaries:e,whitePoint:n,transfer:po,toXYZ:Dd,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Dd,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),i}var st=Tg();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=pr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ag=0,Xl=new N,Ft=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Mt,o=Sn,a=nn,c=Pn,l=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Hn(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Fh;Ft.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(f+1)/2,C=(p+1)/2,R=(h+d)/4,L=(u+_)/4,D=(m+g)/4;return v>x&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=R/n,r=L/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=D/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),ga.subVectors(this.max,to),Js.subVectors(e.a,to),$s.subVectors(e.b,to),Qs.subVectors(e.c,to),Xi.subVectors($s,Js),qi.subVectors(Qs,$s),ds.subVectors(Js,Qs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ds.y,ds.x,0];return!ql(t,Js,$s,Qs,ga)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,Js,$s,Qs,ga))?!1:(_a.crossVectors(Xi,qi),t=[_a.x,_a.y,_a.z],ql(t,Js,$s,Qs,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new N,new N,new N,new N,new N,new N,new N,new N],qn=new N,ma=new Bt,Js=new N,$s=new N,Qs=new N,Xi=new N,qi=new N,ds=new N,to=new N,ga=new N,_a=new N,fs=new N;function ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Rg=new Bt,no=new N,Yl=new N,vn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Yl)),this.expandByPoint(no.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new N,Kl=new N,xa=new N,Yi=new N,Zl=new N,ya=new N,jl=new N,li=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kl.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=Yi.dot(this.direction),c=-Yi.dot(xa),l=Yi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(xa,d),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){Zl.subVectors(t,e),ya.subVectors(n,e),jl.crossVectors(Zl,ya);let o=this.direction.dot(jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let c=a*this.direction.dot(ya.crossVectors(Yi,ya));if(c<0)return null;let l=a*this.direction.dot(Zl.cross(Yi));if(l<0||c+l>o)return null;let h=-a*Yi.dot(jl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ig)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ki.crossVectors(n,Rn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ki.crossVectors(n,Rn)),Ki.normalize(),va.crossVectors(Rn,Ki),s[0]=Ki.x,s[4]=va.x,s[8]=Rn.x,s[1]=Ki.y,s[5]=va.y,s[9]=Rn.y,s[2]=Ki.z,s[6]=va.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],v=n[7],x=n[11],C=n[15],R=s[0],L=s[4],D=s[8],M=s[12],b=s[1],A=s[5],k=s[9],q=s[13],K=s[2],X=s[6],H=s[10],V=s[14],Y=s[3],re=s[7],ue=s[11],xe=s[15];return r[0]=o*R+a*b+c*K+l*Y,r[4]=o*L+a*A+c*X+l*re,r[8]=o*D+a*k+c*H+l*ue,r[12]=o*M+a*q+c*V+l*xe,r[1]=h*R+u*b+d*K+f*Y,r[5]=h*L+u*A+d*X+f*re,r[9]=h*D+u*k+d*H+f*ue,r[13]=h*M+u*q+d*V+f*xe,r[2]=m*R+_*b+g*K+p*Y,r[6]=m*L+_*A+g*X+p*re,r[10]=m*D+_*k+g*H+p*ue,r[14]=m*M+_*q+g*V+p*xe,r[3]=S*R+v*b+x*K+C*Y,r[7]=S*L+v*A+x*X+C*re,r[11]=S*D+v*k+x*H+C*ue,r[15]=S*M+v*q+x*V+C*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],S=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,x=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,C=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,R=t*S+n*v+s*x+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=S*L,e[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*L,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*L,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*L,e[4]=v*L,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*L,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*L,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*L,e[8]=x*L,e[9]=(m*u*r-h*_*r-m*n*f+t*_*f+h*n*p-t*u*p)*L,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*L,e[12]=C*L,e[13]=(h*_*s-m*u*s+m*n*d-t*_*d-h*n*g+t*u*g)*L,e[14]=(m*a*s-o*_*s-m*n*c+t*_*c+o*n*g-t*a*g)*L,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,S=c*l,v=c*h,x=c*u,C=n.x,R=n.y,L=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+x)*C,s[2]=(m-v)*C,s[3]=0,s[4]=(f-x)*R,s[5]=(1-(d+p))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(m+v)*L,s[9]=(g-S)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);let l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===jn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===mo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===jn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===mo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new N,Yn=new Ze,Cg=new N(0,0,0),Ig=new N(1,1,1),Ki=new N,va=new N,Rn=new N,Ud=new Ze,Nd=new $t,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Od=new N,tr=new $t,Ti=new Ze,ba=new N,io=new N,Dg=new N,Lg=new $t,Fd=new N(1,0,0),Bd=new N(0,1,0),kd=new N(0,0,1),zd={type:"added"},Ug={type:"removed"},nr={type:"childadded",child:null},Jl={type:"childremoved",child:null},vt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Gn,n=new $t,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new et}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Bd,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Bd,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(io,ba,this.up):Ti.lookAt(ba,io,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ti),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new N(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new N,Ei=new N,$l=new N,Ai=new N,ir=new N,sr=new N,Vd=new N,Ql=new N,eh=new N,th=new N,nh=new at,ih=new at,sh=new at,Ci=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Ei.subVectors(n,t),$l.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(Ei),c=Kn.dot($l),l=Ei.dot(Ei),h=Ei.dot($l),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Ei.subVectors(e,t),Kn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Ql.subVectors(e,n);let c=ir.dot(Ql),l=sr.dot(Ql);if(c<=0&&l<=0)return t.copy(n);eh.subVectors(e,s);let h=ir.dot(eh),u=sr.dot(eh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ir,o);th.subVectors(e,r);let f=ir.dot(th),m=sr.dot(th);if(m>=0&&f<=m)return t.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(sr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Vd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Vd,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Zh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return st.workingToColorSpace(on.copy(this),e),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=ut){st.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Ma);let n=ho(Zi.h,Ma.h,t),s=ho(Zi.s,Ma.s,t),r=ho(Zi.l,Ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new We;We.NAMES=ap;var Ng=0,ln=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=_s,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ii=Og();function Og(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fg(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qe(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function Bg(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var $i=class{static toHalfFloat(e){return Fg(e)}static fromHalfFloat(e){return Bg(e)}},Dt=new N,Sa=new Me,kg=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ka&&(e.usage=this.usage),e}};var _o=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=0,kn=new Ze,oh=new vt,rr=new N,Cn=new Bt,so=new Bt,qt=new N,It=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?xo:_o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Cn.min,so.min),Cn.expandByPoint(qt),qt.addVectors(Cn.max,so.max),Cn.expandByPoint(qt)):(Cn.expandByPoint(so.min),Cn.expandByPoint(so.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(e,l),qt.add(rr)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new N,c[D]=new N;let l=new N,h=new N,u=new N,d=new Me,f=new Me,m=new Me,_=new N,g=new N;function p(D,M,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[D].add(_),a[M].add(_),a[b].add(_),c[D].add(g),c[M].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,M=S.length;D<M;++D){let b=S[D],A=b.start,k=b.count;for(let q=A,K=A+k;q<K;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let v=new N,x=new N,C=new N,R=new N;function L(D){C.fromBufferAttribute(s,D),R.copy(C);let M=a[D];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),x.crossVectors(R,M);let A=x.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,A)}for(let D=0,M=S.length;D<M;++D){let b=S[D],A=b.start,k=b.count;for(let q=A,K=A+k;q<K;q+=3)L(e.getX(q+0)),L(e.getX(q+1)),L(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new Ze,ps=new li,wa=new vn,Gd=new N,Ta=new N,Ea=new N,Aa=new N,ah=new N,Ra=new N,Wd=new N,Ca=new N,Je=class extends vt{constructor(e=new It,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ah.fromBufferAttribute(u,e),o?Ra.addScaledVector(ah,h):Ra.addScaledVector(ah.sub(t),h))}t.add(Ra)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(wa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(wa,Gd)===null||ps.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Hd.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=S,C=v;x<C;x+=3){let R=a.getX(x),L=a.getX(x+1),D=a.getX(x+2);s=Ia(this,p,e,n,l,h,u,R,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let S=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);s=Ia(this,o,e,n,l,h,u,S,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=S,C=v;x<C;x+=3){let R=x,L=x+1,D=x+2;s=Ia(this,p,e,n,l,h,u,R,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let S=g,v=g+1,x=g+2;s=Ia(this,o,e,n,l,h,u,S,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Vg(i,e,t,n,s,r,o,a){let c;if(e.side===kt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Jn,a),c===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ca);return l<t.near||l>t.far?null:{distance:l,point:Ca.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ta),i.getVertexPosition(c,Ea),i.getVertexPosition(l,Aa);let h=Vg(i,e,t,n,Ta,Ea,Aa,Wd);if(h){let u=new N;Ci.getBarycoord(Wd,Ta,Ea,Aa,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,c,l,u,new Me)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};Ci.getNormal(Ta,Ea,Aa,d.normal),h.face=d,h.barycoord=u}return h}var hi=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function m(_,g,p,S,v,x,C,R,L,D,M){let b=x/L,A=C/D,k=x/2,q=C/2,K=R/2,X=L+1,H=D+1,V=0,Y=0,re=new N;for(let ue=0;ue<H;ue++){let xe=ue*A-q;for(let Ce=0;Ce<X;Ce++){let Le=Ce*b-k;re[_]=Le*S,re[g]=xe*v,re[p]=K,l.push(re.x,re.y,re.z),re[_]=0,re[g]=0,re[p]=R>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ce/L),u.push(1-ue/D),V+=1}}for(let ue=0;ue<D;ue++)for(let xe=0;xe<L;xe++){let Ce=d+xe+X*ue,Le=d+xe+X*(ue+1),Xe=d+(xe+1)+X*(ue+1),Ue=d+(xe+1)+X*ue;c.push(Ce,Le,Ue),c.push(Le,Xe,Ue),Y+=6}a.addGroup(f,Y,M),f+=Y,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Hg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var cp={clone:Fs,merge:un},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yo=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new N,Xd=new Me,qd=new Me,Yt=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,$a=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new Yt(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new Yt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Yt(or,ar,e,t);a.layers=this.layers,this.add(a);let c=new Yt(or,ar,e,t);c.layers=this.layers,this.add(c);let l=new Yt(or,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vo=class extends Ft{constructor(e=[],t=Us,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:ki});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Mt),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},an=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var $n=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new N,vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Yd=new N,Kd=new at,Zd=new at,qg=new N,jd=new Ze,Pa=new N,ch=new vn,Jd=new Ze,lh=new li,bo=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(s),e.ray.intersectsSphere(ch)!==!1&&(Jd.copy(s).invert(),lh.copy(e.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Kd.fromBufferAttribute(s.attributes.skinIndex,e),Zd.fromBufferAttribute(s.attributes.skinWeight,e),Yd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Zd.getComponent(r);if(o!==0){let a=Kd.getComponent(r);jd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qg.copy(Yd).applyMatrix4(jd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},br=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends Ft{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Jt,h=Jt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$d=new Ze,Yg=new Ze,Mo=class i{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yg;$d.multiplyMatrices(a,t[r]),$d.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,nn,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new br),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Qi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Ze,Qd=new Ze,Da=[],ef=new Bt,Kg=new Ze,ro=new Je,oo=new vn,Ms=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),ef.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),oo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Qd.multiplyMatrices(n,cr),ro.matrixWorld=Qd,ro.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let c=Da[o];c.instanceId=r,c.object=this,t.push(c)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Ur,hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hh=new N,Zg=new N,jg=new et,zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hh.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jg.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new vn,Jg=new Me(.5,.5),La=new N,Mr=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],S=r[12],v=r[13],x=r[14],C=r[15];if(s[0].setComponents(l-o,f-h,p-m,C-S).normalize(),s[1].setComponents(l+o,f+h,p+m,C+S).normalize(),s[2].setComponents(l+a,f+u,p+_,C+v).normalize(),s[3].setComponents(l-a,f-u,p-_,C-v).normalize(),n)s[4].setComponents(c,d,g,x).normalize(),s[5].setComponents(l-c,f-d,p-g,C-x).normalize();else if(s[4].setComponents(l-c,f-d,p-g,C-x).normalize(),t===jn)s[5].setComponents(l+c,f+d,p+g,C+x).normalize();else if(t===mo)s[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=Jg.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var es=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new N,tc=new N,tf=new Ze,ao=new li,Ua=new vn,uh=new N,nf=new N,Ss=class extends vt{constructor(e=new It,t=new es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ec.fromBufferAttribute(t,s-1),tc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;tf.copy(s).invert(),ao.copy(e.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=h.getX(_),S=h.getX(_+1),v=Na(this,e,ao,c,p,S,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=Na(this,e,ao,c,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=Na(this,e,ao,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Na(this,e,ao,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ec.fromBufferAttribute(a,s),tc.fromBufferAttribute(a,r),t.distanceSqToSegment(ec,tc,uh,nf)>n)return;uh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uh);if(!(l<e.near||l>e.far))return{distance:l,point:nf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sf=new N,rf=new N,ws=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sf.fromBufferAttribute(t,s),rf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sf.distanceTo(rf);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},So=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sr=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new Ze,wh=new li,Oa=new vn,Fa=new N,wo=class extends vt{constructor(e=new It,t=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;of.copy(s).invert(),wh.copy(e.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=l.getX(m);Fa.fromBufferAttribute(u,g),af(Fa,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Fa.fromBufferAttribute(u,m),af(Fa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function af(i,e,t,n,s,r,o){let a=wh.distanceSqToPoint(i);if(a<t){let c=new N;wh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ts=class extends Ft{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class extends Ft{constructor(e,t,n=is,s,r,o,a=Jt,c=Jt,l,h=fr,u=1){if(h!==fr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},To=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ba=new N,ka=new N,dh=new N,za=new Ci,Eo=class extends It{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(hr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:g,c:p}=za;if(_.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),za.getNormal(dh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let v=(S+1)%3,x=u[S],C=u[v],R=za[h[S]],L=za[h[v]],D=`${x}_${C}`,M=`${C}_${x}`;M in d&&d[M]?(dh.dot(d[M].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(L.x,L.y,L.z)),d[M]=null):D in d||(d[D]={index0:l[S],index1:l[v],normal:dh.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:g}=d[m];Ba.fromBufferAttribute(a,_),ka.fromBufferAttribute(a,g),f.push(Ba.x,Ba.y,Ba.z),f.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new ct(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Ze;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Va=new N,fh=new $h,ph=new $h,mh=new $h,Tr=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),l=Va);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),fh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),ph.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),mh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ph.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),mh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(fh.calc(c),ph.calc(c),mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function $g(i,e){let t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function e0(i,e){return i*i*e}function uo(i,e,t,n){return $g(i,e)+Qg(i,t)+e0(i,n)}function t0(i,e){let t=1-i;return t*t*t*e}function n0(i,e){let t=1-i;return 3*t*t*i*e}function i0(i,e){return 3*(1-i)*i*i*e}function s0(i,e){return i*i*i*e}function fo(i,e,t,n,s){return t0(i,e)+n0(i,t)+i0(i,n)+s0(i,s)}var Ao=class extends In{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends In{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y),fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends In{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends In{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends In{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends In{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y),uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(cf(a,c.x,l.x,h.x,u.x),cf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:Tr,CubicBezierCurve:Ao,CubicBezierCurve3:ic,EllipseCurve:wr,LineCurve:Ro,LineCurve3:sc,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Io,SplineCurve:Po}),oc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this}},Do=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Co(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ao(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new wr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Do{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Do().fromJSON(s))}return this}};function r0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=h0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lo(r,o,t,a,c,l,0),o}function lp(i,e,t,n,s){let r;if(s===b0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=lf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lf(o/n|0,i[o],i[o+1],r);return r&&Er(r,r.next)&&(No(r),r=r.next),r}function Es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Er(t,t.next)||Tt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&m0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?a0(i,n,s,r):o0(i)){e.push(c.i,i.i,l.i),No(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=c0(Es(i),e),Lo(i,e,t,n,s,r,2)):o===2&&l0(i,e,t,n,s,r):Lo(Es(i),e,t,n,s,r,1);break}}}function o0(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&lo(s,a,r,c,o,l,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function a0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),p=Th(f,m,e,t,n),S=Th(_,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&lo(a,h,c,u,l,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&lo(a,h,c,u,l,d,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&lo(a,h,c,u,l,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&lo(a,h,c,u,l,d,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function c0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Er(n,s)&&up(n,t,t.next,s)&&Uo(n,s)&&Uo(s,n)&&(e.push(n.i,t.i,s.i),No(t),No(t.next),t=i=s),t=t.next}while(t!==i);return Es(t)}function l0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x0(o,a)){let c=dp(o,a);o=Es(o,o.next),c=Es(c,c.next),Lo(o,e,t,n,s,r,0),Lo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function h0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=lp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_0(l))}s.sort(u0);for(let r=0;r<s.length;r++)t=d0(s[r],t);return t}function u0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function d0(i,e){let t=f0(i,e);if(!t)return e;let n=dp(t,i);return Es(n,n.next),Es(t,t.next)}function f0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Er(i,t))return t;do{if(Er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&hp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Uo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&p0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function p0(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function m0(i,e,t,n){let s=i;do s.z===0&&(s.z=Th(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g0(s)}function g0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Th(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&hp(i,e,t,n,s,r,o,a)}function x0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y0(i,e)&&(Uo(i,e)&&Uo(e,i)&&v0(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Er(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Er(i,e){return i.x===e.x&&i.y===e.y}function up(i,e,t,n){let s=Ga(Tt(i,e,t)),r=Ga(Tt(i,e,n)),o=Ga(Tt(t,n,i)),a=Ga(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ha(i,t,e)||r===0&&Ha(i,n,e)||o===0&&Ha(t,i,n)||a===0&&Ha(t,e,n))}function Ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function y0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&up(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uo(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function v0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dp(i,e){let t=Eh(i.i,i.x,i.y),n=Eh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lf(i,e,t,n){let s=Eh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ah=class{static triangulate(e,t,n=2){return r0(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hf(e),uf(n,e);let o=e.length;t.forEach(hf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,uf(n,t[c]);let a=Ah.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oo=class i extends It{constructor(e=new Li([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:M0,v,x=!1,C,R,L,D;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,C=p.computeFrenetFrames(h,!1),R=new N,L=new N,D=new N),d||(g=0,f=0,m=0,_=0);let M=a.extractPoints(l),b=M.shape,A=M.holes;if(!oi.isClockWise(b)){b=b.reverse();for(let j=0,Z=A.length;j<Z;j++){let B=A[j];oi.isClockWise(B)&&(A[j]=B.reverse())}}function q(j){let B=10000000000000001e-36,U=j[0];for(let I=1;I<=j.length;I++){let O=I%j.length,$=j[O],me=$.x-U.x,Te=$.y-U.y,w=me*me+Te*Te,y=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(U.x),Math.abs(U.y)),G=B*y*y;if(w<=G){j.splice(O,1),I--;continue}U=$}}q(b),A.forEach(q);let K=A.length,X=b;for(let j=0;j<K;j++){let Z=A[j];b=b.concat(Z)}function H(j,Z,B){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Z,B)}let V=b.length;function Y(j,Z,B){let U,I,O,$=j.x-Z.x,me=j.y-Z.y,Te=B.x-j.x,w=B.y-j.y,y=$*$+me*me,G=$*w-me*Te;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(y),se=Math.sqrt(Te*Te+w*w),ie=Z.x-me/Q,Ee=Z.y+$/Q,P=B.x-w/se,oe=B.y+Te/se,ae=((P-ie)*w-(oe-Ee)*Te)/($*w-me*Te);U=ie+$*ae-j.x,I=Ee+me*ae-j.y;let te=U*U+I*I;if(te<=2)return new Me(U,I);O=Math.sqrt(te/2)}else{let Q=!1;$>Number.EPSILON?Te>Number.EPSILON&&(Q=!0):$<-Number.EPSILON?Te<-Number.EPSILON&&(Q=!0):Math.sign(me)===Math.sign(w)&&(Q=!0),Q?(U=-me,I=$,O=Math.sqrt(y)):(U=$,I=me,O=Math.sqrt(y/2))}return new Me(U/O,I/O)}let re=[];for(let j=0,Z=X.length,B=Z-1,U=j+1;j<Z;j++,B++,U++)B===Z&&(B=0),U===Z&&(U=0),re[j]=Y(X[j],X[B],X[U]);let ue=[],xe,Ce=re.concat();for(let j=0,Z=K;j<Z;j++){let B=A[j];xe=[];for(let U=0,I=B.length,O=I-1,$=U+1;U<I;U++,O++,$++)O===I&&(O=0),$===I&&($=0),xe[U]=Y(B[U],B[O],B[$]);ue.push(xe),Ce=Ce.concat(xe)}let Le;if(g===0)Le=oi.triangulateShape(X,A);else{let j=[],Z=[];for(let B=0;B<g;B++){let U=B/g,I=f*Math.cos(U*Math.PI/2),O=m*Math.sin(U*Math.PI/2)+_;for(let $=0,me=X.length;$<me;$++){let Te=H(X[$],re[$],O);ee(Te.x,Te.y,-I),U===0&&j.push(Te)}for(let $=0,me=K;$<me;$++){let Te=A[$];xe=ue[$];let w=[];for(let y=0,G=Te.length;y<G;y++){let Q=H(Te[y],xe[y],O);ee(Q.x,Q.y,-I),U===0&&w.push(Q)}U===0&&Z.push(w)}}Le=oi.triangulateShape(j,Z)}let Xe=Le.length,Ue=m+_;for(let j=0;j<V;j++){let Z=d?H(b[j],Ce[j],Ue):b[j];x?(L.copy(C.normals[0]).multiplyScalar(Z.x),R.copy(C.binormals[0]).multiplyScalar(Z.y),D.copy(v[0]).add(L).add(R),ee(D.x,D.y,D.z)):ee(Z.x,Z.y,0)}for(let j=1;j<=h;j++)for(let Z=0;Z<V;Z++){let B=d?H(b[Z],Ce[Z],Ue):b[Z];x?(L.copy(C.normals[j]).multiplyScalar(B.x),R.copy(C.binormals[j]).multiplyScalar(B.y),D.copy(v[j]).add(L).add(R),ee(D.x,D.y,D.z)):ee(B.x,B.y,u/h*j)}for(let j=g-1;j>=0;j--){let Z=j/g,B=f*Math.cos(Z*Math.PI/2),U=m*Math.sin(Z*Math.PI/2)+_;for(let I=0,O=X.length;I<O;I++){let $=H(X[I],re[I],U);ee($.x,$.y,u+B)}for(let I=0,O=A.length;I<O;I++){let $=A[I];xe=ue[I];for(let me=0,Te=$.length;me<Te;me++){let w=H($[me],xe[me],U);x?ee(w.x,w.y+v[h-1].y,v[h-1].x+B):ee(w.x,w.y,u+B)}}}ce(),le();function ce(){let j=s.length/3;if(d){let Z=0,B=V*Z;for(let U=0;U<Xe;U++){let I=Le[U];F(I[2]+B,I[1]+B,I[0]+B)}Z=h+g*2,B=V*Z;for(let U=0;U<Xe;U++){let I=Le[U];F(I[0]+B,I[1]+B,I[2]+B)}}else{for(let Z=0;Z<Xe;Z++){let B=Le[Z];F(B[2],B[1],B[0])}for(let Z=0;Z<Xe;Z++){let B=Le[Z];F(B[0]+V*h,B[1]+V*h,B[2]+V*h)}}n.addGroup(j,s.length/3-j,0)}function le(){let j=s.length/3,Z=0;be(X,Z),Z+=X.length;for(let B=0,U=A.length;B<U;B++){let I=A[B];be(I,Z),Z+=I.length}n.addGroup(j,s.length/3-j,1)}function be(j,Z){let B=j.length;for(;--B>=0;){let U=B,I=B-1;I<0&&(I=j.length-1);for(let O=0,$=h+g*2;O<$;O++){let me=V*O,Te=V*(O+1),w=Z+U+me,y=Z+I+me,G=Z+I+Te,Q=Z+U+Te;W(w,y,G,Q)}}}function ee(j,Z,B){c.push(j),c.push(Z),c.push(B)}function F(j,Z,B){ye(j),ye(Z),ye(B);let U=s.length/3,I=S.generateTopUV(n,s,U-3,U-2,U-1);E(I[0]),E(I[1]),E(I[2])}function W(j,Z,B,U){ye(j),ye(Z),ye(U),ye(Z),ye(B),ye(U);let I=s.length/3,O=S.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);E(O[0]),E(O[1]),E(O[3]),E(O[1]),E(O[2]),E(O[3])}function ye(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function E(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return S0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,e.options)}},M0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(d,1-m),new Me(_,1-p)]:[new Me(a,1-c),new Me(h,1-u),new Me(f,1-m),new Me(g,1-p)]}};function S0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qn=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let S=p*d-o;for(let v=0;v<l;v++){let x=v*u-r;m.push(x,-S,0),_.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let v=S+l*p,x=S+l*(p+1),C=S+1+l*(p+1),R=S+1+l*p;f.push(v,x,R),f.push(x,C,R)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ar=class i extends It{constructor(e=new Li([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let S=m[g];oi.isClockWise(S)===!0&&(m[g]=S.reverse())}let _=oi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let S=m[g];f=f.concat(S)}for(let g=0,p=f.length;g<p;g++){let S=f[g];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,p=_.length;g<p;g++){let S=_[g],v=S[0]+u,x=S[1]+u,C=S[2]+u;n.push(v,x,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return w0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function w0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Rr=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let S=[],v=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let R=C/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+x,1-v),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=h[p][S+1],x=h[p][S],C=h[p+1][S],R=h[p+1][S+1];(p!==0||o>0)&&f.push(v,x,R),(p!==n-1||c<Math.PI)&&f.push(x,C,R)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fo=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;o.push(_,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Bo=class i extends It{constructor(e=new Io(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Me,h=new N,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function _(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),S(),p()}function g(v){h=e.getPointAt(v/t,h);let x=o.normals[v],C=o.binormals[v];for(let R=0;R<=s;R++){let L=R/s*Math.PI*2,D=Math.sin(L),M=-Math.cos(L);c.x=M*x.x+D*C.x,c.y=M*x.y+D*C.y,c.z=M*x.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let C=(s+1)*(v-1)+(x-1),R=(s+1)*v+(x-1),L=(s+1)*v+x,D=(s+1)*(v-1)+x;m.push(C,R,D),m.push(R,L,D)}}function S(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)l.x=v/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var tn=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kt=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ko=class extends ln{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},zo=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ac=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function T0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function E0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function fp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bh:r=e,a=2*t-n;break;case Mh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bh:o=e,c=2*n-t;break;case Mh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+S*o[l+C]+v*o[c+C]+x*o[u+C];return r}},hc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},uc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&T0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=vs;var Ni=class extends bn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ys;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Vo.prototype.ValueTypeName="color";var di=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};di.prototype.ValueTypeName="number";var dc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)$t.slerpFlat(r,0,o,l-a,o,l,c);return r}},fi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends bn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ys;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};pi.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,n=[],s=Kf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(R0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=E0(c);c=df(c,1,h),l=df(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new di(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,_){if(f.length!==0){let g=[],p=[];fp(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(let _ in f){let g=[],p=[];for(let S=0;S!==d[m].morphTargets.length;++S){let v=d[m];g.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new di(".morphTargetInfluence["+_+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(pi,f+".position",d,"pos",s),n(fi,f+".quaternion",d,"rot",s),n(pi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function A0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Vo;case"quaternion":return fi;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function R0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=A0(i.type);if(i.times===void 0){let t=[],n=[];fp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pp=new fc,ei=class{constructor(e){this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Rh=class extends Error{constructor(e,t){super(e),this.response=t}},As=class extends ei{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){S();function S(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let R=0,L=h.length;R<L;R++){let D=h[R];D.onProgress&&D.onProgress(C)}p.enqueue(x),S()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Rh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ai.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lr=new WeakMap,pc=class extends ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=pr("img");function c(){h(),t&&t(this);let u=lr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ai.remove(`image:${e}`);let d=lr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Go=class extends ei{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new ui,a=new As(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Vn,o.wrapT=l.wrapT!==void 0?l.wrapT:Vn,o.magFilter=l.magFilter!==void 0?l.magFilter:Mt,o.minFilter=l.minFilter!==void 0?l.minFilter:Mt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Sn),l.mipmapCount===1&&(o.minFilter=Mt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},Rs=class extends ei{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,o=new pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cs=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Is=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gh=new Ze,ff=new N,pf=new N,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=class extends Wo{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xo=class extends Cs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new Ze,co=new N,_h=new N,Ih=class extends Wo{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),co.setFromMatrixPosition(e.matrixWorld),n.position.copy(co),_h.copy(n.position),_h.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_h),n.updateMatrixWorld(),s.makeTranslation(-co.x,-co.y,-co.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf,n.coordinateSystem,n.reversedDepth)}},Fi=class extends Cs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_n=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ph=class extends Wo{constructor(){super(new _n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xh=new WeakMap,qo=class extends ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(xh.has(o)===!0)s&&s(xh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),xh.set(c,l),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qh="\\[\\]\\.:\\/",C0=new RegExp("["+Qh+"]","g"),eu="[^"+Qh+"]",I0="[^"+Qh.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",eu),D0=/(WCOD+)?/.source.replace("WCOD",I0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),N0=new RegExp("^"+P0+D0+L0+U0+"$"),O0=["material","materials","bones","map"],Dh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(C0,"")}static parseTrackName(e){let t=N0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Dh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UM=new Float32Array(1);var gf=new Ze,Ps=class{constructor(e,t,n=0,s=1/0){this.ray=new li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,n=[]){return Lh(e,this,n,t),n.sort(_f),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lh(e[s],this,n,t);return n.sort(_f),n}};function _f(i,e){return i.distance-e.distance}function Lh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lh(r[o],e,t,!0)}}var Cr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yo=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function tu(i,e,t,n){let s=F0(n);switch(t){case Hh:return i*e;case Ur:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case Wh:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case nn:return i*e*4/s.components*s.byteLength;case Lc:return i*e*4/s.components*s.byteLength;case Zo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Fc:return Math.max(i,16)*Math.max(e,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case Bc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F0(i){switch(i){case Pn:case Bh:return{byteLength:1,components:1};case Pr:case kh:case Dn:return{byteLength:2,components:1};case Cc:case Ic:return{byteLength:2,components:4};case is:case Rc:case hn:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function k0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,h_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u_=`vec3 transformedNormal = objectNormal;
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
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A_=`#ifdef USE_GRADIENTMAP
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
}`,R_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P_=`uniform bool receiveShadow;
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
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F_=`PhysicalMaterial material;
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
#endif`,B_=`struct PhysicalMaterial {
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
}`,k_=`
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z_=`#if defined( USE_POINTS_UV )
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
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Kx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:z0,alphahash_pars_fragment:V0,alphamap_fragment:H0,alphamap_pars_fragment:G0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:K0,batching_vertex:Z0,begin_vertex:j0,beginnormal_vertex:J0,bsdfs:$0,iridescence_fragment:Q0,bumpmap_pars_fragment:e_,clipping_planes_fragment:t_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:o_,color_pars_vertex:a_,color_vertex:c_,common:l_,cube_uv_reflection_fragment:h_,defaultnormal_vertex:u_,displacementmap_pars_vertex:d_,displacementmap_vertex:f_,emissivemap_fragment:p_,emissivemap_pars_fragment:m_,colorspace_fragment:g_,colorspace_pars_fragment:__,envmap_fragment:x_,envmap_common_pars_fragment:y_,envmap_pars_fragment:v_,envmap_pars_vertex:b_,envmap_physical_pars_fragment:D_,envmap_vertex:M_,fog_vertex:S_,fog_pars_vertex:w_,fog_fragment:T_,fog_pars_fragment:E_,gradientmap_pars_fragment:A_,lightmap_pars_fragment:R_,lights_lambert_fragment:C_,lights_lambert_pars_fragment:I_,lights_pars_begin:P_,lights_toon_fragment:L_,lights_toon_pars_fragment:U_,lights_phong_fragment:N_,lights_phong_pars_fragment:O_,lights_physical_fragment:F_,lights_physical_pars_fragment:B_,lights_fragment_begin:k_,lights_fragment_maps:z_,lights_fragment_end:V_,logdepthbuf_fragment:H_,logdepthbuf_pars_fragment:G_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:X_,map_fragment:q_,map_pars_fragment:Y_,map_particle_fragment:K_,map_particle_pars_fragment:Z_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:J_,morphinstance_vertex:$_,morphcolor_vertex:Q_,morphnormal_vertex:ex,morphtarget_pars_vertex:tx,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ox,normal_vertex:ax,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:dx,opaque_fragment:fx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:_x,dithering_pars_fragment:xx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Mx,shadowmap_vertex:Sx,shadowmask_pars_fragment:wx,skinbase_vertex:Tx,skinning_pars_vertex:Ex,skinning_vertex:Ax,skinnormal_vertex:Rx,specularmap_fragment:Cx,specularmap_pars_fragment:Ix,tonemapping_fragment:Px,tonemapping_pars_fragment:Dx,transmission_fragment:Lx,transmission_pars_fragment:Ux,uv_pars_fragment:Nx,uv_pars_vertex:Ox,uv_vertex:Fx,worldpos_vertex:Bx,background_vert:kx,background_frag:zx,backgroundCube_vert:Vx,backgroundCube_frag:Hx,cube_vert:Gx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distanceRGBA_vert:Yx,distanceRGBA_frag:Kx,equirect_vert:Zx,equirect_frag:jx,linedashed_vert:Jx,linedashed_frag:$x,meshbasic_vert:Qx,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:cy,meshphysical_vert:ly,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:_y,sprite_frag:xy},Ne={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},gi={basic:{uniforms:un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:un([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:un([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:un([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:un([Ne.points,Ne.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:un([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:un([Ne.common,Ne.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:un([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:un([Ne.sprite,Ne.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:un([Ne.common,Ne.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:un([Ne.lights,Ne.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};gi.physical={uniforms:un([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var cl={r:0,b:0,g:0},Bs=new Gn,yy=new Ze;function vy(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,C=m(v);C===null?p(a,c):C&&C.isColor&&(p(C,1),x=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,x){let C=m(x);C&&(C.isCubeTexture||C.mapping===Ko)?(h===void 0&&(h=new Je(new hi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Fs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(x.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(Bs)),h.material.toneMapped=st.getTransfer(C.colorSpace)!==dt,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Je(new Qn(2,2),new en({name:"BackgroundMaterial",uniforms:Fs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(C.colorSpace)!==dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(cl,Jh(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:g,dispose:S}}function by(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,A,k,q,K){let X=!1,H=u(q,k,A);r!==H&&(r=H,l(r.object)),X=f(b,q,k,K),X&&m(b,q,k,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(b,A,k,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,A,k){let q=k.wireframe===!0,K=n[b.id];K===void 0&&(K={},n[b.id]=K);let X=K[A.id];X===void 0&&(X={},K[A.id]=X);let H=X[q];return H===void 0&&(H=d(c()),X[q]=H),H}function d(b){let A=[],k=[],q=[];for(let K=0;K<t;K++)A[K]=0,k[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:q,object:b,attributes:{},index:null}}function f(b,A,k,q){let K=r.attributes,X=A.attributes,H=0,V=k.getAttributes();for(let Y in V)if(V[Y].location>=0){let ue=K[Y],xe=X[Y];if(xe===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),ue===void 0||ue.attribute!==xe||xe&&ue.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==q}function m(b,A,k,q){let K={},X=A.attributes,H=0,V=k.getAttributes();for(let Y in V)if(V[Y].location>=0){let ue=X[Y];ue===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor));let xe={};xe.attribute=ue,ue&&ue.data&&(xe.data=ue.data),K[Y]=xe,H++}r.attributes=K,r.attributesNum=H,r.index=q}function _(){let b=r.newAttributes;for(let A=0,k=b.length;A<k;A++)b[A]=0}function g(b){p(b,0)}function p(b,A){let k=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;k[b]=1,q[b]===0&&(i.enableVertexAttribArray(b),q[b]=1),K[b]!==A&&(i.vertexAttribDivisor(b,A),K[b]=A)}function S(){let b=r.newAttributes,A=r.enabledAttributes;for(let k=0,q=A.length;k<q;k++)A[k]!==b[k]&&(i.disableVertexAttribArray(k),A[k]=0)}function v(b,A,k,q,K,X,H){H===!0?i.vertexAttribIPointer(b,A,k,K,X):i.vertexAttribPointer(b,A,k,q,K,X)}function x(b,A,k,q){_();let K=q.attributes,X=k.getAttributes(),H=A.defaultAttributeValues;for(let V in X){let Y=X[V];if(Y.location>=0){let re=K[V];if(re===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){let ue=re.normalized,xe=re.itemSize,Ce=e.get(re);if(Ce===void 0)continue;let Le=Ce.buffer,Xe=Ce.type,Ue=Ce.bytesPerElement,ce=Xe===i.INT||Xe===i.UNSIGNED_INT||re.gpuType===Rc;if(re.isInterleavedBufferAttribute){let le=re.data,be=le.stride,ee=re.offset;if(le.isInstancedInterleavedBuffer){for(let F=0;F<Y.locationSize;F++)p(Y.location+F,le.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let F=0;F<Y.locationSize;F++)g(Y.location+F);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let F=0;F<Y.locationSize;F++)v(Y.location+F,xe/Y.locationSize,Xe,ue,be*Ue,(ee+xe/Y.locationSize*F)*Ue,ce)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<Y.locationSize;le++)p(Y.location+le,re.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<Y.locationSize;le++)g(Y.location+le);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let le=0;le<Y.locationSize;le++)v(Y.location+le,xe/Y.locationSize,Xe,ue,xe*Ue,xe/Y.locationSize*le*Ue,ce)}}else if(H!==void 0){let ue=H[V];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Y.location,ue);break;case 3:i.vertexAttrib3fv(Y.location,ue);break;case 4:i.vertexAttrib4fv(Y.location,ue);break;default:i.vertexAttrib1fv(Y.location,ue)}}}}S()}function C(){D();for(let b in n){let A=n[b];for(let k in A){let q=A[k];for(let K in q)h(q[K].object),delete q[K];delete A[k]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let k in A){let q=A[k];for(let K in q)h(q[K].object),delete q[K];delete A[k]}delete n[b.id]}function L(b){for(let A in n){let k=n[A];if(k[b.id]===void 0)continue;let q=k[b.id];for(let K in q)h(q[K].object),delete q[K];delete k[b.id]}}function D(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function My(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==nn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Pn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==hn&&!D)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:C,maxSamples:R}}function wy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,v=S*4,x=p.clippingState||null;c.value=x,x=h(m,d,v,f);for(let C=0;C!==v;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Ty(i){let e=new WeakMap;function t(o,a){return a===Tc?o.mapping=Us:a===Ec&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===Ec)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fr=4,mp=[.125,.215,.35,.446,.526,.582],Vs=20,nu=new _n,gp=new We,iu=null,su=0,ru=0,ou=!1,zs=(1+Math.sqrt(5))/2,Or=1/zs,_p=[new N(-zs,Or,0),new N(zs,Or,0),new N(-Or,0,zs),new N(Or,0,zs),new N(0,zs,-Or),new N(0,zs,Or),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Ey=new N,ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ey}=r;iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,su,ru),this._renderer.xr.enabled=ou,e.scissorTest=!1,ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Dn,format:nn,colorSpace:Ct,depthBuffer:!1},s=xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ay(r)),this._blurMaterial=Ry(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,s,r){let c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(gp),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Qt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new Je(new hi,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(gp),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let C=this._cubeSize;ll(s,x*C,v>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Us||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ll(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_p[(s-r-1)%_p.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);let p=[],S=0;for(let L=0;L<Vs;++L){let D=L/_,M=Math.exp(-D*D/2);p.push(M),L===0?S+=M:L<g&&(S+=2*M)}for(let L=0;L<p.length;L++)p[L]=p[L]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let x=this._sizeLods[s],C=3*x*(s>v-Fr?s-v+Fr:0),R=4*(this._cubeSize-x);ll(t,C,R,3*x,2*x),c.setRenderTarget(t),c.render(u,nu)}};function Ay(i){let e=[],t=[],n=[],s=i,r=i-Fr+1+mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Fr?c=mp[o-i+Fr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*f),v=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let R=0;R<f;R++){let L=R%3*2/3-1,D=R>2?0:-1,M=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];S.set(M,_*m*R),v.set(d,g*m*R);let b=[R,R,R,R,R,R];x.set(b,p*m*R)}let C=new It;C.setAttribute("position",new At(S,_)),C.setAttribute("uv",new At(v,g)),C.setAttribute("faceIndex",new At(x,p)),e.push(C),s>Fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xp(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ll(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ry(i,e,t){let n=new Float32Array(Vs),s=new N(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function yp(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function vp(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function Cy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Tc||c===Ec,h=c===Us||c===Ns;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ss(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ss(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Py(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let v=0,x=S.length;v<x;v+=3){let C=S[v+0],R=S[v+1],L=S[v+2];d.push(C,R,R,L,L,C)}}else if(m!==void 0){let S=m.array;_=m.version;for(let v=0,x=S.length/3-1;v<x;v+=3){let C=v+0,R=v+1,L=v+2;d.push(C,R,R,L,L,C)}}else return;let g=new(jh(d)?xo:_o)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ly(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,e,t){let n=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*C*4*u),L=new go(R,x,C,u);L.type=hn,L.needsUpdate=!0;let D=v*4;for(let b=0;b<u;b++){let A=g[b],k=p[b],q=S[b],K=x*C*4*b;for(let X=0;X<A.count;X++){let H=X*D;f===!0&&(s.fromBufferAttribute(A,X),R[K+H+0]=s.x,R[K+H+1]=s.y,R[K+H+2]=s.z,R[K+H+3]=0),m===!0&&(s.fromBufferAttribute(k,X),R[K+H+4]=s.x,R[K+H+5]=s.y,R[K+H+6]=s.z,R[K+H+7]=0),_===!0&&(s.fromBufferAttribute(q,X),R[K+H+8]=s.x,R[K+H+9]=s.y,R[K+H+10]=s.z,R[K+H+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new Me(x,C)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ny(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var kp=new Ft,bp=new Di(1,1),zp=new go,Vp=new Ja,Hp=new vo,Mp=[],Sp=[],wp=new Float32Array(16),Tp=new Float32Array(9),Ep=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mp[s];if(r===void 0&&(r=new Float32Array(s),Mp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),Vt(t,n)}}function Vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Tp.set(n),i.uniformMatrix3fv(this.addr,!1,Tp),Vt(t,n)}}function Hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;wp.set(n),i.uniformMatrix4fv(this.addr,!1,wp),Vt(t,n)}}function Gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bp.compareFunction=qh,r=bp):r=kp,t.setTexture2D(e||r,s)}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vp,s)}function Qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hp,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function tv(i){switch(i){case 5126:return Oy;case 35664:return Fy;case 35665:return By;case 35666:return ky;case 35674:return zy;case 35675:return Vy;case 35676:return Hy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Ky;case 36295:return Zy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(i,e){i.uniform1fv(this.addr,e)}function iv(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function sv(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function rv(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function av(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cv(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lv(i,e){i.uniform1iv(this.addr,e)}function hv(i,e){i.uniform2iv(this.addr,e)}function uv(i,e){i.uniform3iv(this.addr,e)}function dv(i,e){i.uniform4iv(this.addr,e)}function fv(i,e){i.uniform1uiv(this.addr,e)}function pv(i,e){i.uniform2uiv(this.addr,e)}function mv(i,e){i.uniform3uiv(this.addr,e)}function gv(i,e){i.uniform4uiv(this.addr,e)}function _v(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kp,r[o])}function xv(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vp,r[o])}function yv(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hp,r[o])}function vv(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zp,r[o])}function bv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return vv}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Ap(i,e){i.seq.push(e),i.map[e.id]=e}function Mv(i,e,t){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),o=au.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ap(t,l===void 0?new cu(a,i,e):new lu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hu(a),Ap(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Mv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sv=37297,wv=0;function Tv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Cp=new et;function Ev(i){st._getMatrix(Cp,st.workingColorSpace,i);let e=`mat3( ${Cp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tv(i.getShaderSource(e),a)}else return r}function Av(i,e){let t=Ev(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rv(i,e){let t;switch(e){case Vf:t="Linear";break;case Hf:t="Reinhard";break;case Gf:t="Cineon";break;case Wf:t="ACESFilmic";break;case qf:t="AgX";break;case wc:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new N;function Cv(){st.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function Pp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(Lv,Nv)}var Uv=new Map;function Nv(i,e){let t=tt[e];if(t===void 0){let n=Uv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uu(t)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lp(i){return i.replace(Ov,Fv)}function Fv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Bv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ds?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function kv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ns&&(e="ENVMAP_MODE_REFRACTION"),e}function Vv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function Hv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Bv(t),l=kv(t),h=zv(t),u=Vv(t),d=Hv(t),f=Iv(t),m=Pv(r),_=s.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ta).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(g=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==ni?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=uu(o),o=Pp(o,t),o=Dp(o,t),a=uu(a),a=Pp(a,t),a=Dp(a,t),o=Lp(o),a=Lp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+g+o,x=S+p+a,C=Rp(s,s.VERTEX_SHADER,v),R=Rp(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(A){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(C)||"",K=s.getShaderInfoLog(R)||"",X=k.trim(),H=q.trim(),V=K.trim(),Y=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,R);else{let ue=Ip(s,C,"vertex"),xe=Ip(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+ue+`
`+xe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||V==="")&&(re=!1);re&&(A.diagnostics={runnable:Y,programLog:X,vertexShader:{log:H,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(C),s.deleteShader(R),D=new Br(s,_),M=Dv(s,_)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Sv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}var Wv=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=Wv++,this.code=e,this.usedTimes=0}};function Xv(i,e,t,n,s,r,o){let a=new _r,c=new du,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,A,k,q){let K=k.fog,X=q.geometry,H=M.isMeshStandardMaterial?k.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),Y=V&&V.mapping===Ko?V.image.height:null,re=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=ue!==void 0?ue.length:0,Ce=0;X.morphAttributes.position!==void 0&&(Ce=1),X.morphAttributes.normal!==void 0&&(Ce=2),X.morphAttributes.color!==void 0&&(Ce=3);let Le,Xe,Ue,ce;if(re){let lt=gi[re];Le=lt.vertexShader,Xe=lt.fragmentShader}else Le=M.vertexShader,Xe=M.fragmentShader,c.update(M),Ue=c.getVertexShaderID(M),ce=c.getFragmentShaderID(M);let le=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),ee=q.isInstancedMesh===!0,F=q.isBatchedMesh===!0,W=!!M.map,ye=!!M.matcap,E=!!V,j=!!M.aoMap,Z=!!M.lightMap,B=!!M.bumpMap,U=!!M.normalMap,I=!!M.displacementMap,O=!!M.emissiveMap,$=!!M.metalnessMap,me=!!M.roughnessMap,Te=M.anisotropy>0,w=M.clearcoat>0,y=M.dispersion>0,G=M.iridescence>0,Q=M.sheen>0,se=M.transmission>0,ie=Te&&!!M.anisotropyMap,Ee=w&&!!M.clearcoatMap,P=w&&!!M.clearcoatNormalMap,oe=w&&!!M.clearcoatRoughnessMap,ae=G&&!!M.iridescenceMap,te=G&&!!M.iridescenceThicknessMap,fe=Q&&!!M.sheenColorMap,ve=Q&&!!M.sheenRoughnessMap,_e=!!M.specularMap,Se=!!M.specularColorMap,De=!!M.specularIntensityMap,z=se&&!!M.transmissionMap,pe=se&&!!M.thicknessMap,Ae=!!M.gradientMap,ke=!!M.alphaMap,we=M.alphaTest>0,ge=!!M.alphaHash,Ve=!!M.extensions,$e=ni;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&($e=i.toneMapping);let yt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:Le,fragmentShader:Xe,defines:M.defines,customVertexShaderID:Ue,customFragmentShaderID:ce,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:F,batchingColor:F&&q._colorsTexture!==null,instancing:ee,instancingColor:ee&&q.instanceColor!==null,instancingMorph:ee&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ct,alphaToCoverage:!!M.alphaToCoverage,map:W,matcap:ye,envMap:E,envMapMode:E&&V.mapping,envMapCubeUVHeight:Y,aoMap:j,lightMap:Z,bumpMap:B,normalMap:U,displacementMap:d&&I,emissiveMap:O,normalMapObjectSpace:U&&M.normalMapType===Jf,normalMapTangentSpace:U&&M.normalMapType===ea,metalnessMap:$,roughnessMap:me,anisotropy:Te,anisotropyMap:ie,clearcoat:w,clearcoatMap:Ee,clearcoatNormalMap:P,clearcoatRoughnessMap:oe,dispersion:y,iridescence:G,iridescenceMap:ae,iridescenceThicknessMap:te,sheen:Q,sheenColorMap:fe,sheenRoughnessMap:ve,specularMap:_e,specularColorMap:Se,specularIntensityMap:De,transmission:se,transmissionMap:z,thicknessMap:pe,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===_s&&M.alphaToCoverage===!1,alphaMap:ke,alphaTest:we,alphaHash:ge,combine:M.combine,mapUv:W&&_(M.map.channel),aoMapUv:j&&_(M.aoMap.channel),lightMapUv:Z&&_(M.lightMap.channel),bumpMapUv:B&&_(M.bumpMap.channel),normalMapUv:U&&_(M.normalMap.channel),displacementMapUv:I&&_(M.displacementMap.channel),emissiveMapUv:O&&_(M.emissiveMap.channel),metalnessMapUv:$&&_(M.metalnessMap.channel),roughnessMapUv:me&&_(M.roughnessMap.channel),anisotropyMapUv:ie&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:P&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(M.sheenRoughnessMap.channel),specularMapUv:_e&&_(M.specularMap.channel),specularColorMapUv:Se&&_(M.specularColorMap.channel),specularIntensityMapUv:De&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:pe&&_(M.thicknessMap.channel),alphaMapUv:ke&&_(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(U||Te),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!X.attributes.uv&&(W||ke),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:q.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:W&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:O&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Mn,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)b.push(A),b.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(S(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let b=m[M.type],A;if(b){let k=gi[b];A=cp.clone(k.uniforms)}else A=M.uniforms;return A}function C(M,b){let A;for(let k=0,q=h.length;k<q;k++){let K=h[k];if(K.cacheKey===b){A=K,++A.usedTimes;break}}return A===void 0&&(A=new Gv(i,b,M,r),h.push(A)),A}function R(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function L(M){c.remove(M)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:D}}function qv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Yv),n.length>1&&n.sort(d||Np),s.length>1&&s.sort(d||Np)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Kv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Op,i.set(n,[o])):s>=r.length?(o=new Op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new We};break;case"SpotLight":t={position:new N,direction:new N,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jv=0;function $v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qv(i){let e=new Zv,t=jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Ze,o=new Ze;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,S=0,v=0,x=0,C=0,R=0,L=0;l.sort($v);for(let M=0,b=l.length;M<b;M++){let A=l[M],k=A.color,q=A.intensity,K=A.distance,X=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=k.r*q,u+=k.g*q,d+=k.b*q;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],q);L++}else if(A.isDirectionalLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=A.shadow.matrix,S++}n.directional[f]=H,f++}else if(A.isSpotLight){let H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(k).multiplyScalar(q),H.distance=K,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[_]=H;let V=A.shadow;if(A.map&&(n.spotLightMap[C]=A.map,C++,V.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[_]=V.matrix,A.castShadow){let Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=X,x++}_++}else if(A.isRectAreaLight){let H=e.get(A);H.color.copy(k).multiplyScalar(q),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=H,g++}else if(A.isPointLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let V=A.shadow,Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=H,m++}else if(A.isHemisphereLight){let H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(q),H.groundColor.copy(A.groundColor).multiplyScalar(q),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==v||D.numSpotShadows!==x||D.numSpotMaps!==C||D.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,D.directionalLength=f,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=v,D.numSpotShadows=x,D.numSpotMaps=C,D.numLightProbes=L,n.version=Jv++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let v=l[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Fp(i){let e=new Qv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fp(i),e.set(s,[a])):r>=o.length?(a=new Fp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
}`;function ib(i,e,t){let n=new Mr,s=new Me,r=new Me,o=new at,a=new ac({depthPacking:jf}),c=new cc,l={},h=t.maxTextureSize,u={[Jn]:kt,[kt]:Jn,[Mn]:Mn},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:tb,fragmentShader:nb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(R,L,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ki),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=p!==mi&&this.type===mi,K=p===mi&&this.type!==mi;for(let X=0,H=R.length;X<H;X++){let V=R[X],Y=V.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let re=Y.getFrameExtents();if(s.multiply(re),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,Y.mapSize.y=r.y)),Y.map===null||q===!0||K===!0){let xe=this.type!==mi?{minFilter:Jt,magFilter:Jt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new gn(s.x,s.y,xe),Y.map.texture.name=V.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ue=Y.getViewportCount();for(let xe=0;xe<ue;xe++){let Ce=Y.getViewport(xe);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),k.viewport(o),Y.updateMatrices(V,xe),n=Y.getFrustum(),x(L,D,Y.camera,V,this.type)}Y.isPointLightShadow!==!0&&this.type===mi&&S(Y,D),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,A)};function S(R,L){let D=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,D,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,D,f,_,null)}function v(R,L,D,M){let b=null,A=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)b=A;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let k=b.uuid,q=L.uuid,K=l[k];K===void 0&&(K={},l[k]=K);let X=K[q];X===void 0&&(X=b.clone(),K[q]=X,L.addEventListener("dispose",C)),b=X}if(b.visible=L.visible,b.wireframe=L.wireframe,M===mi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=D}return b}function x(R,L,D,M,b){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===mi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let q=e.update(R),K=R.material;if(Array.isArray(K)){let X=q.groups;for(let H=0,V=X.length;H<V;H++){let Y=X[H],re=K[Y.materialIndex];if(re&&re.visible){let ue=v(R,re,M,b);R.onBeforeShadow(i,R,L,D,q,ue,Y),i.renderBufferDirect(D,null,q,ue,R,Y),R.onAfterShadow(i,R,L,D,q,ue,Y)}}}else if(K.visible){let X=v(R,K,M,b);R.onBeforeShadow(i,R,L,D,q,X,null),i.renderBufferDirect(D,null,q,X,R,null),R.onAfterShadow(i,R,L,D,q,X,null)}}let k=R.children;for(let q=0,K=k.length;q<K;q++)x(k[q],L,D,M,b)}function C(R){R.target.removeEventListener("dispose",C);for(let D in l){let M=l[D],b=R.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var sb={[gc]:_c,[xc]:bc,[yc]:Mc,[xs]:vc,[_c]:gc,[bc]:xc,[Mc]:yc,[vc]:xs};function rb(i,e){function t(){let z=!1,pe=new at,Ae=null,ke=new at(0,0,0,0);return{setMask:function(we){Ae!==we&&!z&&(i.colorMask(we,we,we,we),Ae=we)},setLocked:function(we){z=we},setClear:function(we,ge,Ve,$e,yt){yt===!0&&(we*=$e,ge*=$e,Ve*=$e),pe.set(we,ge,Ve,$e),ke.equals(pe)===!1&&(i.clearColor(we,ge,Ve,$e),ke.copy(pe))},reset:function(){z=!1,Ae=null,ke.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,Ae=null,ke=null,we=null;return{setReversed:function(ge){if(pe!==ge){let Ve=e.get("EXT_clip_control");ge?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),pe=ge;let $e=we;we=null,this.setClear($e)}},getReversed:function(){return pe},setTest:function(ge){ge?le(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ge){Ae!==ge&&!z&&(i.depthMask(ge),Ae=ge)},setFunc:function(ge){if(pe&&(ge=sb[ge]),ke!==ge){switch(ge){case gc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=ge}},setLocked:function(ge){z=ge},setClear:function(ge){we!==ge&&(pe&&(ge=1-ge),i.clearDepth(ge),we=ge)},reset:function(){z=!1,Ae=null,ke=null,we=null,pe=!1}}}function s(){let z=!1,pe=null,Ae=null,ke=null,we=null,ge=null,Ve=null,$e=null,yt=null;return{setTest:function(lt){z||(lt?le(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!z&&(i.stencilMask(lt),pe=lt)},setFunc:function(lt,Mi,ri){(Ae!==lt||ke!==Mi||we!==ri)&&(i.stencilFunc(lt,Mi,ri),Ae=lt,ke=Mi,we=ri)},setOp:function(lt,Mi,ri){(ge!==lt||Ve!==Mi||$e!==ri)&&(i.stencilOp(lt,Mi,ri),ge=lt,Ve=Mi,$e=ri)},setLocked:function(lt){z=lt},setClear:function(lt){yt!==lt&&(i.clearStencil(lt),yt=lt)},reset:function(){z=!1,pe=null,Ae=null,ke=null,we=null,ge=null,Ve=null,$e=null,yt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,v=null,x=null,C=null,R=null,L=new We(0,0,0),D=0,M=!1,b=null,A=null,k=null,q=null,K=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=V>=2);let re=null,ue={},xe=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Le=new at().fromArray(xe),Xe=new at().fromArray(Ce);function Ue(z,pe,Ae,ke){let we=new Uint8Array(4),ge=i.createTexture();i.bindTexture(z,ge),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Ae;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(pe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return ge}let ce={};ce[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(xs),B(!1),U(Uh),le(i.CULL_FACE),j(ki);function le(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function be(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ee(z,pe){return u[z]!==pe?(i.bindFramebuffer(z,pe),u[z]=pe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function F(z,pe){let Ae=f,ke=!1;if(z){Ae=d.get(pe),Ae===void 0&&(Ae=[],d.set(pe,Ae));let we=z.textures;if(Ae.length!==we.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ve=we.length;ge<Ve;ge++)Ae[ge]=i.COLOR_ATTACHMENT0+ge;Ae.length=we.length,ke=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ae)}function W(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let ye={[Ji]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};ye[wf]=i.MIN,ye[Tf]=i.MAX;let E={[Ef]:i.ZERO,[Af]:i.ONE,[Rf]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[If]:i.DST_ALPHA,[Cf]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function j(z,pe,Ae,ke,we,ge,Ve,$e,yt,lt){if(z===ki){_===!0&&(be(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),z!==bf){if(z!==g||lt!==M){if((p!==Ji||x!==Ji)&&(i.blendEquation(i.FUNC_ADD),p=Ji,x=Ji),lt)switch(z){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,v=null,C=null,R=null,L.set(0,0,0),D=0,g=z,M=lt}return}we=we||pe,ge=ge||Ae,Ve=Ve||ke,(pe!==p||we!==x)&&(i.blendEquationSeparate(ye[pe],ye[we]),p=pe,x=we),(Ae!==S||ke!==v||ge!==C||Ve!==R)&&(i.blendFuncSeparate(E[Ae],E[ke],E[ge],E[Ve]),S=Ae,v=ke,C=ge,R=Ve),($e.equals(L)===!1||yt!==D)&&(i.blendColor($e.r,$e.g,$e.b,yt),L.copy($e),D=yt),g=z,M=!1}function Z(z,pe){z.side===Mn?be(i.CULL_FACE):le(i.CULL_FACE);let Ae=z.side===kt;pe&&(Ae=!Ae),B(Ae),z.blending===_s&&z.transparent===!1?j(ki):j(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ke=z.stencilWrite;a.setTest(ke),ke&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),O(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function B(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function U(z){z!==xf?(le(i.CULL_FACE),z!==A&&(z===Uh?i.cullFace(i.BACK):z===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),A=z}function I(z){z!==k&&(H&&i.lineWidth(z),k=z)}function O(z,pe,Ae){z?(le(i.POLYGON_OFFSET_FILL),(q!==pe||K!==Ae)&&(i.polygonOffset(pe,Ae),q=pe,K=Ae)):be(i.POLYGON_OFFSET_FILL)}function $(z){z?le(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function me(z){z===void 0&&(z=i.TEXTURE0+X-1),re!==z&&(i.activeTexture(z),re=z)}function Te(z,pe,Ae){Ae===void 0&&(re===null?Ae=i.TEXTURE0+X-1:Ae=re);let ke=ue[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},ue[Ae]=ke),(ke.type!==z||ke.texture!==pe)&&(re!==Ae&&(i.activeTexture(Ae),re=Ae),i.bindTexture(z,pe||ce[z]),ke.type=z,ke.texture=pe)}function w(){let z=ue[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(z){Le.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Le.copy(z))}function ve(z){Xe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Xe.copy(z))}function _e(z,pe){let Ae=l.get(pe);Ae===void 0&&(Ae=new WeakMap,l.set(pe,Ae));let ke=Ae.get(z);ke===void 0&&(ke=i.getUniformBlockIndex(pe,z.name),Ae.set(z,ke))}function Se(z,pe){let ke=l.get(pe).get(z);c.get(pe)!==ke&&(i.uniformBlockBinding(pe,ke,z.__bindingPointIndex),c.set(pe,ke))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ue={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,v=null,x=null,C=null,R=null,L=new We(0,0,0),D=0,M=!1,b=null,A=null,k=null,q=null,K=null,Le.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:be,bindFramebuffer:ee,drawBuffers:F,useProgram:W,setBlending:j,setMaterial:Z,setFlipSided:B,setCullFace:U,setLineWidth:I,setPolygonOffset:O,setScissorTest:$,activeTexture:me,bindTexture:Te,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:ae,texImage3D:te,updateUBOMapping:_e,uniformBlockBinding:Se,texStorage2D:P,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ee,scissor:fe,viewport:ve,reset:De}}function ob(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return f?new OffscreenCanvas(w,y):pr("canvas")}function _(w,y,G){let Q=1,se=Te(w);if((se.width>G||se.height>G)&&(Q=G/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ie=Math.floor(Q*se.width),Ee=Math.floor(Q*se.height);u===void 0&&(u=m(ie,Ee));let P=y?m(ie,Ee):u;return P.width=ie,P.height=Ee,P.getContext("2d").drawImage(w,0,0,ie,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ie+"x"+Ee+")."),P}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,y,G,Q,se=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=y;if(y===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),y===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),y===i.RGBA){let Ee=se?po:st.getTransfer(Q);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=Ee===dt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(w,y){let G;return w?y===null||y===is||y===Dr?G=i.DEPTH24_STENCIL8:y===hn?G=i.DEPTH32F_STENCIL8:y===Pr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===is||y===Dr?G=i.DEPTH_COMPONENT24:y===hn?G=i.DEPTH_COMPONENT32F:y===Pr&&(G=i.DEPTH_COMPONENT16),G}function C(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==Mt?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){let y=w.target;y.removeEventListener("dispose",R),D(y),y.isVideoTexture&&h.delete(y)}function L(w){let y=w.target;y.removeEventListener("dispose",L),b(y)}function D(w){let y=n.get(w);if(y.__webglInit===void 0)return;let G=w.source,Q=d.get(G);if(Q){let se=Q[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(w),Object.keys(Q).length===0&&d.delete(G)}n.remove(w)}function M(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let G=w.source,Q=d.get(G);delete Q[y.__cacheKey],o.memory.textures--}function b(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let se=0;se<y.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(y.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=w.textures;for(let Q=0,se=G.length;Q<se;Q++){let ie=n.get(G[Q]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(w)}let A=0;function k(){A=0}function q(){let w=A;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),A+=1,w}function K(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function X(w,y){let G=n.get(w);if(w.isVideoTexture&&$(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(G,w,y);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function H(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){ce(G,w,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function V(w,y){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){ce(G,w,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function Y(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){le(G,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let re={[cn]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},ue={[Jt]:i.NEAREST,[Ac]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},xe={[$f]:i.NEVER,[sp]:i.ALWAYS,[Qf]:i.LESS,[qh]:i.LEQUAL,[ep]:i.EQUAL,[ip]:i.GEQUAL,[tp]:i.GREATER,[np]:i.NOTEQUAL};function Ce(w,y){if(y.type===hn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Mt||y.magFilter===Ir||y.magFilter===Os||y.magFilter===Sn||y.minFilter===Mt||y.minFilter===Ir||y.minFilter===Os||y.minFilter===Sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,re[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,re[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,re[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ue[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ue[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,xe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==Os&&y.minFilter!==Sn||y.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Le(w,y){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",R));let Q=y.source,se=d.get(Q);se===void 0&&(se={},d.set(Q,se));let ie=K(y);if(ie!==w.__cacheKey){se[ie]===void 0&&(se[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[ie].usedTimes++;let Ee=se[w.__cacheKey];Ee!==void 0&&(se[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(y)),w.__cacheKey=ie,w.__webglTexture=se[ie].texture}return G}function Xe(w,y,G){return Math.floor(Math.floor(w/G)/y)}function Ue(w,y,G,Q){let ie=w.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,Q,y.data);else{ie.sort((te,fe)=>te.start-fe.start);let Ee=0;for(let te=1;te<ie.length;te++){let fe=ie[Ee],ve=ie[te],_e=fe.start+fe.count,Se=Xe(ve.start,y.width,4),De=Xe(fe.start,y.width,4);ve.start<=_e+1&&Se===De&&Xe(ve.start+ve.count-1,y.width,4)===Se?fe.count=Math.max(fe.count,ve.start+ve.count-fe.start):(++Ee,ie[Ee]=ve)}ie.length=Ee+1;let P=i.getParameter(i.UNPACK_ROW_LENGTH),oe=i.getParameter(i.UNPACK_SKIP_PIXELS),ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let te=0,fe=ie.length;te<fe;te++){let ve=ie[te],_e=Math.floor(ve.start/4),Se=Math.ceil(ve.count/4),De=_e%y.width,z=Math.floor(_e/y.width),pe=Se,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,De,z,pe,Ae,G,Q,y.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,P),i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function ce(w,y,G){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let se=Le(w,y),ie=y.source;t.bindTexture(Q,w.__webglTexture,i.TEXTURE0+G);let Ee=n.get(ie);if(ie.version!==Ee.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let P=st.getPrimaries(st.workingColorSpace),oe=y.colorSpace===zi?null:st.getPrimaries(y.colorSpace),ae=y.colorSpace===zi||P===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let te=_(y.image,!1,s.maxTextureSize);te=me(y,te);let fe=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),_e=v(y.internalFormat,fe,ve,y.colorSpace,y.isVideoTexture);Ce(Q,y);let Se,De=y.mipmaps,z=y.isVideoTexture!==!0,pe=Ee.__version===void 0||se===!0,Ae=ie.dataReady,ke=C(y,te);if(y.isDepthTexture)_e=x(y.format===Lr,y.type),pe&&(z?t.texStorage2D(i.TEXTURE_2D,1,_e,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,_e,te.width,te.height,0,fe,ve,null));else if(y.isDataTexture)if(De.length>0){z&&pe&&t.texStorage2D(i.TEXTURE_2D,ke,_e,De[0].width,De[0].height);for(let we=0,ge=De.length;we<ge;we++)Se=De[we],z?Ae&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,ve,Se.data):t.texImage2D(i.TEXTURE_2D,we,_e,Se.width,Se.height,0,fe,ve,Se.data);y.generateMipmaps=!1}else z?(pe&&t.texStorage2D(i.TEXTURE_2D,ke,_e,te.width,te.height),Ae&&Ue(y,te,fe,ve)):t.texImage2D(i.TEXTURE_2D,0,_e,te.width,te.height,0,fe,ve,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){z&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,_e,De[0].width,De[0].height,te.depth);for(let we=0,ge=De.length;we<ge;we++)if(Se=De[we],y.format!==nn)if(fe!==null)if(z){if(Ae)if(y.layerUpdates.size>0){let Ve=tu(Se.width,Se.height,y.format,y.type);for(let $e of y.layerUpdates){let yt=Se.data.subarray($e*Ve/Se.data.BYTES_PER_ELEMENT,($e+1)*Ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,$e,Se.width,Se.height,1,fe,yt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,te.depth,fe,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,_e,Se.width,Se.height,te.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,te.depth,fe,ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,_e,Se.width,Se.height,te.depth,0,fe,ve,Se.data)}else{z&&pe&&t.texStorage2D(i.TEXTURE_2D,ke,_e,De[0].width,De[0].height);for(let we=0,ge=De.length;we<ge;we++)Se=De[we],y.format!==nn?fe!==null?z?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,we,_e,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ae&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,ve,Se.data):t.texImage2D(i.TEXTURE_2D,we,_e,Se.width,Se.height,0,fe,ve,Se.data)}else if(y.isDataArrayTexture)if(z){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,_e,te.width,te.height,te.depth),Ae)if(y.layerUpdates.size>0){let we=tu(te.width,te.height,y.format,y.type);for(let ge of y.layerUpdates){let Ve=te.data.subarray(ge*we/te.data.BYTES_PER_ELEMENT,(ge+1)*we/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,te.width,te.height,1,fe,ve,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,ve,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,te.width,te.height,te.depth,0,fe,ve,te.data);else if(y.isData3DTexture)z?(pe&&t.texStorage3D(i.TEXTURE_3D,ke,_e,te.width,te.height,te.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,ve,te.data)):t.texImage3D(i.TEXTURE_3D,0,_e,te.width,te.height,te.depth,0,fe,ve,te.data);else if(y.isFramebufferTexture){if(pe)if(z)t.texStorage2D(i.TEXTURE_2D,ke,_e,te.width,te.height);else{let we=te.width,ge=te.height;for(let Ve=0;Ve<ke;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,_e,we,ge,0,fe,ve,null),we>>=1,ge>>=1}}else if(De.length>0){if(z&&pe){let we=Te(De[0]);t.texStorage2D(i.TEXTURE_2D,ke,_e,we.width,we.height)}for(let we=0,ge=De.length;we<ge;we++)Se=De[we],z?Ae&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,fe,ve,Se):t.texImage2D(i.TEXTURE_2D,we,_e,fe,ve,Se);y.generateMipmaps=!1}else if(z){if(pe){let we=Te(te);t.texStorage2D(i.TEXTURE_2D,ke,_e,we.width,we.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,ve,te)}else t.texImage2D(i.TEXTURE_2D,0,_e,fe,ve,te);g(y)&&p(Q),Ee.__version=ie.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function le(w,y,G){if(y.image.length!==6)return;let Q=Le(w,y),se=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let ie=n.get(se);if(se.version!==ie.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let Ee=st.getPrimaries(st.workingColorSpace),P=y.colorSpace===zi?null:st.getPrimaries(y.colorSpace),oe=y.colorSpace===zi||Ee===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let ge=0;ge<6;ge++)!ae&&!te?fe[ge]=_(y.image[ge],!0,s.maxCubemapSize):fe[ge]=te?y.image[ge].image:y.image[ge],fe[ge]=me(y,fe[ge]);let ve=fe[0],_e=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),De=v(y.internalFormat,_e,Se,y.colorSpace),z=y.isVideoTexture!==!0,pe=ie.__version===void 0||Q===!0,Ae=se.dataReady,ke=C(y,ve);Ce(i.TEXTURE_CUBE_MAP,y);let we;if(ae){z&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,De,ve.width,ve.height);for(let ge=0;ge<6;ge++){we=fe[ge].mipmaps;for(let Ve=0;Ve<we.length;Ve++){let $e=we[Ve];y.format!==nn?_e!==null?z?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,0,0,$e.width,$e.height,_e,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,De,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,0,0,$e.width,$e.height,_e,Se,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve,De,$e.width,$e.height,0,_e,Se,$e.data)}}}else{if(we=y.mipmaps,z&&pe){we.length>0&&ke++;let ge=Te(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,De,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(te){z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,fe[ge].width,fe[ge].height,_e,Se,fe[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,De,fe[ge].width,fe[ge].height,0,_e,Se,fe[ge].data);for(let Ve=0;Ve<we.length;Ve++){let yt=we[Ve].image[ge].image;z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,0,0,yt.width,yt.height,_e,Se,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,De,yt.width,yt.height,0,_e,Se,yt.data)}}else{z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,_e,Se,fe[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,De,_e,Se,fe[ge]);for(let Ve=0;Ve<we.length;Ve++){let $e=we[Ve];z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,0,0,_e,Se,$e.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ve+1,De,_e,Se,$e.image[ge])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),ie.__version=se.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function be(w,y,G,Q,se,ie){let Ee=r.convert(G.format,G.colorSpace),P=r.convert(G.type),oe=v(G.internalFormat,Ee,P,G.colorSpace),ae=n.get(y),te=n.get(G);if(te.__renderTarget=y,!ae.__hasExternalTextures){let fe=Math.max(1,y.width>>ie),ve=Math.max(1,y.height>>ie);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ie,oe,fe,ve,y.depth,0,Ee,P,null):t.texImage2D(se,ie,oe,fe,ve,0,Ee,P,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),O(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,te.__webglTexture,0,I(y)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,te.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(w,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let Q=y.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,ie=x(y.stencilBuffer,se),Ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=I(y);O(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,ie,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,P,ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,w)}else{let Q=y.textures;for(let se=0;se<Q.length;se++){let ie=Q[se],Ee=r.convert(ie.format,ie.colorSpace),P=r.convert(ie.type),oe=v(ie.internalFormat,Ee,P,ie.colorSpace),ae=I(y);G&&O(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,oe,y.width,y.height):O(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,oe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,oe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function F(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let se=Q.__webglTexture,ie=I(y);if(y.depthTexture.format===fr)O(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(y.depthTexture.format===Lr)O(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function W(w){let y=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=Q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Q=w.texture.mipmaps;Q&&Q.length>0?F(y.__webglFramebuffer[0],w):F(y.__webglFramebuffer,w)}else if(G){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),ee(y.__webglDepthbuffer[Q],w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ie)}}else{let Q=w.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ee(y.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(w,y,G){let Q=n.get(w);y!==void 0&&be(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&W(w)}function E(w){let y=w.texture,G=n.get(w),Q=n.get(y);w.addEventListener("dispose",L);let se=w.textures,ie=w.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,o.memory.textures++),ie){G.__webglFramebuffer=[];for(let P=0;P<6;P++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[P]=[];for(let oe=0;oe<y.mipmaps.length;oe++)G.__webglFramebuffer[P][oe]=i.createFramebuffer()}else G.__webglFramebuffer[P]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let P=0;P<y.mipmaps.length;P++)G.__webglFramebuffer[P]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let P=0,oe=se.length;P<oe;P++){let ae=n.get(se[P]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&O(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let P=0;P<se.length;P++){let oe=se[P];G.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[P]);let ae=r.convert(oe.format,oe.colorSpace),te=r.convert(oe.type),fe=v(oe.internalFormat,ae,te,oe.colorSpace,w.isXRRenderTarget===!0),ve=I(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,G.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,y);for(let P=0;P<6;P++)if(y.mipmaps&&y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)be(G.__webglFramebuffer[P][oe],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,oe);else be(G.__webglFramebuffer[P],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let P=0,oe=se.length;P<oe;P++){let ae=se[P],te=n.get(ae),fe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,te.__webglTexture),Ce(fe,ae),be(G.__webglFramebuffer,w,ae,i.COLOR_ATTACHMENT0+P,fe,0),g(ae)&&p(fe)}t.unbindTexture()}else{let P=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Q.__webglTexture),Ce(P,y),y.mipmaps&&y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)be(G.__webglFramebuffer[oe],w,y,i.COLOR_ATTACHMENT0,P,oe);else be(G.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,P,0);g(y)&&p(P),t.unbindTexture()}w.depthBuffer&&W(w)}function j(w){let y=w.textures;for(let G=0,Q=y.length;G<Q;G++){let se=y[G];if(g(se)){let ie=S(w),Ee=n.get(se).__webglTexture;t.bindTexture(ie,Ee),p(ie),t.unbindTexture()}}}let Z=[],B=[];function U(w){if(w.samples>0){if(O(w)===!1){let y=w.textures,G=w.width,Q=w.height,se=i.COLOR_BUFFER_BIT,ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(w),P=y.length>1;if(P)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let oe=w.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ae]);let te=n.get(y[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,se,i.NEAREST),c===!0&&(Z.length=0,B.length=0,Z.push(i.COLOR_ATTACHMENT0+ae),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Z.push(ie),B.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ae]);let te=n.get(y[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function I(w){return Math.min(s.maxSamples,w.samples)}function O(w){let y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function me(w,y){let G=w.colorSpace,Q=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ct&&G!==zi&&(st.getTransfer(G)===dt?(Q!==nn||se!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function Te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=V,this.setTextureCube=Y,this.rebindTextures=ye,this.setupRenderTarget=E,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=be,this.useMultisampledRTT=O}function ab(i,e){function t(n,s=zi){let r,o=st.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===nn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Lr)return i.DEPTH_STENCIL;if(n===Ur)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Zo||n===jo||n===Jo||n===$o)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Nc||n===Oc||n===Fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===kc||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===kc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===jc||n===Jc||n===$c||n===Qc||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:cb,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new pu,p={},S=t.getContextAttributes(),v=null,x=null,C=[],R=[],L=new Me,D=null,M=new Yt;M.viewport=new at;let b=new Yt;b.viewport=new at;let A=[M,b],k=new mc,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let le=C[ce];return le===void 0&&(le=new xr,C[ce]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ce){let le=C[ce];return le===void 0&&(le=new xr,C[ce]=le),le.getGripSpace()},this.getHand=function(ce){let le=C[ce];return le===void 0&&(le=new xr,C[ce]=le),le.getHandSpace()};function X(ce){let le=R.indexOf(ce.inputSource);if(le===-1)return;let be=C[le];be!==void 0&&(be.update(ce.inputSource,ce.frame,l||o),be.dispatchEvent({type:ce.type,data:ce.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",V);for(let ce=0;ce<C.length;ce++){let le=R[ce];le!==null&&(R[ce]=null,C[ce].disconnect(le))}q=null,K=null,g.reset();for(let ce in p)delete p[ce];e.setRenderTarget(v),f=null,d=null,u=null,s=null,x=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ce){l=ce},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ee=null,F=null;S.depth&&(F=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?Lr:fr,ee=S.stencil?Dr:is);let W={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(W),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gn(d.textureWidth,d.textureHeight,{format:nn,type:Pn,depthTexture:new Di(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new gn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(ce){for(let le=0;le<ce.removed.length;le++){let be=ce.removed[le],ee=R.indexOf(be);ee>=0&&(R[ee]=null,C[ee].disconnect(be))}for(let le=0;le<ce.added.length;le++){let be=ce.added[le],ee=R.indexOf(be);if(ee===-1){for(let W=0;W<C.length;W++)if(W>=R.length){R.push(be),ee=W;break}else if(R[W]===null){R[W]=be,ee=W;break}if(ee===-1)break}let F=C[ee];F&&F.connect(be)}}let Y=new N,re=new N;function ue(ce,le,be){Y.setFromMatrixPosition(le.matrixWorld),re.setFromMatrixPosition(be.matrixWorld);let ee=Y.distanceTo(re),F=le.projectionMatrix.elements,W=be.projectionMatrix.elements,ye=F[14]/(F[10]-1),E=F[14]/(F[10]+1),j=(F[9]+1)/F[5],Z=(F[9]-1)/F[5],B=(F[8]-1)/F[0],U=(W[8]+1)/W[0],I=ye*B,O=ye*U,$=ee/(-B+U),me=$*-B;if(le.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(me),ce.translateZ($),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),F[10]===-1)ce.projectionMatrix.copy(le.projectionMatrix),ce.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Te=ye+$,w=E+$,y=I-me,G=O+(ee-me),Q=j*E/w*Te,se=Z*E/w*Te;ce.projectionMatrix.makePerspective(y,G,Q,se,Te,w),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function xe(ce,le){le===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(le.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let le=ce.near,be=ce.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(be=g.depthFar)),k.near=b.near=M.near=le,k.far=b.far=M.far=be,(q!==k.near||K!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),q=k.near,K=k.far),k.layers.mask=ce.layers.mask|6,M.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;let ee=ce.parent,F=k.cameras;xe(k,ee);for(let W=0;W<F.length;W++)xe(F[W],ee);F.length===2?ue(k,M,b):k.projectionMatrix.copy(M.projectionMatrix),Ce(ce,k,ee)};function Ce(ce,le,be){be===null?ce.matrix.copy(le.matrixWorld):(ce.matrix.copy(be.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(le.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(le.projectionMatrix),ce.projectionMatrixInverse.copy(le.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=bs*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ce){c=ce,d!==null&&(d.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ce){return p[ce]};let Le=null;function Xe(ce,le){if(h=le.getViewerPose(l||o),m=le,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ee=!1;be.length!==k.cameras.length&&(k.cameras.length=0,ee=!0);for(let E=0;E<be.length;E++){let j=be[E],Z=null;if(f!==null)Z=f.getViewport(j);else{let U=u.getViewSubImage(d,j);Z=U.viewport,E===0&&(e.setRenderTargetTextures(x,U.colorTexture,U.depthStencilTexture),e.setRenderTarget(x))}let B=A[E];B===void 0&&(B=new Yt,B.layers.enable(E),B.viewport=new at,A[E]=B),B.matrix.fromArray(j.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(j.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(Z.x,Z.y,Z.width,Z.height),E===0&&(k.matrix.copy(B.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ee===!0&&k.cameras.push(B)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let E=u.getDepthInformation(be[0]);E&&E.isValid&&E.texture&&g.init(E,s.renderState)}if(F&&F.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<be.length;E++){let j=be[E].camera;if(j){let Z=p[j];Z||(Z=new To,p[j]=Z);let B=u.getCameraImage(j);Z.sourceTexture=B}}}}for(let be=0;be<C.length;be++){let ee=R[be],F=C[be];ee!==null&&F!==void 0&&F.update(ee,le,l||o)}Le&&Le(ce,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Ue=new Bp;Ue.setAnimationLoop(Xe),this.setAnimationLoop=function(ce){Le=ce},this.dispose=function(){}}},ks=new Gn,hb=new Ze;function ub(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Jh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,x=S.envMapRotation;v&&(g.envMap.value=v,ks.copy(x),ks.x*=-1,ks.y*=-1,ks.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),g.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(ks)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function db(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){let x=v.program;n.uniformBlockBinding(S,x)}function l(S,v){let x=s[S.id];x===void 0&&(m(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",g));let C=v.program;n.updateUBOMapping(S,C);let R=e.render.frame;r[S.id]!==R&&(d(S),r[S.id]=R)}function h(S){let v=u();S.__bindingPointIndex=v;let x=i.createBuffer(),C=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],x=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let R=0,L=x.length;R<L;R++){let D=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,b=D.length;M<b;M++){let A=D[M];if(f(A,R,M,C)===!0){let k=A.__offset,q=Array.isArray(A.value)?A.value:[A.value],K=0;for(let X=0;X<q.length;X++){let H=q[X],V=_(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+K,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,K),K+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,x,C){let R=S.value,L=v+"_"+x;if(C[L]===void 0)return typeof R=="number"||typeof R=="boolean"?C[L]=R:C[L]=R.clone(),!0;{let D=C[L];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return C[L]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function m(S){let v=S.uniforms,x=0,C=16;for(let L=0,D=v.length;L<D;L++){let M=Array.isArray(v[L])?v[L]:[v[L]];for(let b=0,A=M.length;b<A;b++){let k=M[b],q=Array.isArray(k.value)?k.value:[k.value];for(let K=0,X=q.length;K<X;K++){let H=q[K],V=_(H),Y=x%C,re=Y%V.boundary,ue=Y+re;x+=re,ue!==0&&C-ue<V.storage&&(x+=C-ue),k.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=V.storage}}}let R=x%C;return R>0&&(x+=C-R),S.__size=x,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function g(S){let v=S.target;v.removeEventListener("dispose",g);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var kr=class{constructor(e={}){let{canvas:t=rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=ut;let R=0,L=0,D=null,M=-1,b=null,A=new at,k=new at,q=null,K=new We(0),X=0,H=t.width,V=t.height,Y=1,re=null,ue=null,xe=new at(0,0,H,V),Ce=new at(0,0,H,V),Le=!1,Xe=new Mr,Ue=!1,ce=!1,le=new Ze,be=new N,ee=new at,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function ye(){return D===null?Y:1}let E=n;function j(T,J){return t.getContext(T,J)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",we,!1),E===null){let J="webgl2";if(E=j(J,T),E===null)throw j(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,B,U,I,O,$,me,Te,w,y,G,Q,se,ie,Ee,P,oe,ae,te,fe,ve,_e,Se,De;function z(){Z=new Iy(E),Z.init(),_e=new ab(E,Z),B=new Sy(E,Z,e,_e),U=new rb(E,Z),B.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),I=new Ly(E),O=new qv,$=new ob(E,Z,U,O,B,_e,I),me=new Ty(x),Te=new Cy(x),w=new k0(E),Se=new by(E,w),y=new Py(E,w,I,Se),G=new Ny(E,y,w,I),te=new Uy(E,B,$),P=new wy(O),Q=new Xv(x,me,Te,Z,B,Se,P),se=new ub(x,O),ie=new Kv,Ee=new eb(Z),ae=new vy(x,me,Te,U,G,f,c),oe=new ib(x,G,B),De=new db(E,I,B,U),fe=new My(E,Z,I),ve=new Dy(E,Z,I),I.programs=Q.programs,x.capabilities=B,x.extensions=Z,x.properties=O,x.renderLists=ie,x.shadowMap=oe,x.state=U,x.info=I}z();let pe=new mu(x,E);this.xr=pe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(H,V,!1))},this.getSize=function(T){return T.set(H,V)},this.setSize=function(T,J,he=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,V=J,t.width=Math.floor(T*Y),t.height=Math.floor(J*Y),he===!0&&(t.style.width=T+"px",t.style.height=J+"px"),this.setViewport(0,0,T,J)},this.getDrawingBufferSize=function(T){return T.set(H*Y,V*Y).floor()},this.setDrawingBufferSize=function(T,J,he){H=T,V=J,Y=he,t.width=Math.floor(T*he),t.height=Math.floor(J*he),this.setViewport(0,0,T,J)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(xe)},this.setViewport=function(T,J,he,de){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,J,he,de),U.viewport(A.copy(xe).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,J,he,de){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,J,he,de),U.scissor(k.copy(Ce).multiplyScalar(Y).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){U.setScissorTest(Le=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(T=!0,J=!0,he=!0){let de=0;if(T){let ne=!1;if(D!==null){let Re=D.texture.format;ne=Re===Lc||Re===Dc||Re===Pc}if(ne){let Re=D.texture.type,Fe=Re===Pn||Re===is||Re===Pr||Re===Dr||Re===Cc||Re===Ic,He=ae.getClearColor(),ze=ae.getClearAlpha(),Ke=He.r,je=He.g,qe=He.b;Fe?(m[0]=Ke,m[1]=je,m[2]=qe,m[3]=ze,E.clearBufferuiv(E.COLOR,0,m)):(_[0]=Ke,_[1]=je,_[2]=qe,_[3]=ze,E.clearBufferiv(E.COLOR,0,_))}else de|=E.COLOR_BUFFER_BIT}J&&(de|=E.DEPTH_BUFFER_BIT),he&&(de|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ae.dispose(),ie.dispose(),Ee.dispose(),O.dispose(),me.dispose(),Te.dispose(),G.dispose(),Se.dispose(),De.dispose(),Q.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ri),pe.removeEventListener("sessionend",Sd),hs.stop()};function Ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=I.autoReset,J=oe.enabled,he=oe.autoUpdate,de=oe.needsUpdate,ne=oe.type;z(),I.autoReset=T,oe.enabled=J,oe.autoUpdate=he,oe.needsUpdate=de,oe.type=ne}function we(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let J=T.target;J.removeEventListener("dispose",ge),Ve(J)}function Ve(T){$e(T),O.remove(T)}function $e(T){let J=O.get(T).programs;J!==void 0&&(J.forEach(function(he){Q.releaseProgram(he)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,J,he,de,ne,Re){J===null&&(J=F);let Fe=ne.isMesh&&ne.matrixWorld.determinant()<0,He=ig(T,J,he,de,ne);U.setMaterial(de,Fe);let ze=he.index,Ke=1;if(de.wireframe===!0){if(ze=y.getWireframeAttribute(he),ze===void 0)return;Ke=2}let je=he.drawRange,qe=he.attributes.position,it=je.start*Ke,pt=(je.start+je.count)*Ke;Re!==null&&(it=Math.max(it,Re.start*Ke),pt=Math.min(pt,(Re.start+Re.count)*Ke)),ze!==null?(it=Math.max(it,0),pt=Math.min(pt,ze.count)):qe!=null&&(it=Math.max(it,0),pt=Math.min(pt,qe.count));let Et=pt-it;if(Et<0||Et===1/0)return;Se.setup(ne,de,He,he,ze);let bt,_t=fe;if(ze!==null&&(bt=w.get(ze),_t=ve,_t.setIndex(bt)),ne.isMesh)de.wireframe===!0?(U.setLineWidth(de.wireframeLinewidth*ye()),_t.setMode(E.LINES)):_t.setMode(E.TRIANGLES);else if(ne.isLine){let Ye=de.linewidth;Ye===void 0&&(Ye=1),U.setLineWidth(Ye*ye()),ne.isLineSegments?_t.setMode(E.LINES):ne.isLineLoop?_t.setMode(E.LINE_LOOP):_t.setMode(E.LINE_STRIP)}else ne.isPoints?_t.setMode(E.POINTS):ne.isSprite&&_t.setMode(E.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))_t.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ye=ne._multiDrawStarts,St=ne._multiDrawCounts,ot=ne._multiDrawCount,En=ze?w.get(ze).bytesPerElement:1,Zs=O.get(de).currentProgram.getUniforms();for(let An=0;An<ot;An++)Zs.setValue(E,"_gl_DrawID",An),_t.render(Ye[An]/En,St[An])}else if(ne.isInstancedMesh)_t.renderInstances(it,Et,ne.count);else if(he.isInstancedBufferGeometry){let Ye=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,St=Math.min(he.instanceCount,Ye);_t.renderInstances(it,Et,St)}else _t.render(it,Et)};function yt(T,J,he){T.transparent===!0&&T.side===Mn&&T.forceSinglePass===!1?(T.side=kt,T.needsUpdate=!0,pa(T,J,he),T.side=Jn,T.needsUpdate=!0,pa(T,J,he),T.side=Mn):pa(T,J,he)}this.compile=function(T,J,he=null){he===null&&(he=T),p=Ee.get(he),p.init(J),v.push(p),he.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),T!==he&&T.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights();let de=new Set;return T.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Re=ne.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){let He=Re[Fe];yt(He,he,ne),de.add(He)}else yt(Re,he,ne),de.add(Re)}),p=v.pop(),de},this.compileAsync=function(T,J,he=null){let de=this.compile(T,J,he);return new Promise(ne=>{function Re(){if(de.forEach(function(Fe){O.get(Fe).currentProgram.isReady()&&de.delete(Fe)}),de.size===0){ne(T);return}setTimeout(Re,10)}Z.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let lt=null;function Mi(T){lt&&lt(T)}function ri(){hs.stop()}function Sd(){hs.start()}let hs=new Bp;hs.setAnimationLoop(Mi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(T){lt=T,pe.setAnimationLoop(T),T===null?hs.stop():hs.start()},pe.addEventListener("sessionstart",ri),pe.addEventListener("sessionend",Sd),this.render=function(T,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(J),J=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,J,D),p=Ee.get(T,v.length),p.init(J),v.push(p),le.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Xe.setFromProjectionMatrix(le,jn,J.reversedDepth),ce=this.localClippingEnabled,Ue=P.init(this.clippingPlanes,ce),g=ie.get(T,S.length),g.init(),S.push(g),pe.enabled===!0&&pe.isPresenting===!0){let Re=x.xr.getDepthSensingMesh();Re!==null&&zl(Re,J,-1/0,x.sortObjects)}zl(T,J,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(re,ue),W=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,W&&ae.addToRenderList(g,T),this.info.render.frame++,Ue===!0&&P.beginShadows();let he=p.state.shadowsArray;oe.render(he,T,J),Ue===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=g.opaque,ne=g.transmissive;if(p.setupLights(),J.isArrayCamera){let Re=J.cameras;if(ne.length>0)for(let Fe=0,He=Re.length;Fe<He;Fe++){let ze=Re[Fe];Td(de,ne,T,ze)}W&&ae.render(T);for(let Fe=0,He=Re.length;Fe<He;Fe++){let ze=Re[Fe];wd(g,T,ze,ze.viewport)}}else ne.length>0&&Td(de,ne,T,J),W&&ae.render(T),wd(g,T,J);D!==null&&L===0&&($.updateMultisampleRenderTarget(D),$.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(x,T,J),Se.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Ue===!0&&P.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function zl(T,J,he,de){if(T.visible===!1)return;if(T.layers.test(J.layers)){if(T.isGroup)he=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(J);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Xe.intersectsSprite(T)){de&&ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(le);let Fe=G.update(T),He=T.material;He.visible&&g.push(T,Fe,He,he,ee.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Xe.intersectsObject(T))){let Fe=G.update(T),He=T.material;if(de&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ee.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),ee.copy(Fe.boundingSphere.center)),ee.applyMatrix4(T.matrixWorld).applyMatrix4(le)),Array.isArray(He)){let ze=Fe.groups;for(let Ke=0,je=ze.length;Ke<je;Ke++){let qe=ze[Ke],it=He[qe.materialIndex];it&&it.visible&&g.push(T,Fe,it,he,ee.z,qe)}}else He.visible&&g.push(T,Fe,He,he,ee.z,null)}}let Re=T.children;for(let Fe=0,He=Re.length;Fe<He;Fe++)zl(Re[Fe],J,he,de)}function wd(T,J,he,de){let ne=T.opaque,Re=T.transmissive,Fe=T.transparent;p.setupLightsView(he),Ue===!0&&P.setGlobalState(x.clippingPlanes,he),de&&U.viewport(A.copy(de)),ne.length>0&&fa(ne,J,he),Re.length>0&&fa(Re,J,he),Fe.length>0&&fa(Fe,J,he),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Td(T,J,he,de){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new gn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Dn:Pn,minFilter:Sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let Re=p.state.transmissionRenderTarget[de.id],Fe=de.viewport||A;Re.setSize(Fe.z*x.transmissionResolutionScale,Fe.w*x.transmissionResolutionScale);let He=x.getRenderTarget(),ze=x.getActiveCubeFace(),Ke=x.getActiveMipmapLevel();x.setRenderTarget(Re),x.getClearColor(K),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),W&&ae.render(he);let je=x.toneMapping;x.toneMapping=ni;let qe=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),Ue===!0&&P.setGlobalState(x.clippingPlanes,de),fa(T,he,de),$.updateMultisampleRenderTarget(Re),$.updateRenderTargetMipmap(Re),Z.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let pt=0,Et=J.length;pt<Et;pt++){let bt=J[pt],_t=bt.object,Ye=bt.geometry,St=bt.material,ot=bt.group;if(St.side===Mn&&_t.layers.test(de.layers)){let En=St.side;St.side=kt,St.needsUpdate=!0,Ed(_t,he,de,Ye,St,ot),St.side=En,St.needsUpdate=!0,it=!0}}it===!0&&($.updateMultisampleRenderTarget(Re),$.updateRenderTargetMipmap(Re))}x.setRenderTarget(He,ze,Ke),x.setClearColor(K,X),qe!==void 0&&(de.viewport=qe),x.toneMapping=je}function fa(T,J,he){let de=J.isScene===!0?J.overrideMaterial:null;for(let ne=0,Re=T.length;ne<Re;ne++){let Fe=T[ne],He=Fe.object,ze=Fe.geometry,Ke=Fe.group,je=Fe.material;je.allowOverride===!0&&de!==null&&(je=de),He.layers.test(he.layers)&&Ed(He,J,he,ze,je,Ke)}}function Ed(T,J,he,de,ne,Re){T.onBeforeRender(x,J,he,de,ne,Re),T.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ne.onBeforeRender(x,J,he,de,T,Re),ne.transparent===!0&&ne.side===Mn&&ne.forceSinglePass===!1?(ne.side=kt,ne.needsUpdate=!0,x.renderBufferDirect(he,J,de,ne,T,Re),ne.side=Jn,ne.needsUpdate=!0,x.renderBufferDirect(he,J,de,ne,T,Re),ne.side=Mn):x.renderBufferDirect(he,J,de,ne,T,Re),T.onAfterRender(x,J,he,de,ne,Re)}function pa(T,J,he){J.isScene!==!0&&(J=F);let de=O.get(T),ne=p.state.lights,Re=p.state.shadowsArray,Fe=ne.state.version,He=Q.getParameters(T,ne.state,Re,J,he),ze=Q.getProgramCacheKey(He),Ke=de.programs;de.environment=T.isMeshStandardMaterial?J.environment:null,de.fog=J.fog,de.envMap=(T.isMeshStandardMaterial?Te:me).get(T.envMap||de.environment),de.envMapRotation=de.environment!==null&&T.envMap===null?J.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",ge),Ke=new Map,de.programs=Ke);let je=Ke.get(ze);if(je!==void 0){if(de.currentProgram===je&&de.lightsStateVersion===Fe)return Rd(T,He),je}else He.uniforms=Q.getUniforms(T),T.onBeforeCompile(He,x),je=Q.acquireProgram(He,ze),Ke.set(ze,je),de.uniforms=He.uniforms;let qe=de.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=P.uniform),Rd(T,He),de.needsLights=rg(T),de.lightsStateVersion=Fe,de.needsLights&&(qe.ambientLightColor.value=ne.state.ambient,qe.lightProbe.value=ne.state.probe,qe.directionalLights.value=ne.state.directional,qe.directionalLightShadows.value=ne.state.directionalShadow,qe.spotLights.value=ne.state.spot,qe.spotLightShadows.value=ne.state.spotShadow,qe.rectAreaLights.value=ne.state.rectArea,qe.ltc_1.value=ne.state.rectAreaLTC1,qe.ltc_2.value=ne.state.rectAreaLTC2,qe.pointLights.value=ne.state.point,qe.pointLightShadows.value=ne.state.pointShadow,qe.hemisphereLights.value=ne.state.hemi,qe.directionalShadowMap.value=ne.state.directionalShadowMap,qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,qe.spotShadowMap.value=ne.state.spotShadowMap,qe.spotLightMatrix.value=ne.state.spotLightMatrix,qe.spotLightMap.value=ne.state.spotLightMap,qe.pointShadowMap.value=ne.state.pointShadowMap,qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=je,de.uniformsList=null,je}function Ad(T){if(T.uniformsList===null){let J=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(J.seq,T.uniforms)}return T.uniformsList}function Rd(T,J){let he=O.get(T);he.outputColorSpace=J.outputColorSpace,he.batching=J.batching,he.batchingColor=J.batchingColor,he.instancing=J.instancing,he.instancingColor=J.instancingColor,he.instancingMorph=J.instancingMorph,he.skinning=J.skinning,he.morphTargets=J.morphTargets,he.morphNormals=J.morphNormals,he.morphColors=J.morphColors,he.morphTargetsCount=J.morphTargetsCount,he.numClippingPlanes=J.numClippingPlanes,he.numIntersection=J.numClipIntersection,he.vertexAlphas=J.vertexAlphas,he.vertexTangents=J.vertexTangents,he.toneMapping=J.toneMapping}function ig(T,J,he,de,ne){J.isScene!==!0&&(J=F),$.resetTextureUnits();let Re=J.fog,Fe=de.isMeshStandardMaterial?J.environment:null,He=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ct,ze=(de.isMeshStandardMaterial?Te:me).get(de.envMap||Fe),Ke=de.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,je=!!he.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),qe=!!he.morphAttributes.position,it=!!he.morphAttributes.normal,pt=!!he.morphAttributes.color,Et=ni;de.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Et=x.toneMapping);let bt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,_t=bt!==void 0?bt.length:0,Ye=O.get(de),St=p.state.lights;if(Ue===!0&&(ce===!0||T!==b)){let pn=T===b&&de.id===M;P.setState(de,T,pn)}let ot=!1;de.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==St.state.version||Ye.outputColorSpace!==He||ne.isBatchedMesh&&Ye.batching===!1||!ne.isBatchedMesh&&Ye.batching===!0||ne.isBatchedMesh&&Ye.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ye.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ye.instancing===!1||!ne.isInstancedMesh&&Ye.instancing===!0||ne.isSkinnedMesh&&Ye.skinning===!1||!ne.isSkinnedMesh&&Ye.skinning===!0||ne.isInstancedMesh&&Ye.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ye.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ye.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ye.instancingMorph===!1&&ne.morphTexture!==null||Ye.envMap!==ze||de.fog===!0&&Ye.fog!==Re||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==P.numPlanes||Ye.numIntersection!==P.numIntersection)||Ye.vertexAlphas!==Ke||Ye.vertexTangents!==je||Ye.morphTargets!==qe||Ye.morphNormals!==it||Ye.morphColors!==pt||Ye.toneMapping!==Et||Ye.morphTargetsCount!==_t)&&(ot=!0):(ot=!0,Ye.__version=de.version);let En=Ye.currentProgram;ot===!0&&(En=pa(de,J,ne));let Zs=!1,An=!1,eo=!1,wt=En.getUniforms(),Fn=Ye.uniforms;if(U.useProgram(En.program)&&(Zs=!0,An=!0,eo=!0),de.id!==M&&(M=de.id,An=!0),Zs||b!==T){U.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),wt.setValue(E,"projectionMatrix",T.projectionMatrix),wt.setValue(E,"viewMatrix",T.matrixWorldInverse);let yn=wt.map.cameraPosition;yn!==void 0&&yn.setValue(E,be.setFromMatrixPosition(T.matrixWorld)),B.logarithmicDepthBuffer&&wt.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&wt.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,An=!0,eo=!0)}if(ne.isSkinnedMesh){wt.setOptional(E,ne,"bindMatrix"),wt.setOptional(E,ne,"bindMatrixInverse");let pn=ne.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),wt.setValue(E,"boneTexture",pn.boneTexture,$))}ne.isBatchedMesh&&(wt.setOptional(E,ne,"batchingTexture"),wt.setValue(E,"batchingTexture",ne._matricesTexture,$),wt.setOptional(E,ne,"batchingIdTexture"),wt.setValue(E,"batchingIdTexture",ne._indirectTexture,$),wt.setOptional(E,ne,"batchingColorTexture"),ne._colorsTexture!==null&&wt.setValue(E,"batchingColorTexture",ne._colorsTexture,$));let Bn=he.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&te.update(ne,he,En),(An||Ye.receiveShadow!==ne.receiveShadow)&&(Ye.receiveShadow=ne.receiveShadow,wt.setValue(E,"receiveShadow",ne.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Fn.envMap.value=ze,Fn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&J.environment!==null&&(Fn.envMapIntensity.value=J.environmentIntensity),An&&(wt.setValue(E,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&sg(Fn,eo),Re&&de.fog===!0&&se.refreshFogUniforms(Fn,Re),se.refreshMaterialUniforms(Fn,de,Y,V,p.state.transmissionRenderTarget[T.id]),Br.upload(E,Ad(Ye),Fn,$)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Br.upload(E,Ad(Ye),Fn,$),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&wt.setValue(E,"center",ne.center),wt.setValue(E,"modelViewMatrix",ne.modelViewMatrix),wt.setValue(E,"normalMatrix",ne.normalMatrix),wt.setValue(E,"modelMatrix",ne.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let pn=de.uniformsGroups;for(let yn=0,Vl=pn.length;yn<Vl;yn++){let us=pn[yn];De.update(us,En),De.bind(us,En)}}return En}function sg(T,J){T.ambientLightColor.needsUpdate=J,T.lightProbe.needsUpdate=J,T.directionalLights.needsUpdate=J,T.directionalLightShadows.needsUpdate=J,T.pointLights.needsUpdate=J,T.pointLightShadows.needsUpdate=J,T.spotLights.needsUpdate=J,T.spotLightShadows.needsUpdate=J,T.rectAreaLights.needsUpdate=J,T.hemisphereLights.needsUpdate=J}function rg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,J,he){let de=O.get(T);de.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),O.get(T.texture).__webglTexture=J,O.get(T.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:he,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,J){let he=O.get(T);he.__webglFramebuffer=J,he.__useDefaultFramebuffer=J===void 0};let og=E.createFramebuffer();this.setRenderTarget=function(T,J=0,he=0){D=T,R=J,L=he;let de=!0,ne=null,Re=!1,Fe=!1;if(T){let ze=O.get(T);if(ze.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(E.FRAMEBUFFER,null),de=!1;else if(ze.__webglFramebuffer===void 0)$.setupRenderTarget(T);else if(ze.__hasExternalTextures)$.rebindTextures(T,O.get(T.texture).__webglTexture,O.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&O.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(T)}}let Ke=T.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Fe=!0);let je=O.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[J])?ne=je[J][he]:ne=je[J],Re=!0):T.samples>0&&$.useMultisampledRTT(T)===!1?ne=O.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?ne=je[he]:ne=je,A.copy(T.viewport),k.copy(T.scissor),q=T.scissorTest}else A.copy(xe).multiplyScalar(Y).floor(),k.copy(Ce).multiplyScalar(Y).floor(),q=Le;if(he!==0&&(ne=og),U.bindFramebuffer(E.FRAMEBUFFER,ne)&&de&&U.drawBuffers(T,ne),U.viewport(A),U.scissor(k),U.setScissorTest(q),Re){let ze=O.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+J,ze.__webglTexture,he)}else if(Fe){let ze=J;for(let Ke=0;Ke<T.textures.length;Ke++){let je=O.get(T.textures[Ke]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ke,je.__webglTexture,he,ze)}}else if(T!==null&&he!==0){let ze=O.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ze.__webglTexture,he)}M=-1},this.readRenderTargetPixels=function(T,J,he,de,ne,Re,Fe,He=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=O.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){U.bindFramebuffer(E.FRAMEBUFFER,ze);try{let Ke=T.textures[He],je=Ke.format,qe=Ke.type;if(!B.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=T.width-de&&he>=0&&he<=T.height-ne&&(T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+He),E.readPixels(J,he,de,ne,_e.convert(je),_e.convert(qe),Re))}finally{let Ke=D!==null?O.get(D).__webglFramebuffer:null;U.bindFramebuffer(E.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,J,he,de,ne,Re,Fe,He=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=O.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze)if(J>=0&&J<=T.width-de&&he>=0&&he<=T.height-ne){U.bindFramebuffer(E.FRAMEBUFFER,ze);let Ke=T.textures[He],je=Ke.format,qe=Ke.type;if(!B.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,it),E.bufferData(E.PIXEL_PACK_BUFFER,Re.byteLength,E.STREAM_READ),T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+He),E.readPixels(J,he,de,ne,_e.convert(je),_e.convert(qe),0);let pt=D!==null?O.get(D).__webglFramebuffer:null;U.bindFramebuffer(E.FRAMEBUFFER,pt);let Et=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await op(E,Et,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,it),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Re),E.deleteBuffer(it),E.deleteSync(Et),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,J=null,he=0){let de=Math.pow(2,-he),ne=Math.floor(T.image.width*de),Re=Math.floor(T.image.height*de),Fe=J!==null?J.x:0,He=J!==null?J.y:0;$.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,he,0,0,Fe,He,ne,Re),U.unbindTexture()};let ag=E.createFramebuffer(),cg=E.createFramebuffer();this.copyTextureToTexture=function(T,J,he=null,de=null,ne=0,Re=null){Re===null&&(ne!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=ne,ne=0):Re=0);let Fe,He,ze,Ke,je,qe,it,pt,Et,bt=T.isCompressedTexture?T.mipmaps[Re]:T.image;if(he!==null)Fe=he.max.x-he.min.x,He=he.max.y-he.min.y,ze=he.isBox3?he.max.z-he.min.z:1,Ke=he.min.x,je=he.min.y,qe=he.isBox3?he.min.z:0;else{let Bn=Math.pow(2,-ne);Fe=Math.floor(bt.width*Bn),He=Math.floor(bt.height*Bn),T.isDataArrayTexture?ze=bt.depth:T.isData3DTexture?ze=Math.floor(bt.depth*Bn):ze=1,Ke=0,je=0,qe=0}de!==null?(it=de.x,pt=de.y,Et=de.z):(it=0,pt=0,Et=0);let _t=_e.convert(J.format),Ye=_e.convert(J.type),St;J.isData3DTexture?($.setTexture3D(J,0),St=E.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($.setTexture2DArray(J,0),St=E.TEXTURE_2D_ARRAY):($.setTexture2D(J,0),St=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,J.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,J.unpackAlignment);let ot=E.getParameter(E.UNPACK_ROW_LENGTH),En=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Zs=E.getParameter(E.UNPACK_SKIP_PIXELS),An=E.getParameter(E.UNPACK_SKIP_ROWS),eo=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,bt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,bt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ke),E.pixelStorei(E.UNPACK_SKIP_ROWS,je),E.pixelStorei(E.UNPACK_SKIP_IMAGES,qe);let wt=T.isDataArrayTexture||T.isData3DTexture,Fn=J.isDataArrayTexture||J.isData3DTexture;if(T.isDepthTexture){let Bn=O.get(T),pn=O.get(J),yn=O.get(Bn.__renderTarget),Vl=O.get(pn.__renderTarget);U.bindFramebuffer(E.READ_FRAMEBUFFER,yn.__webglFramebuffer),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,Vl.__webglFramebuffer);for(let us=0;us<ze;us++)wt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,O.get(T).__webglTexture,ne,qe+us),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,O.get(J).__webglTexture,Re,Et+us)),E.blitFramebuffer(Ke,je,Fe,He,it,pt,Fe,He,E.DEPTH_BUFFER_BIT,E.NEAREST);U.bindFramebuffer(E.READ_FRAMEBUFFER,null),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ne!==0||T.isRenderTargetTexture||O.has(T)){let Bn=O.get(T),pn=O.get(J);U.bindFramebuffer(E.READ_FRAMEBUFFER,ag),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,cg);for(let yn=0;yn<ze;yn++)wt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Bn.__webglTexture,ne,qe+yn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Bn.__webglTexture,ne),Fn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pn.__webglTexture,Re,Et+yn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,pn.__webglTexture,Re),ne!==0?E.blitFramebuffer(Ke,je,Fe,He,it,pt,Fe,He,E.COLOR_BUFFER_BIT,E.NEAREST):Fn?E.copyTexSubImage3D(St,Re,it,pt,Et+yn,Ke,je,Fe,He):E.copyTexSubImage2D(St,Re,it,pt,Ke,je,Fe,He);U.bindFramebuffer(E.READ_FRAMEBUFFER,null),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Fn?T.isDataTexture||T.isData3DTexture?E.texSubImage3D(St,Re,it,pt,Et,Fe,He,ze,_t,Ye,bt.data):J.isCompressedArrayTexture?E.compressedTexSubImage3D(St,Re,it,pt,Et,Fe,He,ze,_t,bt.data):E.texSubImage3D(St,Re,it,pt,Et,Fe,He,ze,_t,Ye,bt):T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Re,it,pt,Fe,He,_t,Ye,bt.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Re,it,pt,bt.width,bt.height,_t,bt.data):E.texSubImage2D(E.TEXTURE_2D,Re,it,pt,Fe,He,_t,Ye,bt);E.pixelStorei(E.UNPACK_ROW_LENGTH,ot),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,En),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Zs),E.pixelStorei(E.UNPACK_SKIP_ROWS,An),E.pixelStorei(E.UNPACK_SKIP_IMAGES,eo),Re===0&&J.generateMipmaps&&E.generateMipmap(St),U.unbindTexture()},this.initRenderTarget=function(T){O.get(T).__webglFramebuffer===void 0&&$.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$.setTextureCube(T,0):T.isData3DTexture?$.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$.setTexture2DArray(T,0):$.setTexture2D(T,0),U.unbindTexture()},this.resetState=function(){R=0,L=0,D=null,U.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Gp=[{id:"soft",name:"奶油柔光",back:"#31565e",contact:.77,params:{preset:"soft",env:.73,turn:0,exposure:-.06,box:2.6,width:1,strip:5.8,band:1,card:1.55,flag:.94,angle:-131,height:56,color:"#fff0da",power:2.5,fill:.36,rimColor:"#d8edff",rim:1.12,shadow:.83,softness:3.3}},{id:"strip",name:"高反差条灯",back:"#7890ac",contact:.93,params:{preset:"strip",env:.9,turn:-28,exposure:-.1,box:3.1,width:.74,strip:11.8,band:1.08,card:.85,flag:1,angle:119,height:43,color:"#e0eeff",power:3.15,fill:.2,rimColor:"#c0e5ff",rim:1.8,shadow:.88,softness:1.85}},{id:"sunset",name:"日落金辉",back:"#91513f",contact:.8,params:{preset:"sunset",env:.83,turn:32,exposure:.12,box:3.8,width:1.26,strip:4.6,band:1.3,card:1.2,flag:.85,angle:-107,height:36,color:"#ffbb70",power:3.35,fill:.31,rimColor:"#ffeaca",rim:1.3,shadow:.82,softness:4}},{id:"neon",name:"蓝紫夜景",back:"#473780",contact:.88,params:{preset:"neon",env:.89,turn:-17,exposure:-.18,box:3.7,width:.88,strip:8.4,band:1.22,card:1.1,flag:.97,angle:-86,height:42,color:"#48c8ff",power:3.6,fill:.12,rimColor:"#ff44bd",rim:3.4,shadow:.92,softness:2.75}}];var Pe=i=>document.querySelector(i),Vr=i=>[...document.querySelectorAll(i)],_i=(i,e)=>i.setAttribute("aria-pressed",String(e)),Xp="coast.booth.completed.1",xu=[["metal","金属感","塑料","金属","向右拉出金属反光"],["gloss","光泽","哑光","镜面","向右让倒影更清晰"],["soft","高光柔和","锐利","柔和","只调表面漆层的亮斑，玩具漆感为零时先提高漆感"],["toy","玩具漆感","原色","亮漆","向右加强表面透明漆层的光泽"],["vivid","色彩鲜艳","淡雅","鲜艳","保留零件的原有色相，灰白色请先选一个颜色"]],yu=[["珊瑚红","#ed5842"],["杏橙","#ff9d58"],["金黄","#ffd064"],["薄荷绿","#4dd5ae"],["海蓝","#69aaf2"],["紫罗兰","#b885f5"],["米白","#fff1d7"],["墨黑","#29253a"]];function Wp(i,e,t){let n=document.createElement("button");return n.type="button",n.title=e,n.setAttribute("aria-label",e),n.onclick=t,i.append(n),n}function fb(i){i.style.setProperty("--pct",(i.value-i.min)/(i.max-i.min)*100+"%")}function Hr(i,e){let t=i.parentElement.querySelector("output");e!==void 0&&(i.value=e),fb(i),t.value=Math.round((i.value-i.min)/(i.max-i.min)*100)}function pb(){try{return localStorage.getItem(Xp)==="1"}catch{return!1}}function qp({mats:i,view:e,names:t,message:n,syncFields:s,scheduleTiles:r,show:o,pane:a,select:c,active:l}){let{state:h,rig:u}=e,d=Pe("#booth"),f=Pe("#a-guide"),m=Pe("#a-part"),_=Pe("#a-exposure input"),g=new Map,p=[],S=!0,v=pb()?-1:0,x=!1,C,R=null,L=-1,D="",M=()=>t[h.index]||"乐器",b=()=>h.index>=0&&e.iconItems[h.index].includes(i.selected()),A=()=>S&&l(),k=ee=>ee.scope==="family"?"整件"+M():ee.name;function q(ee){S=ee,d.classList.toggle("artist",ee),_i(Pe("#a-simple"),ee),_i(Pe("#a-pro"),!ee),Pe(ee?"#a-download":"#b-export").append(Pe("#b-out"),Pe("#b-png")),Pe("#b-png").textContent=ee?"导出图片":"导出 PNG ↓",Pe("#b-png").title="下载当前视角的 PNG 图片",Pe("#b-apply").title="将本次修改带回三维录音台。需要下次继续编辑时，请先保存方案",Pe("#b-save").title="下载可重新编辑的方案文件，包含图片、材质与灯光",Pe("#b-load").title="从本地载入方案文件",Pe("#b-ab").textContent=ee?h.ab?"退出对比":"前后对比":"A / B 对照",Pe("#b-spin").textContent=h.spin?"暂停旋转":"自动旋转",Pe("#b-frame").title="仅恢复相机位置，保留材质和灯光",Pe("[data-obj=solo]").textContent=ee?"看乐器":"独立乐器",Pe("[data-obj=cart]").textContent=ee?"看卡匣":"连卡匣",ee&&(Pe("#b-pass").value=h.pass="pbr",e.sync()),ee||a("finish"),f.hidden=!ee||v<0,X()}function K(ee){if(ee===S)return;let F=i.artistState();i.artistEnd();let W=i.selected(),ye=h.index;q(ee),ee&&!b()?o(ye<0?3:ye):ee&&["ball","part"].includes(h.mode)?o(ye,"solo",W):(i.filterParts(ye<0?null:ee||h.mode!=="cart"?e.iconItems[ye]:e.cartItems[ye]),i.pick(W),ee&&F.scope==="family"&&i.setScope("family"),!ee&&F.scope==="family"&&h.mode==="solo"&&i.setScope("family")),s(),Le(),e.invalidate()}function X(){Vr(".a-nudge").forEach(Z=>Z.classList.remove("a-nudge")),f.hidden=!S||v<0;let ee=i.artistState();if(R&&R.key===D){let Z=Vr("[data-recipe]").find(B=>B.dataset.recipe===R.id);Z&&_i(Z,!0)}if(f.hidden)return;let F=[["换材质","已选"+k(ee)+"。点下方的「镜面铬」试试银色。","试试镜面铬","[data-recipe=chrome]"],["选灯光","选择一张灯光图，观察反光和阴影的变化。","试试日落","[data-look=sunset]"],["看对比","点「前后对比」，在相同灯光下看材质变化。","开启对比","#b-ab"],["完成","拖动分界线看差异。点「保存方案」下载文件，点「应用到录音台」看实机效果。","知道了",null]],[W,ye,E,j]=F[v];Pe("#a-step").textContent=(v<3?v+1+" / 3　":"✓　")+W,Pe("#a-tip").textContent=ye,Pe("#a-next").textContent=E,Pe("#a-skip").hidden=v===3,j&&Pe(j)?.classList.add("a-nudge")}function H(){v=-1,X();try{localStorage.setItem(Xp,"1")}catch{}}function V(ee){!S||ee!==v||(v++,X())}Pe("#a-skip").onclick=H,Pe("#a-next").onclick=()=>{v===0?(Pe("#b-tint").checked=!1,Pe("[data-recipe=chrome]")||(Pe("#b-cat").value="全部材质",Pe("#b-cat").dispatchEvent(new Event("change"))),Pe("[data-recipe=chrome]").click()):v===1?Pe("[data-look=sunset]").click():v===2?h.ab?V(2):Pe("#b-ab").click():H()},Pe("#a-tour").onclick=()=>{K(!0),v=0,X(),f.scrollIntoView({block:"nearest"})},Pe("#a-pro").onclick=()=>K(!1),Pe("#a-simple").onclick=()=>K(!0);function Y(ee){i.setScope(ee),ee==="one"&&e.highlight(i.selected()),X()}Pe("#a-whole").onclick=()=>Y("family"),Pe("#a-one").onclick=()=>Y("one"),Pe("#a-zoom").onclick=()=>e.aim("macro",i.selected()),m.onchange=()=>{let ee=e.iconItems[h.index].find(F=>F.userData.part===m.value);ee&&c(ee)},Pe("#a-undo").onclick=()=>{i.undo(),n("已撤销上一次材质操作",1250)},Pe("#a-redo").onclick=()=>{i.redo(),n("已重做材质操作",1250)},Pe("#a-polish").onclick=()=>{Y("family"),Pe("#b-sample").click(),V(0)},Pe("#a-reset").onclick=()=>{Y("family"),Pe("#b-original").click()},window.addEventListener("keydown",ee=>{if(!A()||ee.defaultPrevented||ee.target.matches("input[type=text],textarea,select"))return;if(ee.key==="Escape"&&h.ab){Pe("#b-ab").click();return}if(!ee.ctrlKey&&!ee.metaKey)return;let F=ee.key.toLowerCase();F!=="z"&&F!=="y"||(ee.preventDefault(),Pe(F==="y"||ee.shiftKey?"#a-redo":"#a-undo").click())});for(let[ee,F,W,ye,E]of xu){let j=document.createElement("label");j.className="a-range",j.title=E,j.innerHTML="<span>"+F+"</span><small>"+W+" <i>—</i> "+ye+'</small><input type="range" min="0" max="100" step="1"><output></output>',Pe("#a-slides").append(j);let Z=j.querySelector("input");Z.dataset.feel=ee,Z.setAttribute("aria-label",F),g.set(ee,Z),Z.oninput=()=>{ee==="vivid"&&/^#([a-f\d]{2})\1\1$/i.test(i.artistState().color)&&n("灰白色没有色相，请先选一个颜色",1800),ee==="soft"&&!i.artistState().toy&&n("先增加「玩具漆感」，再看漆层的高光",2100),i.artistEdit(ee,+Z.value)},Z.onchange=Z.onblur=()=>{i.artistEnd(),Ce(i.artistState())}}for(let[ee,F]of yu){let W=Wp(Pe("#a-colors"),ee,()=>{i.artistEdit("color",F),i.artistEnd()});W.style.backgroundColor=F,W.dataset.paint=F}Pe("#a-color").oninput=ee=>i.artistEdit("color",ee.target.value),Pe("#a-color").onchange=Pe("#a-color").onblur=()=>i.artistEnd();function re(){return{params:{...u.params},back:h.back,contact:h.contact,hdr:u.getHDR()}}function ue(ee){u.restoreHDR(ee.hdr||null),Object.assign(u.params,ee.params),h.back=ee.back,h.contact=ee.contact,u.update(),s(),e.invalidate(),r(!0),xe()}for(let ee of Gp){let F=Wp(Pe("#a-looks"),ee.name,()=>{ue(ee),V(1)});F.dataset.look=ee.id;let W=document.createElement("img"),ye=document.createElement("span");W.alt="",ye.textContent=ee.name,F.append(W,ye),F.title=ee.name+" · 预览图为标准样板，选用后替换当前棚光与背景",p.push({b:F,img:W,look:ee})}function xe(){if(A()){for(let{b:ee,img:F,look:W}of p){let ye="lights/"+(h.index<0?3:h.index)+"-"+W.id+".webp";F.getAttribute("src")!==ye&&(F.src=ye),_i(ee,!u.getHDR()&&u.params.preset===W.id&&h.back===W.back)}Pe("#a-linked").textContent=[Pe("#b-score").checked?"乐谱图标":"",Pe("#b-transfer").checked?"环境反射":""].filter(Boolean).join("、")||"关闭",Pe("#a-music").checked=Pe("#b-score").checked,Pe("#a-environment").checked=Pe("#b-transfer").checked,Hr(_,u.params.exposure)}}Pe("#a-relight").onclick=()=>{ue(C),n("已恢复入棚时的灯光与背景",1500)},_.oninput=()=>{u.params.exposure=+_.value,Hr(_),e.invalidate(!1)},_.onchange=()=>{s(),r(!0)},Pe("#a-music").onchange=ee=>{Pe("#b-score").checked=ee.target.checked,xe()},Pe("#a-environment").onchange=ee=>{Pe("#b-transfer").checked=ee.target.checked,xe()},Pe("#a-sync details").ontoggle=ee=>{ee.target.open&&A()&&Pe("#a-sync").scrollIntoView({block:"nearest"})};function Ce(ee){if(!A()||x)return;let F=ee.scope==="family";_i(Pe("#a-whole"),F),_i(Pe("#a-one"),!F),Pe("#a-whole").textContent="整件"+M(),Pe("#a-parts").hidden=F,Pe("#a-count").textContent="将修改 "+ee.count+" 个零件",Pe("#a-dest").textContent="点选可更换"+(F?"整件"+M():"「"+ee.name+"」")+"的材质",Pe("#b-name").textContent=F?M()+"　·　整件":M()+"　/　"+ee.name,Pe("#a-title").textContent=M(),Pe("#a-polish").textContent="精修整件"+M(),Pe("#a-reset").textContent="还原整件"+M(),m.value=ee.part,Pe("#a-undo").disabled=!ee.undo,Pe("#a-redo").disabled=!ee.redo;for(let[W,ye]of g)Hr(ye,ee[W]);Pe("#a-color").value=ee.color,Vr("[data-paint]").forEach(W=>_i(W,ee.color===W.dataset.paint)),D=JSON.stringify([ee.part,ee.scope,i.currentValues()]),R&&R.key!==D&&(Vr("[data-recipe][aria-pressed=true]").forEach(W=>_i(W,!1)),R=null)}function Le(){if(!(!A()||h.index<0)){if(L!==h.index){L=h.index;let ee=Vr("#material .mat3-pick option").filter(F=>F.title);m.replaceChildren(...ee.map(F=>new Option(F.textContent,F.title)))}xe(),Ce(i.artistState()),X(),Pe("#a-gestures").textContent=h.ab?"拖动分界线看对比　·　退出对比后可选零件":"点选零件　·　拖动旋转　·　滚轮缩放",Pe("#b-ab").textContent=h.ab?"退出对比":"前后对比"}}function Xe(){if(!A())return;let ee=i.artistState();Pe("#a-side").scrollTop=0,e.highlight(i.selected()),n("只改「"+ee.name+"」　·　点「整件"+M()+"」可切回整体",1900)}function Ue(ee){x=!0,L=-1,R=null,q(ee),v>=0&&(v=0)}function ce(){C=re(),x=!1,Le()}function le(ee){S&&(Vr("[data-recipe][aria-pressed=true]").forEach(F=>_i(F,!1)),R={id:ee.dataset.recipe,key:D},_i(ee,!0),V(0))}function be(){h.ab?V(2):v===3&&H()}return i.onRefresh(Ce),{get simple(){return S},begin:Ue,ready:ce,piece:Le,selected:Xe,recipe:le,compared:be,updateGuide:X,switchMode:K}}function dn(i,e,t,n,s,r,o,a,c={}){return{id:i,name:e,group:t,values:{color:n,roughness:s,metalness:r,clearcoat:o,clearcoatRoughness:a,emissive:"#000000",emissiveIntensity:0,opacity:1,envMapIntensity:1,transmission:0,ior:1.5,thickness:0,surface:"stock",density:1,relief:.45,...c}}}var Wn=[dn("brass","抛光黄铜","金属","#ffbc4a",.18,1,.05,.17,{envMapIntensity:1.23}),dn("chrome","镜面铬","金属","#e5ecf6",.14,1,0,.1,{envMapIntensity:1.16}),dn("aluminium","拉丝铝","金属","#bed0df",.34,1,.04,.32,{surface:"brushed",density:1.14,relief:.19}),dn("copper","玫瑰铜","金属","#ffa57c",.235,1,.09,.12,{envMapIntensity:1.06}),dn("abs","奶油 ABS","塑料","#f1c997",.369,0,.14,.28,{surface:"grain",density:1.55,relief:.1}),dn("toy","薄荷玩具","塑料","#70d7ac",.258,0,.4,.18),dn("frost","磨砂塑料","塑料","#94b5fc",.56,0,.05,.52,{surface:"grain",density:1.34,relief:.29}),dn("ivory","象牙白键","塑料","#fff1d4",.253,0,.49,.21),dn("piano","紫晶烤漆","漆面","#af55e2",.165,0,.89,.093,{envMapIntensity:1.17}),dn("enamel","橘红珐琅","漆面","#ec5127",.23,0,.79,.125),dn("maple","清漆枫木","漆面","#e59a51",.36,0,.68,.21,{surface:"wood",density:1.6,relief:.145}),dn("rubber","石墨橡胶","软材","#262b32",.798,0,0,.53,{surface:"grain",density:1.15,relief:.19}),dn("skin","自然鼓皮","软材","#dfc198",.538,0,.04,.53,{surface:"linen",density:2.23,relief:.13}),dn("paper","纤维纸","软材","#eee1c5",.721,0,.01,.56,{surface:"grain",density:1.2,relief:.23}),dn("acrylic","海蓝亚克力","透光","#b7f9ee",.122,0,.3,.12,{transmission:.82,ior:1.49,thickness:.26}),dn("glass","烟色玻璃","透光","#aac5d5",.06,0,.57,.07,{transmission:.965,ior:1.52,thickness:.1})];function mb(i){let e=i==="wood-color",t=e?"wood":i,n=256,s=new Uint8Array(n*n*(e?4:1)),r=new Float32Array(n*n),o=90210;for(let l=0;l<r.length;l++)o=Math.imul(o,1664525)+1013904223>>>0,r[l]=o/2147483648-1;function a(l,h,u,d=u){l/=u,h/=d;let f=Math.floor(l),m=Math.floor(h),_=l-f,g=h-m,p=n/u,S=n/d,v=m*n,x=(m+1)%S*n,C=(f+1)%p;return(r[v+f]*(1-_)+r[v+C]*_)*(1-g)+(r[x+f]*(1-_)+r[x+C]*_)*g}for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=r[l*n+h],d;if(t==="brushed")d=.45*a(h,l,32,1)+.27*a(h,l,16,2)+.2*a(h,l,128,4)+.08*u;else if(t==="linen"){let f=Math.PI*h/4,m=Math.PI*l/4,_=.5+.5*Math.sin(f*.5)*Math.sin(m*.5);d=-.78*(_*Math.cos(f)+(1-_)*Math.cos(m))+.12*u+.1*a(h,l,4)}else if(t==="wood"){let f=(h+7*a(h,l,64,64)+1.5*a(h,l,16,64))/256,m=Math.PI*2*f,_=Math.sin(11*m+.9*a(h,l,32,64)),g=Math.pow(Math.max(0,Math.sin(24*m)),6);d=_*.27-g*.44+.17*a(h,l,2,32)+.07*u}else d=.5*a(h,l,2)+.26*a(h,l,4)+.24*u;if(!e)s[l*n+h]=Math.round((d*.5+.5)*255);else{let f=Math.max(0,Math.min(1,.35-d*.94)),m=4*(l*n+h);s[m]=255-95*f,s[m+1]=255-151*f,s[m+2]=255-176*f,s[m+3]=255}}let c=new ui(s,n,n,e?nn:Ur);return c.name="Coast / "+i,c.channel=1,c.wrapS=c.wrapT=cn,c.generateMipmaps=!0,c.magFilter=Mt,c.minFilter=Sn,c.needsUpdate=!0,c}var na=new Map;function dl(i){na.has(i)||na.set(i,{texture:mb(i),refs:0});let e=na.get(i);return e.refs++,e.texture}function fl(i){let e=na.get(i);e&&--e.refs===0&&(e.texture.dispose(),na.delete(i))}function Yp(i={}){let e=new Kt;for(let r of["color","emissive"])typeof i[r]=="string"&&/^#[a-f0-9]{6}$/i.test(i[r])&&e[r].set(i[r]);for(let r of Object.keys(Wn[0].values))typeof i[r]=="number"&&Number.isFinite(i[r])&&typeof e[r]=="number"&&(e[r]=i[r]);e.transparent=e.opacity<1,e.depthWrite=!e.transparent;let{surface:t,density:n=1,relief:s=.45}=i;if(["brushed","wood","grain","linen"].includes(t)){let o=function(a){let c=dl(a).clone();return c.channel=0,c.repeat.set(1.8*n,n),c.needsUpdate=!0,r.push([a,c]),c},r=[];e.bumpMap=o(t),e.bumpScale=s,t==="wood"&&(e.map=o("wood-color")),e.addEventListener("dispose",()=>{for(let[a,c]of r.splice(0))c.dispose(),fl(a)})}return e}var gb={"Backlit meter":"电平表背光","VU arc":"表盘弧线","VU dot":"表盘刻度点","VU scale":"表盘刻度线","VU pointer":"电平表指针","Meter trim":"电平表边框",Bay:"海湾",Blacktop:"公路",Camper:"旅行车","Camper hub":"旅行车轮毂","Camper tire":"旅行车轮胎","Camper • body":"旅行车身","Camper • glass":"旅行车窗","Card well":"牌堆凹槽","Card face":"牌背",Checker:"棋盘格","Jukebox motif":"音符徽标","Music beam":"符梁","Music note":"音符","Music stem":"符干",Active:"选中标记","Active • trim":"选中标记边框","Cartridge • foot":"卡匣底座","Cartridge • shell":"卡匣外壳","Drum skin":"鼓皮",Drumstick:"鼓槌","Hoop • brass":"黄铜鼓圈","Hoop • chrome":"镀铬鼓圈",Membrane:"鼓膜",Pattern:"节奏灯条","Printed legend":"标题底板",Rhythm:"节奏窗","Snare • lacquer":"军鼓漆面",Subdivision:"节奏分隔线","Tension box":"鼓耳",Tick:"勾选图案","Tie rod":"拉杆","Wooden tip":"鼓槌尖","Bass • bridge":"琴桥","Bass • ferrule":"弦扣","Bass • fret":"品丝","Bass • headstock":"琴头","Bass • machine head":"调弦钮","Bass • maple":"枫木琴颈","Bass • peg":"弦轴","Bass • pickguard":"护板","Bass • pickup":"拾音器","Bass • pot":"音色旋钮","Bass • rosewood":"指板","Bass • sculpted body":"贝斯琴身","Bass • string":"琴弦","Synth • accidental":"黑键","Synth • enclosure":"琴壳","Synth • keybed":"键床","Synth • lower case":"琴底座","Synth • pad":"按键","Synth • vents":"音孔","Horn • stand":"支架",Rim:"边缘","Trumpet • bypass":"调音管","Trumpet • cup":"号嘴内杯","Trumpet • finger button":"指钮","Trumpet • flare":"喇叭口","Trumpet • inner reflection":"内壁","Trumpet • leadpipe":"导管","Trumpet • mouthpiece":"吹嘴","Trumpet • rolled edge":"卷边","Trumpet • valve":"活塞","Trumpet • valve cap":"活塞盖","Trumpet • valve stem":"活塞杆","Conga • maple staves":"康加鼓身","Stave seam":"木纹拼缝","Cassette well":"磁带槽",Cliffs:"悬崖",Cloud:"云朵","Cloud tuft":"云团",Countersink:"螺丝座","Cross recess":"十字槽","Destination slip":"委托单","Diorama • sky":"天空","Display gasket":"屏幕密封圈","Ear cup":"耳罩","Encoder tick":"旋钮刻度","Encoder • washer":"音量旋钮垫圈","Far hills":"远山","Fine rule":"细分隔线",Headlamp:"车灯",Headphones:"耳机","Jack plug":"插头","Key surround":"按键围边",Preset:"段落按键","Preset lamp":"段落指示灯","Preset lamp bezel":"指示灯边框","Encoder • flute":"旋钮防滑纹","Encoder • grip":"音量旋钮","Pointer inlay":"音量指示线","Lane stripe":"公路标线","LCD • removable":"屏幕玻璃","Leaf spring":"金属触点",Longboard:"冲浪板","Cycle arrow":"循环箭头","Cycle arrowhead":"循环箭头尖","Transport button":"播放控制键","Lower chassis":"下机壳","Lower deck • cartridge bay":"卡匣托盘","Palm frond":"棕榈叶","Palm trunk":"棕榈树干","Parting line":"机壳接缝","Patch cable":"连接线","Patch cable • stereo":"立体声线","Phillips • silver":"十字螺丝","Pause bars":"暂停符号","Plug grip":"插头护套","Port sleeve":"插座套管","Record • cap":"录制键帽","Record • gasket":"录制密封圈","Record • rim":"录制键外圈","Record • seat":"录制键底座","Road shoulder":"路肩","Rubber foot":"橡胶脚垫","Rubber side grip":"橡胶侧握把",Seabird:"海鸥","Side guard":"侧护板","Speaker grille":"扬声器网罩","Speaker slot":"扬声器开孔","Star • edge":"星标轮廓","Star • fill":"星标填充","Strain relief":"线缆护套",Sun:"太阳","Cassette shell":"磁带外壳","Cassette shell • lid":"磁带上盖","Cassette shell • lip":"磁带壳边","Guide collar":"导向环","Guide hole":"导向孔","Head access":"磁头开口","Racing stripe":"磁带色带","Reel seat":"卷盘底座","Tape leader":"引带","Tape window":"磁带窗","Tape • label":"磁带标签",Bobbins:"卷盘","Spindle teeth":"轴齿","Transport seat":"控制键底座",TRS:"耳机插孔","TRS • band":"插孔环","TRS • bore":"插孔内壁","TRS • ferrule":"插孔套管","TRS • lip":"插孔外沿","TRS • nickel ring":"插孔镍圈","TRS • seat":"插孔底座","Upper deck • beveled screen opening":"上机壳",Whitecaps:"白浪",Tabletop:"桌面"},_b={"Lagoon • woven cotton":"海湾织物","LCD • live score":"乐谱玻璃","Postcard • ink":"明信片油墨","Bone • polished trim":"象牙包边","Vanilla • warm ABS":"奶油 ABS",Ceramic:"陶瓷","Sea glass":"海玻璃","Ivory lettering":"象牙印字","Spiced orange":"焦橙",Tangerine:"橘色",Sand:"沙色","Print • blue black":"蓝黑油墨","LCD • idle":"深绿屏底","LCD • grid":"网格绿","LCD • mango":"芒果橙灯","Pale gold":"浅金","Palm frond":"棕榈绿","Brushed silver":"拉丝银","Warm brass":"暖黄铜",Saffron:"金黄",Maple:"枫木",Pistachio:"果绿色","LCD • mint":"薄荷绿灯","Rubber • black coffee":"橡胶","Satin graphite":"石墨黑",Blackberry:"桑葚紫",Crocus:"兰紫","LCD • lilac":"丁香紫灯","Vintage brass":"旧黄铜","LCD • custard":"淡黄灯","Oxblood • surround":"深红围边",Coral:"珊瑚红","Persimmon • keycap":"柿红键帽","Sea-salt green":"海盐绿","LCD • ivory":"象牙白灯","Biscuit • lower shell":"饼干色外壳","Toffee • molded seams":"焦糖接缝","LCD • highlighted":"高亮屏底","Smoke acrylic":"烟灰亚克力",Clearwater:"浅天蓝","Turquoise bay":"海湾蓝","Tabletop • deep teal":"深青桌面",Lemon:"柠檬黄"};function gl(i){let[,e,t]=i.match(/^(.*?)(?:\.(\d+))?$/);return/^Check \d+ · /.test(i)?"选中 · "+gl(i.split(" · ").at(-1)):(gb[e]||e.replace(/^Print • /,"印字 ").replace(/^Card /,"卡片 ").replace(/^Dock /,"卡槽 ").replace(/^Synth • ivory /,"白键 "))+(t?" · "+t:"")}var _l=[["roughness","粗糙度",1],["metalness","金属度",1],["clearcoat","清漆强度",1],["clearcoatRoughness","漆面粗糙度",1],["opacity","不透明度",1],["emissiveIntensity","发光强度",5],["envMapIntensity","环境反射",3]],ra=[["transmission","透射率",1],["ior","折射率",2.33,1],["thickness","透光厚度",2]],oa=[["tiling","贴图重复",8,.1],["normalDepth","法线强度",2]],Gr={map:"底色",normalMap:"法线",roughnessMap:"粗糙度",metalnessMap:"金属度"},xi=Object.keys(Gr),Jp=[["color","底色"],["emissive","发光色"]],Kp={metal:"metalness",gloss:"roughness",soft:"clearcoatRoughness",toy:"clearcoat"},pl=i=>Math.max(0,Math.min(1,i)),ia=i=>Math.round(pl(i)*100),$p={stock:"原始表面",grain:"磨砂颗粒",brushed:"金属拉丝",linen:"交织布纹",wood:"枫木纹理"},xl=[["density","纹理密度",4,.1],["relief","凹凸强度",2,0]],vu=new Set(["surface","density","relief","tiling","normalDepth",...xi]);function xb(i){let e=i.geometry,t=e.index?e.toNonIndexed():e.clone(),n=t.getAttribute("position"),s=new Float32Array(n.count*2),r=new N,o=new N,a=new N;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1).sub(r),a.fromBufferAttribute(n,l+2).sub(r);let h=o.cross(a),u=Math.abs(h.x),d=Math.abs(h.y),f=Math.abs(h.z),m=u>d&&u>f,_=!m&&d>=f;for(let g=l;g<l+3;g++)s[g*2]=m?n.getZ(g):n.getX(g),s[g*2+1]=_?n.getZ(g):n.getY(g)}let c=()=>new At(new Float32Array(s.length),2).setUsage(Yh);return t.setAttribute("uv1",c()),t.setAttribute("uv2",c()),i.geometry=t,{original:e,geometry:t,uv:s,kind:null,density:0,tiling:0,bindings:{}}}var ml=4*1024*1024;function Qp(i){if(typeof i!="string"||i.length>Math.ceil(ml/3)*4+32)return null;let e=/^data:image\/(png|jpeg|webp);base64,/.exec(i);if(!e||i.length<=e[0].length)return null;let t;try{t=atob(i.slice(e[0].length))}catch{return null}if(t.length>ml)return null;let n=h=>t.charCodeAt(h),s=h=>n(h)*256+n(h+1),r=h=>n(h)+256*n(h+1),o=h=>r(h)+65536*n(h+2),a=0,c=0;if(e[1]==="png"&&t.startsWith(`PNG\r

`)&&t.slice(12,16)==="IHDR")a=s(16)*65536+s(18),c=s(20)*65536+s(22);else if(e[1]==="webp"&&t.slice(0,4)==="RIFF"&&t.slice(8,12)==="WEBP"){let h=t.slice(12,16);h==="VP8X"&&!(n(20)&2)?(a=o(24)+1,c=o(27)+1):h==="VP8 "?(a=r(26)&16383,c=r(28)&16383):h==="VP8L"&&n(20)===47&&(a=(r(21)&16383)+1,c=(o(22)>>6&16383)+1)}else if(e[1]==="jpeg"&&s(0)===65496)for(let h=2;h+8<t.length&&n(h)===255;){let u=n(h+1),d=s(h+2);if(u===255){h++;continue}if(d<2||u===218||u===217)break;if(u===192||u===193||u===194){a=s(h+7),c=s(h+5);break}h+=d+2}if(!(a>=1&&c>=1&&a<=2048&&c<=2048))return null;let l=2166136261;for(let h=0;h<t.length;h++)l=Math.imul(l^n(h),16777619);return{id:"img_"+(l>>>0).toString(16)+"_"+t.length,data:i,width:a,height:c,size:t.length}}function yb(i){let e=new Map,t=new Map,n=0,s=0;function r(h){return h?e.has(h.id)?e.get(h.id).data===h.data:e.size>=48||n+h.size>ml*8||s+h.width*h.height>24*1024*1024?!1:(e.set(h.id,h),n+=h.size,s+=h.width*h.height,!0):!1}function o(h){for(let[u,d]of e)h.has(u)||(e.delete(u),n-=d.size,s-=d.width*d.height)}function a(h,u){let d=u+"_"+h;if(!t.has(d)){let m=e.get(h),_=new Rs().load(m.data,()=>i(),void 0,()=>i());_.channel=2,_.wrapS=_.wrapT=cn,_.anisotropy=4,u==="map"&&(_.colorSpace=ut),t.set(d,{refs:0,texture:_})}let f=t.get(d);return f.refs++,f.texture}function c(h,u){let d=u+"_"+h,f=t.get(d);f&&--f.refs===0&&(f.texture.dispose(),t.delete(d))}function l(h){if(!(!h||typeof h!="object"||Array.isArray(h)))for(let[u,d]of Object.entries(h).slice(0,48)){let f=Qp(d);f?.id===u&&r(f)}}return{insert:r,prune:o,acquire:a,release:c,read:l,has:h=>e.has(h),get:h=>e.get(h)}}function Zp(i,e){let{mesh:t,source:n,copy:s,images:r}=i,{surface:o="stock",density:a=1,relief:c=.45,tiling:l=1,normalDepth:h=1}=e,u=o!=="stock"||xi.some(m=>e[m]);if(!i.surface&&!u)return;let d=i.surface||=xb(t);function f(m,_){let g=d.geometry.getAttribute(m),p=g.array;for(let S=0;S<p.length;S++)p[S]=d.uv[S]*_;g.needsUpdate=!0}d.kind!==o&&(d.kind&&d.kind!=="stock"&&fl(d.kind),d.kind==="wood"&&d.wood&&(fl("wood-color"),d.wood=null),o==="wood"&&!n.map&&(d.wood=dl("wood-color")),s.bumpMap=o==="stock"?n.bumpMap:dl(o),d.kind=o,s.needsUpdate=!0),d.density!==a&&(f("uv1",.56*a),d.density=a),d.tiling!==l&&(f("uv2",l),d.tiling=l),s.bumpScale=o==="stock"?n.bumpScale:c;for(let m of xi){let _=d.bindings[m],g=e[m];_!==g&&(_&&r.release(_,m),g?s[m]=r.acquire(g,m):s[m]=n[m],d.bindings[m]=g,s.needsUpdate=!0)}!n.map&&!e.map&&(s.map=d.wood||null),s.normalScale.setScalar(h),u||(t.geometry=d.original,d.geometry.dispose(),i.surface=null)}var yl=[...Jp,..._l,...xl,...ra,...oa,["surface"],...xi.map(i=>[i])].map(i=>i[0]),vb=Object.fromEntries([..._l,...xl,...ra,...oa].map(([i,,e])=>[i,e])),bb=Object.fromEntries([..._l,...xl,...ra,...oa].map(([i,,,e=0])=>[i,e])),vl=i=>i==="color"||i==="emissive",em=/^#[0-9a-f]{6}$/i,jp={磨砂塑料:[.58,0,.08,.45],"亮面 ABS":[.28,.01,.75,.13],陶瓷釉:[.24,.02,.93,.08],拉丝金属:[.36,.92,.11,.4],镜面金属:[.12,.98,.2,.09],橡胶:[.84,0,0,.7]};function Mb(i){let e;return i.isMeshStandardMaterial&&!i.isMeshPhysicalMaterial?(e=new Kt,tn.prototype.copy.call(e,i),e.defines={...i.defines,STANDARD:"",PHYSICAL:""}):e=i.clone(),e.onBeforeCompile=i.onBeforeCompile,e.customProgramCacheKey=i.customProgramCacheKey,e}function Sb(i){let e={};for(let t of yl)e[t]=vl(t)?"#"+(i[t]?.getHexString()??"000000"):i[t]??0;return{...e,surface:"stock",density:1,relief:.45,tiling:1,normalDepth:1,ior:i.ior??1.5}}function wb(i,e){let t=e.base,n={};if(!i||typeof i!="object"||Array.isArray(i))return n;for(let s of yl){let r=i[s];if(xi.includes(s)){typeof r=="string"&&e.images.has(r)&&!(s==="map"&&e.source.map)&&(n[s]=r);continue}if(s==="surface"){if(typeof r!="string"||!Object.hasOwn($p,r))continue}else if(vl(s)){if(typeof r!="string"||!em.test(r))continue;r=r.toLowerCase()}else if(!Number.isFinite(r)||r<bb[s]||r>vb[s])continue;r!==t[s]&&(n[s]=r)}return n.surface||(delete n.density,delete n.relief),xi.some(s=>n[s])||delete n.tiling,n.normalMap||delete n.normalDepth,n}function sa(i,e){let{mesh:t,source:n,base:s,patch:r}=i,o=wb(e,i),a=yl.filter(c=>r[c]!==o[c]);if(!a.length)return!1;if(!Object.keys(o).length)Zp(i,o),i.copy&&n.map&&i.copy.map!==n.map&&(n.map=i.copy.map,n.needsUpdate=!0),t.material=n,i.copy?.dispose(),i.copy=null;else{let c=i.copy||=Mb(n);t.material=c,a.some(u=>vu.has(u))&&Zp(i,o);for(let u of a){if(vu.has(u))continue;let d=o[u];vl(u)?d===void 0&&n[u]?c[u]?.copy(n[u]):c[u]?.set(d??s[u]):c[u]=d??s[u]}(a.includes("transmission")||a.includes("clearcoat"))&&(c.needsUpdate=!0);let l=c.opacity<1,h=l||n.transparent;c.transparent!==h&&(c.transparent=h,c.needsUpdate=!0),c.depthWrite=l?!1:n.depthWrite}return i.patch=o,!0}function tm({meshes:i,host:e,change:t,focus:n,select:s}){let r=yb(t),o=new Map,a=new Map,c=new Map,l=(P,oe,ae)=>{P.has(oe)||P.set(oe,[]),P.get(oe).push(ae)},h=P=>P.toLowerCase().replace(/[\s•.·_-]/g,""),u=i.map((P,oe)=>{let{part:ae=P.name,family:te="其它"}=P.userData,fe=P.material,ve=fe.name||"",_e=ve||fe.uuid,Se=gl(ae),De=_b[ve]||ve||"独立材质",z=h([te,Se,ae,De,ve].join(" ")),pe={id:oe,images:r,part:ae,family:te,mesh:P,source:fe,name:Se,finish:_e,caption:De,keywords:z,base:Sb(fe),patch:{},copy:null};return l(a,te,pe),l(c,_e,pe),o.set(P,pe),pe});if(!u.length)throw Error("未找到可以调整材质的零件");let d=u.find(P=>P.part==="Upper deck • beveled screen opening")||u[0];e.innerHTML=`<style>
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
 </section>`;let f=P=>e.querySelector(P),m=f("input[type=search]"),_=f(".mat3-pick"),g=f(".mat3-scope"),p=f(".mat3-presets"),S=f("[data-undo]"),v=f("[data-redo]"),x=f("[data-revert]"),C=new Map,R=f(".mat3-surface");for(let[P,oe]of Object.entries($p))R.add(new Option("微表面 · "+oe,P));R.onchange=()=>Le("",P=>({...P.patch,surface:R.value}));for(let[P,oe,ae,te=0]of[...Jp,..._l,...xl,...ra,...oa]){let fe=document.createElement("label");fe.className="field",fe.append(oe);let ve=document.createElement("output"),_e=document.createElement("input");_e.type=ae?"range":"color",_e.setAttribute("aria-label",oe),ae&&(_e.min=te,_e.max=ae,_e.step=".01"),_e.dataset.material=P,_e.addEventListener("input",()=>{let De=ae?Number(_e.value):_e.value;Le(P,z=>{let pe={...z.patch,[P]:De};if(P==="emissiveIntensity"&&De>0&&b(z,"emissive")==="#000000"){let Ae=b(z,"color");pe.emissive=Ae==="#000000"?"#ffffff":Ae}return P==="emissive"&&De!=="#000000"&&!b(z,"emissiveIntensity")&&(pe.emissiveIntensity=1),pe})}),_e.addEventListener("change",Ce),_e.addEventListener("blur",Ce),fe.append(ve,_e);let Se=ra.some(([De])=>P===De)?".mat3-optics":oa.some(([De])=>P===De)?".mat3-map-scales":vu.has(P)?".mat3-micro":ae?".mat3-ranges:not(.mat3-micro)":".mat3-colors";f(Se).append(fe),C.set(P,{input:_e,output:ve})}for(let P in jp)p.add(new Option(P,P));p.onchange=()=>{let P=jp[p.value];P&&Le("",oe=>({...oe.patch,roughness:P[0],metalness:P[1],clearcoat:P[2],clearcoatRoughness:P[3]})),p.value=""};let L=null,D=P=>!L||L.has(P.mesh);function M(P){return L?P.filter(D):P}let b=(P,oe)=>P.patch[oe]??P.base[oe],A=(P,oe)=>oe==="emissiveIntensity"&&b(P,"emissive")==="#000000"?0:b(P,oe);function k(){return g.value==="finish"?M(c.get(d.finish)):g.value==="family"?M(a.get(d.family)):M([d])}let q=[];function K(){let P=m.value.trim().split(/\s+/).map(h),oe=document.createDocumentFragment();q=[];for(let[te,fe]of a){let ve=document.createElement("optgroup");ve.label=te;for(let _e of fe){if(!D(_e)||!P.every(De=>_e.keywords.includes(De)))continue;let Se=new Option(_e.name,String(_e.id));Se.title=_e.part,ve.append(Se),q.push(_e)}ve.children.length&&oe.append(ve)}if(_.replaceChildren(oe),_.disabled=!q.length,q.includes(d))_.value=String(d.id);else{let te=new Option(q.length?"找到 "+q.length+" 件，选择零件":"没有匹配的零件","");te.disabled=!0,_.prepend(te),_.value=""}let ae=M(u).length;f("[data-total]").textContent=q.length===ae?ae+" 件":q.length+" / "+ae+" 件"}let X=P=>{P&&s(P.mesh)};m.oninput=K,m.onkeydown=P=>{P.key==="Enter"&&(P.preventDefault(),X(q[0]))},_.onchange=()=>{_.value!==""&&X(u[+_.value])},f("[data-focus]").onclick=()=>n(d.mesh),g.onchange=()=>{Ce(),U()},x.onclick=()=>Le("",()=>({}));let H=[],V=[],Y=new Set,re=null,ue=null,xe=0;function Ce(){re=null}function Le(P,oe,ae=k()){let te=[];for(let fe of ae){let ve=fe.patch;sa(fe,oe(fe))&&te.push([fe,ve,fe.patch])}if(te.length){(!re||re.key!==P||!P)&&(re={key:P,changes:new Map},H.push(re),H.length>35&&H.shift());for(let[fe,ve,_e]of te){let Se=re.changes.get(fe)?.[0]??ve;re.changes.set(fe,[Se,_e])}P||Ce(),V.length=0}return U(),te.length&&t(),te.length}function Xe(P,oe,ae){Ce();let te=P.pop();if(te){for(let[fe,ve]of te.changes)sa(fe,ve[ae]);oe.push(te),U(),t()}}S.onclick=()=>Xe(H,V,0),v.onclick=()=>Xe(V,H,1);let Ue=new WeakMap,ce=new We;function le(P,oe){let ae=ce.set(oe).getHSL({},ut);return ae.s>0?Ue.set(P,ae.h):ae.h=Ue.get(P)??null,ae}function be(){let P=b(d,"color"),oe=k();return{scope:g.value,count:oe.length,part:d.part,name:d.name,original:d.caption,changed:oe.some(ae=>ae.copy),undo:!!H.length,redo:!!V.length,color:P,metal:ia(b(d,"metalness")),gloss:ia(1-b(d,"roughness")),soft:ia(b(d,"clearcoatRoughness")),toy:ia(b(d,"clearcoat")),vivid:ia(le(d,P).s)}}function ee(P){return Y.add(P),P(be()),()=>Y.delete(P)}function F(P,oe){let ae="artist:"+P;if(P==="color")return typeof oe!="string"||!em.test(oe)?0:Le(ae,pe=>({...pe.patch,color:oe}));let te=P==="vivid";if(!te&&!Object.hasOwn(Kp,P))return 0;let fe=Number(oe);if(!Number.isFinite(fe))return 0;let ve=te?"color":Kp[P],_e=pe=>re?.key===ae?re.changes.get(pe)?.[0]??pe.patch:pe.patch,Se=pe=>_e(pe)[ve]??pe.base[ve],z=pl((P==="gloss"?100-fe:fe)/100)-(te?le(d,Se(d)).s:Se(d));return Le(ae,pe=>{let Ae=Se(pe);if(Math.abs(z)<1e-10)return _e(pe);if(te){let{h:ke,s:we,l:ge}=le(pe,Ae);if(ke===null||ge===0||ge===1)return _e(pe);let Ve="#"+ce.setHSL(ke,pl(we+z),ge,ut).getHexString();return{...pe.patch,color:Ve}}return{...pe.patch,[ve]:+pl(Ae+z).toFixed(8)}})}let W=new Map,ye=f("[data-message]");function E(P,oe){return oe==="map"?P.filter(ae=>!ae.source.map):P}function j(){let P=new Set;function oe(te){for(let fe of xi)te[fe]&&P.add(te[fe])}for(let te of u)oe(te.patch);if(ue)for(let te of ue.values.values())oe(te);let ae=ue?[H,V,ue.past,ue.future]:[H,V];for(let te of ae)for(let fe of te)for(let ve of fe.changes.values())ve.forEach(oe);r.prune(P)}async function Z(P,oe){let ae=E(k(),oe),te=xe;if(!(!P||!ae.length)){ye.textContent="";try{if(P.size>ml||!["image/png","image/jpeg","image/webp"].includes(P.type))throw Error("请选择不超过 4 MiB 的 PNG、JPEG 或 WebP。");let fe=await new Promise((De,z)=>{let pe=new FileReader;pe.onload=()=>De(pe.result),pe.onerror=()=>z(Error("读取文件失败。")),pe.readAsDataURL(P)}),ve=Qp(fe);if(!ve)throw Error("请检查图像格式与尺寸，宽高均不能超过 2048 像素。");let _e=new Image;if(_e.src=fe,await _e.decode().catch(()=>{throw Error("无法解码此图片。")}),te!==xe)return;let Se=E(k(),oe);if(Se.length!==ae.length||ae.some((De,z)=>De!==Se[z]))throw Error("编辑范围已更改，请重新选择贴图。");if(j(),!r.insert(ve))throw Error("贴图容量已满。含撤销记录最多 48 张、32 MiB、约 2500 万像素。保存后重新载入可清除历史。");Le("",De=>{let z={...De.patch,[oe]:ve.id};return oe==="metalnessMap"&&!b(De,"metalness")&&(z.metalness=1),oe==="roughnessMap"&&!b(De,"roughness")&&(z.roughness=1),z},ae),ye.textContent=Gr[oe]+" · "+ve.width+" × "+ve.height+" · "+ae.length+" 件"}catch(fe){ye.textContent=fe.message}}}for(let P of xi){let oe=document.createElement("div");oe.className="mat3-upload",oe.innerHTML='<span class="mat3-image-label"><img alt="" hidden>'+Gr[P]+'</span><button type="button">导入</button><button type="button" disabled>移除</button><input hidden type="file" accept="image/png,image/jpeg,image/webp" data-map="'+P+'">';let[ae,te,fe,ve]=oe.children,_e=ae.querySelector("img");ve.setAttribute("aria-label","导入"+Gr[P]+"贴图"),fe.setAttribute("aria-label","移除"+Gr[P]+"贴图"),te.onclick=()=>ve.click(),fe.onclick=()=>Le("",Se=>({...Se.patch,[P]:void 0}),E(k(),P)),ve.onchange=()=>{Z(ve.files[0],P),ve.value=""},W.set(P,{open:te,clear:fe,img:_e}),f(".mat3-images").append(oe)}function B(P){ye.textContent="";let oe=!1;for(let[ae,{open:te,clear:fe,img:ve}]of W){let _e=E(P,ae),Se=new Set(_e.map(z=>z.patch[ae])),De=Se.size===1&&r.get(Se.values().next().value);De&&ve.getAttribute("src")!==De.data&&(ve.src=De.data),De||ve.removeAttribute("src"),ve.hidden=!De,te.disabled=!_e.length,te.textContent=_e.length?De?"替换":Se.size>1?"多值 · 导入":"导入":"保留原图",te.title=_e.length<P.length?"保留已有底图，仅修改 "+_e.length+" 件":"导入"+Gr[ae]+"贴图",fe.disabled=!_e.some(z=>z.patch[ae]),oe||=!fe.disabled}f(".mat3-map-scales").hidden=!oe,C.get("normalDepth").input.parentElement.hidden=!P.some(ae=>ae.patch.normalMap)}function U(){let P=k(),oe=M(a.get(d.family)),ae=M(c.get(d.finish)),te=f("[data-current]"),fe=f("[data-original]");te.textContent=d.family+" · "+d.name,te.title=d.part,fe.textContent=d.caption,fe.title=d.source.name,f("[data-count]").textContent="将修改 "+P.length+" 件",g.options[1].textContent="同款原材质 · "+ae.length+" 件",g.options[2].textContent="整个分区 · "+oe.length+" 件";let ve=b(d,"surface"),_e=P.some(De=>b(De,"surface")!==ve);R.value=_e?"mixed":ve,f(".mat3-micro").hidden=_e||ve==="stock";for(let[De,{input:z,output:pe}]of C){let Ae=A(d,De),ke=P.some(ge=>A(ge,De)!==Ae);_e||=ke;let we=vl(De)?Ae.toUpperCase():Ae.toFixed(2);z.value=String(Ae),pe.textContent=ke?"多值":we,pe.title=ke?"当前零件 "+we:""}B(P);let Se=f("[data-help]");if(Se.textContent=_e?"多值表示零件参数不同。统一纹理后可批调密度和凹凸。":ve==="wood"?"枫木纹理与底色混合。已有底图的零件只叠加凹凸。":ve==="stock"?"在画面点选零件，或按名称搜索。表面预设保留原贴图。":"微表面只改变凹凸光影，保留原色彩图案。放大后转动光源看反射变化。",x.disabled=!P.some(De=>De.copy),x.title="还原当前范围内的 "+P.length+" 个零件",f("[data-changed]").textContent="已调整 "+M(u).reduce((De,z)=>De+ +!!z.copy,0)+" 件",S.disabled=!H.length,v.disabled=!V.length,Y.size){let De=be();for(let z of Y)z(De)}}function I(P){let oe=o.get(P);!oe||!D(oe)||(Ce(),d=oe,g.value="one",q.includes(oe)||(m.value="",K()),_.value=String(oe.id),U())}function O(){let P={...d.base,...d.patch};for(let oe of[...xi,"tiling","normalDepth"])delete P[oe];return P}function $(P){return["one","finish","family"].includes(P)?(Ce(),g.value=P,U(),!0):!1}function me(P){Ce(),L=P==null?null:new Set(P),m.value="",K(),!D(d)&&q.length&&(d=q[0],_.options[0]?.disabled&&_.options[0].remove()),D(d)&&(_.value=String(d.id)),g.value="one",U()}function Te(P){if(!P||typeof P!="object")return 0;let oe=te=>P instanceof Map?P.has(te.part):Object.hasOwn(P,te.part),ae=te=>P instanceof Map?P.get(te.part):P[te.part];return Le("",te=>ae(te)===null?{}:{...te.patch,...ae(te)},M(u).filter(oe))}function w(P){return!P||typeof P!="object"?0:Le("",oe=>({...oe.patch,...P}))}function y(){return ue?!1:(Ce(),xe++,ue={values:new Map(u.map(P=>[P,P.patch])),past:H.splice(0),future:V.splice(0)},U(),!0)}function G(P){if(!ue)return!1;Ce(),xe++;let oe=new Map;for(let[ae,te]of ue.values){let fe=ae.patch;yl.some(ve=>fe[ve]!==te[ve])&&(P?oe.set(ae,[te,fe]):sa(ae,te))}return H.splice(0,H.length,...ue.past),V.splice(0,V.length,...ue.future),ue=null,oe.size&&(H.push({key:"",changes:oe}),H.length>35&&H.shift(),V.length=0),j(),U(),t(),!0}function Q(P){if(!ue)return 0;let oe=new Set(P);return Le("",ae=>ue.values.get(ae),M(u).filter(ae=>oe.has(ae.mesh)))}function se(){let P={},oe={};for(let ae of u)if(ae.copy){P[ae.part]={...ae.patch};for(let te of xi){let fe=ae.patch[te];fe&&(oe[fe]=r.get(fe).data)}}return Object.keys(oe).length&&(P.$images=oe),P}function ie(P){Ce(),xe++,H.length=0,V.length=0;let oe=P&&typeof P=="object"&&!Array.isArray(P);for(let ae of u)sa(ae,{});if(j(),r.read(oe?P.$images:null),oe)for(let ae of u)Object.hasOwn(P,ae.part)&&sa(ae,P[ae.part]);g.value="one",U()}K(),I(d.mesh);function Ee(P){let oe=[];try{for(let ae of u){if(!ae.copy)continue;let te=ae.mesh;oe.push([te,te.material,te.geometry]),te.material=ae.source,ae.surface&&(te.geometry=ae.surface.original)}return P()}finally{for(let[ae,te,fe]of oe)ae.material=te,ae.geometry=fe}}return{pick:I,save:se,load:ie,withStock:Ee,reset:()=>ie(null),selected:()=>d.mesh,currentValues:O,applyPreset:w,setParts:Te,setScope:$,filterParts:me,beginStage:y,endStage:G,restoreParts:Q,artistState:be,artistEdit:F,artistEnd:Ce,onRefresh:ee,undo:S.onclick,redo:v.onclick,revert:x.onclick}}function ft(i,e,t,n,s,r,o="stock",a=1,c=0){return{color:i,roughness:e,metalness:t,clearcoat:n,clearcoatRoughness:s,envMapIntensity:r,emissive:"#000000",emissiveIntensity:0,opacity:1,surface:o,density:a,relief:c}}var Wr=ft("#e5e4d9",.25,.94,.1,.19,1.15,"brushed",1,.045),bu=ft("#dee7ec",.17,.98,.12,.14,1.2),nm=ft("#ffbc49",.22,.93,.24,.16,1.2),Xr=ft("#ffdb80",.17,.95,.25,.13,1.24),Mu=ft("#eca64b",.36,0,.47,.23,1,"wood",.8,.12),Su=ft("#262133",.48,.06,.12,.4,.84,"grain",1.25,.065),Tb={...ft("#dfc8ff",.31,0,.4,.22,1),emissive:"#bd87ff",emissiveIntensity:.38},Eb=ft("#ffdea0",.57,0,.07,.46,.85,"grain",.85,.16),rm={"Drum skin":ft("#e4bc80",.48,0,.18,.38,.94,"grain",1.2,.085),Drumstick:Mu,"Hoop • brass":Xr,"Hoop • chrome":bu,Membrane:ft("#fff3d9",.5,0,.11,.38,.9,"grain",1.35,.09),"Snare • lacquer":ft("#ee4524",.29,0,.73,.16,1.04),"Tension box":Wr,"Tie rod":bu,"Wooden tip":ft("#ffd58e",.39,0,.4,.24,1,"wood",1,.07),"Conga • maple staves":ft("#e4832d",.38,0,.64,.23,1.02,"wood",.65,.18),"Stave seam":ft("#814325",.44,0,.22,.32,.94),"Bass • bridge":Wr,"Bass • ferrule":Xr,"Bass • fret":Wr,"Bass • headstock":Mu,"Bass • machine head":bu,"Bass • maple":Mu,"Bass • peg":Wr,"Bass • pickguard":ft("#fff4dd",.26,0,.58,.18,1),"Bass • pickup":Su,"Bass • pot":Xr,"Bass • rosewood":ft("#613325",.45,0,.26,.3,.9,"wood",.95,.16),"Bass • sculpted body":ft("#53d6ac",.31,0,.76,.16,1.04),"Bass • string":ft("#ffe3a3",.24,.88,.12,.18,1.2),"Synth • accidental":ft("#211e31",.29,0,.43,.2,.96),"Synth • enclosure":ft("#a17adc",.33,0,.55,.22,1,"grain",1.5,.035),"Synth • ivory":ft("#fff7e8",.23,0,.66,.15,1.02),"Synth • keybed":ft("#171428",.62,0,.04,.46,.77),"Synth • lower case":ft("#523477",.4,0,.28,.27,.96,"grain",1.35,.08),"Synth • pad":ft("#523773",.42,0,.16,.3,.94,"grain",1,.055),"Synth • vents":Su,"Horn • stand":Su,Rim:Xr,"Trumpet • bypass":ft("#f2a637",.26,.9,.27,.18,1.19),"Trumpet • cup":ft("#954219",.39,.81,.16,.23,.92),"Trumpet • finger button":ft("#ffefc4",.25,.08,.62,.16,1),"Trumpet • flare":ft("#ffc247",.19,.94,.34,.14,1.18),"Trumpet • inner reflection":ft("#e78f22",.27,.91,.22,.18,1.08),"Trumpet • leadpipe":nm,"Trumpet • mouthpiece":Wr,"Trumpet • rolled edge":Xr,"Trumpet • valve":nm,"Trumpet • valve cap":Xr,"Trumpet • valve stem":Wr};function wu(i){return i.replace(/\.\d{3}$/,"").replace(/^Synth • ivory \d+$/,"Synth • ivory")}function qr(i){let{part:e,groupId:t}=i.userData;return!!e&&(!t||/^08\.[1-5]$/.test(t))&&Object.hasOwn(rm,wu(e))}function om(i){let e={};for(let t of i){if(!qr(t))continue;let{part:n,groupId:s}=t.userData,r=wu(n),o=rm[r];r==="Membrane"&&s==="08.5"&&(o=Eb),r==="Synth • pad"&&/\.00[45]$/.test(n)&&(o=Tb),e[n]={...o}}return e}var im=[[1.095,.97,.955,0,0,-.015],[1.04,1.26,.93,0,-.015,.032],[1,1.34,.965,.04,0,.04],[1.02,.94,1.045,-.028,.035,.14],[1.065,.97,.948,0,.005,.005]],sm=new N(0,.53,-.22),Ab=new N(0,1,0);function bl(i,e,t=1){if(!im[e])return;let[n,s,r,o,a,c]=im[e],l=Math.max(0,Math.min(1,t)),h=new N(1+(n-1)*l,1+(s-1)*l,1+(r-1)*l),u=new $t().setFromAxisAngle(Ab,o*l),d=new N(a*l,0,c*l);i.traverse(f=>{if(!f.isMesh||!qr(f))return;let{position:m,quaternion:_,scale:g,userData:p}=f,S=p.sampleBind??=[m.toArray(),_.toArray(),g.toArray()];if(m.fromArray(S[0]),_.fromArray(S[1]),g.fromArray(S[2]),l>0){let v=wu(p.part);if(v==="Synth • accidental"||v==="Synth • pad"){let x=v==="Synth • accidental"?.82:.74;m.y+=(m.y-x)*.12*l,g.y*=1+.12*l}m.sub(sm).multiply(h).applyQuaternion(u).add(sm).add(d),_.premultiply(u),g.multiply(h)}f.updateMatrix()}),i.updateMatrixWorld(!0)}var am=["小军鼓","电贝斯","电钢琴","小号","康加鼓"],Rb=["Snare • lacquer","Bass • sculpted body","Synth • enclosure","Trumpet • flare","Conga • maple staves"],Cb=i=>i.userData.part.replace(/\.\d+$/,""),Tu=i=>{if(i.material?.visible===!1)return!1;for(let e=i;e;e=e.parent)if(e.visible===!1)return!1;return!0},Ib=new Map([["机壳面板",["Upper deck • beveled screen opening","Lower deck • cartridge bay"]],["音量旋钮",["Encoder • grip","Encoder • flute"]],["磁带外壳",["Cassette shell","Cassette shell • lid"]],["左右侧护板",["Side guard"]],["左右握把",["Rubber side grip"]],["扬声器网罩",["Speaker grille"]],["牌背格纹",["Checker"]],["牌背音符",["Music stem","Music note","Music beam"]],["循环图案",["Cycle arrow","Cycle arrowhead"]],["暂停图案",["Pause bars"]]].flatMap(([i,e])=>e.map(t=>[t,i])));function Pb(i,e){let{control:t}=i.userData;if(e.startsWith("Print • ")||e==="Printed legend"){if(t==="Record")return"Record • cap";if(t.startsWith("Cart_"))return"Cartridge • shell";if(t.startsWith("Key_"))return"Preset";if(t==="Tape")return"Tape • label";if(t==="Cover")return"Destination slip";if(e==="Print • VU")return"Backlit meter"}if(/^(播放三角|Pause bars|Cycle arrow)/.test(e))return"Transport button";if(e==="Pointer inlay")return"Encoder • grip";if(/^VU (scale|arc|dot)/.test(e))return"Backlit meter"}function cm(i){let{meshes:e}=i,t=new Map(i.slots.map(({joint:d},f)=>[d,f])),n=new Map,s=new Map,r=["碎拍","放克","分解","齐奏","切分"];for(let d of e){let f=Cb(d),{control:m,family:_}=d.userData,g=t.get(d.parent),p=gl(f),S=Ib.get(f);g!==void 0?qr(d)?(S=am[g],p=S+" · "+p):(/^Cartridge • (shell|foot)$/.test(f)&&(S=r[g]+"卡匣"),f==="Rhythm"&&(p="节奏灯",S=r[g]+"节奏灯"),f==="Pattern"&&(p="节奏窗"),f==="Subdivision"&&(S=r[g]+"分隔线"),p=r[g]+" · "+p):m==="Play"&&f==="Transport button"?p="播放键":m==="Loop"&&f==="Transport button"?p="循环键":m.startsWith("Key_")&&f==="Preset"?p="段落键 "+m.slice(4):f.startsWith("Print • A ")?p="磁带印字":f==="LCD • removable"?p="屏幕底板":d===i.table?p="桌面织物":d===i.score.screen&&(p="乐谱屏幕");let v;if(S){let x=_+" / "+S;s.has(x)||s.set(x,[]),v=s.get(x),v.push(d)}n.set(d,{part:f,title:p,group:S||p,set:v||[d]})}function o(d,f=!1){let m=d.find(p=>n.has(p.object)&&Tu(p.object));if(!m||f)return m;let _=m.object,g=Pb(_,n.get(_).part);return g&&d.find(p=>n.get(p.object)?.part===g&&p.object.parent===_.parent&&Tu(p.object))||m}let a=d=>n.get(d)?.set.filter(Tu)||[],c=d=>n.get(d)?.title||"未选择",l=d=>n.get(d)?.group||"未选择",h=(d,f)=>e.find(m=>n.get(m).part===d&&(!f||m.parent===f)),u=[["机壳",i.body],["桌面",i.table],["音量钮",h("Encoder • grip")],["录制键",h("Record • cap")],["屏幕",i.score.screen],["卡匣",i.slots[0].shell],...Rb.map((d,f)=>[am[f],h(d,i.slots[f].joint)]),["磁带",h("Cassette shell • lid")],["牌堆",h("Card face")],["播放键",h("Transport button",i.groups.Play)],["循环键",h("Transport button",i.groups.Loop)],["委托单",h("Destination slip")],["电平表",h("Backlit meter")]].filter(([,d])=>d).map(([d,f])=>({name:d,mesh:f}));return{pick:o,members:a,label:c,groupLabel:l,shortcuts:u}}var Ml=[["day","午后",{}],["sunset","日落",{color:"#ffbc83",power:3.9,angle:-107,height:28,fill:"#fff0dc",ambient:.52,env:.24,rimColor:"#ffd8cb",rim:1.2,shadow:.82,softness:3.8,exposure:-.21,sun:.95}],["cloud","阴天",{color:"#dcf2ff",power:1.62,height:72,fill:"#d2f2ff",env:.48,ambient:.71,rim:.82,shadow:.57,softness:4.8,sun:0,exposure:-.22}],["night","深夜",{color:"#829aff",power:.87,height:36,fill:"#928bff",env:.095,ambient:.39,rimColor:"#ff5995",rim:1.19,shadow:.91,sun:0,exposure:-.25}]],Ge=i=>document.querySelector(i),Eu=i=>[...document.querySelectorAll(i)],Yr=(i,e)=>i.setAttribute("aria-pressed",String(e)),lm="coast.desk.art.done.1";function Vi(i,e,t){let n=document.createElement(e);return t&&(n.textContent=t),i.append(n),n}function Au(i,e,t,n,s,r){let o=Vi(i,"button");if(o.type="button",o.dataset[t]=n,o.title=e,o.setAttribute("aria-label",e),r){let a=Vi(o,"img");a.alt="",a.src="desk-thumbs/"+r,Vi(o,"span",e)}return o.onclick=s,o}function hm(i,e,t,n,s="",r=""){let o=Vi(i,"label");o.className="a-range",o.title=n,Vi(o,"span",t),s&&Vi(o,"small",s+"  —  "+r);let a=Vi(o,"input");return Object.assign(a,{type:"range",min:0,max:100,step:1}),a.setAttribute("aria-label",t),a.dataset.dial=e,Vi(o,"output"),a}function um({device:i,mats:e,lights:t,lightBase:n,choose:s,focus:r,applyView:o,play:a,syncFields:c,invalidate:l,toast:h}){let u=cm(i),d=u.shortcuts,f=new Map,m=new Map,_=Ge("#da-object"),g=Ge("#da-divider"),p=!1,S=!1,v=!1,x=[],C=0,R=null,L=!1;try{localStorage.getItem(lm)&&(C=-1)}catch{}function D(){let F=e.selected();return e.artistState().scope==="family"?u.groupLabel(F):u.label(F)}function M(){Ge("#instruction").textContent=S?"左右拖动分界线，退出对比后可点选物件":"点物件调材质　·　按住 Alt 可选印字"}function b(){let F=Ge("#da-guidance");if(Eu("main .da-prompt").forEach(B=>B.classList.remove("da-prompt")),F.hidden=C<0,C<0||!p)return;let[W,ye,E,j]=[["1 / 3　选物件","点台上的录制键试试。美术模式下只选物件，不会开始录音。","选录制键","#da-object"],["2 / 3　换材质","已选「"+D()+"」。点下方材质球，看看它在整台上的效果。","试试薄荷绿","[data-finish=toy]"],["3 / 3　换灯光","点一张灯光图，观察整台设备和桌面的变化。","试试日落","[data-sky=sunset]"],["✓　完成","改动已在录音台生效。可用「前后对比」检查，点「保存方案」留到下次。","知道了","#da-compare"]][C];Ge("#da-step").textContent=W,Ge("#da-hint").textContent=ye,Ge("#da-next").textContent=E,Ge("#da-skip").hidden=C===3;let Z=Ge(j);Z&&!Z.hidden&&Z.classList.add("da-prompt")}function A(F){C===F&&(C++,b())}function k(){C=-1,b();try{localStorage.setItem(lm,"1")}catch{}}Ge("#da-guide").onclick=()=>{le(!1),C=0,b(),Ge("#da-guidance").scrollIntoView({block:"nearest"})},Ge("#da-skip").onclick=k,Ge("#da-next").onclick=()=>{C?C===1?(Ge("#da-keep").checked=!1,Ge("#da-category").value="全部材质",Ce(),Ge("[data-finish=toy]").click()):C===2?Ge("[data-sky=sunset]").click():k():(o("front"),V(d.find(F=>F.name==="录制键").mesh))};function q(F){return t.lights.every(({key:W})=>t.params[W]===(F[W]??n[W]))}function K(F){for(let{key:W}of t.lights)t.params[W]=F[W]??n[W];c(),X(),l()}function X(){for(let[F,,W]of Ml)Yr(Ge("[data-sky="+F+"]"),q(W));for(let[F,W]of m)Hr(W,t.params[F]),F==="angle"&&(W.parentElement.querySelector("output").value=W.value+"°");Ge("#da-style").value=t.params.style}function H(){if(e.selected()===i.table){o("desk");return}r(e.selected(),e.artistState().scope==="family"?x:null)}function V(F,W=!1,ye=!0,E=!0){if(!p||!F)return;v=!0;try{let Z=u.members(F);x=Z.includes(F)?Z:[F],e.filterParts(x),s(F,ye),!W&&!L&&x.length>1&&e.setScope("family")}finally{v=!1}let j=d.findIndex(Z=>Z.mesh===F);_.options[0].textContent=u.label(F),_.value=j<0?"picked":String(j),R=null,Ue(e.artistState()),E&&(A(0),Ge("#panels").scrollTop=0),b()}Vi(_,"option","所选物件").value="picked",_.options[0].disabled=!0,d.forEach(({name:F},W)=>_.add(new Option(F,String(W)))),_.onchange=()=>{let F=d[+_.value];F&&(le(!1),F.mesh===i.table&&o("desk"),V(F.mesh))},Ge("#da-focus").onclick=H;function Y(F){L=!F,e.setScope(F?"family":"one"),F||s(e.selected()),b()}Ge("#da-whole").onclick=()=>Y(!0),Ge("#da-single").onclick=()=>Y(!1);function re(F){e.artistEdit("color",F),e.artistEnd(),A(1)}for(let[F,W]of yu){let ye=Au(Ge("#da-paints"),F,"deskPaint",W,()=>re(W));ye.style.backgroundColor=W}Ge("#da-color").oninput=F=>e.artistEdit("color",F.target.value),Ge("#da-color").onchange=Ge("#da-color").onblur=()=>{e.artistEnd(),A(1)};for(let[F,W,ye,E,j]of xu){let Z=hm(Ge("#da-knobs"),F,W,j,ye,E);f.set(F,Z),Z.oninput=()=>{F==="vivid"&&/^#([a-f\d]{2})\1\1$/i.test(e.artistState().color)&&h("灰白色请先选一个颜色",1500),F==="soft"&&!e.artistState().toy&&h("先增加玩具漆感，就能看到漆层高光",1600),e.artistEdit(F,+Z.value)},Z.onchange=()=>{e.artistEnd(),Ue(e.artistState()),A(1)},Z.onblur=e.artistEnd}function ue(F){F?e.undo():e.redo(),h(F?"已撤销上一次材质操作":"已重做材质操作",1150)}Ge("#da-undo").onclick=()=>ue(!0),Ge("#da-redo").onclick=()=>ue(!1),Ge("#da-revert").onclick=()=>{e.revert(),h("已还原「"+D()+"」的材质",1400)},window.addEventListener("keydown",F=>{if(!p||F.defaultPrevented)return;if(F.key==="Escape"&&S){F.preventDefault(),le(!1);return}if(!F.ctrlKey&&!F.metaKey)return;let W=F.key.toLowerCase();W!=="z"&&W!=="y"||(F.preventDefault(),Ge(W==="y"||F.shiftKey?"#da-redo":"#da-undo").click())});let xe=Ge("#da-category");for(let F of["全部材质",...new Set(Wn.map(W=>W.group))])xe.add(new Option(F,F));function Ce(){for(let F of Wn)Ge("[data-finish="+F.id+"]").hidden=xe.value!=="全部材质"&&xe.value!==F.group;b()}xe.onchange=Ce;function Le(){for(let F of Eu("[data-finish]"))Yr(F,F.dataset.finish===R?.id)}function Xe(){return JSON.stringify([e.selected().userData.part,e.artistState().scope,e.currentValues()])}for(let F of Wn){let{id:W,name:ye}=F;Au(Ge("#da-swatches"),ye,"finish",W,()=>{let E={...F.values};Ge("#da-keep").checked&&delete E.color;let j=e.applyPreset(E);R={id:W,signature:Xe()},Le(),A(1),h(ye+"　·　"+(j?"已修改 "+j+" 个零件":"当前参数一致"),1300)},W+".png")}function Ue(F){if(!p||v)return;let W=e.selected(),ye=F.scope==="family",E=u.label(W);Ge("#da-name").textContent=E,Ge("#da-name").title=W.userData.part,Ge("#da-count").textContent="修改 "+F.count+" 件",Ge("#da-dest").textContent="点击应用到「"+(ye?u.groupLabel(W):E)+"」",Ge("#da-whole").textContent="整组 · "+u.groupLabel(W),Ge("#da-whole").title="一起修改 "+x.length+" 个零件",Ge("#da-scope").hidden=x.length<2,Yr(Ge("#da-whole"),ye),Yr(Ge("#da-single"),!ye),Ge("#da-color").value=F.color;for(let j of Eu("[data-desk-paint]"))Yr(j,j.dataset.deskPaint===F.color);Ge("#da-undo").disabled=!F.undo,Ge("#da-redo").disabled=!F.redo,Ge("#da-revert").disabled=!F.changed;for(let[j,Z]of f)Hr(Z,F[j]);R?.signature!==Xe()&&(R=null),Le()}for(let[F,W,ye]of Ml)Au(Ge("#da-lights"),W,"sky",F,()=>{K(ye),A(2)},F+".webp");for(let[F,W,ye]of[["exposure","画面亮度","让整个画面变暗或变亮"],["angle","光线方向","改变光源方位和投影方向"],["shadow","阴影浓度","调整投影深浅"],["mix","风格强度","调整当前全局风格的混合比例"]]){let E=[...t.lights,...t.styles].find(Z=>Z.key===F),j=hm(Ge(F==="mix"?"#da-mix":"#da-adjust"),F,W,ye);Object.assign(j,{min:E.min,max:E.max,step:E.step}),j.oninput=()=>{t.params[F]=+j.value,c(),X(),l(F==="angle")},m.set(F,j)}let ce=t.styles.find(F=>F.key==="style").options;for(let[F,W]of Object.entries(ce))Ge("#da-style").add(new Option(W,F));Ge("#da-style").onchange=F=>{t.params.style=F.target.value,c(),l(!1)},Ge("#da-light-reset").onclick=()=>K({}),Ge("#da-audio").onclick=()=>a();function le(F){S=F,g.hidden=!F,Yr(Ge("#da-compare"),F),Ge("#da-compare").textContent=F?"退出对比":"前后对比",Ge("#tip").hidden=!0,M(),l()}Ge("#da-compare").onclick=()=>le(!S),Ge("#da-divider input").oninput=F=>{g.style.setProperty("--cut",F.target.value+"%"),l()},e.onRefresh(Ue);function be(){if(p)return;p=!0;let F=e.selected();V(F.visible?F:i.body,!1,!1,!1),X(),M(),b()}function ee(){p&&(p=!1,S&&le(!1),e.artistEnd(),e.filterParts(null))}return{enter:be,leave:ee,select:V,focusCurrent:H,syncLights:X,setLight:K,targets:u,get split(){return S?+Ge("#da-divider input").value/100:null},get active(){return p},cancelCompare:()=>le(!1)}}var dm={type:"change"},Cu={type:"start"},pm={type:"end"},Sl=new li,fm=new zn,Db=Math.cos(70*Lt.DEG2RAD),Ht=new N,wn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ru=1e-6,wl=class extends Yo{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new $t,this._lastTargetPosition=new N,this._quat=new $t().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cr,this._sphericalDelta=new Cr,this._scale=1,this._panOffset=new N,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new N,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ub.bind(this),this._onPointerDown=Lb.bind(this),this._onPointerUp=Nb.bind(this),this._onContextMenu=Hb.bind(this),this._onMouseWheel=Bb.bind(this),this._onKeyDown=kb.bind(this),this._onTouchStart=zb.bind(this),this._onTouchMove=Vb.bind(this),this._onMouseDown=Ob.bind(this),this._onMouseMove=Fb.bind(this),this._interceptControlDown=Gb.bind(this),this._interceptControlUp=Wb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dm),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ht.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Sl.origin.copy(this.object.position),Sl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sl.direction))<Db?this.object.lookAt(this.target):(fm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sl.intersectPlane(fm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ru||this._lastTargetPosition.distanceToSquared(this.target)>Ru?(this.dispatchEvent(dm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ht.copy(s).sub(this.target);let r=Ht.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Lb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ub(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Nb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pm),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ob(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Cu)}function Fb(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bb(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(Cu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pm))}function kb(i){this.enabled!==!1&&this._handleKeyDown(i)}function zb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Cu)}function Vb(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function Hb(i){this.enabled!==!1&&i.preventDefault()}function Gb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tl=class extends Go{constructor(e){super(e),this.type=Dn}parse(e){let o=function(D,M){switch(D){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(D,M,b){M=M||1024;let k=D.pos,q=-1,K=0,X="",H=String.fromCharCode.apply(null,new Uint16Array(D.subarray(k,k+128)));for(;0>(q=H.indexOf(`
`))&&K<M&&k<D.byteLength;)X+=H,K+=H.length,k+=128,H+=String.fromCharCode.apply(null,new Uint16Array(D.subarray(k,k+128)));return-1<q?(b!==!1&&(D.pos+=K+q+1),X+H.slice(0,q)):!1},d=function(D){let M=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,q=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,K={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},X,H;for((D.pos>=D.byteLength||!(X=u(D)))&&o(1,"no header found"),(H=X.match(M))||o(3,"bad initial token"),K.valid|=1,K.programtype=H[1],K.string+=X+`
`;X=u(D),X!==!1;){if(K.string+=X+`
`,X.charAt(0)==="#"){K.comments+=X+`
`;continue}if((H=X.match(b))&&(K.gamma=parseFloat(H[1])),(H=X.match(A))&&(K.exposure=parseFloat(H[1])),(H=X.match(k))&&(K.valid|=2,K.format=H[1]),(H=X.match(q))&&(K.valid|=4,K.height=parseInt(H[1],10),K.width=parseInt(H[2],10)),K.valid&2&&K.valid&4)break}return K.valid&2||o(3,"missing format specifier"),K.valid&4||o(3,"missing image size specifier"),K},f=function(D,M,b){let A=M;if(A<8||A>32767||D[0]!==2||D[1]!==2||D[2]&128)return new Uint8Array(D);A!==(D[2]<<8|D[3])&&o(3,"wrong scanline width");let k=new Uint8Array(4*M*b);k.length||o(4,"unable to allocate buffer space");let q=0,K=0,X=4*A,H=new Uint8Array(4),V=new Uint8Array(X),Y=b;for(;Y>0&&K<D.byteLength;){K+4>D.byteLength&&o(1),H[0]=D[K++],H[1]=D[K++],H[2]=D[K++],H[3]=D[K++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=A)&&o(3,"bad rgbe scanline format");let re=0,ue;for(;re<X&&K<D.byteLength;){ue=D[K++];let Ce=ue>128;if(Ce&&(ue-=128),(ue===0||re+ue>X)&&o(3,"bad scanline data"),Ce){let Le=D[K++];for(let Xe=0;Xe<ue;Xe++)V[re++]=Le}else V.set(D.subarray(K,K+ue),re),re+=ue,K+=ue}let xe=A;for(let Ce=0;Ce<xe;Ce++){let Le=0;k[q]=V[Ce+Le],Le+=A,k[q+1]=V[Ce+Le],Le+=A,k[q+2]=V[Ce+Le],Le+=A,k[q+3]=V[Ce+Le],q+=4}Y--}return k},m=function(D,M,b,A){let k=D[M+3],q=Math.pow(2,k-128)/255;b[A+0]=D[M+0]*q,b[A+1]=D[M+1]*q,b[A+2]=D[M+2]*q,b[A+3]=1},_=function(D,M,b,A){let k=D[M+3],q=Math.pow(2,k-128)/255;b[A+0]=$i.toHalfFloat(Math.min(D[M+0]*q,65504)),b[A+1]=$i.toHalfFloat(Math.min(D[M+1]*q,65504)),b[A+2]=$i.toHalfFloat(Math.min(D[M+2]*q,65504)),b[A+3]=$i.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),S=p.width,v=p.height,x=f(g.subarray(g.pos),S,v),C,R,L;switch(this.type){case hn:L=x.length/4;let D=new Float32Array(L*4);for(let b=0;b<L;b++)m(x,b*4,D,b*4);C=D,R=hn;break;case Dn:L=x.length/4;let M=new Uint16Array(L*4);for(let b=0;b<L;b++)_(x,b*4,M,b*4);C=M,R=Dn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:v,data:C,header:p.string,gamma:p.gamma,exposure:p.exposure,type:R}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case hn:case Dn:o.colorSpace=Ct,o.minFilter=Mt,o.magFilter=Mt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var Iu=Lt.degToRad,gm={soft:"奶油柔光",strip:"高反差条灯",sunset:"日落金辉",neon:"蓝紫夜景"},fn=(i,e,t,n,s,r=.01)=>({group:i,key:e,label:t,min:n,max:s,step:r}),El="反射环境",Kr="柔光箱",Hs="光源",mm="投影",_m=[{group:El,key:"preset",label:"棚景",options:gm},fn(El,"env","反射强度",0,2.5),fn(El,"turn","环境旋转 °",-180,180,1),fn(El,"exposure","曝光 EV",-2,2),fn(Kr,"box","主柔光箱",0,7,.05),fn(Kr,"width","柔光箱宽度",.12,2.1),fn(Kr,"strip","长条灯亮度",0,14,.1),fn(Kr,"band","条灯宽度",.12,3),fn(Kr,"card","白色反光板",0,3.5,.05),fn(Kr,"flag","黑旗遮光",0,1),fn(Hs,"angle","主光方位 °",-180,180,1),fn(Hs,"height","主光仰角 °",10,88,1),{group:Hs,key:"color",label:"主光颜色",type:"color"},fn(Hs,"power","主光亮度",0,6),fn(Hs,"fill","环境补光",0,2),{group:Hs,key:"rimColor",label:"轮廓光色",type:"color"},fn(Hs,"rim","轮廓光",0,4),fn(mm,"shadow","投影浓度",0,1),fn(mm,"softness","边缘柔度",.5,6,.05)],xm={preset:"soft",env:.73,turn:0,exposure:-.06,box:2.6,width:1,strip:5.8,band:1,card:1.55,flag:.94,angle:-131,height:56,color:"#fff0da",power:2.5,fill:.36,rimColor:"#d8edff",rim:1.12,shadow:.83,softness:3.3},Xb=`
varying vec3 vDir;
void main(){
 vDir=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,qb=`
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
}`,Yb=["preset","box","width","strip","band","card","flag"];function Al(i){let e={...xm};if(!i||typeof i!="object"||Array.isArray(i))return e;for(let t of _m){if(!Object.hasOwn(i,t.key))continue;let n=i[t.key];t.options?typeof n=="string"&&Object.hasOwn(t.options,n)&&(e[t.key]=n):t.type==="color"?typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n)&&(e[t.key]=n):Number.isFinite(n)&&(e[t.key]=Lt.clamp(n,t.min,t.max))}return e}function ym(i){if(!i.extensions.has("EXT_color_buffer_float")&&!i.extensions.has("EXT_color_buffer_half_float"))return{generate:()=>null,dispose(){}};let e=new ss(i),t=new $n,n={uBox:"box",uWidth:"width",uStrip:"strip",uBand:"band",uBounce:"card",uFlag:"flag"},s={uPreset:{value:0},uHDR:{value:0},uSource:{value:null}};for(let o in n)s[o]={value:0};let r=new Je(new hi(8,8,8),new en({uniforms:s,vertexShader:Xb,fragmentShader:qb,side:kt,depthTest:!1,depthWrite:!1,toneMapped:!1}));return r.frustumCulled=!1,t.add(r),{generate(o,a=null){for(let[l,h]of Object.entries(n))s[l].value=o[h];s.uPreset.value=Math.max(0,Object.keys(gm).indexOf(o.preset)),s.uHDR.value=a?1:0,s.uSource.value=a;let c=e.fromScene(t,0,.1,12,{size:128});return c.texture.name="Coast / "+o.preset,c},dispose(){r.material.dispose(),r.geometry.dispose(),e.dispose()}}}function vm(i,e,t){i.environment=e,i.environmentIntensity=t.env,i.environmentRotation.set(0,Iu(t.turn),0)}var Du=24*1024*1024,Lu="请选择不超过 24 MiB 的 Radiance .hdr 文件",Pu="此图形设备不支持 HDR 环境贴图";function Kb(i){let e=new Uint8Array(i);if(e.toBase64)return e.toBase64();let t=[];for(let n=0;n<e.length;n+=24576)t.push(btoa(String.fromCharCode(...e.subarray(n,n+24576))));return t.join("")}function bm(i,e){let t=e?.data;if(typeof t!="string"||!t||typeof e.name!="string")throw Error("HDR 存档格式无效");if(t.length>Du/3*4)throw Error(Lu);let n;try{if(/[^A-Za-z0-9+/=]/.test(t))throw Error();if(Uint8Array.fromBase64)n=Uint8Array.fromBase64(t).buffer;else{let s=atob(t),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);n=r.buffer}}catch{throw Error("无法解码 HDR 存档")}return Mm(i,n,e.name)}function Zb(i,e,t,n){let s=e;if(t<8||i[s]!==2||i[s+1]!==2||i[s+2]&128)return i.length-s===t*n*4;for(let r=0;r<n;r++){if(i[s]!==2||i[s+1]!==2||(i[s+2]<<8|i[s+3])!==t)return!1;s+=4;for(let o=t*4;o>0;){let a=i[s++];if(!a)return!1;let c=a>128?a-128:a;if(s+=a>128?1:c,s>i.length||c>o)return!1;o-=c}}return!0}function Mm(i,e,t){if(e.byteLength>Du)throw Error(Lu);let n=new TextDecoder("latin1").decode(e.slice(0,65536)),s=n.match(/^[ \t]*-Y[ \t]+(\d+)[ \t]+\+X[ \t]+(\d+)[ \t]*\r?\n/m);if(!s||!/^FORMAT=32-bit_rle_rgbe\s*$/m.test(n.slice(0,s.index)))throw Error("无法识别 Radiance HDR 文件头");let r=Number(s[2]),o=Number(s[1]);if(!r||!o||Math.max(r,o)>i.capabilities.maxTextureSize||r*o>33554432)throw Error("请使用设备支持的 HDR 分辨率，建议 4096 × 2048");if(!Zb(new Uint8Array(e),s.index+s[0].length,r,o))throw Error("HDR 像素数据不完整");let a;try{a=new Tl().parse(e)}catch{throw Error("无法读取 HDR 图像，请检查文件格式与完整性")}if(a?.width!==r||a.height!==o||a.data?.length!==r*o*4)throw Error("HDR 像素数据不完整");let c=new ui(a.data,r,o,nn,a.type);return c.name=String(t||"").split(/[\\/]/).pop().replace(/[\x00-\x1f<>"'&]/g,"").slice(0,255)||"Local HDR",c.colorSpace=Ct,c.flipY=!0,c.wrapS=cn,c.minFilter=c.magFilter=Mt,c.needsUpdate=!0,c}function Sm(i,e,t=null){let n=Al(e),s=ym(i),r,o;try{if(t!=null&&(o=bm(i,t)),r=s.generate(n,o),o&&!r)throw Error(Pu)}finally{s.dispose(),o?.dispose()}let a=r?.texture||null;return{texture:a,apply:c=>vm(c,a,n),dispose:()=>r?.dispose()}}function wm(i,e,t=()=>{}){let n={...xm},s=ym(i),r={env:e.environment,envPower:e.environmentIntensity,turn:e.environmentRotation.clone(),tone:i.toneMapping,exposure:i.toneMappingExposure,space:i.outputColorSpace,shadows:i.shadowMap.enabled,type:i.shadowMap.type,auto:i.shadowMap.autoUpdate};i.toneMapping=wc,i.outputColorSpace=ut,Object.assign(i.shadowMap,{enabled:!0,type:Ds,autoUpdate:!1});let o=new ti,a=new ti,c=new Is(16775150,14210265);o.name="柔光主灯",a.name="侧后轮廓灯",c.name="天空补光",o.target.position.set(0,.35,0),a.target.position.copy(o.target.position),a.position.set(3.5,2.7,-4.1),o.castShadow=!0;let l=Math.min(2048,i.capabilities.maxTextureSize);o.shadow.mapSize.set(l,l),Object.assign(o.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:2,far:18}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-8e-5,o.shadow.normalBias=.0035,e.add(o,o.target,c,a,a.target);let h=null,u=null,d=null,f="",m="",_=-1/0,g=0,p=0,S=!1;function v(A=!0){if(S)return;let k=n,q=performance.now(),K=Yb.map(H=>k[H]).join("|");if(K!==f){let H=80-(q-_);if(!A&&f&&H>0)g||(g=setTimeout(()=>{g=0,S||t()},H+4));else{clearTimeout(g),g=0;let V=h;h=s.generate(k,u),V?.dispose(),_=q,f=K}}vm(e,h?.texture||null,k),i.toneMappingExposure=2**k.exposure;let X=k.angle+"|"+k.height;if(m!==X){let H=Iu(k.angle),V=Iu(k.height);o.position.set(Math.sin(H)*Math.cos(V),Math.sin(V),Math.cos(H)*Math.cos(V)).multiplyScalar(8).add(o.target.position),i.shadowMap.needsUpdate=!0,m=X}o.color.set(k.color),o.intensity=k.power,o.shadow.intensity=k.shadow,o.shadow.radius=k.softness,c.intensity=k.fill+(h?0:1.4*k.env),a.color.set(k.rimColor),a.intensity=k.rim}function x(A,k=!0){S||(v(!1),k&&(i.shadowMap.needsUpdate=!0),i.render(e,A))}function C(A,k){let q=u;u=A,f="";try{v()}catch(K){throw A?.dispose(),u=q,K}return d=A?{name:A.name,data:k}:null,q?.dispose(),t(),A?.name}async function R(A){if(typeof A?.arrayBuffer!="function")throw Error("请选择本地 Radiance .hdr 文件");if(A.size>Du)throw Error(Lu);if(!h)throw Error(Pu);let k=++p,q=await A.arrayBuffer();if(!(S||p!==k))return C(Mm(i,q,A.name),Kb(q))}function L(){return d&&{...d}}function D(A){if(A==null)return M();if(!S){if(p++,!h)throw Error(Pu);return d&&d.data===A.data&&d.name===A.name?d.name:C(bm(i,A),A.data)}}function M(){p++,!(!u||S)&&C(null,null)}function b(){S||(S=!0,p++,clearTimeout(g),e.remove(o,o.target,c,a,a.target),e.environment=r.env,e.environmentIntensity=r.envPower,e.environmentRotation.copy(r.turn),i.toneMapping=r.tone,i.toneMappingExposure=r.exposure,i.outputColorSpace=r.space,Object.assign(i.shadowMap,{enabled:r.shadows,type:r.type,autoUpdate:r.auto,needsUpdate:!0}),o.shadow.dispose(),s.dispose(),h?.dispose(),u?.dispose(),d=u=h=null)}return v(),{params:n,controls:_m,render:x,update:v,dispose:b,setHDR:R,getHDR:L,restoreHDR:D,resetHDR:M,environment:()=>h?.texture||null}}var Uu=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},yi=new Bt,rs=new N,xn=new N;function jb(){let i=Uu(768,768),e=i.getContext("2d"),t=e.createRadialGradient(372,370,3,384,384,360);t.addColorStop(0,"#ffffff"),t.addColorStop(.23,"#c8cfd1"),t.addColorStop(.66,"#7b898f"),t.addColorStop(1,"#454d52"),e.fillStyle=t,e.fillRect(0,0,768,768);let n=new Ts(i);n.colorSpace=ut;let s=new Je(new Qn(21,21),new tn({map:n,color:3694690,roughness:.94,envMapIntensity:.22}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.position.y=-.001,s}function Jb(i,e){let t=new _n(-3,3,3,-3,.1,4.35);t.position.set(0,-.11,0),t.up.set(0,0,1),t.lookAt(0,0,0);let n=new gn(384,384,{depthTexture:new Di(384,384)}),s=new Qt({side:Mn}),r=new en({transparent:!0,depthWrite:!1,uniforms:{mask:{value:n.depthTexture},power:{value:.64}},vertexShader:"varying vec2 p;void main(){p=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D mask;uniform float power;
 void main(){
  float o=0.;for(int i=0;i<28;i++){
   float fi=float(i)+.5;vec2 d=vec2(cos(fi*2.39996),sin(fi*2.39996))*fi/730.;
   float h=texture2D(mask,p+d).x;o+=exp(-h*19.)/28.;
  }gl_FragColor=vec4(.016,.011,.014,power*o);
 }`}),o=new Je(new Qn(6,6),r);return o.rotation.x=-Math.PI/2,o.position.y=.002,o.renderOrder=1,{layer:o,update(){let a=e.overrideMaterial,c=i.getRenderTarget(),l=i.shadowMap.enabled;e.overrideMaterial=s,i.shadowMap.enabled=!1,i.setRenderTarget(n),i.render(e,t),i.setRenderTarget(c),e.overrideMaterial=a,i.shadowMap.enabled=l}}}function $b(i,e,t){if(i==="pbr")return e;if(i==="clay")return t.clay;if(i==="n"){t.normals.has(e)||t.normals.set(e,new ko);let o=t.normals.get(e);for(let a of["normalMap","bumpMap"])o[a]!==e[a]&&(o[a]=e[a]||null,o.needsUpdate=!0);return e.normalScale&&o.normalScale.copy(e.normalScale),o.bumpScale=e.bumpScale??1,o}if(i==="wire")return t.wire;t.per.has(e)||t.per.set(e,new Qt({toneMapped:!1}));let n=t.per.get(e);i==="color"?n.color.copy(e.color):n.color.setScalar((i==="r"?e.roughness:e.metalness)??0);let s=i==="r"?"g":i==="m"?"b":"",r=i==="color"?e.map:i==="r"?e.roughnessMap:e.metalnessMap;return n.userData.channel!==s&&(n.userData.channel=s,n.customProgramCacheKey=()=>s,n.onBeforeCompile=o=>{s&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
 diffuseColor.rgb *= vec3(texture2D(map,vMapUv).`+s+`);
#endif`))},n.needsUpdate=!0),n.map!==r&&(n.map=r,n.needsUpdate=!0),n}function Qb(i,e=i.geometry,t=i.material){let n=new Je(e,t);return n.userData={part:i.userData.part,family:i.userData.family},n.position.copy(i.position),n.quaternion.copy(i.quaternion),n.scale.copy(i.scale),n.receiveShadow=!0,n.castShadow=!0,n}function Tm(i,e,t,n){let s=new kr({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});s.setPixelRatio(1),s.setSize(1920,1080,!1),s.setClearColor(0,0);let r=new $n,o=new _n(-3.36,3.36,1.89,-1.89,.1,65),a=new wl(o,i);a.enableDamping=!1,a.maxPolarAngle=Math.PI*.477,a.minPolarAngle=.001,a.minZoom=.36,a.maxZoom=9,a.zoomToCursor=!0;let c=jb(),l=Jb(s,r),h=new an;r.add(c,l.layer,h);let u={clay:new tn({color:14867664,roughness:.6}),normals:new Map,wire:new Qt({wireframe:!0,color:11266770}),per:new Map},d={index:3,mode:"solo",pass:"pbr",ab:!1,split:.5,back:"#31565e",contact:.77,spin:!1,pose:"angled"},f=!1,m=!0,_=!0,g=!0,p=null,S=null,v=null,x=null,C=null,R=null,L=null,D=null,M=(I=!0)=>{m=!0,I&&(_=!0)},b=wm(s,r,()=>M()),A=new Ps,k=new Me,q=e.meshes,K=new Map(q.map(I=>[I.userData.part,I])),X=new Map(q.map(I=>[I,t.get(I)])),H=e.slots.map(I=>q.filter(O=>O.parent===I.joint)),V=H.map(I=>I.filter(qr));function Y(I=d.index,O=d.mode){return I<0||O==="part"?[R.selected()]:O==="cart"?H[I]:V[I]}function re(I,O,$=!1){let me=new an,Te=new an,w=new an,y=[];me.add(Te),Te.add(w);let G=($?x:C)[I];if(O==="ball"){let se=R.selected(),ie=$?L.get(se).mat:se.material;D||=new Rr(1.23,96,64),D.setAttribute("uv1",D.getAttribute("uv")),D.setAttribute("uv2",D.getAttribute("uv"));let Ee=new Je(D,ie);Ee.castShadow=Ee.receiveShadow=!0,w.add(Ee),y.push([Ee,se])}else{for(let se of Y(I,O)){if(O==="cart"&&/^(Active|Tick|Check )/.test(se.userData.part)&&!se.visible)continue;let ie=$?L.get(se):null,Ee=Qb(se,ie?.geom,ie?.mat),P=X.get(se);Ee.position.copy(P.p),Ee.quaternion.copy(P.q),Ee.scale.copy(P.s),w.add(Ee),y.push([Ee,se])}G&&O!=="part"&&bl(w,I,G.weight)}yi.setFromObject(w),yi.getCenter(rs),yi.getSize(xn);let Q=O==="ball"?1:Math.min(3.92/Math.max(1e-4,xn.x),2.85/Math.max(1e-4,xn.z),2.55/Math.max(1e-4,xn.y));return w.position.set(-rs.x,-yi.min.y,-rs.z),Te.scale.setScalar(Q),me.userData.height=xn.y*Q,{root:me,links:y,before:$,mode:O}}function ue(I,O){for(let[$,me]of I.links){let Te=I.before?L.get(me):null;I.mode!=="ball"&&($.geometry=Te?.geom||me.geometry),$.material=$b(O,Te?.mat||me.material,u)}}let xe=document.createElement("div");xe.id="a-marker",xe.hidden=!0,i.after(xe);let Ce;function Le(I){let O=S?.links.find(se=>se[1]===I);if(!O||d.ab||d.spin)return;let $=O[0],me=$.geometry.attributes.position;$.updateWorldMatrix(!0,!1),o.updateMatrixWorld();let Te=new Ze().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply($.matrixWorld),w=new Bt,y=new N;for(let se=0;se<me.count;se++)w.expandByPoint(y.fromBufferAttribute(me,se).applyMatrix4(Te));let{min:G,max:Q}=w;xe.hidden=!1,Object.assign(xe.style,{left:(1+G.x)*50+"%",top:(1-Q.y)*50+"%",width:(Q.x-G.x)*50+"%",height:(Q.y-G.y)*50+"%"}),clearTimeout(Ce),Ce=setTimeout(()=>xe.hidden=!0,1150)}function Xe(){xe.hidden=!0,h.clear(),p=re(d.index,d.mode,!0),S=re(d.index,d.mode),h.add(S.root),g=!0,M()}function Ue(){g=!0,M()}function ce(I="angled",O=null){d.pose=I;let $=new N(0,S.root.userData.height*.44,0);if(O){let me=S.links.find(Te=>Te[1]===O)?.[0];me&&(yi.setFromObject(me),yi.getCenter($),yi.getSize(xn))}a.target.copy($),o.position.copy($).add(new N(...I==="face"?[0,10,.02]:I==="macro"?[1.6,5.6,5.3]:[.4,8.1,3.54])),o.zoom=O?Lt.clamp(2.1/Math.max(xn.x,xn.y,xn.z),1.2,6):I==="macro"?1.47:1,o.updateProjectionMatrix(),a.update(),M(!1)}function le({transparent:I=!1,split:O=d.ab,pass:$=d.pass,force:me=!1}={}){b.update(me),r.background=I?null:new We(d.back).multiplyScalar(.55),c.material.color.set(d.back),l.layer.material.uniforms.power.value=d.contact;let Te=$==="pbr"||$==="clay",w=i.width,y=i.height;function G(Q,se,ie){se>=ie||(h.clear(),h.add(Q.root),ue(Q,$),(g||O)&&Te&&!I&&(c.visible=!1,l.layer.visible=!1,l.update()),c.visible=!I,l.layer.visible=!I&&Te,O&&(s.setScissor(se,0,ie-se,y),s.setScissorTest(!0)),b.render(o,O||_||me),O&&s.setScissorTest(!1))}O&&G(p,0,Math.round(d.split*w)),G(S,O?Math.round(d.split*w):0,w),O&&(h.clear(),h.add(S.root)),!I&&Te&&(g=!1),m=!1,_=!1}function be(I,O){let $=I/O;s.setSize(I,O,!1),o.left=-$*1.89,o.right=$*1.89,o.top=1.89,o.bottom=-1.89,o.updateProjectionMatrix()}function ee(I,O=!1){let $=I!==1920,me=o.zoom;if($){be(I,I),o.zoom=1,o.updateProjectionMatrix(),o.updateMatrixWorld(),S.root.updateWorldMatrix(!0,!0);let w=new Bt,y=o.projectionMatrix.clone().multiply(o.matrixWorldInverse),G=new N;for(let[se]of S.links){let ie=new Ze().multiplyMatrices(y,se.matrixWorld),Ee=se.geometry.attributes.position;for(let P=0;P<Ee.count;P++)w.expandByPoint(G.fromBufferAttribute(Ee,P).applyMatrix4(ie))}w.getCenter(rs),w.getSize(xn),o.zoom=1.82/Math.max(.001,xn.x,xn.y);let Q=new N(rs.x*1.89,rs.y*1.89,0).applyQuaternion(o.quaternion);o.position.add(Q),o.updateProjectionMatrix(),le({transparent:!0,split:!1,force:!0,pass:O?"pbr":d.pass}),o.position.sub(Q)}else le({split:!1,force:!0});let Te=i.toDataURL("image/png");return $&&(o.zoom=me,be(1920,1080),o.updateMatrixWorld()),Ue(),Te}function F(I,O=!1,$=!1,me=$){let Te=h.rotation.y,w=O?5:Math.min(I.length,8),y=Math.ceil(I.length/w);if(!I.length)return[];let G=$?512:O?256:130,Q=new _n(-w*2.5,w*2.5,y*2.5,-y*2.5,.05,100);Q.position.set(0,30,0),Q.up.set(0,0,-1),Q.lookAt(0,0,0);let se=new Rr(1.98,52,36),ie=[];c.visible=l.layer.visible=!1,h.clear(),h.rotation.y=0,r.background=null,I.forEach((te,fe)=>{let ve;if(O)ve=re(fe,"solo").root,ve.rotation.x=.34;else{let _e=Yp(te.values);ie.push(_e),ve=new Je(se,_e)}if(ve.position.set((fe%w-(w-1)/2)*5,0,(Math.floor(fe/w)-(y-1)/2)*5),O){yi.setFromObject(ve),yi.getCenter(rs),yi.getSize(xn);let _e=4.52/Math.max(xn.x,xn.z);ve.position.z-=rs.z*_e,ve.scale.setScalar(_e)}h.add(ve)}),s.setSize(w*G,y*G,!1);let Ee=s.shadowMap.enabled;s.shadowMap.enabled=!1,(!me||!O)&&b.render(Q,!1);let P=Uu(G,G),oe=P.getContext("2d"),ae;if(me&&O){let te=h.children.slice(),fe=Uu(G*5,G),ve=fe.getContext("2d");s.shadowMap.enabled=Ee,s.setSize(G,G,!1),Q.left=-2.5,Q.right=2.5,Q.updateProjectionMatrix(),ae=te.map((_e,Se)=>{if(h.clear(),_e.position.x=0,h.add(_e),b.render(Q,!0),$)ve.drawImage(i,Se*G,0);else return i.toDataURL("image/png")}),$&&(ae=fe.toDataURL("image/png"))}else ae=I.map((te,fe)=>(oe.clearRect(0,0,G,G),oe.drawImage(i,fe%w*G,Math.floor(fe/w)*G,G,G,0,0,G,G),P.toDataURL("image/png")));return h.clear(),h.add(S.root),h.rotation.y=Te,s.shadowMap.enabled=Ee,be(1920,1080),ie.forEach(te=>te.dispose()),se.dispose(),Ue(),ae}let W,ye=0,E;function j(I){f&&(document.hidden||(d.spin&&(h.rotation.y+=Math.min(.08,(I-ye)/1e3)*.48,Ue()),m&&le()),ye=I,E=requestAnimationFrame(j))}function Z(I){let O=i.getBoundingClientRect();k.set((I.clientX-O.left)/O.width*2-1,1-2*(I.clientY-O.top)/O.height),A.setFromCamera(k,o);let $=A.intersectObjects(S.links.map(me=>me[0]),!1)[0];return $&&S.links.find(([me])=>me===$.object)[1]}i.addEventListener("pointerdown",I=>{W=[I.clientX,I.clientY]}),i.addEventListener("pointerup",I=>{if(W&&I.button===0&&Math.hypot(I.clientX-W[0],I.clientY-W[1])<4&&d.mode!=="ball"){let O=Z(I);O&&n(O)}W=null}),i.addEventListener("dblclick",I=>{let O=Z(I);O&&ce("macro",O)}),a.addEventListener("change",()=>{xe.hidden=!0,M(!1)});function B(I){R=I.mats,C=I.forms,x=I.past,L=new Map;for(let O of q){let $=!!I.before[O.userData.part],me=$&&!!O.geometry.getAttribute("uv2");L.set(O,{geom:me?O.geometry.clone():O.geometry,mat:$?O.material.clone():O.material,frozen:$,copyGeom:me})}h.rotation.y=0,f=!0,E=requestAnimationFrame(j)}function U(){f=!1,cancelAnimationFrame(E),d.spin=!1;for(let I of L?.values()||[])I.frozen&&(I.mat.dispose(),I.copyGeom&&I.geom.dispose());h.clear(),p=S=L=null;for(let I of[u.per,u.normals])I.forEach(O=>O.dispose()),I.clear()}return{state:d,rig:b,highlight:Le,contents:Y,iconItems:V,cartItems:H,draw:le,aim:ce,tiles:F,start:B,stop:U,rebuild:Xe,capture:ee,sync:Ue,invalidate:M,renderer:s,resetYaw:()=>{h.rotation.y=0,Ue()}}}var Oe=i=>document.querySelector(i),Gs=i=>[...document.querySelectorAll(i)],as=["小军鼓","电贝斯","电钢琴","小号","康加鼓"],eM=["Snare • lacquer","Bass • sculpted body","Synth • enclosure","Trumpet • flare","Conga • maple staves"],Em=i=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):0,Am=()=>as.map(()=>({weight:0}));function Gt(i,e,t,n){let s=document.createElement(e);return t&&(s.textContent=t),n&&(s.className=n),i.append(s),s}function os(i,e){i.setAttribute("aria-pressed",String(e))}function Rm(i){let e={};for(let[t,n]of Object.entries(Wn[0].values)){let s=i?.[t];t==="surface"?e[t]=["wood","brushed","grain","linen","stock"].includes(s)?s:n:typeof n=="string"?e[t]=typeof s=="string"&&/^#[0-9a-f]{6}$/i.test(s)?s:n:e[t]=Number.isFinite(s)?Math.max(0,Math.min(16,s)):n}return e}function Rl(i){let e=Am();e.forEach((s,r)=>s.weight=Em(i?.forms?.[r]?.weight));let t=(Array.isArray(i?.favorites)?i.favorites:[]).slice(0,32).map((s,r)=>({name:typeof s?.name=="string"?s.name.slice(0,18):"收藏 "+(r+1),values:Rm(s?.values),group:"我的收藏"})),n=Array.isArray(i?.pics)&&i.pics.length===5&&i.pics.every(s=>typeof s=="string"&&s.length<38e4&&/^data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEA[A-Za-z0-9+/=]+$/.test(s))?i.pics.slice():null;return{version:1,forms:e,favorites:t,score:i?.score!==!1,pics:n,rig:Al(i?.rig),hdr:i?.hdr||null,transfer:i?.transfer!==!1,back:typeof i?.back=="string"&&/^#[0-9a-f]{6}$/i.test(i.back)?i.back:"#31565e",contact:Number.isFinite(i?.contact)?Em(i.contact):.77,index:Number.isInteger(i?.index)&&as[i.index]?i.index:3}}function Cm({device:i,mats:e,lights:t,scene:n,renderer:s,invalidate:r,saveFile:o,leave:a}){let c=new Map(i.meshes.map(B=>[B,{p:B.position.clone(),q:B.quaternion.clone(),s:B.scale.clone()}])),l=n.environment,h=Oe("#material"),u=h.parentNode,d=h.nextSibling,f,m,_,g=null,p=null,S=!1,v=!1,x,C,R,L,D,M,b,A=[],k="solo",q=0,K=[],X=0,H=()=>A.forEach(B=>B()),V=(B,U=2400)=>{clearTimeout(b),Oe("#b-msg").textContent=B,Oe("#b-msg").hidden=!1,b=setTimeout(()=>Oe("#b-msg").hidden=!0,U)};function Y(){if(!S)return g;let B=Oe("#b-score").checked,U=B?m.tiles([0,1,2,3,4],!0,!1,!0):null;return Rl({forms:x,favorites:R,score:B,pics:U,rig:m.rig.params,hdr:m.rig.getHDR(),transfer:Oe("#b-transfer").checked,back:_.back,contact:_.contact,index:_.index})}function re(B,U=!1){let I=B?Rl(B):null,O=I?.transfer?Sm(s,I.rig,I.hdr):null;O?.texture?(O.apply(n),U&&(t.params.env=I.rig.env,t.params.turn=I.rig.turn)):n.environment=l,p?.dispose(),p=O,g=I,i.score.icons(I?.score?I.pics:null,r),i.slots.forEach(($,me)=>bl($.joint,me,I?.forms[me].weight||0))}function ue(B){Gs("[data-pane]").forEach(U=>{os(U,U.dataset.pane===B),Oe("#b-"+U.dataset.pane).hidden=U.dataset.pane!==B}),Oe("#b-scroll").scrollTop=0}function xe(B,U,I,O=()=>m.invalidate()){let $=Gt(B,"label","","field");Gt($,"span",I.label);let me=document.createElement(I.options?"select":"input");me.dataset.rig=I.key;let Te;if(I.options)for(let[y,G]of Object.entries(I.options))me.add(new Option(G,y));else I.type==="color"?me.type="color":(Object.assign(me,{type:"range",min:I.min,max:I.max,step:I.step||.01}),Te=Gt($,"output"));$.append(me);let w=()=>{me.value=U[I.key],Te&&(Te.value=String(+Number(U[I.key]).toFixed(3)))};return me.oninput=()=>{U[I.key]=me.type==="range"?+me.value:me.value,w(),O()},A.push(w),w(),me}function Ce(){let B=Oe("#b-rig"),U=m.rig,I=w=>{let y=Gt(B,"div","","block");return Gt(y,"h3",w),y};I("反射来源").insertAdjacentHTML("beforeend",'<p id="b-hdr-name" class="hint"></p><input hidden id="b-hdr" type="file" accept=".hdr"><div class="row"><button id="b-environment">导入 HDR</button><button id="b-clear">内置棚景</button></div><label class="b-link"><input type="checkbox" id="b-transfer" checked> 同步反射环境到录音台</label><p class="hint">同步棚景、反射强度和方位。录音台保留原有灯光与后期，取消勾选可恢复原反射环境。</p>'),A.push(()=>Oe("#b-hdr-name").textContent=U.getHDR()?.name||"内置棚景　·　支持本地 .hdr ≤ 24 MiB"),Oe("#b-environment").onclick=()=>Oe("#b-hdr").click(),Oe("#b-hdr").onchange=async w=>{let y=w.target.files[0],G=X;if(w.target.value="",!!y)try{let Q=await U.setHDR(y);if(!Q||G!==X)return;H(),V("已载入 "+Q),be()}catch(Q){V(Q.message,4200)}},Oe("#b-clear").onclick=()=>{U.resetHDR(),H(),be()};let $,me;for(let w of U.controls){$!==w.group&&($=w.group,me=I($));let y=xe(me,U.params,w);y.onchange=()=>{U.update(),ee(!0)}}let Te=I("摄影台面");xe(Te,_,{key:"back",label:"底色",type:"color"}),xe(Te,_,{key:"contact",label:"接触阴影",min:0,max:1}),Gt(Te,"button","还原棚光与台面","wide").onclick=()=>{Object.assign(U.params,Al()),_.back="#31565e",_.contact=.77,U.resetHDR(),U.update(),H(),be()},xe(Oe("#b-geometry"),{get weight(){return x?.[_.index]?.weight||0},set weight(w){x?.[_.index]&&(x[_.index].weight=w)}},{key:"weight",label:"精修比例",min:0,max:1},()=>{m.rebuild(),ee()}),Gt(Oe("#b-geometry"),"p","从原始造型平滑调到样板比例。切到「连卡匣」可检查轮廓与标签间距。","hint")}function Le(){let B=e.selected(),U=_.index,I=_.mode;Oe("#b-piece").textContent=Oe("#material [data-current]").textContent,Oe("#b-piece").title=B.userData.part,Oe("#b-alone").textContent=I==="part"&&U>=0?"看整体":"单独看",Oe("#b-alone").disabled=I==="part"&&U<0,Oe("#b-name").textContent=(as[U]||"其他零件")+"　/　"+{solo:"独立乐器",cart:"连卡匣",ball:"材质球",part:"单独零件"}[I],Oe("#b-readout").textContent=(I==="ball"?1:m.contents().length)+" 件　·　1920 × 1080",Oe("#b-readout").hidden=_.ab,Gs("[data-id]").forEach(O=>os(O,+O.dataset.id===U)),Gs("[data-obj]").forEach(O=>{os(O,O.dataset.obj===I),O.disabled=U<0&&O.dataset.obj!=="ball"});for(let O of["#b-sample","#b-original","[data-rig=weight]"])Oe(O).disabled=U<0;Oe("#b-geometry").hidden=U<0,f?.piece()}function Xe(B){m.aim("macro",B)}function Ue(B){if(f?.simple&&!m.iconItems[_.index]?.includes(B)){V("卡匣仅供预览。切到高级模式就能编辑卡匣。");return}e.pick(B),["part","ball"].includes(_.mode)&&(m.rebuild(),m.aim("angled")),Le(),f?.selected()}function ce(B,U="solo",I=null){let O=!I||B!==_.index||e.artistState().scope==="family";B<0&&U!=="ball"&&(U="part"),_.index=B,_.mode=U,["cart","solo"].includes(U)&&(k=U);let $=B<0?null:k==="cart"&&!f?.simple?m.cartItems[B]:m.iconItems[B];e.filterParts($);let me=I&&(!$||$.includes(I))?I:$?.find(Te=>Te.userData.part.startsWith(eM[B]))||$?.[0]||i.body;e.pick(me),f?.simple&&O&&e.setScope("family"),m.resetYaw(),m.rebuild(),m.aim("angled"),Oe("#b-mini").replaceChildren(),H(),Le()}function le(){let B=Oe("#b-cat").value,U=Oe("#b-swatches");U.replaceChildren();let I=B==="我的收藏";for(let[O,$]of(I?R:Wn).entries()){if(!I&&B!=="全部材质"&&B!==$.group)continue;let me=Gt(U,"button");me.dataset.recipe=$.id||"user"+O;let Te=Gt(me,"img");if(Te.alt="",Te.src=K[I?Wn.length+O:O],Gt(me,"span",$.name),me.title=$.name+" · 应用到当前编辑范围",me.onclick=()=>{let w={...$.values};Oe("#b-tint").checked&&delete w.color;let y=e.applyPreset(w);f?.recipe(me),V($.name+"　·　"+(y?"已调整 "+y+" 件":"当前参数一致"),1500)},I){let w=Gt(me,"span","×","del");w.title="移除收藏",w.onclick=y=>{y.stopPropagation(),R.splice(O,1),K.splice(O+Wn.length,1),le()}}}f?.updateGuide(),U.children.length||Gt(U,"p",f?.simple?"在高级模式点「收藏材质」保存配方，就能在这里使用。":"选中一个零件，点击「收藏材质」保存当前参数。","hint")}function be(B=!0){if(!S||v)return;clearTimeout(q),B&&(K=m.tiles(Wn.concat(R)),le());let U=m.tiles([0,1,2,3,4],!0);Gs(".b-shelf img").forEach((I,O)=>I.src=U[O]),m.draw()}function ee(B=!1){clearTimeout(q),q=setTimeout(()=>be(B),480)}function F(){!S||v||(m.sync(),ee())}function W(B=!1){let U=_.index,I=e.selected(),O=B?m.iconItems.flat():m.iconItems[U],$=om(O);for(let Te of Object.values($))Object.assign(Te,{transmission:0,thickness:0,ior:1.5});B&&e.filterParts(null);let me=e.setParts($);for(let Te=0;Te<x.length;Te++)(B||Te===U)&&(x[Te].weight=1);B?ce(U,_.mode,I):(m.rebuild(),H()),v||ee(),v||V("已套用"+(B?"五件乐器":as[U])+"样板　·　更新 "+me+" 件")}function ye(){Ce(),as.concat("其他零件").forEach((U,I)=>{let O=Gt(Oe("#b-instruments"),"button");I<5&&(Gt(O,"img","","mini").alt=""),Gt(O,"span",U),O.dataset.id=I<5?I:-1,I===5&&(O.title="进入高级模式，选择录音台的其他零件"),O.onclick=()=>{I===5&&f.simple&&f.switchMode(!1),ce(+O.dataset.id,I===5?"part":k),I===5&&ue("finish"),f.simple&&(Oe("#a-side").scrollTop=0)}}),Gs("[data-obj]").forEach(U=>U.onclick=()=>ce(_.index,U.dataset.obj,e.selected())),Gs("[data-pane]").forEach(U=>U.onclick=()=>ue(U.dataset.pane)),Gs("[data-eye]").forEach(U=>U.onclick=()=>{m.resetYaw(),m.aim(U.dataset.eye)}),Oe("#b-alone").onclick=()=>ce(_.index,_.mode==="part"?k:"part",e.selected()),Oe("#b-ab").onclick=U=>{os(U.currentTarget,_.ab=!_.ab),Oe("#b-curtain").hidden=!_.ab,Le(),f.compared(),m.sync()},Oe("#b-curtain input").oninput=U=>{_.split=U.target.value/100,Oe("#b-curtain").style.setProperty("--split",U.target.value+"%"),m.invalidate()},Oe("#b-spin").onclick=U=>{os(U.currentTarget,_.spin=!_.spin),U.currentTarget.textContent=_.spin?"暂停旋转":"自动旋转"},Oe("#b-frame").onclick=()=>{_.spin=!1,os(Oe("#b-spin"),!1),Oe("#b-spin").textContent="自动旋转",m.resetYaw(),m.aim("angled")},Oe("#b-pass").onchange=U=>{_.pass=U.target.value,m.sync()};for(let U of["全部材质",...new Set(Wn.map(I=>I.group)),"我的收藏"])Oe("#b-cat").add(new Option(U,U));Oe("#b-cat").onchange=le,Oe("#b-collect").onclick=()=>{if(R.length>=32)return V("收藏已满，最多保存 32 个配方");let U=prompt("为材质配方命名。收藏随方案保存，外部贴图由零件单独管理。","材质 "+(R.length+1));U?.trim()&&(R.push({name:U.trim().slice(0,18),group:"我的收藏",values:Rm(e.currentValues())}),Oe("#b-cat").value="我的收藏",be())},Oe("#b-refresh").onclick=()=>{let U=Oe("#b-mini");U.replaceChildren();for(let I of[48,96,144]){let O=Gt(U,"span"),$=Gt(O,"img");$.width=I,$.height=I,$.alt="预览",$.src=m.capture(I,!0),Gt(O,"small",I+" px")}m.draw()},Oe("#b-atlas").onclick=()=>{let U=document.createElement("a");U.download="海岸采样器-五件图标-512.png",U.href=m.tiles([0,1,2,3,4],!0,!0),U.click(),m.draw(),V("已导出透明图集　·　5 × 512 px")},Oe("#b-png").onclick=()=>{let U=document.createElement("a"),I=+Oe("#b-out").value;U.download=(as[_.index]||"零件")+"-"+_.mode+"-"+_.pass+"-"+I+".png",U.href=m.capture(I),U.click(),m.draw(),V("已导出调整后画面　·　"+I+" × "+(I===1920?1080:I))},Oe("#b-sample").onclick=()=>W(),Oe("#b-every").onclick=()=>W(!0),Oe("#b-original").onclick=()=>{let U=_.index;e.restoreParts(k==="cart"?m.cartItems[U]:m.iconItems[U]),x[U].weight=C[U].weight,m.rebuild(),ee(),H(),V("已还原"+as[U]+(k==="cart"?"与卡匣":""))},Oe("#b-save").onclick=()=>{o(),m.draw(),V("已保存三维方案，包含摄影棚和录音台参数")};let B=Gt(Oe("#booth"),"input");B.type="file",B.accept=".json",B.id="b-file",B.hidden=!0,Oe("#b-load").onclick=()=>B.click(),B.onchange=async()=>{let U=B.files[0],I=X;if(B.value="",!!U)try{if(U.size>90*1024*1024)throw Error();let O=JSON.parse(await U.text());if(X!==I||!S)return;if(O.type!=="coast-3d-1"||!O.materials||typeof O.materials!="object")throw Error();let $=Rl(O.icons);v=!0,E($),e.load(O.materials),ce($.index),v=!1,f.ready(),be(),V("已载入全台材质和摄影棚设置，编曲与相机保持不变")}catch{v=!1,V("无法载入，请使用本工具保存的有效方案 JSON",4200)}},Oe("#b-discard").onclick=()=>Z(!1),Oe("#b-apply").onclick=()=>Z(!0)}function E(B){m.rig.restoreHDR(B.hdr),Object.assign(m.rig.params,B.rig),m.rig.update(),B.forms.forEach((U,I)=>x[I].weight=U.weight),R=B.favorites,_.back=B.back,_.contact=B.contact,Oe("#b-score").checked=B.score,Oe("#b-transfer").checked=B.transfer,Oe("#b-cat").value="全部材质"}function j(B=null){if(S)return;m||(m=Tm(Oe("#b-canvas"),i,c,Ue),_=m.state,ye(),f=qp({mats:e,view:m,names:as,message:V,syncFields:H,scheduleTiles:ee,show:ce,pane:ue,select:Ue,active:()=>S}));let U=e.save(),I=Rl(g);L=h.hidden,D=e.selected(),M=window.scrollY,x=Am(),C=I.forms.map(O=>({...O})),S=!0,v=!0,X++,document.body.classList.add("inBooth"),Oe("#booth").hidden=!1,Oe("#b-finish").append(h),h.hidden=!1,e.beginStage();try{_.ab=!1,_.pass="pbr",_.spin=!1,_.split=.5,Oe("#b-pass").value="pbr",Oe("#b-curtain").hidden=!0,Oe("#b-curtain input").value="50",Oe("#b-curtain").style.setProperty("--split","50%"),Oe("#b-msg").hidden=!0,os(Oe("#b-spin"),!1),os(Oe("#b-ab"),!1),E(I),m.start({mats:e,forms:x,past:C,before:U}),k="solo";let O=B?m.cartItems.findIndex(me=>me.includes(B)):I.index,$=B?O<0?"part":m.iconItems[O].includes(B)?"solo":"cart":"solo";f.begin($==="solo"),ce(O,$,B),B&&e.setScope("one"),v=!1,ue("finish"),f.ready(),be(),window.scrollTo(0,0)}catch(O){throw Z(!1),O}}function Z(B){if(S){if(B)try{re(Y(),!0)}catch(U){V("无法同步反射环境 · "+U.message,5100);return}X++,v=!0,clearTimeout(q),clearTimeout(b),m.stop(),m.rig.resetHDR(),e.endStage(B),e.filterParts(null),e.pick(D),u.insertBefore(h,d),h.hidden=L,document.body.classList.remove("inBooth"),Oe("#booth").hidden=!0,S=!1,v=!1,a(B),window.scrollTo(0,M)}}return{get active(){return S},open:j,changed:F,select:Ue,focus:Xe,save:Y,restore:re}}function Nu(i,e){if(e===Xh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Nr||e===Qo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Nr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Cl=class extends ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);o=Bi.resolveURL(l,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new As(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Um){try{o[nt.KHR_BINARY_GLTF]=new id(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new hd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new zu;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new sd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new rd;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new od;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function tM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ct);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ti(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fi(h),l.distance=u;break;case"spot":l=new Xo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},zu=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ct),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ct)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],Ct),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],Ct),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ut)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qu=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ed=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},td=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},nd=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let _=new Ze,g=new N,p=new $t,S=new N(1,1,1),v=new Ms(m.geometry,m.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(g,p,S));for(let x in c)if(x==="_COLOR_0"){let C=c[x];v.instanceColor=new Qi(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);vt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Um="glTF",aa=12,Im={JSON:1313821514,BIN:5130562},id=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Um)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-aa,r=new DataView(e,aa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Im.JSON){let l=new Uint8Array(e,aa+o,a);this.content=n.decode(l)}else if(c===Im.BIN){let l=aa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=cd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=cd[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Zr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(f)},a,l,Ct,d)})})}},rd=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},od=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Il=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,_=m-l,g=-2*f+3*d,p=f-d,S=1-g,v=p-d+u;for(let x=0;x!==a;x++){let C=o[_+x+a],R=o[_+x+c]*h,L=o[m+x+a],D=o[m+x]*h;r[x]=S*C+v*R+g*L+p*D}return r}},nM=new $t,ad=class extends Il{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return nM.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pm={9728:Jt,9729:Mt,9984:Ac,9985:Ir,9986:Os,9987:Sn},Dm={33071:Vn,33648:dr,10497:cn},Ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iM={CUBICSPLINE:void 0,LINEAR:vs,STEP:ys},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Ws(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function oM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aM(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=i.indices+":"+Bu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bu(i.targets[n]);return e}function Bu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ld(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lM=new Ze,hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Rs(this.options.manager):this.textureLoader=new qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new As(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ws(r,a,s),vi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ou[s.type],a=Zr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new At(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ou[s.type],l=Zr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(S);v||(_=new l(a,p*f,s.count*f/h),v=new yr(_,f/h),t.cache.add(S,v)),g=new vr(v,c,d%f/h,m)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),g=new At(_,c,m);if(s.sparse!==void 0){let p=Ou.SCALAR,S=Zr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,C=new S(o[1],v,s.sparse.count*p),R=new l(o[2],x,s.sparse.count*c);a!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,D=C.length;L<D;L++){let M=C[L];if(g.setX(M,R[L*c]),c>=2&&g.setY(M,R[L*c+1]),c>=3&&g.setZ(M,R[L*c+2]),c>=4&&g.setW(M,R[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Pm[d.magFilter]||Mt,h.minFilter=Pm[d.minFilter]||Sn,h.wrapS=Dm[d.wrapS]||cn,h.wrapT=Dm[d.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==Mt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new Ft(_);g.needsUpdate=!0,d(g)}),t.load(Bi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),vi(u,o),u.userData.mimeType=o.mimeType||cM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Sr,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new es,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ct),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mn);let h=r.alphaMode||Fu.OPAQUE;if(h===Fu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){let u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],Ct)}return r.emissiveTexture!==void 0&&o!==Qt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ut)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ws(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Lm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=aM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Lm(new It,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?sM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],g=o[f],p,S=l[f];if(g.mode===Xn.TRIANGLES||g.mode===Xn.TRIANGLE_STRIP||g.mode===Xn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new bo(_,S):new Je(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Xn.TRIANGLE_STRIP?p.geometry=Nu(p.geometry,Qo):g.mode===Xn.TRIANGLE_FAN&&(p.geometry=Nu(p.geometry,Nr));else if(g.mode===Xn.LINES)p=new ws(_,S);else if(g.mode===Xn.LINE_STRIP)p=new Ss(_,S);else if(g.mode===Xn.LINE_LOOP)p=new So(_,S);else if(g.mode===Xn.POINTS)p=new wo(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&oM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),g.extensions&&Ws(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ws(s,u[0],r),u[0];let d=new an;r.extensions&&Ws(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Lt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _n(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let C=d[v],R=f[v],L=m[v],D=_[v],M=g[v];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let b=n._createAnimationTracks(C,R,L,D,M);if(b)for(let A=0;A<b.length;A++)p.push(b[A])}let S=new Ho(r,void 0,p);return vi(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,lM)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new br:l.length>1?h=new an:l.length===1?h=l[0]:h=new vt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vi(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new an;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Ws(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof ln||d instanceof Ft)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];cs[r.path]===cs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(cs[r.path]){case cs.weights:l=di;break;case cs.rotation:l=fi;break;case cs.translation:case cs.scale:l=pi;break;default:n.itemSize===1?l=di:l=pi;break}let h=s.interpolation!==void 0?iM[s.interpolation]:vs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+cs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ld(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fi?ad:Il;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hM(i,e,t){let n=e.attributes,s=new Bt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=ld(Zr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=ld(Zr[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Lm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=cd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Ct&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),vi(i,e),hM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rM(i,e.targets,t):i})}async function uM(i,e){let t=new Uint8Array(i),n=0,s=0,o=new ReadableStream({pull(a){if(n===e.length){a.close();return}let c=e[n];if(e[n++]=null,Uint8Array.fromBase64)a.enqueue(Uint8Array.fromBase64(c));else{let l=atob(c),h=new Uint8Array(l.length);for(let u=0;u<h.length;++u)h[u]=l.charCodeAt(u);a.enqueue(h)}}}).pipeThrough(new DecompressionStream("gzip")).getReader();for(;;){let{value:a,done:c}=await o.read();if(c)break;t.set(a,s),s+=a.byteLength}if(s!==i)throw new Error("模型数据不完整，请重新打包。");return t.buffer}function Nm(i,e){return new Promise((t,n)=>{let s=document.createElement("script"),r=!0,o=()=>{r=!1,s.remove(),delete globalThis.coastModel};globalThis.coastModel=(c,l,h)=>{if(o(),c!==i){n(new Error("模型文件名与内容不一致。"));return}e(),t(uM(l,h))};let a=()=>{r&&(o(),n(new Error("无法读取 data/"+i+".js，检查离线包是否完整。")))};s.onerror=s.onload=a,s.src="./data/"+i+".js",document.head.appendChild(s)})}var Om=globalThis.Coast,Ln=Math.PI,Pl=(i,e=.48,t=0)=>new tn({color:i,roughness:e,metalness:t});function Fm(i,e,t){let n=-i/2,s=-e/2,r=new Li;r.moveTo(n+t,s),r.lineTo(-n-t,s),r.quadraticCurveTo(-n,s,-n,s+t),r.lineTo(-n,-s-t),r.quadraticCurveTo(-n,-s,-n-t,-s),r.lineTo(n+t,-s),r.quadraticCurveTo(n,-s,n,-s-t),r.lineTo(n,s+t),r.quadraticCurveTo(n,s,n+t,s);let o=new Ar(r,10),a=o.attributes.position,c=o.attributes.uv;for(let l=0;l<a.count;l++)c.setXY(l,a.getX(l)/i+.5,a.getY(l)/e+.5);return o}var Xs=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function jr(i){let e=new Ts(i);return e.colorSpace=ut,e.anisotropy=4,e}function dM(){let i=Xs(512,512),e=i.getContext("2d"),t=e.createImageData(512,512),n=8119;for(let a=0;a<512;a++)for(let c=0;c<512;c++){let l=(a*512+c)*4;n=Math.imul(1664525,n)+1013904223>>>0;let h=Math.cos((c+a)*Ln/4)*Math.sin(a*Ln/2)*19+Math.cos((c-a)*Ln/2)*12,u=222+(n>>>26)-31+h;for(let d=0;d<3;d++)t.data[l+d]=Math.min(255,u);t.data[l+3]=255}e.putImageData(t,0,0);let s=jr(i);s.wrapS=s.wrapT=cn,s.repeat.set(24,24);let r=Pl("#07716e",.9);r.name="Lagoon • woven cotton",r.map=r.bumpMap=s,r.bumpScale=.006;let o=new Je(new Qn(72,72),r);return o.rotation.x=-Ln/2,o.position.y=-.005,o}function ud(i,e,t,n){let s=new Je(new Qn(i,e),n);return s.rotation.x=-Ln/2,s.position.y=t,s}function Jr(i){return new Qt({color:i,transparent:!0,depthWrite:!1,toneMapped:!1})}function fM(i){let e=new Li,t=.957,n=1.349,s=.269;e.moveTo(-t+s,-n),e.lineTo(t-s,-n),e.quadraticCurveTo(t,-n,t,-n+s),e.lineTo(t,n-s),e.quadraticCurveTo(t,n,t-s,n),e.lineTo(.355,n),e.bezierCurveTo(.21,n-.255,-.21,n-.255,-.355,n),e.lineTo(-t+s,n),e.quadraticCurveTo(-t,n,-t,n-s),e.lineTo(-t,-n+s),e.quadraticCurveTo(-t,-n,-t+s,-n);let r=new Tr(e.getPoints(10).slice(0,-1).map(d=>new N(d.x,.535,d.y-.02)),!0),o=Jr("#ffeaff"),a=new Je(new Bo(r,220,.014,6,!0),o),c=Xs(384,494),l=c.getContext("2d");l.translate(192,247),l.lineWidth=7,l.strokeStyle="white",l.shadowColor="white",l.beginPath(),r.getPoints(200).forEach(d=>l.lineTo(d.x*155,d.z*155)),l.closePath();for(let d of[22,12,6])l.shadowBlur=d,l.stroke();let h=Jr(16777215);h.map=jr(c),h.blending=Ls;let u=ud(384/155,494/155,.548,h);return a.renderOrder=4,u.renderOrder=3,i.add(a,u),[a,u]}function pM(i,e){let t=Xs(1974,810),n=Xs(1922,760),s=jr(n),r=Pl("#172223",.54);r.envMapIntensity=.12,r.name="LCD • live score",r.emissive.setRGB(1,1,1),r.emissiveIntensity=1.18,r.emissiveMap=s,r.map=s;let o=new Je(Fm(9.618,3.82,.315),r);o.rotation.x=-Ln/2,o.position.set(.15,.996,-1.52);let a=n.getContext("2d"),c=Xs(112,668),l=c.getContext("2d");l.shadowColor="#fffff9",l.shadowBlur=17,l.fillStyle="white";for(let R=0;R<2;R++)l.fillRect(53,19,6,620),l.fillRect(38,13,36,9);let h=Jr("#fffff2");h.map=jr(c),h.blending=Ls;let u=ud(.56,3.34,.998,h);u.position.z=-1.325,u.renderOrder=2;let d=Xs(160,256),f=d.getContext("2d"),m=f.createLinearGradient(0,0,160,0);for(let[R,L]of[[0,0],[.44,.1],[.75,.44],[1,0]])m.addColorStop(R,"rgba(211,255,250,"+L+")");f.fillStyle=m,f.fillRect(0,0,160,256);let _=Jr("#d6ffff");_.map=jr(d),_.blending=Ls;let g=ud(.63,3.067,.997,_);g.position.z=-1.317,g.renderOrder=1;let p="",S=null;function v(R,L){let D=[i.hover,...i.slots,"-",i.glow,i.recording,i.viz,i.accent].join(":");(p!==D||i.viz==="wave"&&i.wave!==S)&&(p=D,S=i.wave,Om.render(t,e,i,"screen"),a.fillStyle="#051f1f",a.fillRect(0,0,1922,760),a.drawImage(t,24,24,1922,760,0,0,1922,760),s.needsUpdate=!0),u.position.x=-3.25+i.pos*.51,u.material.opacity=.9+R*.1,g.visible=i.playing&&L>0;let M=Math.min(.63,i.pos*.51);g.scale.x=M/.63,g.position.x=u.position.x-M*.5,g.material.opacity=L*(.26+.48*R)}let x=0;function C(R,L){let D=++x;if(e.liveIcons=null,p="",!R)return;let M=R.map(b=>{let A=new Image;return A.src=b,A});Promise.all(M.map(b=>b.decode())).then(()=>{D!==x||M.some(b=>b.width!==256||b.height!==256)||(e.liveIcons=M,p="",L())}).catch(()=>{})}return{screen:o,pointer:u,tail:g,update:v,icons:C}}async function mM(){let i={},e=globalThis.CoastTextures;for(let t of["highway","city","coast",...Om.voices.map(n=>n.id)]){let n=new Image;i[t]=n,n.src=e[t]}return await Promise.all(Object.values(i).map(t=>t.decode())),globalThis.CoastTextures=null,i}function gM(i){let e={};for(let s of["highway","city","coast"]){let r=i[s],o=Xs(888,780),a=o.getContext("2d"),c=Math.max(888/r.width,780/r.height),l=r.width*c,h=r.height*c;a.drawImage(r,(888-l)/2,(780-h)/2,l,h),e[s]=jr(o)}let t=Pl("#fff5e6",.7);t.name="Postcard • ink",t.map=e.highway;let n=new Je(Fm(2.22,1.95,.09),t);return n.position.set(-6.2,1.012,-1.62),n.rotation.x=-Ln/2,{print:n,images:e}}async function Bm(i,e,t,n){let[s,r]=await Promise.all([Nm("sampler",()=>n("正在展开独立零件…")).then(W=>new Cl().parseAsync(W,"")),mM()]),o=s.scene.getObjectByName("Sampler");i.add(o);let a=[],c={},l=[],h=[],u=new Map,d=[],f=W=>o.getObjectByName(W),m=(W,ye)=>W.children.filter(E=>ye.test(E.userData.part)),_={"02":"机壳","03":"显示屏","04":"控制区","05":"委托单","06":"磁带","07":"卡槽"},g=["#ff9b1d","#79ffb7","#ff51ff","#ffc02c","#ff7554"],p=["碎拍 · 鼓","放克 · 贝斯","分解 · 键盘","齐奏 · 小号","切分 · 康加"],S=(W,ye,E,j="",Z=!0)=>(Object.assign(W.userData,{part:ye,family:E,control:j}),W.castShadow=Z,W.receiveShadow=!0,W.material.name||(W.material.name=ye),a.push(W),W),v=(W,ye,E,j="",Z=!0,B=o)=>(B.add(W),S(W,ye,E,j,Z));o.traverse(W=>{if(!W.isMesh){W!==o&&(c[W.name]=W);return}let{part:ye,groupId:E}=W.userData;/^Print •/.test(ye)&&(W.material=W.material.clone(),W.material.envMapIntensity=.1,W.material.roughness=.81,W.material.clearcoat&&(W.material.clearcoat=0),W.material.name.startsWith("Print")&&W.material.color.set("#092922"));let j=W.parent===o?"":W.parent.name;j.startsWith("Tape_")&&(j="Tape");let Z=_[E]||p[+E.slice(3)-1];if((j==="Cards"||ye==="Card well")&&(Z="牌堆",j="Cards"),(j==="Knob"||ye.startsWith("Encoder"))&&(Z="音量旋钮",j="Knob"),(j==="Record"||ye.startsWith("Record"))&&(Z="录制键",j="Record"),(j.startsWith("Key_")||ye.startsWith("Key surround"))&&(Z="段落键"),(j==="VU_Needle"||/^(VU |Backlit|Meter|Print • VU)/.test(ye))&&(Z="电平表"),/^Patch|^Jack plug|^Port sleeve|^Strain|^TRS/.test(ye)&&(Z="线材与插孔"),E==="05"&&(j="Cover",/^(Countersink|Cross recess|Destination slip|Fine rule|Phillips|Print|Star)/.test(ye)||(d.push(W),W.visible=!1,Z="浮雕明信片")),E==="07"){let B=W.position.x;j="Cart_"+(1+Math.max(0,Math.min(4,Math.round((B+4.32)/2.18))))}ye==="Backlit meter"&&(W.material=W.material.clone(),W.material.emissive.set("#ffe366"),W.material.emissiveIntensity=.27),S(W,ye,Z,j,!/^Print|^VU |^Pattern|^Rhythm|^Preset lamp|^Subdivision/.test(ye))});let x=v(dM(),"桌面 · 海湾织物","桌面","",!1,i),C=pM(e,r);v(C.screen,"实时乐谱 · 发光玻璃","显示屏","Screen",!1),o.add(C.pointer,C.tail);let{print:R,images:L}=gM(r);v(R,"印刷插画","委托单","Cover",!1);let D=m(c.Cart_1,/^(Active|Tick)/);for(let W=0;W<5;W++){let ye="Cart_"+(W+1),E=c[ye];if(W>1)for(let I of D){let O=I.clone();v(O,"Check "+(W+1)+" · "+I.userData.part,p[W],ye,!0,E)}l.push({joint:E,origin:E.position.clone(),i:W,flags:m(E,/^(Active|Tick|Check )/),glow:fM(E),notes:m(E,/^Rhythm/),shell:m(E,/^Cartridge • shell/)[0],factor:W===2?1:0,vel:0});let j=c["Key_"+(W+1)],Z=m(j,/^Preset(\.\d+)?$/)[0],B=m(j,/^Preset lamp(\.\d+)?$/)[0],U=m(j,/^Print/)[0];if(W===2){Z.material=h[0].cap.material,U.material=h[0].number.material;let I=m(o,/^Key surround/);I.length===5&&(I[2].material=I[0].material)}W===0?(B.material=Pl("#124d3e",.36),B.material.name="LED • glass"):B.material=h[0].lamp.material,h.push({button:j,cap:Z,lamp:B,number:U})}let M=c.Play,b=m(M,/^Pause bars/),A=new Li;A.moveTo(-.081,-.122),A.lineTo(.125,0),A.lineTo(-.081,.122),A.closePath();let k=new Je(new Oo(A,{depth:.009,bevelSize:.01,bevelThickness:.005,bevelSegments:3}),b[0].material);k.rotation.x=-Ln/2,k.position.y=.185,v(k,"播放三角","控制区","Play",!1,M);let q=m(o,/^Upper deck/)[0],K=m(c.Record,/cap/)[0],X=m(c.Loop,/^Cycle/),H=new Je(new Fo(.786,.014,8,96),Jr("#ff5116"));H.rotation.x=-Ln/2,H.position.set(6.44,1.264,-.18),o.add(H);let V=new Je(new Ar(A),Jr("#ffffff"));V.rotation.set(-Ln/2,0,Ln/2),V.scale.set(1,1.42,1),o.add(V);let Y=new Fi("#f523fc",0,2.4,1.7);i.add(Y);let re=["Record","Play","Loop","Key_1","Key_2","Key_3","Key_4","Key_5","Cards","Tape"];for(let W of re)c[W].userData.rest=c[W].position.y;let ue=0,xe=1.035,Ce="";function Le(W){u.set(W,0)}function Xe(){if(e.cover!==Ce){Ce=e.cover,R.visible=e.cover!=="relief";for(let W of d)W.visible=!R.visible;R.visible&&(R.material.map=L[e.cover]||L.highway,R.material.needsUpdate=!0)}}let Ue=[],ce=new WeakMap(a.map(W=>[W,W.material]));function le(W,ye,E,j=0){if(!W?.isMesh||!W.visible)return;let Z=W.material,B=Z!==ce.get(W),U=W.userData.transient;(!U||U.type!==Z.type)&&(U?.dispose(),U=W.userData.transient=Z.clone());let I=["map","bumpMap","normalMap","roughnessMap","metalnessMap","transparent"].some(O=>U[O]!==Z[O])||!!U.clearcoat!=!!Z.clearcoat||!!U.transmission!=!!Z.transmission;U.copy(Z),I&&(U.needsUpdate=!0),B?(j=0,E*=.26,be.copy(Z.color)):be.set(ye),U.emissive.add(be.clone().multiplyScalar(E)),U.emissiveIntensity=Math.max(1,Z.emissiveIntensity),j&&U.color.lerp(be,j),Ue.push([W,Z]),W.material=U}let be=new We;function ee(){for(let[W,ye]of Ue)W.material=ye;Ue.length=0}function F(W,ye,E){let j=!1;Xe(),C.update(E,t.beat);let Z=e.slots.length<3&&e.hover>=0&&!e.slots.includes(e.hover)?e.hover:-1,B=e.playing?Math.exp(-5*(e.pos%1)):0;for(let I of l){let{joint:O,origin:$,i:me,flags:Te,glow:w,notes:y}=I,G=e.slots.includes(me),Q=Z===me?1:0;Te.forEach(Ee=>Ee.visible=G);let se=Math.min(W,.12);for(;se>0;){let Ee=Math.min(se,.008333333333333333),P=t.speed;I.vel+=((Q-I.factor)*P*P-2*P*(1-t.spring*.68)*I.vel)*Ee,I.factor+=I.vel*Ee,se-=Ee}Math.abs(I.factor-Q)<.001&&Math.abs(I.vel)<.025?(I.factor=Q,I.vel=0):j=!0;let ie=Math.max(0,I.factor);O.position.copy($),O.position.y+=ie*t.lift,O.position.z-=ie*Math.min(.61,.17+t.lift*.5),O.rotation.set(-ie*.043,ie*t.tilt*Ln/180,-ie*.026,"YZX"),w[0].visible=w[1].visible=ie>.01&&t.edge>0;for(let[Ee,P]of w.entries())P.material.color.set(g[me]),Ee||P.material.color.lerp(new We("#fff8ff"),.77),P.material.opacity=ie*t.edge*(Ee?.86:1);if((G||Q)&&B>.01&&t.beat){let Ee=Math.floor(e.pos)%4;for(let P of y)Math.abs(P.position.x-(-.6+Ee*.4))<.25&&le(P,g[me],t.beat*B)}}if(V.visible=Z>=0&&t.edge>0,Z>=0){let I=l[Z];V.position.set(Lt.clamp(I.origin.x,-4.28,4.58),1.08,.385),V.material.color.set(g[Z]).multiplyScalar(1.65),Y.position.copy(I.joint.position),Y.position.y+=.95,Y.position.z-=1.33,Y.color.set(g[Z]),Y.intensity=t.edge*.26*Math.max(0,I.factor)}else Y.intensity=0;for(let[I,O]of h.entries()){let $=I===e.section-1,me=I<e.done&&!$;$&&(le(O.cap,"#ff7b00",.51+.16*B*t.beat,.99),le(O.number,"#fff8e6",.95,1)),($||me)&&le(O.lamp,$?"#fff284":"#76ff20",$?1.6:1.45,.96)}for(let I of re){let O=c[I],$=u.get(I),me=0;if($!==void 0){let w=$*t.speed*.17;me=Math.sin(Math.min(1,w)*Ln),w>=1?u.delete(I):(u.set(I,$+W),j=!0)}let Te=I==="Record"&&e.recording||I==="Play"&&e.playing||I==="Loop"&&e.loop;O.position.y=O.userData.rest+(["Tape","Cards"].includes(I)?.18:-t.press)*(Te?.52+.48*me:me)}if(k.visible=!e.playing,b.forEach(I=>I.visible=e.playing),H.visible=e.recording,e.recording&&(H.material.opacity=.73+.27*Math.sin(ye*7),le(K,"#ff350b",.18+.35*B*t.beat)),e.loop)for(let I of X)le(I,"#08643f",.09);e.playing&&(ue+=W*t.reel*(e.bpm/112)*1.95),c.Tape_L.rotation.y=-ue,c.Tape_R.rotation.y=-ue*1.18,c.Knob.rotation.y=(.5-e.volume)*4.5;let U=1.035-(e.playing?Math.min(1.14,(.21+E*1.58)*t.needle):0);return xe=Lt.damp(xe,U,17,W),Math.abs(xe-U)>.003&&(j=!0),c.VU_Needle.position.x=6.24+.18*(1-xe),c.VU_Needle.rotation.y=xe,j}return{meshes:a,groups:c,slots:l,body:q,table:x,score:C,update:F,restore:ee,press:Le,print:R,setCover:Xe}}var Dl=class extends $n{constructor(){super();let e=new hi;e.deleteAttribute("uv");let t=new tn({side:kt}),n=new tn,s=new Fi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ms(e,n,6),a=new vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Je(e,$r(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Je(e,$r(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Je(e,$r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Je(e,$r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Je(e,$r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Je(e,$r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $r(i){return new zo({color:0,emissive:16777215,emissiveIntensity:i})}var _M=new _n(-1,1,1,-1,0,1),dd=class extends It{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},xM=new dd,Ll=class{constructor(e){this._mesh=new Je(xM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_M)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var km={toy:"精致玩具",cel:"海报描边",film:"暖调胶片",mint:"薄荷糖霜",night:"午夜霓虹"},Wt=(i,e,t,n,s=.01)=>({key:i,label:e,min:t,max:n,step:s}),fd=(i,e)=>({key:i,label:e,type:"color"}),yM=[Wt("exposure","曝光 EV",-2,2),fd("color","主光颜色"),Wt("power","主光强度",0,7),Wt("angle","主光方位 °",-180,180,1),Wt("height","主光仰角 °",10,88,1),Wt("shadow","投影浓度",0,1),Wt("softness","阴影柔度",.35,5,.05),Wt("contact","接触阴影",0,1.3),Wt("sun","斜窗日光",0,1.4),fd("fill","环境光颜色"),Wt("ambient","环境补光",0,2.5),Wt("env","环境反射",0,2.5),Wt("turn","反射方位 °",-180,180,1),fd("rimColor","轮廓光颜色"),Wt("rim","轮廓亮度",0,3)],vM=[{key:"style",label:"画面风格",options:km},Wt("mix","风格强度",0,1),Wt("bloom","高光辉光",0,1.6),Wt("saturation","饱和度",0,1.8),Wt("contrast","对比度",.6,1.5),Wt("ink","轮廓描边",0,1),Wt("vignette","边角压暗",0,1),Wt("grain","胶片颗粒",0,1)],bM={color:"#fff0de",power:2.61,angle:-128,height:54,ambient:.26,fill:"#fff7ea",env:.285,turn:28,rimColor:"#dcefff",rim:.54,shadow:.82,softness:3.3,contact:1.03,sun:.42,exposure:-.28,style:"toy",mix:.86,bloom:.12,saturation:1.08,contrast:1.13,ink:0,vignette:.17,grain:.08},MM=`
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,SM=`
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
}`,wM=`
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
}`;function zm({scene:i,renderer:e}){let t={...bM},n={environment:i.environment,env:i.environmentIntensity,turn:i.environmentRotation.clone(),tone:e.toneMapping,shadows:e.shadowMap.enabled,shadowType:e.shadowMap.type,auto:e.shadowMap.autoUpdate};e.toneMapping=ni,Object.assign(e.shadowMap,{enabled:!0,type:Ds,autoUpdate:!1});let s=e.getContext(),r=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),o=s.getInternalformatParameter(s.RENDERBUFFER,r?s.RGBA16F:s.RGBA8,s.SAMPLES),a=Array.from(o||[]).find(A=>A<=4)||0,c=r?Dn:Pn,l=new gn(1,1,{type:c,samples:a,depthTexture:new Di(1,1)}),h=new gn(1,1,{type:c,depthBuffer:!1}),u;if(r){let A=new Dl,k=new ss(e);A.children.at(-1).position.set(-5,20,-4),u=k.fromScene(A,.032),i.environment=u.texture,A.dispose(),k.dispose()}let d=new ti,f=new ti,m=new Is(16777215,13029318);d.castShadow=!0,d.name="暖阳",f.name="轮廓光",m.name="环境补光",d.target.position.set(0,.85,0),f.position.set(8,5,-10);let _=Math.min(2048,e.capabilities.maxTextureSize);d.shadow.mapSize.set(_,_),Object.assign(d.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:5,far:40}),d.shadow.camera.updateProjectionMatrix(),d.shadow.bias=-58e-6,d.shadow.normalBias=.007,i.add(d,d.target,f,f.target,m);let g=new Me,p=(A,k)=>new en({vertexShader:MM,fragmentShader:A,uniforms:Object.fromEntries(Object.entries(k).map(([q,K])=>[q,{value:K}])),depthWrite:!1,depthTest:!1,toneMapped:!1}),S=p(SM,{uColor:l.texture,uPixel:g}),v={uColor:l.texture,uDepth:l.depthTexture,uGlow:h.texture,uPixel:g,uToWorld:new Ze,uNear:0,uFar:0,uOrtho:0,uEV:1,uMix:0,uBloom:0,uSat:0,uContrast:0,uInk:0,uVignette:0,uGrain:0,uContact:0,uSun:0,uMode:0},x=p(wM,v),C=new Ll(x),R=new Me;e.getDrawingBufferSize(R);function L(A,k){let q=Math.max(1,Math.floor(A)),K=Math.max(1,Math.floor(k));g.set(1/q,1/K),l.setSize(q,K),h.setSize(Math.ceil(q/4),Math.ceil(K/4))}L(R.x,R.y);let D="";function M(A,k,q=!1,K=null){let X=t,H=Lt.degToRad(X.angle),V=Lt.degToRad(X.height),Y=X.angle+" / "+X.height;(Y!==D||q)&&(e.shadowMap.needsUpdate=!0),D=Y,d.position.set(Math.sin(H)*Math.cos(V),Math.sin(V),Math.cos(H)*Math.cos(V)).multiplyScalar(21).add(d.target.position),d.intensity=X.power,d.color.set(X.color),d.shadow.intensity=X.shadow,d.shadow.radius=X.softness,f.intensity=X.rim,f.color.set(X.rimColor),m.intensity=X.ambient+(r?0:X.env*1.55),m.color.set(X.fill),i.environmentIntensity=X.env,i.environmentRotation.y=Lt.degToRad(X.turn),e.setRenderTarget(l),e.render(i,A);let re=x.uniforms;if(re.uToWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),re.uNear.value=A.near,re.uFar.value=A.far,re.uOrtho.value=A.isOrthographicCamera?1:0,re.uEV.value=2**X.exposure,re.uMix.value=X.mix,re.uBloom.value=X.bloom,re.uSat.value=X.saturation,re.uContrast.value=X.contrast,re.uInk.value=X.ink,re.uVignette.value=X.vignette,re.uGrain.value=X.grain,re.uContact.value=X.contact,re.uSun.value=X.sun,re.uMode.value=Math.max(0,Object.keys(km).indexOf(X.style)),(X.bloom>.001||X.style==="night")&&(e.setRenderTarget(h),C.material=S,C.render(e)),e.setRenderTarget(null),C.material=x,K){let ue=e.domElement.width,xe=e.domElement.height,Ce=Math.round(ue*K[0]);e.setScissor(Ce,0,Math.round(ue*K[1])-Ce,xe),e.setScissorTest(!0)}try{C.render(e)}finally{K&&e.setScissorTest(!1)}}function b(){i.remove(d,d.target,f,f.target,m),d.shadow.dispose(),C.dispose(),S.dispose(),x.dispose(),l.dispose(),h.dispose(),i.environment=n.environment,i.environmentIntensity=n.env,i.environmentRotation.copy(n.turn),u?.dispose(),e.toneMapping=n.tone,Object.assign(e.shadowMap,{enabled:n.shadows,type:n.shadowType,autoUpdate:n.auto})}return{params:t,lights:yM,styles:vM,render:M,resize:L,dispose:b}}function Vm(i,e){let t=60*i,n=Math.PI*2,s=1/i,r=new Float32Array(512),o=new Float32Array(i),a=new Float32Array(i),c,l,h,u,d,f,m=!1,_=!1,g,p,S,v,x,C,R,L,D=0,M=0,b=1,A=0,k=Math.max(16,Math.round(i*.008));function q(V,Y){let re=Math.floor(u/t)%16,ue=re%4,xe=Math.floor(re/4),Ce=60/l.bpm,Le=(1-u%t/t)*Ce;function Xe(Ue,ce,le,be,ee){let F=Math.min(Le+(be-1)*Ce,be*Ce);if(F<=.025)return;let W=440*Math.pow(2,(ce-69)/12),ye=Ue===0||Ue===4,E=ye?Math.min(F,.255):F;d.push({id:Ue,angle:0,delta:W*n*s,age:0,length:Math.round(E*i),attack:1/((ye?.002:Ue===3?.032:.009)*i),release:1/Math.min(E*i*.5,.075*i),amp:le,decay:Math.exp(-s*(ye?17:Ue===3?.9:Ue===1?2.1:2.9)),left:Math.sqrt(1-ee),right:Math.sqrt(1+ee),bend:1,fall:Math.exp(-s*(ye?44:10)),hit:ue})}Y&&h.tune[re]!=null&&Xe(-1,h.tune[re],ue?.19:.223,.94,-.04);for(let Ue of V){let ce=h.voices[Ue];if(!ce||ce.midi[ue]==null)continue;let le=ce.midi[ue]+(Ue===0||Ue===4?0:h.offset[xe]),be=ce.dur[ue];Ue===0&&Xe(0,ue===0?33:49,[.38,0,.254,.178][ue],be,.015),Ue===1&&Xe(1,le,.237,be,.01),Ue===2&&Xe(2,le-(xe===1&&ce.midi[ue]===64?1:0),.16,be,.26),Ue===3&&(Xe(3,le,.058,be,-.31),Xe(3,le+5,.046,be,-.15),Xe(3,le+(xe===1?8:9),.036,be,-.24)),Ue===4&&Xe(4,le-8,.24,be,ue===1?-.36:.34)}}function K(){if(!p)return;let V=p===g.length?g:g.slice(0,p);e({id:c,block:V},[V.buffer]),p=0,g=null}function X(V){if(V.type==="start"){c=V.id,l=V.settings,h=V.score,u=V.pos*t,d=[],m=!0,_=V.record,A=0,g=null,S=8981,v=C=p=x=L=R=f=0,o.fill(0),a.fill(0),r.fill(0),q(l.ids,!0);return}if(!(V.id!==c||!m)){if(V.type==="stop"){m=!1,_=!1,b=k,d=[],g=null;return}if(V.type==="settings"){let Y=l.ids;l=V.settings;for(let re of d)re.id>=0&&!l.ids.includes(re.id)&&(re.length=Math.min(re.length,re.age+k),re.release=1/k);q(l.ids.filter(re=>!Y.includes(re)),!1)}}}function H(V,Y,re){let ue=V.length;if(!m){if(b>0)for(let E=0;E<ue&&b>0;E++){let j=--b/k;V[E]=D*j,Y[E]=M*j}return}let{bpm:xe,loop:Ce,fx:Le,gain:Xe}=l,[Ue,ce,le,be]=Le,ee=Math.min(i-1,Math.round(t/xe*.75)),F=Math.round(i*.051),W=Math.round(i*.097),ye=_||!Ce;for(let E=0;E<ue;E++){let j=0,Z=0;S=Math.imul(1664525,S)+1013904223|0;let B=S/2147483648;for(let Q=d.length-1;Q>=0;Q--){let se=d[Q];if(se.age>=se.length){d[Q]=d[d.length-1],d.pop();continue}let ie=se.angle,Ee=Math.min(1,se.age*se.attack,(se.length-se.age)*se.release)*se.amp,P;switch(se.id){case-1:P=Math.sin(ie+.34*se.bend*Math.sin(ie*2.001))+.15*Math.sin(ie*2);break;case 0:P=se.hit===0?Math.sin(ie)+.09*se.bend*B:.53*Math.sin(ie)+.74*B-.15*v;break;case 1:P=.9*Math.sin(ie)+.21*Math.sin(2*ie)+.13*se.bend*Math.sin(3*ie);break;case 2:P=Math.sin(ie+(.18+.68*se.bend)*Math.sin(3.002*ie))+.14*Math.sin(2*ie);break;case 3:P=Math.sin(ie)+.46*Math.sin(2*ie)+.27*Math.sin(3*ie)+.13*Math.sin(4*ie);break;default:P=Math.sin(ie)+.34*Math.sin(ie*1.57)+.2*se.bend*B}se.angle+=se.delta*(1+(se.id===0?1.8:se.id===4?.44:.001)*se.bend),se.age++,se.amp*=se.decay,se.bend*=se.fall,j+=Ee*P*se.left,Z+=Ee*P*se.right}v=B;let U=(x+i-ee)%i,I=(x+i-F)%i,O=(x+i-W)%i,$=(Ue?.33*a[U]:0)+(ce?.16*o[I]+.137*a[O]:0),me=(Ue?.33*o[U]:0)+(ce?.16*a[O]+.137*o[I]:0);o[x]=j+$,a[x]=Z+me,x=(x+1)%i,A+=(Xe-A)*(s*150);let Te=A*(ye?Math.max(0,Math.min(1,(t*16-u)/xe/(i*.017))):1),w=be?5:le?2.65:1.45,y=be?.48:le?.71:.92;D=V[E]=Te*y*Math.tanh((j+$)*w),M=Y[E]=Te*y*Math.tanh((Z+me)*w),R+=(D*D+M*M)*.5,r[C++%512]=Math.max(-1,Math.min(1,(D+M)*2.6)),_&&(g||(g=new Int16Array(16384)),g[p++]=Math.round(D*32767),g[p++]=Math.round(M*32767),p===g.length&&K());let G=Math.floor(u/t);if(u+=xe,u>=16*t){if(ye){_&&K(),m=!1,e({id:c,finished:!0,recorded:_});return}u-=16*t}G!==Math.floor(u/t)&&q(l.ids,!0)}if(f+=ue,f>=i/40){let E=Math.min(1,Math.sqrt(R/f)*4.35);L+=(E-L)*(E>L?.9:.28);let j=new Float32Array(512),Z=C%512;j.set(r.subarray(Z)),j.set(r.subarray(0,Z),512-Z),e({id:c,beat:u/t,wave:j,meter:L,time:re+ue/i},[j.buffer]),R=f=0}}return{msg:X,process:H}}function TM(i,e){let t=i.reduce((o,a)=>o+a.byteLength,0),n=new ArrayBuffer(44),s=new DataView(n),r=(o,a)=>[...a].forEach((c,l)=>s.setUint8(o+l,c.charCodeAt(0)));return r(0,"RIFF"),s.setUint32(4,t+36,!0),r(8,"WAVEfmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,2,!0),s.setUint32(24,e,!0),s.setUint32(28,e*4,!0),s.setUint16(32,4,!0),s.setUint16(34,16,!0),r(36,"data"),s.setUint32(40,t,!0),new Blob([n,...i],{type:"audio/wav"})}function Hm(i,e=()=>{}){let{voices:t,tune:n,offset:s}=globalThis.Coast,r={voices:t,tune:n,offset:s},o,a,c,l,h=0,u=0,d,f=!1,m,_,g=0,p=[],S=null,v,x=!1,C=(V,Y,re)=>Math.max(Y,Math.min(re,Number(V)||0));function R(V){if(!(!f||V.id!==u)){if(V.block){p.push(V.block);return}if(V.finished){V.recorded&&p.length&&(S={blob:TM(p,o.sampleRate),title:v}),p=[],f=!1,clearInterval(d),i.playing=i.recording=!1,i.wave=null,i.pos=g=0,e(V.recorded);return}_=V,i.wave=V.wave,i.pos=V.beat,g=V.meter}}async function L(){let V=o.sampleRate;if(o.audioWorklet&&globalThis.AudioWorkletNode){let Y=`const make = (${Vm.toString()});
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
registerProcessor('coast-engine', CoastProcessor)`,re="data:text/javascript;charset=utf-8,"+encodeURIComponent(Y);try{if(await o.audioWorklet.addModule(re),x)return;a=new AudioWorkletNode(o,"coast-engine",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),a.port.onmessage=ue=>R(ue.data),c=ue=>a.port.postMessage(ue)}catch(ue){if(!o.createScriptProcessor)throw ue}}if(!a&&!x){let Y=Vm(V,R);a=o.createScriptProcessor(2048,0,2),a.onaudioprocess=re=>Y.process(re.outputBuffer.getChannelData(0),re.outputBuffer.getChannelData(1),re.playbackTime),c=re=>Y.msg(re)}x||a.connect(o.destination)}function D(){let V=i.slots.filter(Y=>t[Y]).slice(0,3);return!i.recording&&t[i.hover]&&!V.includes(i.hover)&&V.length<3&&V.push(i.hover),{ids:V,bpm:C(i.bpm,40,260),gain:C(i.volume,0,1),loop:!!i.loop,fx:[0,1,2,3].map(Y=>!!i.selectedFx?.includes(Y))}}function M(){if(!f)return;let V=D(),Y=JSON.stringify(V);m!==Y&&(m=Y,c({id:u,type:"settings",settings:V}))}function b(V,Y){let re=++u;i.playing=f=!0,i.recording=V,V&&(i.hover=-1),v=(String(i.title||"海岸公路")+"-第"+i.section+"段").replace(/[\\/:*?"<>|]/g,"-");let ue=D();m=JSON.stringify(ue),_={beat:Y,time:o.currentTime},i.pos=Y,p=[],i.wave=null,g=0,c({id:re,type:"start",pos:Y,score:r,record:V,settings:ue}),clearInterval(d),d=setInterval(M,40)}async function A(V=!1){if(x)return;let Y=++h;o||(o=new AudioContext({latencyHint:"interactive"})),o.state!=="running"&&await o.resume(),a||(l||(l=L().finally(()=>{l=null})),await l),!(Y!==h||x)&&b(!!V,V||i.pos>=15.999?0:C(i.pos,0,15.999))}function k(){h++,f&&c({id:u,type:"stop"}),clearInterval(d),i.playing=i.recording=f=!1,g=0,i.wave=null,p=[]}function q(V){i.recording||(i.pos=C(V,0,15.999),f&&b(!1,i.pos))}function K(){if(!f)return 0;M();let V=C(o.currentTime-_.time,0,.05)*C(i.bpm,40,260)/60,Y=_.beat+V;return i.pos=i.loop&&!i.recording?Y%16:Math.min(15.999,Y),g}function X(){if(!S)return!1;let V=URL.createObjectURL(S.blob),Y=document.createElement("a");return Y.href=V,Y.download=S.title+".wav",Y.click(),setTimeout(()=>URL.revokeObjectURL(V),3e4),!0}function H(){x=!0,k(),a?.disconnect(),a?.port?.close(),o?.close(),S=null}return{play:A,stop:k,seek:q,tick:K,dispose:H,download:X,hasTake:()=>!!S}}var Be=i=>document.querySelector(i),Gi=i=>[...document.querySelectorAll(i)],ii=globalThis.Coast,Ut=Be("canvas"),Ie=ii.initial(),Ol=Lt.degToRad,Tn=Lt.clamp,EM=["#ffad63","#93e7a6","#e3a4ff","#ffda65","#ff9888"],Zt=(i,e,t,n,s=.01)=>({key:i,label:e,min:t,max:n,step:s}),Wm=[Zt("lift","卡匣抬升",.25,1.6),Zt("tilt","倾角 °",-12,12,.5),Zt("speed","弹簧速度",6,32,1),Zt("spring","回弹幅度",0,1),Zt("press","按键行程",.01,.12,.005),Zt("edge","卡匣边光",0,1.6),Zt("glow","屏幕余辉",0,2),Zt("beat","节拍亮度",0,2),Zt("needle","表针灵敏度",0,2),Zt("reel","卷盘速度",0,3)],bi={lift:.76,tilt:4,speed:17,spring:.47,press:.082,edge:1.05,glow:1,beat:.87,needle:1.18,reel:1},AM={...bi},Xm={art:"美术师模式",jam:"乐句编排",material:"物件材质",light:"场景光照",look:"风格与后期",motion:"机械与光效"},RM={front:[0,-.09,11,0,16.97],desk:[0,-.17,27,-9,19.6],keys:[0,2.24,29,-5,11.9],deck:[5.75,-1.32,25,12,5.65]},gt={x:0,z:0,pitch:5,yaw:0,width:17.05},yd=[{key:"viz",label:"屏幕标尺",options:{note:"节拍编号",wave:"实时波形"}},{key:"cover",label:"委托插画",options:{highway:"海岸公路",coast:"海湾晴昼",city:"雨夜山城",relief:"立体浮雕"}}],jt,qm,Un,la,Pt,Nt,si,Nn,Fl,vd=!0,md=!0,rt="jam",sn=!1,gd=0,Gm,pd=0,Xt,Ym=0,ls=new $n,Hi=new _n(-8.5,8.5,4.78,-4.78,1,62);ls.background=new We(1195323);var Km=[],_d=i=>Be("#loader b").textContent=i;function Rt(i,e=2300){let t=Be("#toast");t.textContent=i,t.hidden=!1,clearTimeout(Gm),Gm=setTimeout(()=>t.hidden=!0,e)}function Ot(i=!0){vd=!0,i&&(md=!0)}function Zm(){let i=Ol(gt.pitch),e=Ol(gt.yaw),t=gt.width,n=t*9/16;Object.assign(Hi,{left:-t/2,right:t/2,top:n/2,bottom:-n/2}),Hi.position.set(gt.x+25*Math.sin(i)*Math.sin(e),1+25*Math.cos(i),gt.z+25*Math.sin(i)*Math.cos(e)),Hi.up.set(-Math.cos(i)*Math.sin(e),Math.sin(i),-Math.cos(i)*Math.cos(e)),Hi.lookAt(gt.x,1,gt.z),Hi.updateProjectionMatrix(),Hi.updateMatrixWorld(),Ot(!1)}function ha(i){let[e,t,n,s,r]=RM[i];Object.assign(gt,{x:e,z:t,pitch:n,yaw:s,width:r}),Zm(),Gi("[data-view]").forEach(o=>o.classList.toggle("chosen",o.dataset.view===i))}function Bl(){Gi("[data-view]").forEach(i=>i.classList.remove("chosen")),Zm()}function kl(i,e=null){let t=new Bt;for(let r of e||[i])t.expandByObject(r);let n=t.getCenter(new N),s=t.getSize(new N);Object.assign(gt,{x:Tn(n.x,-8,8),z:Tn(n.z,-5,5),pitch:18,yaw:-4,width:Tn(Math.max(s.x,s.z*1.77,s.y*2)*1.7,2,18)}),gt.z-=(n.y-1)*Math.tan(Ol(18)),Bl()}function xd(i,e=!0){if(i){if(!i.visible&&i.userData.family==="浮雕明信片"&&(Ie.cover="relief"),i===Pt.print&&Ie.cover==="relief"&&(Ie.cover="highway"),Pt.setCover(),si.pick(i),Xt&&(Xt.removeFromParent(),Xt.geometry.dispose(),Xt.material.dispose(),Xt=null),e&&i.visible&&i!==Pt.table){let t=new es({color:10813404,transparent:!0,opacity:.63,depthWrite:!1,depthTest:!1});Xt=new ws(new Eo(i.geometry,32),t),i.add(Xt),Xt.renderOrder=50,Ym=performance.now()+700}da(),Ot()}}function ca(i,e,t,n=()=>Ot()){let s=document.createElement("label");s.className="field";let r=document.createElement("span");r.textContent=t.label,s.append(r);let o=document.createElement(t.options?"select":"input");o.dataset.param=t.key;let a=document.createElement("output");if(t.options)for(let[l,h]of Object.entries(t.options))o.add(new Option(h,l));else t.type==="color"?o.type="color":(Object.assign(o,{type:"range",min:t.min,max:t.max,step:t.step}),s.append(a));let c=()=>{o.value=e[t.key],a.value=String(+Number(e[t.key]).toFixed(3))};o.oninput=()=>{e[t.key]=o.type==="range"?+o.value:o.value,c(),n(t.key)},s.append(o),i.append(s),Km.push(c),c()}function da(){Km.forEach(i=>i())}function qs(i,e,t=""){let n=document.createElement("div");return n.className="block",n.innerHTML="<h3>"+e+"</h3>"+(t?'<p style="margin-top:7px" class="hint">'+t+"</p>":""),i.append(n),n}function Qr(i,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,i.append(n),n}function ua(i){sn&&Wi(),i!=="art"&&jt?.leave(),document.body.classList.toggle("desk-art",i==="art"),Be("#tip").hidden=!0,Be("#toast").hidden=!0,rt=i,Gi("[data-tab]").forEach(e=>{e.classList.toggle("active",e.dataset.tab===i),e.setAttribute("aria-current",String(e.dataset.tab===i))}),Gi(".panel").forEach(e=>e.hidden=e.id!==i),Be("#panelTitle").textContent=Xm[i],Be("#panels").scrollTop=0,Xt&&(Xt.visible=!1),Be("#instruction").textContent={art:"点物件调材质　·　按住 Alt 可选印字",jam:"悬停预览卡匣，点击装入或取下",material:"点选任意物件调材质，双击聚焦",light:"调整光源角度，观察机壳和卡匣投影",look:"风格作用于整个三维场景",motion:"悬停卡匣或按下录制键，实时检查动效"}[i],i==="art"&&jt.enter(),da(),Ot(!1)}function On(){let i=Ie.hover!==-1&&!Ie.slots.includes(Ie.hover)&&Ie.slots.length<3;Be("#trackCount").textContent=Ie.slots.length+" / 3",Gi(".voice").forEach((e,t)=>{let n=Ie.slots.includes(t),s=i&&t===Ie.hover;e.setAttribute("aria-pressed",n),e.classList.toggle("preview",s),e.querySelector("em").textContent=n?"✓ 轨道 "+(Ie.slots.indexOf(t)+1):s?"预览中":Ie.slots.length===3?"满轨":"＋ 装入"}),Be("#hoverInfo").textContent=Ie.recording?"正在录制已装入的伴奏，完成后可保存 WAV。":i?"预览「"+ii.voices[Ie.hover].title+"」，点击加入当前伴奏。":"主旋律已锁定，最多同时装入三张卡匣。",Be("#speed").textContent=Ie.bpm+" BPM",Be("#tempo").value=Ie.bpm,Be("#section").textContent="0"+Ie.section+"　"+ii.presets[Ie.section-1],Be("#play").textContent=Ie.playing?"Ⅱ 暂停":"▶ 试听",Be("#da-audio").textContent=Ie.recording?"■ 结束录制":Be("#play").textContent,Be("#play").disabled=Be("#seek").disabled=Ie.recording,Be("#rec").textContent=Ie.recording?"■ 取消":"● 录制",Be("#rec").classList.toggle("on",Ie.recording),Be("#loop").setAttribute("aria-pressed",Ie.loop),Be("#wav").hidden=!Nn.hasTake(),Gi("#sections button").forEach((e,t)=>e.setAttribute("aria-pressed",Ie.section===t+1)),Gi("#pedals button").forEach((e,t)=>e.setAttribute("aria-pressed",Ie.selectedFx.includes(t))),da(),Ot()}function Ys(i){Ie.recording||Ie.hover===i||sn||(Ie.hover=i,On())}function bd(i){if(Ie.recording)return Rt("录制时已锁定编配");if(Ie.slots.includes(i))Ie.slots=Ie.slots.filter(e=>e!==i);else{if(Ie.slots.length===3)return Rt("三条伴奏轨已满，请先取下已装入的卡匣");Ie.slots.push(i)}Ie.hover=-1,On()}function jm(i){if(Ie.recording)return Rt("请先结束录制");Nn.stop(),Ie.section=i+1,Ie.done=i,Ie.pos=0,Pt.press("Key_"+Ie.section),On()}async function Ks(i=!1){if(sn&&Wi(),!(Ie.recording&&!i)){Pt.press(i?"Record":"Play");try{if(Ie.playing&&(!i||Ie.recording)){let e=Ie.recording;Nn.stop(),e&&Rt("已取消本次录音")}else await Nn.play(i),i&&Rt("正在录制 16 拍，点击红色按键可取消")}catch(e){console.error(e),Rt("音频启动失败，请检查浏览器声音权限")}On()}}function Jm(){Pt.press("Loop"),Ie.loop=!Ie.loop,On()}function $m(i){Ie.volume=Tn(i,0,1),da(),Ot()}function CM(i,e){if(i){if(i.startsWith("Cart_"))return bd(+i.slice(5)-1);if(i.startsWith("Key_"))return jm(+i.slice(4)-1);if(i==="Play")return Ks();if(i==="Record")return Ks(!0);if(i==="Loop")return Jm();if(i==="Knob"&&($m((Ie.volume+.09)%1.09),Rt("音量 "+Math.round(Ie.volume*100)+"%",850)),i==="Screen"&&e&&e.uv&&(Nn.seek((e.uv.x*961-141)/51),Ot(!1)),i==="Cover"){let t=Object.keys(yd[1].options);Ie.cover=t[(t.indexOf(Ie.cover)+1)%t.length],On()}if(i==="Cards"){Pt.press(i);let t=ii.voices.findIndex((n,s)=>!Ie.slots.includes(s)&&s!==Ie.hover);Ie.slots.length===3?Rt("请先取下一张卡匣"):(Ys(t),Rt("预览「"+ii.voices[t].title+"」"))}i==="Tape"&&(Pt.press(i),ua("jam"),Be("#pedals").scrollIntoView({block:"nearest"}),Rt("点选效果器，试听当前编配"))}}function Wi(){!sn&&jt?.split!=null&&jt.cancelCompare(),sn=!sn,Be("#v2").hidden=!sn,Be("#reference").textContent=sn?"返回 3D":"V2 原稿",sn&&(Be("#tip").hidden=!0)}function IM(){for(let[s,r]of ii.voices.entries()){let o=Qr(Be("#cards"),"",()=>bd(s));o.className="voice",o.setAttribute("aria-label",r.title),o.style.setProperty("--tint",EM[s]),o.innerHTML="<i></i><b>"+r.title+"</b><span>"+r.instrument+"</span><em></em>",o.onpointerenter=()=>Ys(s),o.onpointerleave=()=>Ys(-1)}ii.presets.forEach((s,r)=>Qr(Be("#sections"),s,()=>jm(r))),["延迟","混响","压缩","失真"].forEach((s,r)=>Qr(Be("#pedals"),s,()=>{Ie.selectedFx=Ie.selectedFx.includes(r)?Ie.selectedFx.filter(o=>o!==r):Ie.selectedFx.concat(r),On()})),ca(Be("#mix"),Ie,Zt("volume","总音量",0,1)),yd.forEach(s=>ca(Be("#display"),Ie,s));let i,e=qs(Be("#light"),"光照预设"),t=document.createElement("div");t.className="presets lightSets",e.append(t);for(let[,s,r]of Ml)Qr(t,s,()=>jt.setLight(r));for(let s of Nt.lights){let r={exposure:"光源与曝光",shadow:"阴影与窗光",fill:"环境与轮廓"}[s.key];r&&(i=qs(Be("#light"),r)),ca(i,Nt.params,s)}for(let s of Nt.styles)s.key==="style"&&(i=qs(Be("#look"),"全局着色","实时合成场景色彩、深度轮廓与高光。")),s.key==="bloom"&&(i=qs(Be("#look"),"后期效果")),ca(i,Nt.params,s);for(let s of Wm)s.key==="lift"&&(i=qs(Be("#motion"),"卡匣与按压","在设备上悬停未装入的卡匣，或点下方按钮预演。")),s.key==="edge"&&(i=qs(Be("#motion"),"发光与节拍")),s.key==="needle"&&(i=qs(Be("#motion"),"表针与卷盘")),ca(i,bi,s,r=>{Ie.glow=bi.glow,Ot()});let n=Qr(Be("#motion .block"),"预演插拔",()=>{if(Ie.recording||Ie.slots.length>=3)return Rt("请保留一个空轨并结束录制");let s=ii.voices.findIndex((r,o)=>!Ie.slots.includes(o));Ys(-1),setTimeout(()=>Ys(s),360)});n.className="wide",Qr(Be("#motion .block"),"试按录制键",()=>{Pt.press("Record"),Ot()}).className="wide",Be("#tempo").oninput=s=>{Ie.bpm=+s.target.value,Be("#speed").textContent=Ie.bpm+" BPM",Ot(!1)},Be("#play").onclick=()=>Ks(),Be("#rec").onclick=()=>Ks(!0),Be("#loop").onclick=Jm,Be("#seek").oninput=s=>{Nn.seek(+s.target.value),Ot(!1)},Be("#wav").onclick=()=>Nn.download(),Be("#reference").onclick=Be("#v2").onclick=Wi;for(let s of["click","input"])Be("main").addEventListener(s,r=>{sn&&rt==="art"&&r.target.closest("#art,#da-library,#da-guidance,#da-compare")&&Wi()},!0);Be("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():Be("#frame").requestFullscreen(),Be("#sidebar").onclick=()=>{let s=Be("main").classList.toggle("collapsed");Be("#sidebar").textContent=s?"展开面板":"收起面板"},Gi("[data-tab]").forEach(s=>s.onclick=()=>{Be("main").classList.contains("collapsed")&&Be("#sidebar").click(),ua(s.dataset.tab)}),Gi("[data-view]").forEach(s=>s.onclick=()=>{sn&&Wi(),ha(s.dataset.view)}),Be("#reset").onclick=()=>{if(rt==="jam"&&(Nn.stop(),Object.assign(Ie,ii.initial(),{glow:bi.glow})),rt==="material"){if(Object.keys(si.save()).length>0&&!confirm("还原全部物件的材质？已导出的方案仍可载入。"))return;si.reset()}if(rt==="light"||rt==="look")for(let s of Nt[rt==="light"?"lights":"styles"])Nt.params[s.key]=Fl[s.key];rt==="motion"&&(Object.assign(bi,AM),Ie.glow=bi.glow),On(),Rt("已还原"+Xm[rt])}}function PM(){let i=null,e=-1,t=new Ps,n=new Me,s=Be("#tip"),r=c=>{let l=Ut.getBoundingClientRect();n.set((c.clientX-l.left)/l.width*2-1,1-(c.clientY-l.top)/l.height*2),t.setFromCamera(n,Hi);let h=t.intersectObjects(Pt.meshes,!1);return rt==="art"?jt.targets.pick(h,c.altKey):h.find(u=>u.object.visible)},o={Record:"录制当前段",Play:"播放或暂停",Loop:"切换循环",Screen:"点选播放位置",Cover:"换明信片",Tape:"效果器",Cards:"预览卡匣",Knob:"上下拖动调音量"};function a(c,l){if(!l){s.hidden=!0;return}s.textContent=l,s.hidden=!1;let h=Be("#frame").getBoundingClientRect();s.style.left=Tn(c.clientX-h.left+15,5,h.width-s.offsetWidth-6)+"px",s.style.top=Math.max(4,c.clientY-h.top-40)+"px"}Ut.oncontextmenu=c=>c.preventDefault(),Ut.onpointerdown=c=>{if(sn)return;let l=r(c),h=l?.object.userData.control;i={x:c.clientX,y:c.clientY,p:{...gt},id:h,h:l,vol:Ie.volume,pan:c.button!==0||c.altKey&&rt!=="art",exact:c.altKey,moved:!1},Ut.setPointerCapture(c.pointerId)},Ut.onpointermove=c=>{if(sn)return;if(i){let f=i,m=c.clientX-f.x,_=c.clientY-f.y;if(!f.moved&&Math.hypot(m,_)<4)return;if(f.moved=!0,s.hidden=!0,!f.pan&&rt!=="material"&&rt!=="art"&&f.id==="Knob"){$m(f.vol+(m-_)/190),a(c,"音量 "+Math.round(Ie.volume*100)+"%");return}if(f.pan){let g=gt.width/Ut.getBoundingClientRect().width,p=Ol(f.p.yaw);gt.x=Tn(f.p.x-g*(m*Math.cos(p)+_*Math.sin(p)),-9,9),gt.z=Tn(f.p.z-g*(_*Math.cos(p)-m*Math.sin(p)),-6,6)}else gt.yaw=Tn(f.p.yaw+m*.13,-70,70),gt.pitch=Tn(f.p.pitch+_*.15,0,70);Ut.style.cursor="grabbing",Bl();return}let l=r(c)?.object,h=l?.userData.control||"",u=rt==="art"||rt==="material"||c.shiftKey,d=h.startsWith("Cart_")?+h.slice(5)-1:-1;Ut.style.cursor=u?"crosshair":h?"pointer":"grab",(rt==="jam"||rt==="motion")&&e!==d&&((d!==-1||e!==-1)&&Ys(d),e=d),rt==="art"&&l?a(c,jt.targets.label(l)):u&&l?a(c,l.userData.family+" · "+l.userData.part):a(c,d>=0?"":h.startsWith("Key_")?ii.presets[+h.slice(4)-1]:o[h])},Ut.onpointerleave=()=>{s.hidden=!0,!i&&e!==-1&&(e=-1,(rt==="jam"||rt==="motion")&&Ys(-1))},Ut.onpointercancel=()=>{i=null,s.hidden=!0},Ut.onpointerup=c=>{let l=i;if(i=null,s.hidden=!0,Ut.style.cursor="grab",!(!l||l.pan||l.moved||!l.h)){if(rt==="art"){jt.select(l.h.object,l.exact);return}rt==="material"||c.shiftKey?(rt!=="material"&&ua("material"),xd(l.h.object)):CM(l.id,l.h)}},Ut.ondblclick=c=>{let l=r(c);if(l&&rt==="art"){jt.focusCurrent();return}l&&l.object!==Pt.table&&(rt==="material"||!l.object.userData.control)&&kl(l.object)},Ut.addEventListener("wheel",c=>{c.preventDefault();let l=r(c),h=gt.width;gt.width=Tn(h*Math.exp(c.deltaY*.001),1.6,24),l&&(gt.x=Tn(gt.x+(l.point.x-gt.x)*(1-gt.width/h),-9,9),gt.z=Tn(gt.z+(l.point.z-gt.z)*(1-gt.width/h),-6,6)),Bl()},{passive:!1}),window.addEventListener("keydown",c=>{if(!(Un?.active||c.defaultPrevented)&&!(c.target.matches("input,select,textarea,button")||c.ctrlKey||c.metaKey)){if(c.code==="Space"&&(c.preventDefault(),Ks()),rt==="art"){c.code==="KeyF"&&jt.focusCurrent(),c.code==="Escape"&&(sn?Wi():ha("front"));return}c.code==="KeyR"&&Ks(!0),c.code==="Escape"&&(sn?Wi():ha("front")),c.code==="KeyF"&&rt==="material"&&kl(si.selected()),/^Digit[1-5]$/.test(c.code)&&bd(+c.code.slice(5)-1)}})}function Qm(i,e){let t=URL.createObjectURL(i),n=document.createElement("a");n.download=e,n.href=t,n.click(),setTimeout(()=>URL.revokeObjectURL(t),6e4)}function Ul(i,e,t){if(!(!e||typeof e!="object"))for(let n of t){let s=e[n.key];n.options?typeof s=="string"&&Object.hasOwn(n.options,s)&&(i[n.key]=s):n.type==="color"?typeof s=="string"&&/^#[\da-fA-F]{6}$/.test(s)&&(i[n.key]=s):Number.isFinite(s)&&(i[n.key]=Tn(s,n.min,n.max))}}function eg(){let{slots:i,hover:e,section:t,done:n,loop:s,volume:r,selectedFx:o,bpm:a,pos:c,cover:l,viz:h}=Ie,u={type:"coast-3d-1",icons:Un.save(),pose:gt,settings:{...Nt.params},fx:bi,materials:si.save(),session:{slots:i,hover:e,section:t,done:n,loop:s,volume:r,selectedFx:o,bpm:a,pos:c,cover:l,viz:h}};Un.active&&u.icons?.transfer&&Object.assign(u.settings,{env:u.icons.rig.env,turn:u.icons.rig.turn}),Qm(new Blob([JSON.stringify(u,null,2)],{type:"application/json"}),"海岸录音台-三维方案.json"),Rt("已导出材质、灯光、动效、编配和相机参数")}function DM(){Be("#save").onclick=eg,Be("#openBooth").onclick=()=>{if(Ie.recording)return Rt("请先结束录制");Ie.playing&&Nn.stop(),sn&&Wi(),Xt&&(Xt.visible=!1),On();let i=rt==="art"||rt==="material"?si.selected():null;rt==="art"&&jt.leave();try{Un.open(i)}catch(e){rt==="art"&&jt.enter(),console.error(e),Rt("摄影棚加载失败 · "+e.message,8e3)}},Be("#load").onclick=()=>Be("#file").click(),Be("#file").onchange=async i=>{let e=i.target.files[0];if(e){try{if(e.size>90*1024*1024)throw Error();let t=JSON.parse(await e.text());if(t.type!=="coast-3d-1"||!t.session||!t.settings||!t.materials||!t.pose||!t.fx)throw Error();let n=(r,o)=>Array.isArray(r)?[...new Set(r.filter(a=>Number.isInteger(a)&&a>=0&&a<o))]:[],s=t.session;Nn.stop(),Object.assign(Ie,ii.initial(),{slots:n(s.slots,5).slice(0,3),selectedFx:n(s.selectedFx,4),loop:s.loop!==!1});for(let[r,o,a]of[["section",1,5],["done",0,5],["hover",-1,4],["bpm",65,156]])Number.isFinite(s[r])&&(Ie[r]=Tn(Math.round(s[r]),o,a));Ul(Ie,s,[...yd,Zt("volume","",0,1),Zt("pos","",0,15.99)]),Ul(gt,t.pose,[Zt("x","",-9,9),Zt("z","",-6,6),Zt("pitch","",0,70),Zt("yaw","",-70,70),Zt("width","",1.6,24)]),Ul(Nt.params,t.settings,Nt.lights.concat(Nt.styles)),Ul(bi,t.fx,Wm),Ie.glow=bi.glow,Un.restore(t.icons),Pt.setCover(),rt==="art"&&jt.leave(),si.load(t.materials),rt==="art"&&jt.enter(),Bl(),On(),Rt("已载入三维方案")}catch{Rt("请选择此录音台导出的三维方案 JSON")}i.target.value=""}},Be("#export").onclick=()=>{sn&&Wi(),Xt&&(Xt.visible=!1),tg(1920,1080),Md(0,performance.now()/1e3,!0),Ut.toBlob(i=>{i&&(Qm(i,"海岸录音台-3D-1920.png"),Rt("已导出 1920 × 1080 三维画面"))}),Nl(),jt.split!=null&&Ot()}}function tg(i,e){Ut.width===i&&Ut.height===e||(la.setSize(i,e,!1),Nt.resize(i,e),Ot())}function Nl(){tg(1920,1080)}function Md(i,e,t=!1){let n=t?null:jt?.split,s=!1;if(n!=null&&n>0){let r={...Nt.params},o=ls.environment;Xt&&(Xt.visible=!1),si.withStock(()=>{Object.assign(Nt.params,Fl),ls.environment=qm;try{s=Pt.update(i,e,gd),Nt.render(Hi,e,!0,[0,n])}finally{Pt.restore(),Object.assign(Nt.params,r),ls.environment=o}})}s=Pt.update(n!=null&&n>0?0:i,e,gd)||s;try{n!==1&&Nt.render(Hi,e,t||md||s||Ie.playing||n!=null,n!=null?[n,1]:null)}finally{Pt.restore()}md=s,vd=s,Be("#seek").value=Ie.pos,Be("#beat").textContent=String(Math.floor(Ie.pos)+1).padStart(2,"0")+" / 16"}function ng(i){let e=Math.min(.1,(i-pd)/1e3);Xt&&Xt.visible&&i>Ym&&(Xt.visible=!1,Ot(!1)),!Un?.active&&!document.hidden&&(vd||Ie.playing)&&i-pd>=14&&(pd=i,gd=Nn.tick(),Md(e,i/1e3)),requestAnimationFrame(ng)}async function LM(){la=new kr({canvas:Ut,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),la.setSize(1920,1080,!1),Nt=zm({scene:ls,renderer:la,change:Ot}),Fl={...Nt.params},qm=ls.environment,Pt=await Bm(ls,Ie,bi,_d),_d("正在校准场景光照…"),Nn=Hm(Ie,i=>{i&&(Ie.done=Math.max(Ie.done,Ie.section),ua("jam"),Rt("已录完第 "+Ie.section+" 段，可在编曲面板下载 WAV",4600)),On()}),si=tm({meshes:Pt.meshes,host:Be("#material"),focus:i=>Un?.active?Un.focus(i):kl(i),select:i=>Un?.active?Un.select(i):xd(i),change:()=>Un?.active?Un.changed():Ot()}),jt=um({device:Pt,mats:si,lights:Nt,lightBase:Fl,choose:xd,focus:kl,applyView:ha,play:()=>Ks(Ie.recording),syncFields:da,invalidate:Ot,toast:Rt}),Un=Cm({device:Pt,mats:si,lights:Nt,scene:ls,renderer:la,invalidate:Ot,saveFile:eg,leave:i=>{rt==="art"&&jt.enter(),On(),Ot(),Rt(i?"已应用摄影棚材质、造型与反射设置":"已取消，录音台保持入棚前设置")}}),ha("front"),Nl(),IM(),PM(),DM(),On(),location.hash!=="#jam"&&location.hash!=="#icons"&&ua("art"),Be("#summary").textContent="海岸公路　/　"+Pt.meshes.length+" 件可编辑物件　·　WebGL 2",window.addEventListener("resize",Nl),new ResizeObserver(Nl).observe(Ut),Ut.addEventListener("webglcontextlost",i=>{i.preventDefault(),Nn.stop(),Rt("显卡连接已中断，请刷新页面重新载入。",45e3)}),Md(.016,performance.now()/1e3,!0),Be("#loader").hidden=!0,location.hash==="#icons"&&Be("#openBooth").click(),document.addEventListener("visibilitychange",()=>{document.hidden||Ot()}),requestAnimationFrame(ng)}LM().catch(i=>{console.error(i),_d("三维加载失败 · "+i.message+"　请用启用硬件加速的 Chrome 或 Edge 打开完整文件夹。")});})();
