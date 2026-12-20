/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js c2950e1890f5. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var Xd=0,Vf=1,qd=2;var oo=1,Yd=2,ia=3,zr=0,Ti=1,Hi=2,ao=0,sa=1,dr=2,Hf=3,Wf=4,Zd=5;var co=100,Jd=101,$d=102,jd=103,Kd=104,Qd=200,tp=201,ep=202,np=203,Xf=204,qf=205,ip=206,sp=207,rp=208,op=209,ap=210,cp=211,lp=212,hp=213,fp=214,hl=0,fl=1,ul=2,Ho=3,dl=4,pl=5,ml=6,gl=7,Gl=0,up=1,dp=2,Ws=0,Yf=1,Zf=2,Jf=3,$f=4,jf=5,Kf=6,Qf=7;var tu=300,lo=301,ra=302,oa=303,Vl=304,Wo=1e3,Os=1001,xl=1002,_i=1003,pp=1004;var ac=1005;var ki=1006,Hl=1007;var pr=1008;var Wi=1009,eu=1010,nu=1011,aa=1012,Wl=1013,ws=1014,ps=1015,As=1016,Xl=1017,ql=1018,ho=1020,iu=35902,su=35899,ru=1021,ou=1022,Ts=1023,hr=1026,mr=1027,Yl=1028,Zl=1029,Gr=1030,Jl=1031;var $l=1033,cc=33776,lc=33777,hc=33778,fc=33779,jl=35840,Kl=35841,Ql=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37488,rh=37489,uc=37490,oh=37491,ah=37808,ch=37809,lh=37810,hh=37811,fh=37812,uh=37813,dh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,yh=37820,vh=37821,Mh=36492,bh=36494,Sh=36495,wh=36283,Ah=36284,dc=36285,Th=36286;var Oa=2300,_l=2301,cl=2302,Df=2303,Nf=2400,Uf=2401,Ff=2402;var mp=3200;var pc=0,gp=1,gr="",Ai="srgb",Ba="srgb-linear",ka="linear",Cn="srgb";var ll=7680;var xp=519,_p=512,yp=513,vp=514,au=515,Mp=516,bp=517,cu=518,lu=519,Sp=35044;var hu="300 es",ds=2e3,Xo=2001;function J0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=za("canvas");return i.style.display="block",i}var pd={},qo=null;function fu(...i){let t="THREE."+i.shift();qo?qo("log",t,...i):console.log(t,...i)}function Ap(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Ap(i);let t="THREE."+i.shift();if(qo)qo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function sn(...i){i=Ap(i);let t="THREE."+i.shift();if(qo)qo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fa(...i){let t=i.join(" ");t in pd||(pd[t]=!0,Ke(...i))}function Tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ep={[hl]:hl,[ul]:ml,[dl]:dl,[Ho]:pl,[fl]:fl,[ml]:ul,[gl]:gl,[pl]:Ho},Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hf=Math.PI/180,Ga=180/Math.PI;function mc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]+"-"+Ri[t&255]+Ri[t>>8&255]+"-"+Ri[t>>16&15|64]+Ri[t>>24&255]+"-"+Ri[e&63|128]+Ri[e>>8&255]+"-"+Ri[e>>16&255]+Ri[e>>24&255]+Ri[n&255]+Ri[n>>8&255]+Ri[n>>16&255]+Ri[n>>24&255]).toLowerCase()}function wn(i,t,e){return Math.max(t,Math.min(e,i))}function j0(i,t){return(i%t+t)%t}function ff(i,t,e){return(1-e)*i+e*t}function Rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function K0(i,t){if(t.constructor===Float32Array)return i;let e=uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Q0(i,t){if(t.constructor===Float32Array)return i;let e=uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xu=class xu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xu.prototype.isVector2=!0;var bn=xu,ks=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],f=r[o+1],d=r[o+2],x=r[o+3];if(p!==x||l!==u||c!==f||h!==d){let m=l*u+c*f+h*d+p*x;m<0&&(u=-u,f=-f,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),F=Math.sin(w);g=Math.sin(g*w)/F,a=Math.sin(a*w)/F,l=l*g+u*a,c=c*g+f*a,h=h*g+d*a,p=p*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+d*a,p=p*g+x*a;let w=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=w,c*=w,h*=w,p*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],u=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*f-c*u,t[e+1]=l*d+h*u+c*p-a*f,t[e+2]=c*d+h*f+a*u-l*p,t[e+3]=h*d-a*p-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),u=l(n/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*p+c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p-u*f*d;break;case"YXZ":this._x=u*h*p+c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p+u*f*d;break;case"ZXY":this._x=u*h*p-c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p-u*f*d;break;case"ZYX":this._x=u*h*p-c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p+u*f*d;break;case"YZX":this._x=u*h*p+c*f*d,this._y=c*f*p+u*h*d,this._z=c*h*d-u*f*p,this._w=c*h*p-u*f*d;break;case"XZY":this._x=u*h*p-c*f*d,this._y=c*f*p-u*h*d,this._z=c*h*d+u*f*p,this._w=c*h*p+u*f*d;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this.z=wn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this.z=wn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var Gt=_u,uf=new Gt,md=new ks,yu=class yu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],f=n[5],d=n[8],x=s[0],m=s[3],g=s[6],w=s[1],F=s[4],I=s[7],H=s[2],O=s[5],S=s[8];return r[0]=o*x+a*w+l*H,r[3]=o*m+a*F+l*O,r[6]=o*g+a*I+l*S,r[1]=c*x+h*w+p*H,r[4]=c*m+h*F+p*O,r[7]=c*g+h*I+p*S,r[2]=u*x+f*w+d*H,r[5]=u*m+f*F+d*O,r[8]=u*g+f*I+d*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,u=a*l-h*r,f=c*r-o*l,d=e*p+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(df.makeScale(t,e)),this}rotate(t){return Fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(df.makeRotation(-t)),this}translate(t,e){return Fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(df.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var rn=yu,df=new rn,gd=new rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Vo(s.r),s.g=Vo(s.g),s.b=Vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ba]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ai},outputColorSpaceConfig:{drawingBufferColorSpace:Ai}},[Ai]:{primaries:t,whitePoint:n,transfer:Cn,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ai}}}),i}var Mn=tm();function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ro,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ro===void 0&&(Ro=za("canvas")),Ro.width=t.width,Ro.height=t.height;let s=Ro.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ro}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(lr(e[n]/255)*255):e[n]=lr(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Yo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=mc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pf(s[o].image)):r.push(pf(s[o]))}else r=pf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var nm=0,mf=new Gt,zi=class i extends Bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Os,s=Os,r=ki,o=pr,a=Ts,l=Wi,c=i.DEFAULT_ANISOTROPY,h=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=mc(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bn(0,0),this.repeat=new bn(1,1),this.center=new bn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wo:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wo:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=tu;zi.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,I=(f+1)/2,H=(g+1)/2,O=(h+u)/4,S=(p+x)/4,A=(d+m)/4;return F>I&&F>H?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=O/n,r=S/n):I>H?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=O/s,r=A/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=S/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-d)/w,this.y=(p-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this.z=wn(this.z,t.z,e.z),this.w=wn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this.z=wn(this.z,t,e),this.w=wn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var Wn=vu,vl=class extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Wn(0,0,t,e),this.scissorTest=!1,this.viewport=new Wn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},es=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Va=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,n,s,r,o,a,l,c,h,p,u,f,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,u,f,d,x,m)}set(t,e,n,s,r,o,a,l,c,h,p,u,f,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=u,g[3]=f,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Co.setFromMatrixColumn(t,0).length(),r=1/Co.setFromMatrixColumn(t,1).length(),o=1/Co.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+d*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=d+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*p,d=c*h,x=c*p;e[0]=u+x*a,e[4]=d*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=f*a-d,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*p,d=c*h,x=c*p;e[0]=u-x*a,e[4]=-o*p,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*p,d=a*h,x=a*p;e[0]=l*h,e[4]=d*c-f,e[8]=u*c+x,e[1]=l*p,e[5]=x*c+u,e[9]=f*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-u*p,e[8]=d*p+f,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*p+d,e[10]=u-x*p}else if(t.order==="XZY"){let u=o*l,f=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+x,e[5]=o*h,e[9]=f*p-d,e[2]=d*p-f,e[6]=a*h,e[10]=x*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let s=this.elements;return Qi.subVectors(t,e),Qi.lengthSq()===0&&(Qi.z=1),Qi.normalize(),Ir.crossVectors(n,Qi),Ir.lengthSq()===0&&(Math.abs(n.z)===1?Qi.x+=1e-4:Qi.z+=1e-4,Qi.normalize(),Ir.crossVectors(n,Qi)),Ir.normalize(),Oc.crossVectors(Qi,Ir),s[0]=Ir.x,s[4]=Oc.x,s[8]=Qi.x,s[1]=Ir.y,s[5]=Oc.y,s[9]=Qi.y,s[2]=Ir.z,s[6]=Oc.z,s[10]=Qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],f=n[13],d=n[2],x=n[6],m=n[10],g=n[14],w=n[3],F=n[7],I=n[11],H=n[15],O=s[0],S=s[4],A=s[8],Q=s[12],Z=s[1],D=s[5],U=s[9],z=s[13],y=s[2],R=s[6],V=s[10],L=s[14],k=s[3],E=s[7],B=s[11],W=s[15];return r[0]=o*O+a*Z+l*y+c*k,r[4]=o*S+a*D+l*R+c*E,r[8]=o*A+a*U+l*V+c*B,r[12]=o*Q+a*z+l*L+c*W,r[1]=h*O+p*Z+u*y+f*k,r[5]=h*S+p*D+u*R+f*E,r[9]=h*A+p*U+u*V+f*B,r[13]=h*Q+p*z+u*L+f*W,r[2]=d*O+x*Z+m*y+g*k,r[6]=d*S+x*D+m*R+g*E,r[10]=d*A+x*U+m*V+g*B,r[14]=d*Q+x*z+m*L+g*W,r[3]=w*O+F*Z+I*y+H*k,r[7]=w*S+F*D+I*R+H*E,r[11]=w*A+F*U+I*V+H*B,r[15]=w*Q+F*z+I*L+H*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],f=t[14],d=t[3],x=t[7],m=t[11],g=t[15],w=l*f-c*u,F=a*f-c*p,I=a*u-l*p,H=o*f-c*h,O=o*u-l*h,S=o*p-a*h;return e*(x*w-m*F+g*I)-n*(d*w-m*H+g*O)+s*(d*F-x*H+g*S)-r*(d*I-x*O+m*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],f=t[11],d=t[12],x=t[13],m=t[14],g=t[15],w=e*a-n*o,F=e*l-s*o,I=e*c-r*o,H=n*l-s*a,O=n*c-r*a,S=s*c-r*l,A=h*x-p*d,Q=h*m-u*d,Z=h*g-f*d,D=p*m-u*x,U=p*g-f*x,z=u*g-f*m,y=w*z-F*U+I*D+H*Z-O*Q+S*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/y;return t[0]=(a*z-l*U+c*D)*R,t[1]=(s*U-n*z-r*D)*R,t[2]=(x*S-m*O+g*H)*R,t[3]=(u*O-p*S-f*H)*R,t[4]=(l*Z-o*z-c*Q)*R,t[5]=(e*z-s*Z+r*Q)*R,t[6]=(m*I-d*S-g*F)*R,t[7]=(h*S-u*I+f*F)*R,t[8]=(o*U-a*Z+c*A)*R,t[9]=(n*Z-e*U-r*A)*R,t[10]=(d*O-x*I+g*w)*R,t[11]=(p*I-h*O-f*w)*R,t[12]=(a*Q-o*D-l*A)*R,t[13]=(e*D-n*Q+s*A)*R,t[14]=(x*F-d*H-m*w)*R,t[15]=(h*H-p*F+u*w)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,u=r*c,f=r*h,d=r*p,x=o*h,m=o*p,g=a*p,w=l*c,F=l*h,I=l*p,H=n.x,O=n.y,S=n.z;return s[0]=(1-(x+g))*H,s[1]=(f+I)*H,s[2]=(d-F)*H,s[3]=0,s[4]=(f-I)*O,s[5]=(1-(u+g))*O,s[6]=(m+w)*O,s[7]=0,s[8]=(d+F)*S,s[9]=(m-w)*S,s[10]=(1-(u+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Co.set(s[0],s[1],s[2]).length(),a=Co.set(s[4],s[5],s[6]).length(),l=Co.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_s.copy(this);let c=1/o,h=1/a,p=1/l;return _s.elements[0]*=c,_s.elements[1]*=c,_s.elements[2]*=c,_s.elements[4]*=h,_s.elements[5]*=h,_s.elements[6]*=h,_s.elements[8]*=p,_s.elements[9]*=p,_s.elements[10]*=p,e.setFromRotationMatrix(_s),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ds,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===ds)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xo)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ds,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===ds)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xo)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zl.prototype.isMatrix4=!0;var An=zl,Co=new Gt,_s=new An,im=new Gt(0,0,0),sm=new Gt(1,1,1),Ir=new Gt,Oc=new Gt,Qi=new Gt,_d=new An,yd=new ks,zs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,vd=new Gt,Io=new ks,sr=new An,Bc=new Gt,Ca=new Gt,om=new Gt,am=new ks,Md=new Gt(1,0,0),bd=new Gt(0,1,0),Sd=new Gt(0,0,1),wd={type:"added"},cm={type:"removed"},Po={type:"childadded",child:null},gf={type:"childremoved",child:null},hi=class i extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=mc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Gt,e=new zs,n=new ks,s=new Gt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new An},normalMatrix:{value:new rn}}),this.matrix=new An,this.matrixWorld=new An,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.multiply(Io),this}rotateOnWorldAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.premultiply(Io),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bc.copy(t):Bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Ca,Bc,this.up):sr.lookAt(Bc,Ca,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(sr),this.quaternion.premultiply(Io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(sn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),Po.child=t,this.dispatchEvent(Po),Po.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),gf.child=t,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),Po.child=t,this.dispatchEvent(Po),Po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hi.DEFAULT_UP=new Gt(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Gt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Gt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Gt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Gt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,d=.005;c.inputState.pinching&&u>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},kc={h:0,s:0,l:0};function xf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Mn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Mn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Mn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Mn.workingColorSpace){if(t=j0(t,1),e=wn(e,0,1),n=wn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xf(o,r,t+1/3),this.g=xf(o,r,t),this.b=xf(o,r,t-1/3)}return Mn.colorSpaceToWorking(this,s),this}setStyle(t,e=Ai){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ai){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}copyLinearToSRGB(t){return this.r=Vo(t.r),this.g=Vo(t.g),this.b=Vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ai){return Mn.workingToColorSpace(Ci.copy(this),t),Math.round(wn(Ci.r*255,0,255))*65536+Math.round(wn(Ci.g*255,0,255))*256+Math.round(wn(Ci.b*255,0,255))}getHexString(t=Ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Mn.workingColorSpace){Mn.workingToColorSpace(Ci.copy(this),e);let n=Ci.r,s=Ci.g,r=Ci.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Mn.workingColorSpace){return Mn.workingToColorSpace(Ci.copy(this),e),t.r=Ci.r,t.g=Ci.g,t.b=Ci.b,t}getStyle(t=Ai){Mn.workingToColorSpace(Ci.copy(this),t);let e=Ci.r,n=Ci.g,s=Ci.b;return t!==Ai?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+e,Pr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pr),t.getHSL(kc);let n=ff(Pr.h,kc.h,e),s=ff(Pr.s,kc.s,e),r=ff(Pr.l,kc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new Ze;Ze.NAMES=Cp;var Wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zs,this.environmentIntensity=1,this.environmentRotation=new zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ys=new Gt,rr=new Gt,_f=new Gt,or=new Gt,Lo=new Gt,Do=new Gt,Ad=new Gt,yf=new Gt,vf=new Gt,Mf=new Gt,bf=new Wn,Sf=new Wn,wf=new Wn,Ur=class i{constructor(t=new Gt,e=new Gt,n=new Gt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ys.subVectors(t,e),s.cross(ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ys.subVectors(s,e),rr.subVectors(n,e),_f.subVectors(t,e);let o=ys.dot(ys),a=ys.dot(rr),l=ys.dot(_f),c=rr.dot(rr),h=rr.dot(_f),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,or.x),l.addScaledVector(o,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bf.setScalar(0),Sf.setScalar(0),wf.setScalar(0),bf.fromBufferAttribute(t,e),Sf.fromBufferAttribute(t,n),wf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bf,r.x),o.addScaledVector(Sf,r.y),o.addScaledVector(wf,r.z),o}static isFrontFacing(t,e,n,s){return ys.subVectors(n,e),rr.subVectors(t,e),ys.cross(rr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ys.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),ys.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lo.subVectors(s,n),Do.subVectors(r,n),yf.subVectors(t,n);let l=Lo.dot(yf),c=Do.dot(yf);if(l<=0&&c<=0)return e.copy(n);vf.subVectors(t,s);let h=Lo.dot(vf),p=Do.dot(vf);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Lo,o);Mf.subVectors(t,r);let f=Lo.dot(Mf),d=Do.dot(Mf);if(d>=0&&f<=d)return e.copy(r);let x=f*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Do,a);let m=h*d-f*p;if(m<=0&&p-h>=0&&f-d>=0)return Ad.subVectors(r,s),a=(p-h)/(p-h+(f-d)),e.copy(s).addScaledVector(Ad,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Lo,o).addScaledVector(Do,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gs=class{constructor(t=new Gt(1/0,1/0,1/0),e=new Gt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vs):vs.fromBufferAttribute(r,o),vs.applyMatrix4(t.matrixWorld),this.expandByPoint(vs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zc.copy(n.boundingBox)),zc.applyMatrix4(t.matrixWorld),this.union(zc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vs),vs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),Gc.subVectors(this.max,Ia),No.subVectors(t.a,Ia),Uo.subVectors(t.b,Ia),Fo.subVectors(t.c,Ia),Lr.subVectors(Uo,No),Dr.subVectors(Fo,Uo),eo.subVectors(No,Fo);let e=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-eo.z,eo.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,eo.z,0,-eo.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-eo.y,eo.x,0];return!Af(e,No,Uo,Fo,Gc)||(e=[1,0,0,0,1,0,0,0,1],!Af(e,No,Uo,Fo,Gc))?!1:(Vc.crossVectors(Lr,Dr),e=[Vc.x,Vc.y,Vc.z],Af(e,No,Uo,Fo,Gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ar=[new Gt,new Gt,new Gt,new Gt,new Gt,new Gt,new Gt,new Gt],vs=new Gt,zc=new Gs,No=new Gt,Uo=new Gt,Fo=new Gt,Lr=new Gt,Dr=new Gt,eo=new Gt,Ia=new Gt,Gc=new Gt,Vc=new Gt,no=new Gt;function Af(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){no.fromArray(i,r);let a=s.x*Math.abs(no.x)+s.y*Math.abs(no.y)+s.z*Math.abs(no.z),l=t.dot(no),c=e.dot(no),h=n.dot(no);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var li=new Gt,Hc=new bn,hm=0,bs=class extends Bs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sp,this.updateRanges=[],this.gpuType=ps,this.version=0,this._normalizationScale=t!==void 0?uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hc.fromBufferAttribute(this,e),Hc.applyMatrix3(t),this.setXY(e,Hc.x,Hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):K0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Q0(t,this.array)}};var qa=class extends bs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ya=class extends bs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends bs{constructor(t,e,n){super(new Float32Array(t),e,n)}},fm=new Gs,Pa=new Gt,Tf=new Gt,Vs=class{constructor(t=new Gt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Tf)),this.expandByPoint(Pa.copy(t.center).sub(Tf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,us=new An,Ef=new hi,Oo=new Gt,ts=new Gs,La=new Gs,xi=new Gt,Xn=class i extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=mc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(J0(t)?Ya:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return us.makeRotationFromQuaternion(t),this.applyMatrix4(us),this}rotateX(t){return us.makeRotationX(t),this.applyMatrix4(us),this}rotateY(t){return us.makeRotationY(t),this.applyMatrix4(us),this}rotateZ(t){return us.makeRotationZ(t),this.applyMatrix4(us),this}translate(t,e,n){return us.makeTranslation(t,e,n),this.applyMatrix4(us),this}scale(t,e,n){return us.makeScale(t,e,n),this.applyMatrix4(us),this}lookAt(t){return Ef.lookAt(t),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Gt(-1/0,-1/0,-1/0),new Gt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(xi),xi.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Gt,1/0);return}if(t){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];La.setFromBufferAttribute(a),this.morphTargetsRelative?(xi.addVectors(ts.min,La.min),ts.expandByPoint(xi),xi.addVectors(ts.max,La.max),ts.expandByPoint(xi)):(ts.expandByPoint(La.min),ts.expandByPoint(La.max))}ts.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(Oo.fromBufferAttribute(t,c),xi.add(Oo)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)a[Q]=new Gt,l[Q]=new Gt;let h=new Gt,p=new Gt,u=new Gt,f=new bn,d=new bn,x=new bn,m=new Gt,g=new Gt;function w(Q,Z,D){c[Q]=c[Z]=c[D]=1,h.fromBufferAttribute(n,Q),p.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,Q),d.fromBufferAttribute(r,Z),x.fromBufferAttribute(r,D),p.sub(h),u.sub(h),d.sub(f),x.sub(f);let U=1/(d.x*x.y-x.x*d.y);isFinite(U)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(U),g.copy(u).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(U),a[Q].add(m),a[Z].add(m),a[D].add(m),l[Q].add(g),l[Z].add(g),l[D].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let Q=0,Z=F.length;Q<Z;++Q){let D=F[Q],U=D.start,z=D.count;for(let y=U,R=U+z;y<R;y+=3)w(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let I=new Gt,H=new Gt,O=new Gt,S=new Gt;function A(Q){O.fromBufferAttribute(s,Q),S.copy(O);let Z=a[Q];I.copy(Z),I.sub(O.multiplyScalar(O.dot(Z))).normalize(),H.crossVectors(S,Z);let U=H.dot(l[Q])<0?-1:1;o.setXYZW(Q,I.x,I.y,I.z,U)}for(let Q=0,Z=n.count;Q<Z;++Q)c[Q]&&A(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Gt,r=new Gt,o=new Gt,a=new Gt,l=new Gt,c=new Gt,h=new Gt,p=new Gt;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,u=new c.constructor(l.length*h),f=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[d++]=c[f++]}return new bs(u,h,p)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rf=new Gt,dm=new Gt,pm=new rn,Ms=class{constructor(t=new Gt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rf.subVectors(n,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),s=this.coplanarPoint(Rf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,Ss=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=mc(),this.name="",this.type="Material",this.blending=sa,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=qf,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ms().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cr=new Gt,Cf=new Gt,Wc=new Gt,Xc=new Gt,Jo=class{constructor(t=new Gt,e=new Gt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cr.copy(this.origin).addScaledVector(this.direction,e),cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cf.copy(t).add(e).multiplyScalar(.5),Wc.copy(e).sub(t).normalize(),Xc.copy(this.origin).sub(Cf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wc),a=Xc.dot(this.direction),l=-Xc.dot(Wc),c=Xc.lengthSq(),h=Math.abs(1-o*o),p,u,f,d;if(h>0)if(p=o*l-a,u=o*a-l,d=r*h,p>=0)if(u>=-d)if(u<=d){let x=1/h;p*=x,u*=x,f=p*(p+o*u+2*a)+u*(o*p+u+2*l)+c}else u=r,p=Math.max(0,-(o*u+a)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(o*u+a)),f=-p*p+u*(u+2*l)+c;else u<=-d?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=d?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Cf).addScaledVector(Wc,u),f}intersectSphere(t,e){if(t.radius<0)return null;cr.subVectors(t.center,this.origin);let n=cr.dot(this.direction),s=cr.dot(cr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,u=t.y-o.y,f=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,w=n.y-o.y,F=n.z-o.z,I=Math.abs(l),H=Math.abs(c),O=Math.abs(h),S,A,Q,Z,D,U,z,y,R,V,L,k;if(I>=H&&I>=O?(Q=l,U=p,R=d,k=g,l>=0?(S=c,A=h,Z=u,D=f,z=x,y=m,V=w,L=F):(S=h,A=c,Z=f,D=u,z=m,y=x,V=F,L=w)):H>=O?(Q=c,U=u,R=x,k=w,c>=0?(S=h,A=l,Z=f,D=p,z=m,y=d,V=F,L=g):(S=l,A=h,Z=p,D=f,z=d,y=m,V=g,L=F)):(Q=h,U=f,R=m,k=F,h>=0?(S=l,A=c,Z=p,D=u,z=d,y=x,V=g,L=w):(S=c,A=l,Z=u,D=p,z=x,y=d,V=w,L=g)),Q===0)return null;let E=S/Q,B=A/Q,W=1/Q,nt=Z-E*U,gt=D-B*U,et=z-E*R,yt=y-B*R,vt=V-E*k,Ct=L-B*k,Nt=vt*yt-Ct*et,at=nt*Ct-gt*vt,Lt=et*gt-yt*nt;if(s){if(Nt<0||at<0||Lt<0)return null}else if((Nt<0||at<0||Lt<0)&&(Nt>0||at>0||Lt>0))return null;let q=Nt+at+Lt;if(q===0)return null;let Y=W*(Nt*U+at*R+Lt*k);return(q>0?Y<0:Y>0)?null:this.at(Y/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new An,io=new Jo,qc=new Vs,Ed=new Gt,Yc=new Gt,Zc=new Gt,Jc=new Gt,If=new Gt,$c=new Gt,Rd=new Gt,jc=new Gt,mn=class extends hi{constructor(t=new Xn,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$c.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(If.fromBufferAttribute(p,t),o?$c.addScaledVector(If,h):$c.addScaledVector(If.sub(e),h))}e.add($c)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),io.copy(t.ray).recast(t.near),!(qc.containsPoint(io.origin)===!1&&(io.intersectSphere(qc,Ed)===null||io.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(Td.copy(r).invert(),io.copy(t.ray).applyMatrix4(Td),!(n.boundingBox!==null&&io.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,io)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let m=u[d],g=o[m.materialIndex],w=Math.max(m.start,f.start),F=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let I=w,H=F;I<H;I+=3){let O=a.getX(I),S=a.getX(I+1),A=a.getX(I+2);s=Kc(this,g,t,n,c,h,p,O,S,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=d,g=x;m<g;m+=3){let w=a.getX(m),F=a.getX(m+1),I=a.getX(m+2);s=Kc(this,o,t,n,c,h,p,w,F,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let m=u[d],g=o[m.materialIndex],w=Math.max(m.start,f.start),F=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let I=w,H=F;I<H;I+=3){let O=I,S=I+1,A=I+2;s=Kc(this,g,t,n,c,h,p,O,S,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=d,g=x;m<g;m+=3){let w=m,F=m+1,I=m+2;s=Kc(this,o,t,n,c,h,p,w,F,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gm(i,t,e,n,s,r,o,a){let l;if(t.side===Ti?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zr,a),l===null)return null;jc.copy(a),jc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jc);return c<e.near||c>e.far?null:{distance:c,point:jc.clone(),object:i}}function Kc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Yc),i.getVertexPosition(l,Zc),i.getVertexPosition(c,Jc);let h=gm(i,t,e,n,Yc,Zc,Jc,Rd);if(h){let p=new Gt;Ur.getBarycoord(Rd,Yc,Zc,Jc,p),s&&(h.uv=Ur.getInterpolatedAttribute(s,a,l,c,p,new bn)),r&&(h.uv1=Ur.getInterpolatedAttribute(r,a,l,c,p,new bn)),o&&(h.normal=Ur.getInterpolatedAttribute(o,a,l,c,p,new Gt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Gt,materialIndex:0};Ur.getNormal(Yc,Zc,Jc,u.normal),h.face=u,h.barycoord=p}return h}var Za=class extends zi{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_i,h=_i,p,u){super(null,o,a,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ja=class extends bs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bo=new An,Cd=new An,Qc=[],Id=new Gs,xm=new An,Da=new mn,Na=new Vs,Hs=class extends mn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ja(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),Id.copy(t.boundingBox).applyMatrix4(Bo),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),Na.copy(t.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bo),Cd.multiplyMatrices(n,Bo),Da.matrixWorld=Cd,Da.raycast(t,Qc);for(let o=0,a=Qc.length;o<a;o++){let l=Qc[o];l.instanceId=r,l.object=this,e.push(l)}Qc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,Yl,ps));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},so=new Vs,_m=new bn(.5,.5),tl=new Gt,Fr=class{constructor(t=new Ms,e=new Ms,n=new Ms,s=new Ms,r=new Ms,o=new Ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ds,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],f=r[7],d=r[8],x=r[9],m=r[10],g=r[11],w=r[12],F=r[13],I=r[14],H=r[15];if(s[0].setComponents(c-o,f-h,g-d,H-w).normalize(),s[1].setComponents(c+o,f+h,g+d,H+w).normalize(),s[2].setComponents(c+a,f+p,g+x,H+F).normalize(),s[3].setComponents(c-a,f-p,g-x,H-F).normalize(),n)s[4].setComponents(l,u,m,I).normalize(),s[5].setComponents(c-l,f-u,g-m,H-I).normalize();else if(s[4].setComponents(c-l,f-u,g-m,H-I).normalize(),e===ds)s[5].setComponents(c+l,f+u,g+m,H+I).normalize();else if(e===Xo)s[5].setComponents(l,u,m,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(t){so.center.set(0,0,0);let e=_m.distanceTo(t.center);return so.radius=.7071067811865476+e,so.applyMatrix4(t.matrixWorld),this.intersectsSphere(so)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new An,bl=class i{constructor(){this.coordinateSystem=ds,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $o=class extends Ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new Gt,wl=new Gt,Ld=new An,Ua=new Jo,el=new Vs,Pf=new Gt,Dd=new Gt,Al=class extends hi{constructor(t=new Xn,e=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sl.fromBufferAttribute(e,s-1),wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(wl);t.setAttribute("lineDistance",new ln(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Ld.copy(s).invert(),Ua.copy(t.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,m=d-1;x<m;x+=c){let g=h.getX(x),w=h.getX(x+1),F=nl(this,t,Ua,l,g,w,x);F&&e.push(F)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(f),g=nl(this,t,Ua,l,x,m,d-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,m=d-1;x<m;x+=c){let g=nl(this,t,Ua,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=nl(this,t,Ua,l,d-1,f,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Sl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),e.distanceSqToSegment(Sl,wl,Pf,Dd)>n)return;Pf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pf);if(!(c<t.near||c>t.far))return{distance:c,point:Dd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Nd=new Gt,Ud=new Gt,jo=class extends Al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nd.fromBufferAttribute(e,s),Ud.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nd.distanceTo(Ud);t.setAttribute("lineDistance",new ln(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ro=class extends Ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new An,Of=new Jo,il=new Vs,sl=new Gt,Ko=class extends hi{constructor(t=new Xn,e=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;Fd.copy(s).invert(),Of.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=u,x=f;d<x;d++){let m=c.getX(d);sl.fromBufferAttribute(p,m),Od(sl,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let d=u,x=f;d<x;d++)sl.fromBufferAttribute(p,d),Od(sl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Od(i,t,e,n,s,r,o){let a=Of.distanceSqToPoint(i);if(a<e){let l=new Gt;Of.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $a=class extends zi{constructor(t=[],e=lo,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qo=class extends zi{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fr=class extends zi{constructor(t,e,n=ws,s,r,o,a=_i,l=_i,c,h=hr,p=1){if(h!==hr&&h!==mr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends fr{constructor(t,e=ws,n=lo,s,r,o=_i,a=_i,l,c=hr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ka=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ta=class i extends Xn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(p,2));function d(x,m,g,w,F,I,H,O,S,A,Q){let Z=I/S,D=H/A,U=I/2,z=H/2,y=O/2,R=S+1,V=A+1,L=0,k=0,E=new Gt;for(let B=0;B<V;B++){let W=B*D-z;for(let nt=0;nt<R;nt++){let gt=nt*Z-U;E[x]=gt*w,E[m]=W*F,E[g]=y,c.push(E.x,E.y,E.z),E[x]=0,E[m]=0,E[g]=O>0?1:-1,h.push(E.x,E.y,E.z),p.push(nt/S),p.push(1-B/A),L+=1}}for(let B=0;B<A;B++)for(let W=0;W<S;W++){let nt=u+W+R*B,gt=u+W+R*(B+1),et=u+(W+1)+R*(B+1),yt=u+(W+1)+R*B;l.push(nt,gt,yt),l.push(gt,et,yt),k+=6}a.addGroup(f,k,Q),f+=k,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class i extends Xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,u=e/l,f=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let w=g*u-o;for(let F=0;F<c;F++){let I=F*p-r;d.push(I,-w,0),x.push(0,0,1),m.push(F/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let F=w+c*g,I=w+c*(g+1),H=w+1+c*(g+1),O=w+1+c*g;f.push(F,I,O),f.push(I,H,O)}this.setIndex(f),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qa=class i extends Xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Gt,u=new Gt,f=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let w=[],F=g/n,I=o+F*a,H=t*Math.cos(I),O=Math.sqrt(t*t-H*H),S=0;g===0&&o===0?S=.5/e:g===n&&l===Math.PI&&(S=-.5/e);for(let A=0;A<=e;A++){let Q=A/e,Z=s+Q*r;p.x=-O*Math.cos(Z),p.y=H,p.z=O*Math.sin(Z),d.push(p.x,p.y,p.z),u.copy(p).normalize(),x.push(u.x,u.y,u.z),m.push(Q+S,1-F),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let F=h[g][w+1],I=h[g][w],H=h[g+1][w],O=h[g+1][w+1];(g!==0||o>0)&&f.push(F,I,O),(g!==n-1||l<Math.PI)&&f.push(I,H,O)}this.setIndex(f),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pi(i){let t={};for(let e=0;e<i.length;e++){let n=fo(i[e]);for(let s in n)t[s]=n[s]}return t}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Mn.workingColorSpace}var Ip={clone:fo,merge:Pi},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fo(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new bn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new An().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ur=class extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new bn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new bn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ko(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Or=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Or{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nf,endingEnd:Nf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uf:r=t,a=2*e-n;break;case Ff:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uf:o=t,l=2*n-e;break;case Ff:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),x=d*d,m=x*d,g=-u*m+2*u*x-u*d,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*d+1,F=(-1-f)*m+(1.5+f)*x+.5*d,I=f*m-f*x;for(let H=0;H!==a;++H)r[H]=g*o[h+H]+w*o[c+H]+F*o[l+H]+I*o[p+H];return r}},Il=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*p+o[l+u]*h;return r}},Pl=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends Or{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let u=a*2,f=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],g=f*u+d*2,w=p[g],F=p[g+1],I=t*u+d*2,H=h[I],O=h[I+1],S=Sm(n,e,w,H,s);r[d]=Pp(S,x,F,O,m)}return r}};function Pp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var rs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:ko(t.settings.inTangents,Array),outTangents:ko(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Df:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Df}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&(zd(this.settings.inTangents,t),zd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(sn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(sn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){sn("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){sn("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){sn("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,u=p-n,f=p+n;for(let d=0;d!==n;++d){let x=e[p+d];if(x!==e[u+d]||x!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rs.prototype.ValueTypeName="";rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=_l;var Br=class extends rs{constructor(t,e,n){super(t,e,n)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Oa;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="number";var Ul=class extends Or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ks.slerpFlat(r,0,o,c-a,o,c,l);return r}},tc=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends rs{constructor(t,e,n){super(t,e,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Oa;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],d=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new Ol,Bl=class{constructor(t){this.manager=t!==void 0?t:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ec=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lf=new An,Gd=new Gt,Vd=new Gt,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bn(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new An,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new bn(1,1),this._viewportCount=1,this._viewports=[new Wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gd),Vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new Gt,al=new ks,Fs=new Gt,ic=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new An,this.projectionMatrix=new An,this.projectionMatrixInverse=new An,this.coordinateSystem=ds,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,al,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nr=new Gt,Hd=new bn,Wd=new bn,Ii=class extends ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(hf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Wd),e.subVectors(Wd,Hd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bf=class extends nc{constructor(){super(new Ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ga*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},sc=class extends ea{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var rc=class extends ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kf=class extends nc{constructor(){super(new rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zo=-90,Go=1,na=class extends hi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ii(zo,Go,t,e);s.layers=this.layers,this.add(s);let r=new Ii(zo,Go,t,e);r.layers=this.layers,this.add(r);let o=new Ii(zo,Go,t,e);o.layers=this.layers,this.add(o);let a=new Ii(zo,Go,t,e);a.layers=this.layers,this.add(a);let l=new Ii(zo,Go,t,e);l.layers=this.layers,this.add(l);let c=new Ii(zo,Go,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ds)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},kl=class extends Ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",wm=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",Am="[^"+pu.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",mu),Em=/(WCOD+)?/.source.replace("WCOD",Am),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Im=new RegExp("^"+Tm+Em+Rm+Cm+"$"),Pm=["material","materials","bones","map"],zf=class{constructor(t,e,n){let s=n||zn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},zn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){sn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){sn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){sn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){sn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){sn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;sn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zn.Composite=zf;zn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zn.prototype.GetterByBindingType=[zn.prototype._getValue_direct,zn.prototype._getValue_array,zn.prototype._getValue_arrayElement,zn.prototype._getValue_toArray];zn.prototype.SetterByBindingTypeAndVersioning=[[zn.prototype._setValue_direct,zn.prototype._setValue_direct_setNeedsUpdate,zn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_array,zn.prototype._setValue_array_setNeedsUpdate,zn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_arrayElement,zn.prototype._setValue_arrayElement_setNeedsUpdate,zn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_fromArray,zn.prototype._setValue_fromArray_setNeedsUpdate,zn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var Mu=class Mu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mu.prototype.isMatrix2=!0;var Gf=Mu;function gu(i,t,e,n){let s=Lm(n);switch(e){case ru:return i*t;case Yl:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case Gr:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Ts:return i*t*4/s.components*s.byteLength;case $l:return i*t*4/s.components*s.byteLength;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:case th:return Math.max(i,16)*Math.max(t,8)/4;case jl:case Ql:return Math.max(i,8)*Math.max(t,8)/2;case eh:case nh:case sh:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ih:case uc:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mh:case bh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dc:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case Wi:case eu:return{byteLength:1,components:1};case aa:case nu:case As:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case ws:case Wl:case ps:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function t0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((f,d)=>f.start-d.start);let u=0;for(let f=1;f<p.length;f++){let d=p[u],x=p[f];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++u,p[u]=x)}p.length=u+1;for(let f=0,d=p.length;f<d;f++){let x=p[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,T1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,L1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,D1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W1=`#if defined( USE_POINTS_UV )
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
#endif`,X1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,t2=`#define NORMAL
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
}`,e2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n2=`#define PHONG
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
}`,i2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,s2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,o2=`#define TOON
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
}`,a2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,c2=`uniform float size;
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
}`,l2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,f2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,u2=`uniform float rotation;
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
}`,d2=`uniform vec3 diffuse;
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
}`,gn={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Hm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Qm,color_fragment:t1,color_pars_fragment:e1,color_pars_vertex:n1,color_vertex:i1,common:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:c1,emissivemap_pars_fragment:l1,colorspace_fragment:h1,colorspace_pars_fragment:f1,envmap_fragment:u1,envmap_common_pars_fragment:d1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:T1,envmap_vertex:g1,fog_vertex:x1,fog_pars_vertex:_1,fog_fragment:y1,fog_pars_fragment:v1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:b1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:w1,lights_pars_begin:A1,lights_toon_fragment:E1,lights_toon_pars_fragment:R1,lights_phong_fragment:C1,lights_phong_pars_fragment:I1,lights_physical_fragment:P1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:N1,lights_fragment_end:U1,lightprobes_pars_fragment:F1,logdepthbuf_fragment:O1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:z1,map_fragment:G1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:q1,morphinstance_vertex:Y1,morphcolor_vertex:Z1,morphnormal_vertex:J1,morphtarget_pars_vertex:$1,morphtarget_vertex:j1,normal_fragment_begin:K1,normal_fragment_maps:Q1,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:cg,packing:lg,premultiplied_alpha_fragment:hg,project_vertex:fg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:_g,shadowmask_pars_fragment:yg,skinbase_vertex:vg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Sg,specularmap_fragment:wg,specularmap_pars_fragment:Ag,tonemapping_fragment:Tg,tonemapping_pars_fragment:Eg,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Ig,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:kg,depth_vert:zg,depth_frag:Gg,distance_vert:Vg,distance_frag:Hg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:$g,meshlambert_frag:jg,meshmatcap_vert:Kg,meshmatcap_frag:Qg,meshnormal_vert:t2,meshnormal_frag:e2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:s2,meshphysical_frag:r2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:c2,points_frag:l2,shadow_vert:h2,shadow_frag:f2,sprite_vert:u2,sprite_frag:d2},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rn}},envmap:{envMap:{value:null},envMapRotation:{value:new rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rn},normalScale:{value:new bn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new bn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}}},qs={basic:{uniforms:Pi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:gn.meshbasic_vert,fragmentShader:gn.meshbasic_frag},lambert:{uniforms:Pi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:gn.meshlambert_vert,fragmentShader:gn.meshlambert_frag},phong:{uniforms:Pi([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gn.meshphong_vert,fragmentShader:gn.meshphong_frag},standard:{uniforms:Pi([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag},toon:{uniforms:Pi([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:gn.meshtoon_vert,fragmentShader:gn.meshtoon_frag},matcap:{uniforms:Pi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:gn.meshmatcap_vert,fragmentShader:gn.meshmatcap_frag},points:{uniforms:Pi([Le.points,Le.fog]),vertexShader:gn.points_vert,fragmentShader:gn.points_frag},dashed:{uniforms:Pi([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gn.linedashed_vert,fragmentShader:gn.linedashed_frag},depth:{uniforms:Pi([Le.common,Le.displacementmap]),vertexShader:gn.depth_vert,fragmentShader:gn.depth_frag},normal:{uniforms:Pi([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:gn.meshnormal_vert,fragmentShader:gn.meshnormal_frag},sprite:{uniforms:Pi([Le.sprite,Le.fog]),vertexShader:gn.sprite_vert,fragmentShader:gn.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gn.background_vert,fragmentShader:gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rn}},vertexShader:gn.backgroundCube_vert,fragmentShader:gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gn.cube_vert,fragmentShader:gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gn.equirect_vert,fragmentShader:gn.equirect_frag},distance:{uniforms:Pi([Le.common,Le.displacementmap,{referencePosition:{value:new Gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gn.distance_vert,fragmentShader:gn.distance_frag},shadow:{uniforms:Pi([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:gn.shadow_vert,fragmentShader:gn.shadow_frag}};qs.physical={uniforms:Pi([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rn},clearcoatNormalScale:{value:new bn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rn},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rn},transmissionSamplerSize:{value:new bn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rn},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rn},anisotropyVector:{value:new bn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rn}}]),vertexShader:gn.meshphysical_vert,fragmentShader:gn.meshphysical_frag};var Eh={r:0,b:0,g:0},p2=new An,e0=new rn;e0.set(-1,0,0,0,1,0,0,0,1);function m2(i,t,e,n,s,r){let o=new Ze(0),a=s===!0?0:1,l,c,h=null,p=0,u=null;function f(w){let F=w.isScene===!0?w.background:null;if(F&&F.isTexture){let I=w.backgroundBlurriness>0;F=t.get(F,I)}return F}function d(w){let F=!1,I=f(w);I===null?m(o,a):I&&I.isColor&&(m(I,1),F=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?e.buffers.color.setClear(0,0,0,1,r):H==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,F){let I=f(F);I&&I.isCubeTexture?(c===void 0&&(c=new mn(new ta(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:fo(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(H,O,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=I,c.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(F.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(e0),c.material.toneMapped=Mn.getTransfer(I.colorSpace)!==Cn,(h!==I||p!==I.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=I,p=I.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new mn(new ns(2,2),new is({name:"BackgroundMaterial",uniforms:fo(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,l.material.toneMapped=Mn.getTransfer(I.colorSpace)!==Cn,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||p!==I.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=I,p=I.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,F){w.getRGB(Eh,du(i)),e.buffers.color.setClear(Eh.r,Eh.g,Eh.b,F,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,F=1){o.set(w),a=F,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:d,addToRenderList:x,dispose:g}}function g2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,U,z,y,R){let V=!1,L=p(D,y,z,U);r!==L&&(r=L,c(r.object)),V=f(D,y,z,R),V&&d(D,y,z,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,I(D,U,z,y),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function p(D,U,z,y){let R=y.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let L=D.isInstancedMesh===!0?D.id:0,k=V[L];k===void 0&&(k={},V[L]=k);let E=k[z.id];E===void 0&&(E={},k[z.id]=E);let B=E[R];return B===void 0&&(B=u(l()),E[R]=B),B}function u(D){let U=[],z=[],y=[];for(let R=0;R<e;R++)U[R]=0,z[R]=0,y[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:y,object:D,attributes:{},index:null}}function f(D,U,z,y){let R=r.attributes,V=U.attributes,L=0,k=z.getAttributes();for(let E in k)if(k[E].location>=0){let W=R[E],nt=V[E];if(nt===void 0&&(E==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),E==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),W===void 0||W.attribute!==nt||nt&&W.data!==nt.data)return!0;L++}return r.attributesNum!==L||r.index!==y}function d(D,U,z,y){let R={},V=U.attributes,L=0,k=z.getAttributes();for(let E in k)if(k[E].location>=0){let W=V[E];W===void 0&&(E==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),E==="instanceColor"&&D.instanceColor&&(W=D.instanceColor));let nt={};nt.attribute=W,W&&W.data&&(nt.data=W.data),R[E]=nt,L++}r.attributes=R,r.attributesNum=L,r.index=y}function x(){let D=r.newAttributes;for(let U=0,z=D.length;U<z;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let z=r.newAttributes,y=r.enabledAttributes,R=r.attributeDivisors;z[D]=1,y[D]===0&&(i.enableVertexAttribArray(D),y[D]=1),R[D]!==U&&(i.vertexAttribDivisor(D,U),R[D]=U)}function w(){let D=r.newAttributes,U=r.enabledAttributes;for(let z=0,y=U.length;z<y;z++)U[z]!==D[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function F(D,U,z,y,R,V,L){L===!0?i.vertexAttribIPointer(D,U,z,R,V):i.vertexAttribPointer(D,U,z,y,R,V)}function I(D,U,z,y){x();let R=y.attributes,V=z.getAttributes(),L=U.defaultAttributeValues;for(let k in V){let E=V[k];if(E.location>=0){let B=R[k];if(B===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let W=B.normalized,nt=B.itemSize,gt=t.get(B);if(gt===void 0)continue;let et=gt.buffer,yt=gt.type,vt=gt.bytesPerElement,Ct=yt===i.INT||yt===i.UNSIGNED_INT||B.gpuType===Wl;if(B.isInterleavedBufferAttribute){let Nt=B.data,at=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,Lt=B.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let q=0;q<E.locationSize;q++)g(E.location+q,Nt.meshPerAttribute);D.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let q=0;q<E.locationSize;q++)m(E.location+q);i.bindBuffer(i.ARRAY_BUFFER,et);for(let q=0;q<E.locationSize;q++)F(E.location+q,nt/E.locationSize,yt,W,at*vt,(Lt+nt/E.locationSize*q)*vt,Ct)}else{if(B.isInstancedBufferAttribute){for(let Nt=0;Nt<E.locationSize;Nt++)g(E.location+Nt,B.meshPerAttribute);D.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Nt=0;Nt<E.locationSize;Nt++)m(E.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Nt=0;Nt<E.locationSize;Nt++)F(E.location+Nt,nt/E.locationSize,yt,W,nt*vt,nt/E.locationSize*Nt*vt,Ct)}}else if(L!==void 0){let W=L[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(E.location,W);break;case 3:i.vertexAttrib3fv(E.location,W);break;case 4:i.vertexAttrib4fv(E.location,W);break;default:i.vertexAttrib1fv(E.location,W)}}}}w()}function H(){Q();for(let D in n){let U=n[D];for(let z in U){let y=U[z];for(let R in y){let V=y[R];for(let L in V)h(V[L].object),delete V[L];delete y[R]}}delete n[D]}}function O(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let z in U){let y=U[z];for(let R in y){let V=y[R];for(let L in V)h(V[L].object),delete V[L];delete y[R]}}delete n[D.id]}function S(D){for(let U in n){let z=n[U];for(let y in z){let R=z[y];if(R[D.id]===void 0)continue;let V=R[D.id];for(let L in V)h(V[L].object),delete V[L];delete R[D.id]}}}function A(D){for(let U in n){let z=n[U],y=D.isInstancedMesh===!0?D.id:0,R=z[y];if(R!==void 0){for(let V in R){let L=R[V];for(let k in L)h(L[k].object),delete L[k];delete R[V]}delete z[y],Object.keys(z).length===0&&delete n[U]}}}function Q(){Z(),o=!0,r!==s&&(r=s,c(r.object))}function Z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:Z,dispose:H,releaseStatesOfGeometry:O,releaseStatesOfObject:A,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function x2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Ts&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Wi&&S!==ps&&!A&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=i.getParameter(i.MAX_SAMPLES),O=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:F,maxFragmentUniforms:I,maxSamples:H,samples:O}}function y2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ms,a=new rn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,f){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,F=w*4,I=g.clippingState||null;l.value=I,I=h(d,u,F,f);for(let H=0;H!==F;++H)I[H]=e[H];g.clippingState=I,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,f,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=f+x*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let F=0,I=f;F!==x;++F,I+=4)o.copy(p[F]).applyMatrix4(w,a),o.normal.toArray(m,I),m[I+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var _c=class extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ta(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ti,blending:ao});r.uniforms.tEquirect.value=e;let o=new mn(s,r),a=e.minFilter;return e.minFilter===pr&&(e.minFilter=ki),new na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Dp=256,v2=3,M2=20,n0=256,i0=16,b2=3,S2=new Gt,w2=new Ze,Ch=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new mn(new ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=S2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(w2));let m=new na(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dp,Rp(t))}_fromTexture(t,e){t.mapping===lo||t.mapping===ra?this._setSize(t.image.length===0?Dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Np(t,!1,!1),n=Math.log2(t)-v2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Np(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lo||t.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A2(),this._integrationMaterial=T2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/i0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-b2)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(n0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Np(i,t,e){return new _c(i,{minFilter:pr,generateMipmaps:t,type:As,colorSpace:Ba,depthBuffer:e})}function yc(i,t,e){return new is({name:i,uniforms:t,vertexShader:gn.cube_vert,fragmentShader:e,side:Ti,blending:ao,depthTest:!1,depthWrite:!1})}function A2(){return yc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T2(){return yc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E2(){return yc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Up(){return yc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fp(){return yc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===oa||f===Vl)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new _c(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===oa||f===Vl,x=f===lo||f===ra;if(d||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ch(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return d&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new Ch(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===oa?u.mapping=lo:f===Vl&&(u.mapping=ra),u}function l(u){let f=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&f++;return f===d}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function C2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fa("WebGLRenderer: "+n+" extension not supported."),s}}}function I2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let w=x!==null?x.array.length:m.array.length/3-1,F=m.count>=65535?Ya:qa,I=new F(Math.ceil(w/3)*6,1),H=I.array;if(x!==null){let S=x.array;g=x.version;for(let A=0,Q=0;A<w;A+=3){let Z=S[A+0],D=S[A+1],U=S[A+2];H[Q++]=Z,H[Q++]=D,H[Q++]=D,H[Q++]=U,H[Q++]=U,H[Q++]=Z}}else{g=m.version;for(let S=0,A=0;S<w;S+=3){let Q=S+0,Z=S+1,D=S+2;H[A++]=Q,H[A++]=Z,H[A++]=Z,H[A++]=D,H[A++]=D,H[A++]=Q}}I.version=g;let O=r.get(d);O&&t.remove(O),r.set(d,I)}function u(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function f(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function P2(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function c(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*o,f),e.update(u,n,f))}function h(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:sn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D2(i,t,e){let n=new WeakMap,s=new Wn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let Q=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],F=0;f===!0&&(F=1),d===!0&&(F=2),x===!0&&(F=3);let I=a.attributes.position.count*F,H=1;I>t.maxTextureSize&&(H=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let O=new Float32Array(I*H*4*p),S=new Va(O,I,H,p);S.type=ps,S.needsUpdate=!0;let A=F*4;for(let Z=0;Z<p;Z++){let D=m[Z],U=g[Z],z=w[Z],y=I*H*4*Z;for(let R=0;R<D.count;R++){let V=R*A;f===!0&&(s.fromBufferAttribute(D,R),O[y+V+0]=s.x,O[y+V+1]=s.y,O[y+V+2]=s.z,O[y+V+3]=0),d===!0&&(s.fromBufferAttribute(U,R),O[y+V+4]=s.x,O[y+V+5]=s.y,O[y+V+6]=s.z,O[y+V+7]=0),x===!0&&(s.fromBufferAttribute(z,R),O[y+V+8]=s.x,O[y+V+9]=s.y,O[y+V+10]=s.z,O[y+V+11]=z.itemSize===4?s.w:1)}}u={count:p,texture:S,size:new bn(I,H)},n.set(a,u),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var U2={[Yf]:"LINEAR_TONE_MAPPING",[Zf]:"REINHARD_TONE_MAPPING",[Jf]:"CINEON_TONE_MAPPING",[$f]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Qf]:"NEUTRAL_TONE_MAPPING",[jf]:"CUSTOM_TONE_MAPPING"};function F2(i,t,e,n,s,r){let o=new es(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Xn;h.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ln([0,2,0,0,2,0],2));let p=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new mn(h,p),f=new rc(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,w=null,F=[],I=!1;this.setSize=function(H,O){o.setSize(H,O),a!==null&&a.setSize(H,O),l!==null&&l.setSize(H,O);for(let S=0;S<F.length;S++){let A=F[S];A.setSize&&A.setSize(H,O)}},this.setEffects=function(H){F=H,I=F.length>0&&F[0].isRenderPass===!0;let O=o.width,S=o.height;F.length>0&&a===null&&(a=new es(O,S,{type:As,depthBuffer:!1,stencilBuffer:!1}),l=new es(O,S,{type:As,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&F.some(Q=>Q.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new fr(O,S),r===!0&&(c.format=mr,c.type=ho)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let Q=0;Q<F.length;Q++){let Z=F[Q];Z.setSize&&Z.setSize(O,S),A&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(c)}},this.begin=function(H,O){if(m||H.toneMapping===Ws&&F.length===0)return!1;if(w=O,O!==null){let S=O.width,A=O.height;(o.width!==S||o.height!==A)&&this.setSize(S,A)}return I===!1&&H.setRenderTarget(o),g=H.toneMapping,H.toneMapping=Ws,!0},this.hasRenderPass=function(){return I},this.end=function(H,O){H.toneMapping=g,m=!0;let S=o,A=a;for(let Q=0;Q<F.length;Q++){let Z=F[Q];Z.enabled!==!1&&(Z.render(H,A,S,O),Z.needsSwap!==!1&&(S=A,A=A===a?l:a))}if(d!==H.outputColorSpace||x!==H.toneMapping){d=H.outputColorSpace,x=H.toneMapping,p.defines={},Mn.getTransfer(d)===Cn&&(p.defines.SRGB_TRANSFER="");let Q=U2[x];Q&&(p.defines[Q]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=S.texture,H.setRenderTarget(w),H.render(u,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var s0=new zi,r0=new fr(1,1),o0=new ja(1),a0=new Va,c0=new Ml,l0=new $a,Op=[],Bp=[],kp=new Float32Array(16),zp=new Float32Array(9),Gp=new Float32Array(4);function la(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Op[s];if(r===void 0&&(r=new Float32Array(s),Op[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ui(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function di(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ph(i,t){let e=Bp[t];e===void 0&&(e=new Int32Array(t),Bp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2fv(this.addr,t),di(e,t)}}function k2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ui(e,t))return;i.uniform3fv(this.addr,t),di(e,t)}}function z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4fv(this.addr,t),di(e,t)}}function G2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;Gp.set(n),i.uniformMatrix2fv(this.addr,!1,Gp),di(e,n)}}function V2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;zp.set(n),i.uniformMatrix3fv(this.addr,!1,zp),di(e,n)}}function H2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ui(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(ui(e,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),di(e,n)}}function W2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2iv(this.addr,t),di(e,t)}}function q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;i.uniform3iv(this.addr,t),di(e,t)}}function Y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4iv(this.addr,t),di(e,t)}}function Z2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;i.uniform2uiv(this.addr,t),di(e,t)}}function $2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;i.uniform3uiv(this.addr,t),di(e,t)}}function j2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;i.uniform4uiv(this.addr,t),di(e,t)}}function Lh(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function K2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lh(r0):r=s0,e.setTexture2D(t||r,s)}function Q2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||c0,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lh(o0):r=l0,e.setTextureCube(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||a0,s)}function nx(i){switch(i){case 5126:return O2;case 35664:return B2;case 35665:return k2;case 35666:return z2;case 35674:return G2;case 35675:return V2;case 35676:return H2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return Y2;case 5125:return Z2;case 36294:return J2;case 36295:return $2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(i,t){i.uniform1fv(this.addr,t)}function sx(i,t){let e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function rx(i,t){let e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function ox(i,t){let e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function ax(i,t){let e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){let e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function dx(i,t){i.uniform4iv(this.addr,t)}function px(i,t){i.uniform1uiv(this.addr,t)}function mx(i,t){i.uniform2uiv(this.addr,t)}function gx(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function _x(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lh(r0):o=s0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function yx(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||c0,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lh(o0):o=l0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Mx(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);ui(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||a0,r[o])}function bx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return hx;case 35667:case 35671:return fx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Mx}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}},Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Vp(i,t){i.seq.push(t),i.map[t.id]=t}function Sx(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),o=bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vp(e,c===void 0?new wu(a,i,t):new Au(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Tu(a),Vp(e,p)),e=p}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Sx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wx=37297,Ax=0;function Tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wp=new rn;function Ex(i){Mn._getMatrix(Wp,Mn.workingColorSpace,i);let t=`mat3( ${Wp.elements.map(e=>e.toFixed(4))} )`;switch(Mn.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case Cn:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tx(i.getShaderSource(t),a)}else return r}function Rx(i,t){let e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[Yf]:"Linear",[Zf]:"Reinhard",[Jf]:"Cineon",[$f]:"ACESFilmic",[Kf]:"AgX",[Qf]:"Neutral",[jf]:"Custom"};function Ix(i,t){let e=Cx[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rh=new Gt;function Px(){Mn.getLuminanceCoefficients(Rh);let i=Rh.x.toFixed(4),t=Rh.y.toFixed(4),e=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xc(i){return i!==""}function qp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(Ux,Fx)}function Fx(i,t){let e=gn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var kx={[oo]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function zx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[ra]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vx(e),p=Wx(e),u=Lx(e),f=Dx(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xc).join(`
`),m.length>0&&(m+=`
`)):(x=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),m=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ws?"#define TONE_MAPPING":"",e.toneMapping!==Ws?gn.tonemapping_pars_fragment:"",e.toneMapping!==Ws?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",gn.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xc).join(`
`)),o=Eu(o),o=qp(o,e),o=Yp(o,e),a=Eu(a),a=qp(a,e),a=Yp(a,e),o=Zp(o),a=Zp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+x+o,F=g+m+a,I=Hp(s,s.VERTEX_SHADER,w),H=Hp(s,s.FRAGMENT_SHADER,F);s.attachShader(d,I),s.attachShader(d,H),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function O(Z){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(H)||"",y=D.trim(),R=U.trim(),V=z.trim(),L=!0,k=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,I,H);else{let E=Xp(s,I,"vertex"),B=Xp(s,H,"fragment");sn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+y+`
`+E+`
`+B)}else y!==""?Ke("WebGLProgram: Program Info Log:",y):(R===""||V==="")&&(k=!1);k&&(Z.diagnostics={runnable:L,programLog:y,vertexShader:{log:R,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(I),s.deleteShader(H),S=new ca(s,d),A=Nx(s,d)}let S;this.getUniforms=function(){return S===void 0&&O(this),S};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(d,wx)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=I,this.fragmentShader=H,this}var qx=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Yx(i){return i===Gr||i===uc||i===dc}function Zx(i,t,e,n,s,r){let o=new Ha,a=new Ru,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(S){return l.add(S),S===0?"uv":`uv${S}`}function d(S,A,Q,Z,D,U){let z=Z.fog,y=D.geometry,R=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?Z.environment:null,V=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,L=t.get(S.envMap||R,V),k=u[S.type],E=n.precision;S.precision!==null&&(E=n.getMaxPrecision(S.precision),E!==S.precision&&Ke("WebGLProgram.getParameters:",S.precision,"not supported, using",E,"instead."));let B=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,W=B!==void 0?B.length:0,nt=0;y.morphAttributes.position!==void 0&&(nt=1),y.morphAttributes.normal!==void 0&&(nt=2),y.morphAttributes.color!==void 0&&(nt=3);let gt,et,yt,vt;if(k){let Ie=qs[k];gt=Ie.vertexShader,et=Ie.fragmentShader}else{gt=S.vertexShader,et=S.fragmentShader;let Ie=a.getVertexShaderStage(S),Tn=a.getFragmentShaderStage(S);a.update(S,Ie,Tn),yt=Ie.id,vt=Tn.id}let Ct=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),at=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,q=!!S.map,Y=!!S.matcap,rt=!!L,_t=rt&&L.isPMREMTexture===!0,Vt=!!S.aoMap,Dt=!!S.lightMap,Ot=!!S.bumpMap&&S.wireframe===!1,kt=!!S.normalMap,ht=!!S.displacementMap,bt=!!S.emissiveMap,ee=!!S.metalnessMap,Mt=!!S.roughnessMap,Ut=S.anisotropy>0,$=S.clearcoat>0,ue=S.diffuseRoughness>0,Re=S.dispersion>0,me=S.retroreflectivity>0,ne=S.iridescence>0,Ce=S.sheen>0,ve=S.transmission>0,Ue=Ut&&!!S.anisotropyMap,J=$&&!!S.clearcoatMap,P=$&&!!S.clearcoatNormalMap,Rt=$&&!!S.clearcoatRoughnessMap,re=ue&&!!S.diffuseRoughnessMap,Kt=ne&&!!S.iridescenceMap,Me=ne&&!!S.iridescenceThicknessMap,oe=Ce&&!!S.sheenColorMap,Qt=Ce&&!!S.sheenRoughnessMap,ie=!!S.specularMap,ut=!!S.specularColorMap,K=!!S.specularIntensityMap,At=ve&&!!S.transmissionMap,te=ve&&!!S.thicknessMap,we=!!S.gradientMap,xe=!!S.alphaMap,be=S.alphaTest>0,_e=!!S.alphaHash,hn=!!S.extensions,de=Ws;S.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(de=i.toneMapping);let Xe=_t?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,cn={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:gt,fragmentShader:et,defines:S.defines,customVertexShaderID:yt,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:E,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:at,instancingColor:at&&D.instanceColor!==null,instancingMorph:at&&D.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Mn.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:q,matcap:Y,envMap:rt,envMapMode:rt&&L.mapping,envMapPMREM:_t,envMapMaxLod:_t?Xe.length-1:null,envMapSize:_t?Xe[0].width:null,aoMap:Vt,lightMap:Dt,bumpMap:Ot,normalMap:kt,displacementMap:ht,emissiveMap:bt,normalMapObjectSpace:kt&&S.normalMapType===gp,normalMapTangentSpace:kt&&S.normalMapType===pc,packedNormalMap:kt&&S.normalMapType===pc&&Yx(S.normalMap.format),metalnessMap:ee,roughnessMap:Mt,anisotropy:Ut,anisotropyMap:Ue,clearcoat:$,clearcoatMap:J,clearcoatNormalMap:P,clearcoatRoughnessMap:Rt,diffuseRoughness:ue,diffuseRoughnessMap:re,dispersion:Re,retroreflection:me,iridescence:ne,iridescenceMap:Kt,iridescenceThicknessMap:Me,sheen:Ce,sheenColorMap:oe,sheenRoughnessMap:Qt,specularMap:ie,specularColorMap:ut,specularIntensityMap:K,transmission:ve,transmissionMap:At,thicknessMap:te,gradientMap:we,opaque:S.transparent===!1&&S.blending===sa&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:be,alphaHash:_e,combine:S.combine,mapUv:q&&f(S.map.channel),aoMapUv:Vt&&f(S.aoMap.channel),lightMapUv:Dt&&f(S.lightMap.channel),bumpMapUv:Ot&&f(S.bumpMap.channel),normalMapUv:kt&&f(S.normalMap.channel),displacementMapUv:ht&&f(S.displacementMap.channel),emissiveMapUv:bt&&f(S.emissiveMap.channel),metalnessMapUv:ee&&f(S.metalnessMap.channel),roughnessMapUv:Mt&&f(S.roughnessMap.channel),anisotropyMapUv:Ue&&f(S.anisotropyMap.channel),clearcoatMapUv:J&&f(S.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&f(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(S.diffuseRoughnessMap.channel),iridescenceMapUv:Kt&&f(S.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(S.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&f(S.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&f(S.sheenRoughnessMap.channel),specularMapUv:ie&&f(S.specularMap.channel),specularColorMapUv:ut&&f(S.specularColorMap.channel),specularIntensityMapUv:K&&f(S.specularIntensityMap.channel),transmissionMapUv:At&&f(S.transmissionMap.channel),thicknessMapUv:te&&f(S.thicknessMap.channel),alphaMapUv:xe&&f(S.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(kt||Ut),vertexNormals:!!y.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!y.attributes.uv&&(q||xe),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||y.attributes.normal===void 0&&kt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Nt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:nt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:q&&S.map.isVideoTexture===!0&&Mn.getTransfer(S.map.colorSpace)===Cn,decodeVideoTextureEmissive:bt&&S.emissiveMap.isVideoTexture===!0&&Mn.getTransfer(S.emissiveMap.colorSpace)===Cn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hi,flipSided:S.side===Ti,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:hn&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(hn&&S.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function x(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let Q in S.defines)A.push(Q),A.push(S.defines[Q]);return S.isRawShaderMaterial===!1&&(m(A,S),g(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function m(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapPMREM),S.push(A.envMapMaxLod),S.push(A.envMapSize),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.diffuseRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.numSunLights),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numSunLightShadows),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.numLightProbeGrids),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function g(S,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function w(S){let A=u[S.type],Q;if(A){let Z=qs[A];Q=Ip.clone(Z.uniforms)}else Q=S.uniforms;return Q}function F(S,A){let Q=h.get(A);return Q!==void 0?++Q.usedTimes:(Q=new Xx(i,A,S,s),c.push(Q),h.set(A,Q)),Q}function I(S){if(--S.usedTimes===0){let A=c.indexOf(S);c[A]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function H(S){a.remove(S)}function O(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:w,acquireProgram:F,releaseProgram:I,releaseShaderCache:H,programs:c,dispose:O}}function Jx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,d,x,m,g){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:d,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=d,w.materialVariant=o(u),w.groupOrder=x,w.renderOrder=u.renderOrder,w.z=m,w.group=g),t++,w}function l(u,f,d,x,m,g,w){w.reversedDepth===!0&&(m=-m);let F=a(u,f,d,x,m,g);d.transmission>0?n.push(F):d.transparent===!0?s.push(F):e.push(F)}function c(u,f,d,x,m,g){let w=a(u,f,d,x,m,g);d.transmission>0?n.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||$x),n.length>1&&n.sort(f||$p),s.length>1&&s.sort(f||$p)}function p(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jp,i.set(n,[o])):s>=r.length?(o=new jp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Gt,color:new Ze};break;case"SpotLight":e={position:new Gt,direction:new Gt,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Gt,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Gt,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":e={color:new Ze,position:new Gt,halfWidth:new Gt,halfHeight:new Gt};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t_=0;function e_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n_(i){let t=new Kx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Gt);let s=new Gt,r=new An,o=new An;function a(c){let h=0,p=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,d=0,x=0,m=0,g=0,w=0,F=0,I=0,H=0,O=0,S=0,A=0,Q=0,Z=0;c.sort(e_);for(let U=0,z=c.length;U<z;U++){let y=c[U],R=y.color,V=y.intensity,L=y.distance,k=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Gr?k=y.shadow.map.texture:k=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=R.r*V,p+=R.g*V,u+=R.b*V;else if(y.isLightProbe){for(let E=0;E<9;E++)n.probe[E].addScaledVector(y.sh.coefficients[E],V);Z++}else if(y.isSunLight){let E=t.get(y);if(E.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let B=y.shadow,W=e.get(y);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[d]=W,n.sunShadowMap[d]=k;let nt=B.getViewportCount();for(let gt=0;gt<nt;gt++)n.sunShadowMatrix[x+gt]=B.getMatrix(gt),n.sunShadowCascade[x+gt]=B._cascadeData[gt];x+=nt,d++}n.sun[f]=E,f++}else if(y.isDirectionalLight){let E=t.get(y);if(E.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let B=y.shadow,W=e.get(y);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=y.shadow.matrix,H++}n.directional[m]=E,m++}else if(y.isSpotLight){let E=t.get(y);E.position.setFromMatrixPosition(y.matrixWorld),E.color.copy(R).multiplyScalar(V),E.distance=L,E.coneCos=Math.cos(y.angle),E.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),E.decay=y.decay,n.spot[w]=E;let B=y.shadow;if(y.map&&(n.spotLightMap[A]=y.map,A++,B.updateMatrices(y),y.castShadow&&Q++),n.spotLightMatrix[w]=B.matrix,y.castShadow){let W=e.get(y);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[w]=W,n.spotShadowMap[w]=k,S++}w++}else if(y.isRectAreaLight){let E=t.get(y);E.color.copy(R).multiplyScalar(V),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),n.rectArea[F]=E,F++}else if(y.isPointLight){let E=t.get(y);if(E.color.copy(y.color).multiplyScalar(y.intensity),E.distance=y.distance,E.decay=y.decay,y.castShadow){let B=y.shadow,W=e.get(y);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=y.shadow.matrix,O++}n.point[g]=E,g++}else if(y.isHemisphereLight){let E=t.get(y);E.skyColor.copy(y.color).multiplyScalar(V),E.groundColor.copy(y.groundColor).multiplyScalar(V),n.hemi[I]=E,I++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==w||D.rectAreaLength!==F||D.hemiLength!==I||D.numSunShadows!==d||D.numDirectionalShadows!==H||D.numPointShadows!==O||D.numSpotShadows!==S||D.numSpotMaps!==A||D.numLightProbes!==Z)&&(n.sun.length=f,n.directional.length=m,n.spot.length=w,n.rectArea.length=F,n.point.length=g,n.hemi.length=I,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.directionalShadowMatrix.length=H,n.pointShadow.length=O,n.pointShadowMap.length=O,n.pointShadowMatrix.length=O,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+A-Q,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=Z,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=w,D.rectAreaLength=F,D.hemiLength=I,D.numSunShadows=d,D.numDirectionalShadows=H,D.numPointShadows=O,D.numSpotShadows=S,D.numSpotMaps=A,D.numLightProbes=Z,n.version=t_++)}function l(c,h){let p=0,u=0,f=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let w=0,F=c.length;w<F;w++){let I=c[w];if(I.isSunLight){let H=n.sun[p];H.direction.setFromMatrixPosition(I.matrixWorld),H.direction.transformDirection(g),p++}else if(I.isDirectionalLight){let H=n.directional[u];H.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(g),u++}else if(I.isSpotLight){let H=n.spot[d];H.position.setFromMatrixPosition(I.matrixWorld),H.position.applyMatrix4(g),H.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(g),d++}else if(I.isRectAreaLight){let H=n.rectArea[x];H.position.setFromMatrixPosition(I.matrixWorld),H.position.applyMatrix4(g),o.identity(),r.copy(I.matrixWorld),r.premultiply(g),o.extractRotation(r),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),H.halfWidth.applyMatrix4(o),H.halfHeight.applyMatrix4(o),x++}else if(I.isPointLight){let H=n.point[f];H.position.setFromMatrixPosition(I.matrixWorld),H.position.applyMatrix4(g),f++}else if(I.isHemisphereLight){let H=n.hemi[m];H.direction.setFromMatrixPosition(I.matrixWorld),H.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Kp(i){let t=new n_(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function i_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kp(i),t.set(s,[a])):r>=o.length?(a=new Kp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o_=[new Gt(1,0,0),new Gt(-1,0,0),new Gt(0,1,0),new Gt(0,-1,0),new Gt(0,0,1),new Gt(0,0,-1)],a_=[new Gt(0,-1,0),new Gt(0,-1,0),new Gt(0,0,1),new Gt(0,0,-1),new Gt(0,-1,0),new Gt(0,-1,0)],Qp=new An,gc=new Gt,Su=new Gt;function c_(i,t,e){let n=new Fr,s=new bn,r=new bn,o=new Wn,a=new El,l=new Rl,c={},h=e.maxTextureSize,p={[zr]:Ti,[Ti]:zr,[Hi]:Hi},u=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bn},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new Xn;d.setAttribute("position",new bs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mn(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let g=this.type;this.render=function(O,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||O.length===0)return;this.type===Yd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let Q=i.getRenderTarget(),Z=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ao),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=g!==this.type;z&&S.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(R=>R.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,R=O.length;y<R;y++){let V=O[y],L=V.shadow;if(L===void 0){Ke("WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let k=L.getFrameExtents();s.multiply(k),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,L.mapSize.y=r.y));let E=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=E,L.map===null||z===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ia){if(V.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new es(s.x,s.y,{format:Gr,type:As,minFilter:ki,magFilter:ki,generateMipmaps:!1}),L.map.texture.name=V.name+".shadowMap",L.map.depthTexture=new fr(s.x,s.y,ps),L.map.depthTexture.name=V.name+".shadowMapDepth",L.map.depthTexture.format=hr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_i,L.map.depthTexture.magFilter=_i}else V.isPointLight?(L.map=new _c(s.x),L.map.depthTexture=new ja(s.x,ws)):(L.map=new es(s.x,s.y),L.map.depthTexture=new fr(s.x,s.y,ws)),L.map.depthTexture.name=V.name+".shadowMap",L.map.depthTexture.format=hr,this.type===oo?(L.map.depthTexture.compareFunction=E?cu:au,L.map.depthTexture.minFilter=ki,L.map.depthTexture.magFilter=ki):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_i,L.map.depthTexture.magFilter=_i);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let B=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();V.isPointLight!==!0&&L.updateMatrices(V,A);let W=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:A.layers;for(let nt=0;nt<B;nt++){let gt=L.getCamera(nt);if(V.isPointLight){let et=L.camera,yt=L.matrix,vt=V.distance||et.far;vt!==et.far&&(et.far=vt,et.updateProjectionMatrix()),gc.setFromMatrixPosition(V.matrixWorld),et.position.copy(gc),Su.copy(et.position),Su.add(o_[nt]),et.up.copy(a_[nt]),et.lookAt(Su),et.updateMatrixWorld(),yt.makeTranslation(-gc.x,-gc.y,-gc.z),Qp.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Qp,et.coordinateSystem,et.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(L.map),i.clear());let et=L.getViewport(nt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),U.viewport(o)}n=L.getFrustum(nt),I(S,A,gt,V,W,this.type)}L.isPointLightShadow!==!0&&this.type===ia&&w(L,A),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Q,Z,D)};function w(O,S){let A=t.update(x);u.defines.VSM_SAMPLES!==O.blurSamples&&(u.defines.VSM_SAMPLES=O.blurSamples,f.defines.VSM_SAMPLES=O.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),O.mapPass===null?O.mapPass=new es(s.x,s.y,{format:Gr,type:As}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),u.uniforms.shadow_pass.value=O.map.depthTexture,u.uniforms.resolution.value.set(O.map.width,O.map.height),u.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(S,null,A,u,x,null),f.uniforms.shadow_pass.value=O.mapPass.texture,f.uniforms.resolution.value.set(O.map.width,O.map.height),f.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(S,null,A,f,x,null)}function F(O,S,A,Q){let Z=null,D=A.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(D!==void 0)Z=D;else if(Z=A.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=Z.uuid,z=S.uuid,y=c[U];y===void 0&&(y={},c[U]=y);let R=y[z];R===void 0&&(R=Z.clone(),y[z]=R,S.addEventListener("dispose",H)),Z=R}if(Z.visible=S.visible,Z.wireframe=S.wireframe,Q===ia?Z.side=S.shadowSide!==null?S.shadowSide:S.side:Z.side=S.shadowSide!==null?S.shadowSide:p[S.side],Z.alphaMap=S.alphaMap,Z.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,Z.map=S.map,Z.clipShadows=S.clipShadows,Z.clippingPlanes=S.clippingPlanes,Z.clipIntersection=S.clipIntersection,Z.displacementMap=S.displacementMap,Z.displacementScale=S.displacementScale,Z.displacementBias=S.displacementBias,Z.wireframeLinewidth=S.wireframeLinewidth,Z.linewidth=S.linewidth,A.isPointLight===!0&&Z.isMeshDistanceMaterial===!0){let U=i.properties.get(Z);U.light=A}return Z}function I(O,S,A,Q,Z,D){if(O.visible===!1)return;if(O.layers.test(Z)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&D===ia)&&(!O.frustumCulled||O.intersectsFrustum(n))){O.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,O.matrixWorld);let y=t.update(O),R=O.material;if(Array.isArray(R)){let V=y.groups;for(let L=0,k=V.length;L<k;L++){let E=V[L],B=R[E.materialIndex];if(B&&B.visible){let W=F(O,B,Q,D);O.onBeforeShadow(i,O,S,A,y,W,E),i.renderBufferDirect(A,null,y,W,O,E),O.onAfterShadow(i,O,S,A,y,W,E)}}}else if(R.visible){let V=F(O,R,Q,D);O.onBeforeShadow(i,O,S,A,y,V,null),i.renderBufferDirect(A,null,y,V,O,null),O.onAfterShadow(i,O,S,A,y,V,null)}}let z=O.children;for(let y=0,R=z.length;y<R;y++)I(z[y],S,A,Q,Z,D)}function H(O){O.target.removeEventListener("dispose",H);for(let A in c){let Q=c[A],Z=O.target.uuid;Z in Q&&(Q[Z].dispose(),delete Q[Z])}}}function l_(i,t){function e(){let K=!1,At=new Wn,te=null,we=new Wn(0,0,0,0);return{setMask:function(xe){te!==xe&&!K&&(i.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){K=xe},setClear:function(xe,be,_e,hn,de){de===!0&&(xe*=hn,be*=hn,_e*=hn),At.set(xe,be,_e,hn),we.equals(At)===!1&&(i.clearColor(xe,be,_e,hn),we.copy(At))},reset:function(){K=!1,te=null,we.set(-1,0,0,0)}}}function n(){let K=!1,At=!1,te=null,we=null,xe=null;return{setReversed:function(be){if(At!==be){let _e=t.get("EXT_clip_control");be?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),At=be;let hn=xe;xe=null,this.setClear(hn)}},getReversed:function(){return At},setTest:function(be){be?Nt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(be){te!==be&&!K&&(i.depthMask(be),te=be)},setFunc:function(be){if(At&&(be=Ep[be]),we!==be){switch(be){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Ho:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=be}},setLocked:function(be){K=be},setClear:function(be){xe!==be&&(xe=be,At&&(be=1-be),i.clearDepth(be))},reset:function(){K=!1,te=null,we=null,xe=null,At=!1}}}function s(){let K=!1,At=null,te=null,we=null,xe=null,be=null,_e=null,hn=null,de=null;return{setTest:function(Xe){K||(Xe?Nt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Xe){At!==Xe&&!K&&(i.stencilMask(Xe),At=Xe)},setFunc:function(Xe,cn,Ie){(te!==Xe||we!==cn||xe!==Ie)&&(i.stencilFunc(Xe,cn,Ie),te=Xe,we=cn,xe=Ie)},setOp:function(Xe,cn,Ie){(be!==Xe||_e!==cn||hn!==Ie)&&(i.stencilOp(Xe,cn,Ie),be=Xe,_e=cn,hn=Ie)},setLocked:function(Xe){K=Xe},setClear:function(Xe){de!==Xe&&(i.clearStencil(Xe),de=Xe)},reset:function(){K=!1,At=null,te=null,we=null,xe=null,be=null,_e=null,hn=null,de=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},u={},f=new WeakMap,d=[],x=null,m=!1,g=null,w=null,F=null,I=null,H=null,O=null,S=null,A=new Ze(0,0,0),Q=0,Z=!1,D=null,U=null,z=null,y=null,R=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(E)[1]),L=k>=1):E.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),L=k>=2);let B=null,W={},nt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),et=new Wn().fromArray(nt),yt=new Wn().fromArray(gt);function vt(K,At,te,we){let xe=new Uint8Array(4),be=i.createTexture();i.bindTexture(K,be),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<te;_e++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(At+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return be}let Ct={};Ct[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Nt(i.DEPTH_TEST),o.setFunc(Ho),Ot(!1),kt(Vf),Nt(i.CULL_FACE),Vt(ao);function Nt(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function at(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function Lt(K,At){return u[K]!==At?(i.bindFramebuffer(K,At),u[K]=At,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function q(K,At){let te=d,we=!1;if(K){te=f.get(At),te===void 0&&(te=[],f.set(At,te));let xe=K.textures;if(te.length!==xe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let be=0,_e=xe.length;be<_e;be++)te[be]=i.COLOR_ATTACHMENT0+be;te.length=xe.length,we=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,we=!0);we&&i.drawBuffers(te)}function Y(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let rt={[co]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};rt[jd]=i.MIN,rt[Kd]=i.MAX;let _t={[Qd]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[Xf]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[qf]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(K,At,te,we,xe,be,_e,hn,de,Xe){if(K===ao){m===!0&&(at(i.BLEND),m=!1);return}if(m===!1&&(Nt(i.BLEND),m=!0),K!==Zd){if(K!==g||Xe!==Z){if((w!==co||H!==co)&&(i.blendEquation(i.FUNC_ADD),w=co,H=co),Xe)switch(K){case sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:sn("WebGLState: Invalid blending: ",K);break}else switch(K){case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hf:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",K);break}F=null,I=null,O=null,S=null,A.set(0,0,0),Q=0,g=K,Z=Xe}return}xe=xe||At,be=be||te,_e=_e||we,(At!==w||xe!==H)&&(i.blendEquationSeparate(rt[At],rt[xe]),w=At,H=xe),(te!==F||we!==I||be!==O||_e!==S)&&(i.blendFuncSeparate(_t[te],_t[we],_t[be],_t[_e]),F=te,I=we,O=be,S=_e),(hn.equals(A)===!1||de!==Q)&&(i.blendColor(hn.r,hn.g,hn.b,de),A.copy(hn),Q=de),g=K,Z=!1}function Dt(K,At){K.side===Hi?at(i.CULL_FACE):Nt(i.CULL_FACE);let te=K.side===Ti;At&&(te=!te),Ot(te),K.blending===sa&&K.transparent===!1?Vt(ao):Vt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let we=K.stencilWrite;a.setTest(we),we&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),bt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(K){D!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),D=K)}function kt(K){K!==Xd?(Nt(i.CULL_FACE),K!==U&&(K===Vf?i.cullFace(i.BACK):K===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),U=K}function ht(K){K!==z&&(L&&i.lineWidth(K),z=K)}function bt(K,At,te){K?(Nt(i.POLYGON_OFFSET_FILL),(y!==At||R!==te)&&(y=At,R=te,o.getReversed()&&(At=-At,te=-te),i.polygonOffset(At,te))):at(i.POLYGON_OFFSET_FILL)}function ee(K){K?Nt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function Mt(K){K===void 0&&(K=i.TEXTURE0+V-1),B!==K&&(i.activeTexture(K),B=K)}function Ut(K,At,te){te===void 0&&(B===null?te=i.TEXTURE0+V-1:te=B);let we=W[te];we===void 0&&(we={type:void 0,texture:void 0},W[te]=we),(we.type!==K||we.texture!==At)&&(B!==te&&(i.activeTexture(te),B=te),i.bindTexture(K,At||Ct[K]),we.type=K,we.texture=At)}function $(){let K=W[B];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function me(){try{i.texSubImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function ne(){try{i.texSubImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function Ue(){try{i.texStorage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function J(){try{i.texStorage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function P(){try{i.texImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Rt(){try{i.texImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function re(K){return p[K]!==void 0?p[K]:i.getParameter(K)}function Kt(K,At){p[K]!==At&&(i.pixelStorei(K,At),p[K]=At)}function Me(K){et.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),et.copy(K))}function oe(K){yt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),yt.copy(K))}function Qt(K,At){let te=c.get(At);te===void 0&&(te=new WeakMap,c.set(At,te));let we=te.get(K);we===void 0&&(we=i.getUniformBlockIndex(At,K.name),i.uniformBlockBinding(At,we,we),te.set(K,we))}function ie(K,At,te){let xe=c.get(At).get(K);l[xe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,te),l[xe]=te)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},B=null,W={},u={},l={},f=new WeakMap,d=[],x=null,m=!1,g=null,w=null,F=null,I=null,H=null,O=null,S=null,A=new Ze(0,0,0),Q=0,Z=!1,D=null,U=null,z=null,y=null,R=null,et.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Nt,disable:at,bindFramebuffer:Lt,drawBuffers:q,useProgram:Y,setBlending:Vt,setMaterial:Dt,setFlipSided:Ot,setCullFace:kt,setLineWidth:ht,setPolygonOffset:bt,setScissorTest:ee,activeTexture:Mt,bindTexture:Ut,unbindTexture:$,compressedTexImage2D:ue,compressedTexImage3D:Re,texImage2D:P,texImage3D:Rt,pixelStorei:Kt,getParameter:re,updateUBOMapping:Qt,uniformBlockBinding:ie,texStorage2D:Ue,texStorage3D:J,texSubImage2D:me,texSubImage3D:ne,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ve,scissor:Me,viewport:oe,reset:ut}}function h_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bn,h=new WeakMap,p=new Set,u,f=new WeakMap,d=new Set,x=new FinalizationRegistry(J=>d.delete(J)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(J,P){return m?new OffscreenCanvas(J,P):za("canvas")}function w(J,P,Rt){let re=1,Kt=Ue(J);if((Kt.width>Rt||Kt.height>Rt)&&(re=Rt/Math.max(Kt.width,Kt.height)),re<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let Me=Math.floor(re*Kt.width),oe=Math.floor(re*Kt.height);u===void 0&&(u=g(Me,oe));let Qt=P?g(Me,oe):u;return Qt.width=Me,Qt.height=oe,Qt.getContext("2d").drawImage(J,0,0,Me,oe),Ke("WebGLRenderer: Texture has been resized from ("+Kt.width+"x"+Kt.height+") to ("+Me+"x"+oe+")."),Qt}else return"data"in J&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Kt.width+"x"+Kt.height+")."),J;return J}function F(J){return J.generateMipmaps}function I(J){i.generateMipmap(J)}function H(J){return J.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?i.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function O(J,P,Rt,re,Kt,Me=!1){if(J!==null){if(i[J]!==void 0)return i[J];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let oe;re&&(oe=t.get("EXT_texture_norm16"),oe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Qt=P;if(P===i.RED&&(Rt===i.FLOAT&&(Qt=i.R32F),Rt===i.HALF_FLOAT&&(Qt=i.R16F),Rt===i.UNSIGNED_BYTE&&(Qt=i.R8),Rt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.R16_EXT),Rt===i.SHORT&&oe&&(Qt=oe.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Rt===i.UNSIGNED_BYTE&&(Qt=i.R8UI),Rt===i.UNSIGNED_SHORT&&(Qt=i.R16UI),Rt===i.UNSIGNED_INT&&(Qt=i.R32UI),Rt===i.BYTE&&(Qt=i.R8I),Rt===i.SHORT&&(Qt=i.R16I),Rt===i.INT&&(Qt=i.R32I)),P===i.RG&&(Rt===i.FLOAT&&(Qt=i.RG32F),Rt===i.HALF_FLOAT&&(Qt=i.RG16F),Rt===i.UNSIGNED_BYTE&&(Qt=i.RG8),Rt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RG16_EXT),Rt===i.SHORT&&oe&&(Qt=oe.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Rt===i.UNSIGNED_BYTE&&(Qt=i.RG8UI),Rt===i.UNSIGNED_SHORT&&(Qt=i.RG16UI),Rt===i.UNSIGNED_INT&&(Qt=i.RG32UI),Rt===i.BYTE&&(Qt=i.RG8I),Rt===i.SHORT&&(Qt=i.RG16I),Rt===i.INT&&(Qt=i.RG32I)),P===i.RGB_INTEGER&&(Rt===i.UNSIGNED_BYTE&&(Qt=i.RGB8UI),Rt===i.UNSIGNED_SHORT&&(Qt=i.RGB16UI),Rt===i.UNSIGNED_INT&&(Qt=i.RGB32UI),Rt===i.BYTE&&(Qt=i.RGB8I),Rt===i.SHORT&&(Qt=i.RGB16I),Rt===i.INT&&(Qt=i.RGB32I)),P===i.RGBA_INTEGER&&(Rt===i.UNSIGNED_BYTE&&(Qt=i.RGBA8UI),Rt===i.UNSIGNED_SHORT&&(Qt=i.RGBA16UI),Rt===i.UNSIGNED_INT&&(Qt=i.RGBA32UI),Rt===i.BYTE&&(Qt=i.RGBA8I),Rt===i.SHORT&&(Qt=i.RGBA16I),Rt===i.INT&&(Qt=i.RGBA32I)),P===i.RGB&&(Rt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RGB16_EXT),Rt===i.SHORT&&oe&&(Qt=oe.RGB16_SNORM_EXT),Rt===i.UNSIGNED_INT_5_9_9_9_REV&&(Qt=i.RGB9_E5),Rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Qt=i.R11F_G11F_B10F)),P===i.RGBA){let ie=Me?ka:Mn.getTransfer(Kt);Rt===i.FLOAT&&(Qt=i.RGBA32F),Rt===i.HALF_FLOAT&&(Qt=i.RGBA16F),Rt===i.UNSIGNED_BYTE&&(Qt=ie===Cn?i.SRGB8_ALPHA8:i.RGBA8),Rt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RGBA16_EXT),Rt===i.SHORT&&oe&&(Qt=oe.RGBA16_SNORM_EXT),Rt===i.UNSIGNED_SHORT_4_4_4_4&&(Qt=i.RGBA4),Rt===i.UNSIGNED_SHORT_5_5_5_1&&(Qt=i.RGB5_A1)}return(Qt===i.R16F||Qt===i.R32F||Qt===i.RG16F||Qt===i.RG32F||Qt===i.RGBA16F||Qt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Qt}function S(J,P){let Rt;return J?P===null||P===ws||P===ho?Rt=i.DEPTH24_STENCIL8:P===ps?Rt=i.DEPTH32F_STENCIL8:P===aa&&(Rt=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ws||P===ho?Rt=i.DEPTH_COMPONENT24:P===ps?Rt=i.DEPTH_COMPONENT32F:P===aa&&(Rt=i.DEPTH_COMPONENT16),Rt}function A(J,P){return F(J)===!0||J.isFramebufferTexture&&J.minFilter!==_i&&J.minFilter!==ki?Math.log2(Math.max(P.width,P.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?P.mipmaps.length:1}function Q(J){let P=new WeakRef(J);n.get(J).__ref=P,d.add(P),x.register(J,P,P)}function Z(J){let P=n.get(J).__ref;P!==void 0&&(d.delete(P),x.unregister(P))}function D(J){z(J.target)}function U(J){y(J.target)}function z(J){J.removeEventListener("dispose",D),Z(J),V(J),J.isVideoTexture&&h.delete(J),J.isHTMLTexture&&p.delete(J)}function y(J){J.removeEventListener("dispose",U),Z(J),k(J)}function R(){for(let J of d){let P=J.deref();P!==void 0&&(P.isRenderTarget===!0?y(P):z(P))}d.clear(),p.clear()}function V(J){let P=n.get(J);if(P.__webglInit===void 0)return;let Rt=J.source,re=f.get(Rt);if(re){let Kt=re[P.__cacheKey];Kt.usedTimes--,Kt.usedTimes===0&&L(J),Object.keys(re).length===0&&f.delete(Rt)}n.remove(J)}function L(J){let P=n.get(J);i.deleteTexture(P.__webglTexture);let Rt=J.source,re=f.get(Rt);delete re[P.__cacheKey],o.memory.textures--}function k(J){let P=n.get(J);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Rt=J.depthTexture;if(Rt&&Rt.renderTarget===J&&z(Rt),J.isWebGLCubeRenderTarget)for(let Kt=0;Kt<6;Kt++){if(Array.isArray(P.__webglFramebuffer[Kt]))for(let Me=0;Me<P.__webglFramebuffer[Kt].length;Me++)i.deleteFramebuffer(P.__webglFramebuffer[Kt][Me]);else i.deleteFramebuffer(P.__webglFramebuffer[Kt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Kt])}else{if(Array.isArray(P.__webglFramebuffer))for(let Kt=0;Kt<P.__webglFramebuffer.length;Kt++)i.deleteFramebuffer(P.__webglFramebuffer[Kt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Kt=0;Kt<P.__webglColorRenderbuffer.length;Kt++)P.__webglColorRenderbuffer[Kt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Kt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let re=J.textures;for(let Kt=0,Me=re.length;Kt<Me;Kt++){let oe=n.get(re[Kt]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(re[Kt])}n.remove(J)}let E=0;function B(){E=0}function W(){return E}function nt(J){E=J}function gt(){let J=E;return J>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+s.maxTextures),E+=1,J}function et(J){let P=[];return P.push(J.wrapS),P.push(J.wrapT),P.push(J.wrapR||0),P.push(J.magFilter),P.push(J.minFilter),P.push(J.anisotropy),P.push(J.internalFormat),P.push(J.format),P.push(J.type),P.push(J.generateMipmaps),P.push(J.mipmapsAutoUpdate),P.push(J.premultiplyAlpha),P.push(J.flipY),P.push(J.unpackAlignment),P.push(J.colorSpace),P.join()}function yt(J,P){let Rt=n.get(J);if(J.isVideoTexture&&Ce(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&Rt.__version!==J.version){let re=J.image;if(re===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(Rt,J,P);return}}else J.isExternalTexture&&(Rt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Rt.__webglTexture,i.TEXTURE0+P)}function vt(J,P){let Rt=n.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Rt.__version!==J.version){Dt(Rt,J,P);return}else J.isExternalTexture&&(Rt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Rt.__webglTexture,i.TEXTURE0+P)}function Ct(J,P){let Rt=n.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&Rt.__version!==J.version){Dt(Rt,J,P);return}e.bindTexture(i.TEXTURE_3D,Rt.__webglTexture,i.TEXTURE0+P)}function Nt(J,P){let Rt=n.get(J);if(J.version>0&&Rt.__version!==J.version){Ot(Rt,J,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture,i.TEXTURE0+P)}let at={[Wo]:i.REPEAT,[Os]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},Lt={[_i]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[ki]:i.LINEAR,[Hl]:i.LINEAR_MIPMAP_NEAREST,[pr]:i.LINEAR_MIPMAP_LINEAR},q={[_p]:i.NEVER,[lu]:i.ALWAYS,[yp]:i.LESS,[au]:i.LEQUAL,[vp]:i.EQUAL,[cu]:i.GEQUAL,[Mp]:i.GREATER,[bp]:i.NOTEQUAL};function Y(J,P){if(P.type===ps&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===ki||P.magFilter===Hl||P.magFilter===ac||P.magFilter===pr||P.minFilter===ki||P.minFilter===Hl||P.minFilter===ac||P.minFilter===pr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(J,i.TEXTURE_WRAP_S,at[P.wrapS]),i.texParameteri(J,i.TEXTURE_WRAP_T,at[P.wrapT]),(J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY)&&i.texParameteri(J,i.TEXTURE_WRAP_R,at[P.wrapR]),i.texParameteri(J,i.TEXTURE_MAG_FILTER,Lt[P.magFilter]),i.texParameteri(J,i.TEXTURE_MIN_FILTER,Lt[P.minFilter]),P.compareFunction&&(i.texParameteri(J,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(J,i.TEXTURE_COMPARE_FUNC,q[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===_i||P.minFilter!==ac&&P.minFilter!==pr||P.type===ps&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(J,Rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function rt(J,P){let Rt=!1;J.__webglInit===void 0&&(J.__webglInit=!0,P.addEventListener("dispose",D),Q(P));let re=P.source,Kt=f.get(re);Kt===void 0&&(Kt={},f.set(re,Kt));let Me=et(P);if(Me!==J.__cacheKey){Kt[Me]===void 0&&(Kt[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Rt=!0),Kt[Me].usedTimes++;let oe=Kt[J.__cacheKey];oe!==void 0&&(Kt[J.__cacheKey].usedTimes--,oe.usedTimes===0&&L(P)),J.__cacheKey=Me,J.__webglTexture=Kt[Me].texture}return Rt}function _t(J,P,Rt){return Math.floor(Math.floor(J/Rt)/P)}function Vt(J,P,Rt,re){let Me=J.updateRanges;if(Me.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Rt,re,P.data);else{Me.sort((K,At)=>K.start-At.start);let oe=0;for(let K=1;K<Me.length;K++){let At=Me[oe],te=Me[K],we=At.start+At.count,xe=_t(te.start,P.width,4),be=_t(At.start,P.width,4);te.start<=we+1&&xe===be&&_t(te.start+te.count-1,P.width,4)===xe?At.count=Math.max(At.count,te.start+te.count-At.start):(++oe,Me[oe]=te)}Me.length=oe+1;let Qt=e.getParameter(i.UNPACK_ROW_LENGTH),ie=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let K=0,At=Me.length;K<At;K++){let te=Me[K],we=Math.floor(te.start/4),xe=Math.ceil(te.count/4),be=we%P.width,_e=Math.floor(we/P.width),hn=xe,de=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,be),e.pixelStorei(i.UNPACK_SKIP_ROWS,_e),e.texSubImage2D(i.TEXTURE_2D,0,be,_e,hn,de,Rt,re,P.data)}J.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Qt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Dt(J,P,Rt){let re=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(re=i.TEXTURE_3D);let Kt=rt(J,P),Me=P.source;e.bindTexture(re,J.__webglTexture,i.TEXTURE0+Rt);let oe=n.get(Me);if(Me.version!==oe.__version||Kt===!0){if(e.activeTexture(i.TEXTURE0+Rt),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let de=Mn.getPrimaries(Mn.workingColorSpace),Xe=P.colorSpace===gr?null:Mn.getPrimaries(P.colorSpace),cn=P.colorSpace===gr||de===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,cn)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let ie=w(P.image,!1,s.maxTextureSize);ie=ve(P,ie);let ut=r.convert(P.format,P.colorSpace),K=r.convert(P.type),At=O(P.internalFormat,ut,K,P.normalized,P.colorSpace,P.isVideoTexture);Y(re,P);let te,we=P.mipmaps,xe=P.isVideoTexture!==!0,be=oe.__version===void 0||Kt===!0,_e=Me.dataReady,hn=A(P,ie);if(P.isDepthTexture)At=S(P.format===mr,P.type),be&&(xe?e.texStorage2D(i.TEXTURE_2D,1,At,ie.width,ie.height):e.texImage2D(i.TEXTURE_2D,0,At,ie.width,ie.height,0,ut,K,null));else if(P.isDataTexture)if(we.length>0){xe&&be&&e.texStorage2D(i.TEXTURE_2D,hn,At,we[0].width,we[0].height);for(let de=0,Xe=we.length;de<Xe;de++)te=we[de],xe?_e&&e.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ut,K,te.data):e.texImage2D(i.TEXTURE_2D,de,At,te.width,te.height,0,ut,K,te.data);P.generateMipmaps=!1}else xe?(be&&e.texStorage2D(i.TEXTURE_2D,hn,At,ie.width,ie.height),_e&&Vt(P,ie,ut,K)):e.texImage2D(i.TEXTURE_2D,0,At,ie.width,ie.height,0,ut,K,ie.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){xe&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,hn,At,we[0].width,we[0].height,ie.depth);for(let de=0,Xe=we.length;de<Xe;de++)if(te=we[de],P.format!==Ts)if(ut!==null)if(xe){if(_e)if(P.layerUpdates.size>0){let cn=gu(te.width,te.height,P.format,P.type);for(let Ie of P.layerUpdates){let Tn=te.data.subarray(Ie*cn/te.data.BYTES_PER_ELEMENT,(Ie+1)*cn/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ie,te.width,te.height,1,ut,Tn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,ie.depth,ut,te.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,At,te.width,te.height,ie.depth,0,te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?_e&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,ie.depth,ut,K,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,de,At,te.width,te.height,ie.depth,0,ut,K,te.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{xe&&be&&e.texStorage2D(i.TEXTURE_2D,hn,At,we[0].width,we[0].height);for(let de=0,Xe=we.length;de<Xe;de++)te=we[de],P.format!==Ts?ut!==null?xe?_e&&e.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ut,te.data):e.compressedTexImage2D(i.TEXTURE_2D,de,At,te.width,te.height,0,te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?_e&&e.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ut,K,te.data):e.texImage2D(i.TEXTURE_2D,de,At,te.width,te.height,0,ut,K,te.data)}else if(P.isDataArrayTexture)if(xe){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,hn,At,ie.width,ie.height,ie.depth),_e)if(P.layerUpdates.size>0){let de=gu(ie.width,ie.height,P.format,P.type);for(let Xe of P.layerUpdates){let cn=ie.data.subarray(Xe*de/ie.data.BYTES_PER_ELEMENT,(Xe+1)*de/ie.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ie.width,ie.height,1,ut,K,cn)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ut,K,ie.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,ie.width,ie.height,ie.depth,0,ut,K,ie.data);else if(P.isData3DTexture)xe?(be&&e.texStorage3D(i.TEXTURE_3D,hn,At,ie.width,ie.height,ie.depth),_e&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ut,K,ie.data)):e.texImage3D(i.TEXTURE_3D,0,At,ie.width,ie.height,ie.depth,0,ut,K,ie.data);else if(P.isFramebufferTexture){if(be)if(xe)e.texStorage2D(i.TEXTURE_2D,hn,At,ie.width,ie.height);else{let de=ie.width,Xe=ie.height;for(let cn=0;cn<hn;cn++)e.texImage2D(i.TEXTURE_2D,cn,At,de,Xe,0,ut,K,null),de>>=1,Xe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ie.parentNode!==de){de.appendChild(ie),p.add(P),de.onpaint=Xe=>{let cn=Xe.changedElements;for(let Ie of p)cn.includes(Ie.image)&&(Ie.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let cn=i.RGBA,Ie=i.RGBA,Tn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,cn,Ie,Tn,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&be){let de=Ue(we[0]);e.texStorage2D(i.TEXTURE_2D,hn,At,de.width,de.height)}for(let de=0,Xe=we.length;de<Xe;de++)te=we[de],xe?_e&&e.texSubImage2D(i.TEXTURE_2D,de,0,0,ut,K,te):e.texImage2D(i.TEXTURE_2D,de,At,ut,K,te);P.generateMipmaps=!1}else if(xe){if(be){let de=Ue(ie);e.texStorage2D(i.TEXTURE_2D,hn,At,de.width,de.height)}_e&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,K,ie)}else e.texImage2D(i.TEXTURE_2D,0,At,ut,K,ie);F(P)&&P.mipmapsAutoUpdate===!0&&I(re),oe.__version=Me.version,P.onUpdate&&P.onUpdate(P)}J.__version=P.version}function Ot(J,P,Rt){if(P.image.length!==6)return;let re=rt(J,P),Kt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+Rt);let Me=n.get(Kt);if(Kt.version!==Me.__version||re===!0){e.activeTexture(i.TEXTURE0+Rt);let oe=Mn.getPrimaries(Mn.workingColorSpace),Qt=P.colorSpace===gr?null:Mn.getPrimaries(P.colorSpace),ie=P.colorSpace===gr||oe===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ut=P.isCompressedTexture||P.image[0].isCompressedTexture,K=P.image[0]&&P.image[0].isDataTexture,At=[];for(let Ie=0;Ie<6;Ie++)!ut&&!K?At[Ie]=w(P.image[Ie],!0,s.maxCubemapSize):At[Ie]=K?P.image[Ie].image:P.image[Ie],At[Ie]=ve(P,At[Ie]);let te=At[0],we=r.convert(P.format,P.colorSpace),xe=r.convert(P.type),be=O(P.internalFormat,we,xe,P.normalized,P.colorSpace),_e=P.isVideoTexture!==!0,hn=Me.__version===void 0||re===!0,de=Kt.dataReady,Xe=A(P,te);Y(i.TEXTURE_CUBE_MAP,P);let cn;if(P.isDepthTexture){if(be=S(P.format===mr,P.type),hn)if(_e)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,te.width,te.height);else for(let Ie=0;Ie<6;Ie++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,be,te.width,te.height,0,we,xe,null)}else if(ut){_e&&hn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,te.width,te.height);for(let Ie=0;Ie<6;Ie++){cn=At[Ie].mipmaps;for(let Tn=0;Tn<cn.length;Tn++){let ni=cn[Tn];P.format!==Ts?we!==null?_e?de&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn,0,0,ni.width,ni.height,we,ni.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn,be,ni.width,ni.height,0,ni.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn,0,0,ni.width,ni.height,we,xe,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn,be,ni.width,ni.height,0,we,xe,ni.data)}}}else{if(cn=P.mipmaps,_e&&hn){cn.length>0&&Xe++;let Ie=Ue(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(K){_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,At[Ie].width,At[Ie].height,we,xe,At[Ie].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,be,At[Ie].width,At[Ie].height,0,we,xe,At[Ie].data);for(let Tn=0;Tn<cn.length;Tn++){let Ge=cn[Tn].image[Ie].image;_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn+1,0,0,Ge.width,Ge.height,we,xe,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn+1,be,Ge.width,Ge.height,0,we,xe,Ge.data)}}else{_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,we,xe,At[Ie]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,be,we,xe,At[Ie]);for(let Tn=0;Tn<cn.length;Tn++){let ni=cn[Tn];_e?de&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn+1,0,0,we,xe,ni.image[Ie]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Tn+1,be,we,xe,ni.image[Ie])}}}F(P)&&P.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Me.__version=Kt.version,P.onUpdate&&P.onUpdate(P)}J.__version=P.version}function kt(J,P,Rt,re,Kt,Me){let oe=r.convert(Rt.format,Rt.colorSpace),Qt=r.convert(Rt.type),ie=O(Rt.internalFormat,oe,Qt,Rt.normalized,Rt.colorSpace),ut=n.get(P),K=n.get(Rt);if(K.__renderTarget=P,!ut.__hasExternalTextures){let At=Math.max(1,P.width>>Me),te=Math.max(1,P.height>>Me);Kt===i.TEXTURE_3D||Kt===i.TEXTURE_2D_ARRAY?e.texImage3D(Kt,Me,ie,At,te,P.depth,0,oe,Qt,null):e.texImage2D(Kt,Me,ie,At,te,0,oe,Qt,null)}e.bindFramebuffer(i.FRAMEBUFFER,J),ne(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Kt,K.__webglTexture,0,me(P)):(Kt===i.TEXTURE_2D||Kt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Kt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,Kt,K.__webglTexture,Me),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(J,P,Rt){if(i.bindRenderbuffer(i.RENDERBUFFER,J),P.depthBuffer){let re=P.depthTexture,Kt=re&&re.isDepthTexture?re.type:null,Me=S(P.stencilBuffer,Kt),oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(P),Me,P.width,P.height):Rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(P),Me,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Me,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,J)}else{let re=P.textures;for(let Kt=0;Kt<re.length;Kt++){let Me=re[Kt],oe=r.convert(Me.format,Me.colorSpace),Qt=r.convert(Me.type),ie=O(Me.internalFormat,oe,Qt,Me.normalized,Me.colorSpace);ne(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(P),ie,P.width,P.height):Rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(P),ie,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ie,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(J,P,Rt){let re=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,J),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Kt=n.get(P.depthTexture);Kt.__renderTarget=P;let Me=re?P.depthTexture.image[0]:P.depthTexture.image;(!Kt.__webglTexture||Me.width!==P.width||Me.height!==P.height)&&(Me.width=P.width,Me.height=P.height,P.depthTexture.needsUpdate=!0),re?Nt(P.depthTexture,0):yt(P.depthTexture,0);let oe=Kt.__webglTexture,Qt=me(P),ie=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt:i.TEXTURE_2D,ut=P.depthTexture.format===mr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===hr)ne(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ie,oe,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,ut,ie,oe,0);else if(P.depthTexture.format===mr)ne(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ie,oe,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,ut,ie,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(J){let P=n.get(J),Rt=J.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==J.depthTexture){let re=J.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),re){let Kt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,re.removeEventListener("dispose",Kt)};re.addEventListener("dispose",Kt),P.__depthDisposeCallback=Kt}P.__boundDepthTexture=re}if(J.depthTexture&&!P.__autoAllocateDepthBuffer)if(Rt)for(let re=0;re<6;re++)bt(P.__webglFramebuffer[re],J,re);else J.texture.mipmaps.length>0?bt(P.__webglFramebuffer[0],J,0):bt(P.__webglFramebuffer,J,0);else if(Rt){P.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[re]),P.__webglDepthbuffer[re]===void 0)P.__webglDepthbuffer[re]=i.createRenderbuffer(),ht(P.__webglDepthbuffer[re],J,!1);else{let Kt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,Me)}}else if(J.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ht(P.__webglDepthbuffer,J,!1);else{let Kt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,Me)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(J,P,Rt){let re=n.get(J);P!==void 0&&kt(re.__webglFramebuffer,J,J.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Rt!==void 0&&ee(J)}function Ut(J){let P=J.texture,Rt=n.get(J),re=n.get(P);J.addEventListener("dispose",U),Q(J);let Kt=J.textures,Me=J.isWebGLCubeRenderTarget===!0,oe=Kt.length>1;if(oe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=P.version,o.memory.textures++),Me){Rt.__webglFramebuffer=[];for(let Qt=0;Qt<6;Qt++)if(P.mipmaps.length>0){Rt.__webglFramebuffer[Qt]=[];for(let ie=0;ie<P.mipmaps.length;ie++)Rt.__webglFramebuffer[Qt][ie]=i.createFramebuffer()}else Rt.__webglFramebuffer[Qt]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Rt.__webglFramebuffer=[];for(let Qt=0;Qt<P.mipmaps.length;Qt++)Rt.__webglFramebuffer[Qt]=i.createFramebuffer()}else Rt.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Qt=0,ie=Kt.length;Qt<ie;Qt++){let ut=n.get(Kt[Qt]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(J.samples>0&&ne(J)===!1){Rt.__webglMultisampledFramebuffer=i.createFramebuffer(),Rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);for(let Qt=0;Qt<Kt.length;Qt++){let ie=Kt[Qt];Rt.__webglColorRenderbuffer[Qt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Qt]);let ut=r.convert(ie.format,ie.colorSpace),K=r.convert(ie.type),At=O(ie.internalFormat,ut,K,ie.normalized,ie.colorSpace,J.isXRRenderTarget===!0),te=me(J);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,At,J.width,J.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Qt])}i.bindRenderbuffer(i.RENDERBUFFER,null),J.depthBuffer&&(Rt.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(Rt.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){e.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Y(i.TEXTURE_CUBE_MAP,P);for(let Qt=0;Qt<6;Qt++)if(P.mipmaps.length>0)for(let ie=0;ie<P.mipmaps.length;ie++)kt(Rt.__webglFramebuffer[Qt][ie],J,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,ie);else kt(Rt.__webglFramebuffer[Qt],J,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0);F(P)?I(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(oe){for(let Qt=0,ie=Kt.length;Qt<ie;Qt++){let ut=Kt[Qt],K=n.get(ut),At=i.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(At=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,K.__webglTexture),Y(At,ut),kt(Rt.__webglFramebuffer,J,ut,i.COLOR_ATTACHMENT0+Qt,At,0),F(ut)&&I(At)}e.unbindTexture()}else{let Qt=i.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(Qt=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Qt,re.__webglTexture),Y(Qt,P),P.mipmaps.length>0)for(let ie=0;ie<P.mipmaps.length;ie++)kt(Rt.__webglFramebuffer[ie],J,P,i.COLOR_ATTACHMENT0,Qt,ie);else kt(Rt.__webglFramebuffer,J,P,i.COLOR_ATTACHMENT0,Qt,0);F(P)?I(Qt):P.mipmaps.length>0&&i.texParameteri(Qt,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}J.depthBuffer&&ee(J)}function $(J){let P=J.textures;for(let Rt=0,re=P.length;Rt<re;Rt++){let Kt=P[Rt];if(F(Kt)&&Kt.mipmapsAutoUpdate===!0){let Me=H(J),oe=n.get(Kt).__webglTexture;e.bindTexture(Me,oe),I(Me),e.unbindTexture()}}}let ue=[];function Re(J){if(J.samples>0){if(ne(J)===!1){let P=J.textures,Rt=J.width,re=J.height,Kt=i.COLOR_BUFFER_BIT,Me=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(J),Qt=P.length>1;if(Qt)for(let ut=0;ut<P.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ut=0;ut<P.length;ut++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(Kt|=i.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(Kt|=i.STENCIL_BUFFER_BIT)),Qt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ut]);let K=n.get(P[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,Rt,re,0,0,Rt,re,Kt,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+ut),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&ue.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Qt)for(let ut=0;ut<P.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ut]);let K=n.get(P[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&l){let P=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function me(J){return Math.min(s.maxSamples,J.samples)}function ne(J){let P=n.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ce(J){let P=o.render.frame;h.get(J)!==P&&(h.set(J,P),J.update())}function ve(J,P){let Rt=J.colorSpace,re=J.format,Kt=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||Rt!==Ba&&Rt!==gr&&(Mn.getTransfer(Rt)===Cn?(re!==Ts||Kt!==Wi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",Rt)),P}function Ue(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=B,this.getTextureUnits=W,this.setTextureUnits=nt,this.setTexture2D=yt,this.setTexture2DArray=vt,this.setTexture3D=Ct,this.setTextureCube=Nt,this.rebindTextures=Mt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=ne,this.dispose=R}function f_(i,t){function e(n,s=gr){let r,o=Mn.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===ps)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===Ts)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Gr)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===cc||n===lc||n===hc||n===fc)if(o===Cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Kl||n===Ql||n===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===uc||n===oh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===nh)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sh)return r.COMPRESSED_R11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uc)return r.COMPRESSED_RG11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ah||n===ch||n===lh||n===hh||n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mh||n===bh||n===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mh)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Ah||n===dc||n===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new is({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mn(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Bs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,d=null,x=typeof XRWebGLBinding<"u",m=new Iu,g={},w=e.getContextAttributes(),F=null,I=null,H=[],O=[],S=new bn,A=null,Q=null,Z=new Ii;Z.viewport=new Wn;let D=new Ii;D.viewport=new Wn;let U=[Z,D],z=new kl,y=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=H[et];return yt===void 0&&(yt=new Zo,H[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=H[et];return yt===void 0&&(yt=new Zo,H[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=H[et];return yt===void 0&&(yt=new Zo,H[et]=yt),yt.getHandSpace()};function V(et){let yt=O.indexOf(et.inputSource);if(yt===-1)return;let vt=H[yt];vt!==void 0&&(vt.update(et.inputSource,et.frame,c||o),vt.dispatchEvent({type:et.type,data:et.inputSource}))}function L(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let et=0;et<H.length;et++){let yt=O[et];yt!==null&&(O[et]=null,H[et].disconnect(yt))}y=null,R=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(F),f=null,u=null,p=null,s=null,I=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),Q!==null){let et=Q.camera;et.fov=Q.fov,et.zoom=Q.zoom,et.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ct=null,Nt=null;w.depth&&(Nt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=w.stencil?mr:hr,Ct=w.stencil?ho:ws);let at={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(at),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),I=new es(u.textureWidth,u.textureHeight,{format:Ts,type:Wi,depthTexture:new fr(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),I=new es(f.framebufferWidth,f.framebufferHeight,{format:Ts,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(et){for(let yt=0;yt<et.removed.length;yt++){let vt=et.removed[yt],Ct=O.indexOf(vt);Ct>=0&&(O[Ct]=null,H[Ct].disconnect(vt))}for(let yt=0;yt<et.added.length;yt++){let vt=et.added[yt],Ct=O.indexOf(vt);if(Ct===-1){for(let at=0;at<H.length;at++)if(at>=O.length){O.push(vt),Ct=at;break}else if(O[at]===null){O[at]=vt,Ct=at;break}if(Ct===-1)break}let Nt=H[Ct];Nt&&Nt.connect(vt)}}function E(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let yt=et.near,vt=et.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),z.near=D.near=Z.near=yt,z.far=D.far=Z.far=vt,(y!==z.near||R!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),y=z.near,R=z.far),z.layers.mask=et.layers.mask|6,Z.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let Ct=et.parent,Nt=z.cameras;E(z,Ct);for(let at=0;at<Nt.length;at++)E(Nt[at],Ct);z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Q===null&&et.isPerspectiveCamera&&(Q={camera:et,fov:et.fov,zoom:et.zoom}),B(et,z,Ct)};function B(et,yt,vt){vt===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(vt.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ga*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(et){return g[et]};let W=null;function nt(et,yt){if(h=yt.getViewerPose(c||o),d=yt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(I,f.framebuffer),t.setRenderTarget(I));let Ct=!1;vt.length!==z.cameras.length&&(z.cameras.length=0,Ct=!0);for(let q=0;q<vt.length;q++){let Y=vt[q],rt=null;if(f!==null)rt=f.getViewport(Y);else{let Vt=p.getViewSubImage(u,Y);rt=Vt.viewport,q===0&&(t.setRenderTargetTextures(I,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(I))}let _t=U[q];_t===void 0&&(_t=new Ii,_t.layers.enable(q),_t.viewport=new Wn,U[q]=_t),_t.matrix.fromArray(Y.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Y.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(rt.x,rt.y,rt.width,rt.height),q===0&&(z.matrix.copy(_t.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ct===!0&&z.cameras.push(_t)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let q=p.getDepthInformation(vt[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let q=0;q<vt.length;q++){let Y=vt[q].camera;if(Y){let rt=g[Y];rt||(rt=new Ka,g[Y]=rt);let _t=p.getCameraImage(Y);rt.sourceTexture=_t}}}}for(let vt=0;vt<H.length;vt++){let Ct=O[vt],Nt=H[vt];Ct!==null&&Nt!==void 0&&Nt.update(Ct,yt,c||o)}W&&W(et,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),d=null}let gt=new t0;gt.setAnimationLoop(nt),this.setAnimationLoop=function(et){W=et},this.dispose=function(){}}},p_=new An,h0=new rn;h0.set(-1,0,0,0,1,0,0,0,1);function m_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,du(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,F,I){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,I)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,F):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ti&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ti&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),F=w.envMap,I=w.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(I)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(h0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,F){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=F*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ti&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,t,e,n){let s={},r={};function o(w,F){let I=F.program;n.uniformBlockBinding(w,I,s[w.id])}function a(w,F){let I=s[w.id];I===void 0&&(d(w),I=l(w),s[w.id]=I,w.addEventListener("dispose",m));let H=F.program;n.updateUBOMapping(w,H);let O=t.render.frame;r[w.id]!==O&&(c(w),r[w.id]=O)}function l(w){let F=i.createBuffer(),I=w.__size,H=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,I,H),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function c(w){let F=s[w.id],I=w.uniforms,H=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let O=0,S=I.length;O<S;O++){let A=I[O];if(Array.isArray(A))for(let Q=0,Z=A.length;Q<Z;Q++)h(A[Q],O,Q,H);else h(A,O,0,H)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,F,I,H){if(u(w,F,I,H)===!0){let O=w.__offset,S=w.value;if(Array.isArray(S)){let A=0;for(let Q=0;Q<S.length;Q++){let Z=S[Q],D=x(Z,!0);p(Z,w.__data,A),A+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(S,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,O,w.__data)}}function p(w,F,I){typeof w=="number"||typeof w=="boolean"?F[I]=w:w.isMatrix3?(F[I]=w.elements[0],F[I+1]=w.elements[1],F[I+2]=w.elements[2],F[I+3]=0,F[I+4]=w.elements[3],F[I+5]=w.elements[4],F[I+6]=w.elements[5],F[I+7]=0,F[I+8]=w.elements[6],F[I+9]=w.elements[7],F[I+10]=w.elements[8],F[I+11]=0):ArrayBuffer.isView(w)?F.set(w.subarray(0,F.length-I),I):w.toArray(F,I)}function u(w,F,I,H){let O=w.value,S=F+"_"+I;if(Array.isArray(O)){H[S]===void 0&&(H[S]=[]);let A=H[S],Q=!1;for(let Z=0;Z<O.length;Z++)f(O[Z],A,Z)===!0&&(Q=!0);return Q}return f(O,H,S)}function f(w,F,I){if(F[I]===void 0)return typeof w=="number"||typeof w=="boolean"?F[I]=w:ArrayBuffer.isView(w)?F[I]=w.slice():F[I]=w.clone(),!0;{let H=F[I];if(typeof w=="number"||typeof w=="boolean"){if(H!==w)return F[I]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(H.equals(w)===!1)return H.copy(w),!0}}return!1}function d(w){let F=w.uniforms,I=0,H=16;for(let S=0,A=F.length;S<A;S++){let Q=Array.isArray(F[S])?F[S]:[F[S]];for(let Z=0,D=Q.length;Z<D;Z++){let U=Q[Z],z=Array.isArray(U.value)?U.value:[U.value],y=Array.isArray(F[S])||Array.isArray(U.value),R=I;for(let L=0,k=z.length;L<k;L++){let E=z[L],B=x(E,y),W=I%H,nt=W%B.boundary,gt=W+nt;I+=nt,gt!==0&&H-gt<B.storage&&(I+=H-gt),L===0&&(R=I),I+=B.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((I-R)/Float32Array.BYTES_PER_ELEMENT),U.__offset=R}}let O=I%H;return O>0&&(I+=H-O),w.__size=I,w.__cache={},this}function x(w,F){let I={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(I.boundary=4,I.storage=4):w.isVector2?(I.boundary=8,I.storage=8):w.isVector3||w.isColor?(I.boundary=16,I.storage=12):w.isVector4?(I.boundary=16,I.storage=16):w.isMatrix3?(I.boundary=16,I.storage=48):w.isMatrix4?(I.boundary=16,I.storage=64):w.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(I.boundary=16,I.storage=w.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",w),F===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function m(w){let F=w.target;F.removeEventListener("dispose",m),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xs=null;function __(){return Xs===null&&(Xs=new Za(x_,16,16,Gr,As),Xs.name="DFG_LUT",Xs.minFilter=ki,Xs.magFilter=ki,Xs.wrapS=Os,Xs.wrapT=Os,Xs.generateMipmaps=!1,Xs.needsUpdate=!0),Xs}var Ih=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Wi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=f,m=new Set([$l,Jl,Zl]),g=new Set([Wi,ws,aa,ho,Xl,ql]),w=new Uint32Array(4),F=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},H=null,O=null,S=[],A=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Z=this,D=!1,U=null,z=null,y=null,R=null;this._outputColorSpace=Ai;let V=0,L=0,k=null,E=-1,B=null,W=new Wn,nt=new Wn,gt=null,et=new Ze(0),yt=0,vt=e.width,Ct=e.height,Nt=1,at=null,Lt=null,q=new Wn(0,0,vt,Ct),Y=new Wn(0,0,vt,Ct),rt=!1,_t=new Fr,Vt=new bl,Dt=!1,Ot=!1,kt=new An,ht=new Gt,bt=new Wn,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Ut(){return k===null?Nt:1}let $=n;function ue(G,pt){return e.getContext(G,pt)}let Re,me,ne,Ce,ve,Ue,J,P,Rt,re,Kt,Me,oe,Qt,ie,ut,K,At,te,we,xe,be,_e;try{let G={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xe,!1),e.addEventListener("webglcontextrestored",cn,!1),e.addEventListener("webglcontextcreationerror",Ie,!1),$===null){let pt="webgl2";if($=ue(pt,G),$===null)throw ue(pt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}hn()}catch(G){throw e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",cn,!1),e.removeEventListener("webglcontextcreationerror",Ie,!1),sn("WebGLRenderer: "+G.message),G}function hn(){Re=new C2($),Re.init(),xe=new f_($,Re),me=new _2($,Re,t,xe),ne=new l_($,Re),me.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),z=$.createFramebuffer(),y=$.createFramebuffer(),R=$.createFramebuffer(),Ce=new L2($),ve=new Jx,Ue=new h_($,Re,ne,ve,me,xe,Ce),J=new R2(Z),P=new Nm($),be=new g2($,P),Rt=new I2($,P,Ce,be),re=new N2($,Rt,P,be,Ce),At=new D2($,me,Ue),ie=new y2(ve),Kt=new Zx(Z,J,Re,me,be,ie),Me=new m_(Z,ve),oe=new jx,Qt=new i_(Re),K=new m2(Z,J,ne,re,d,l),ut=new c_(Z,re,me),_e=new g_($,Ce,me,ne),te=new x2($,Re,Ce),we=new P2($,Re,Ce),Ce.programs=Kt.programs,Z.capabilities=me,Z.extensions=Re,Z.properties=ve,Z.renderLists=oe,Z.shadowMap=ut,Z.state=ne,Z.info=Ce}x!==Wi&&(Q=new F2(x,e.width,e.height,a,s,r));let de=new Pu(Z,$);this.xr=de,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let G=Re.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=Re.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(G){G!==void 0&&(Nt=G,this.setSize(vt,Ct,!1))},this.getSize=function(G){return G.set(vt,Ct)},this.setSize=function(G,pt,Zt=!0){if(de.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=G,Ct=pt,e.width=Math.floor(G*Nt),e.height=Math.floor(pt*Nt),Zt===!0&&(e.style.width=G+"px",e.style.height=pt+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,G,pt)},this.getDrawingBufferSize=function(G){return G.set(vt*Nt,Ct*Nt).floor()},this.setDrawingBufferSize=function(G,pt,Zt){vt=G,Ct=pt,Nt=Zt,e.width=Math.floor(G*Zt),e.height=Math.floor(pt*Zt),this.setViewport(0,0,G,pt)},this.setEffects=function(G){if(x===Wi){sn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(G){for(let pt=0;pt<G.length;pt++)if(G[pt].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(G||[])},this.getCurrentViewport=function(G){return G.copy(W)},this.getViewport=function(G){return G.copy(q)},this.setViewport=function(G,pt,Zt,zt){G.isVector4?q.set(G.x,G.y,G.z,G.w):q.set(G,pt,Zt,zt),ne.viewport(W.copy(q).multiplyScalar(Ut()).round())},this.getScissor=function(G){return G.copy(Y)},this.setScissor=function(G,pt,Zt,zt){G.isVector4?Y.set(G.x,G.y,G.z,G.w):Y.set(G,pt,Zt,zt),ne.scissor(nt.copy(Y).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(G){ne.setScissorTest(rt=G)},this.setOpaqueSort=function(G){at=G},this.setTransparentSort=function(G){Lt=G},this.getClearColor=function(G){return G.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(G=!0,pt=!0,Zt=!0){let zt=0;if(G){let Xt=!1;if(k!==null){let Te=k.texture.format;Xt=m.has(Te)}if(Xt){let Te=k.texture.type,Fe=g.has(Te),Ee=K.getClearColor(),Pe=K.getClearAlpha(),ze=Ee.r,nn=Ee.g,fn=Ee.b;Fe?(w[0]=ze,w[1]=nn,w[2]=fn,w[3]=Pe,$.clearBufferuiv($.COLOR,0,w)):(F[0]=ze,F[1]=nn,F[2]=fn,F[3]=Pe,$.clearBufferiv($.COLOR,0,F))}else zt|=$.COLOR_BUFFER_BIT}pt&&(zt|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Zt&&(zt|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),zt!==0&&$.clear(zt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(G){G.setRenderer(this),U=G},this.dispose=function(){e.removeEventListener("webglcontextlost",Xe,!1),e.removeEventListener("webglcontextrestored",cn,!1),e.removeEventListener("webglcontextcreationerror",Ie,!1),K.dispose(),oe.dispose(),Qt.dispose(),Ue.dispose(),ve.dispose(),J.dispose(),re.dispose(),Rt.dispose(),be.dispose(),_e.dispose(),Kt.dispose(),de.dispose(),de.removeEventListener("sessionstart",Qs),de.removeEventListener("sessionend",ga),cs.stop()};function Xe(G){G.preventDefault(),fu("WebGLRenderer: Context Lost."),D=!0}function cn(){fu("WebGLRenderer: Context Restored."),D=!1;let G=Ce.autoReset,pt=ut.enabled,Zt=ut.autoUpdate,zt=ut.needsUpdate,Xt=ut.type;hn(),Ce.autoReset=G,ut.enabled=pt,ut.autoUpdate=Zt,ut.needsUpdate=zt,ut.type=Xt}function Ie(G){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function Tn(G){let pt=G.target;pt.removeEventListener("dispose",Tn),ni(pt)}function ni(G){Ge(G),ve.remove(G)}function Ge(G){let pt=ve.get(G).programs;pt!==void 0&&(pt.forEach(function(Zt){Kt.releaseProgram(Zt)}),G.isShaderMaterial&&Kt.releaseShaderCache(G))}this.renderBufferDirect=function(G,pt,Zt,zt,Xt,Te){pt===null&&(pt=ee);let Fe=Xt.isMesh&&Xt.matrixWorld.determinantAffine()<0,Ee=Ls(G,pt,Zt,zt,Xt);ne.setMaterial(zt,Fe);let Pe=Zt.index,ze=1;if(zt.wireframe===!0){if(Pe=Rt.getWireframeAttribute(Zt),Pe===void 0)return;ze=2}let nn=Zt.drawRange,fn=Zt.attributes.position,Se=nn.start*ze,qe=(nn.start+nn.count)*ze;Te!==null&&(Se=Math.max(Se,Te.start*ze),qe=Math.min(qe,(Te.start+Te.count)*ze)),Pe!==null?(Se=Math.max(Se,0),qe=Math.min(qe,Pe.count)):fn!=null&&(Se=Math.max(Se,0),qe=Math.min(qe,fn.count));let Vn=qe-Se;if(Vn<0||Vn===1/0)return;be.setup(Xt,zt,Ee,Zt,Pe);let Ln,In=te;if(Pe!==null&&(Ln=P.get(Pe),In=we,In.setIndex(Ln)),Xt.isMesh)zt.wireframe===!0?(ne.setLineWidth(zt.wireframeLinewidth*Ut()),In.setMode($.LINES)):In.setMode($.TRIANGLES);else if(Xt.isLine){let ci=zt.linewidth;ci===void 0&&(ci=1),ne.setLineWidth(ci*Ut()),Xt.isLineSegments?In.setMode($.LINES):Xt.isLineLoop?In.setMode($.LINE_LOOP):In.setMode($.LINE_STRIP)}else Xt.isPoints?In.setMode($.POINTS):Xt.isSprite&&In.setMode($.TRIANGLES);if(Xt.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))In.renderMultiDraw(Xt._multiDrawStarts,Xt._multiDrawCounts,Xt._multiDrawCount);else{let ci=Xt._multiDrawStarts,Be=Xt._multiDrawCounts,ii=Xt._multiDrawCount,vn=Pe?P.get(Pe).bytesPerElement:1,Zi=ve.get(zt).currentProgram.getUniforms();for(let fi=0;fi<ii;fi++)Zi.setValue($,"_gl_DrawID",fi),In.render(ci[fi]/vn,Be[fi])}else if(Xt.isInstancedMesh)In.renderInstances(Se,Vn,Xt.count);else if(Zt.isInstancedBufferGeometry){let ci=Zt._maxInstanceCount!==void 0?Zt._maxInstanceCount:1/0,Be=Math.min(Zt.instanceCount,ci);In.renderInstances(Se,Vn,Be)}else In.render(Se,Vn)};function Is(G,pt,Zt,zt){U!==null&&G.isNodeMaterial&&U.setObject(zt,G),Dt===!0&&ie.setState(G,Zt,!1),G.transparent===!0&&G.side===Hi&&G.forceSinglePass===!1?(G.side=Ti,G.needsUpdate=!0,Kn(G,pt,zt),G.side=zr,G.needsUpdate=!0,Kn(G,pt,zt),G.side=Hi):Kn(G,pt,zt)}this.compile=function(G,pt,Zt=null){Zt===null&&(Zt=G),U!==null&&U.renderStart(G,pt,Zt),O=Qt.get(Zt),O.init(pt),A.push(O),Zt.traverseVisible(function(Xt){Xt.isLight&&Xt.layers.test(pt.layers)&&(O.pushLight(Xt),Xt.castShadow&&O.pushShadow(Xt))}),G!==Zt&&G.traverseVisible(function(Xt){Xt.isLight&&Xt.layers.test(pt.layers)&&(O.pushLight(Xt),Xt.castShadow&&O.pushShadow(Xt))}),O.setupLights(),U!==null&&U.updateLights(O.state.lightsArray),Ot=this.localClippingEnabled,Dt=ie.init(this.clippingPlanes,Ot),Dt===!0&&ie.setGlobalState(this.clippingPlanes,pt),U!==null&&ut.render(O.state.shadowsArray,Zt,pt);let zt=new Set;return G.traverse(function(Xt){if(!(Xt.isMesh||Xt.isPoints||Xt.isLine||Xt.isSprite))return;let Te=Xt.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let Ee=Te[Fe];Is(Ee,Zt,pt,Xt),zt.add(Ee)}else Is(Te,Zt,pt,Xt),zt.add(Te)}),O=A.pop(),U!==null&&U.renderEnd(),zt},this.compileAsync=function(G,pt,Zt=null){let zt=this.compile(G,pt,Zt);return new Promise(Xt=>{function Te(){if(zt.forEach(function(Fe){let Pe=ve.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&zt.delete(Fe)}),zt.size===0){Xt(G);return}setTimeout(Te,10)}Re.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ui=null;function Yr(G){Ui&&Ui(G)}function Qs(){cs.stop()}function ga(){cs.start()}let cs=new t0;cs.setAnimationLoop(Yr),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(G){Ui=G,de.setAnimationLoop(G),G===null?cs.stop():cs.start()},de.addEventListener("sessionstart",Qs),de.addEventListener("sessionend",ga),this.render=function(G,pt){if(pt!==void 0&&pt.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(G,pt);let Zt=de.enabled===!0&&de.isPresenting===!0,zt=Q!==null&&(k===null||Zt)&&Q.begin(Z,k);if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(pt),pt=de.getCamera()),G.isScene===!0&&G.onBeforeRender(Z,G,pt,k),O=Qt.get(G,A.length),O.init(pt),O.state.textureUnits=Ue.getTextureUnits(),A.push(O),kt.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),pt.isArrayCamera?Vt.setFromArrayCamera(pt):_t.setFromProjectionMatrix(kt,ds,pt.reversedDepth),Ot=this.localClippingEnabled,Dt=ie.init(this.clippingPlanes,Ot),H=oe.get(G,S.length),H.init(),S.push(H),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=Z.xr.getDepthSensingMesh();Fe!==null&&Ps(Fe,pt,-1/0,Z.sortObjects)}Ps(G,pt,0,Z.sortObjects),H.finish(),U!==null&&U.updateLights(O.state.lightsArray),Z.sortObjects===!0&&H.sort(at,Lt),Mt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Mt&&K.addToRenderList(H,G),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&ie.beginShadows();let Xt=O.state.shadowsArray;if(ut.render(Xt,G,pt),Dt===!0&&ie.endShadows(),(zt&&Q.hasRenderPass())===!1){let Fe=H.opaque,Ee=H.transmissive;if(O.setupLights(),pt.isArrayCamera){let Pe=pt.cameras;if(Ee.length>0)for(let ze=0,nn=Pe.length;ze<nn;ze++){let fn=Pe[ze];Mr(Fe,Ee,G,fn)}Mt&&K.render(G);for(let ze=0,nn=Pe.length;ze<nn;ze++){let fn=Pe[ze];vr(H,G,fn,fn.viewport)}}else Ee.length>0&&Mr(Fe,Ee,G,pt),Mt&&K.render(G),vr(H,G,pt)}k!==null&&L===0&&(Ue.updateMultisampleRenderTarget(k),Ue.updateRenderTargetMipmap(k)),zt&&Q.end(Z),G.isScene===!0&&G.onAfterRender(Z,G,pt),be.resetDefaultState(),E=-1,B=null,A.pop(),A.length>0?(O=A[A.length-1],Ue.setTextureUnits(O.state.textureUnits),Dt===!0&&ie.setGlobalState(Z.clippingPlanes,O.state.camera)):O=null,S.pop(),S.length>0?H=S[S.length-1]:H=null,U!==null&&U.renderEnd()};function Ps(G,pt,Zt,zt){if(G.visible===!1)return;if(G.layers.test(pt.layers)){if(G.isGroup)Zt=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(pt);else if(G.isLight)O.pushLight(G),G.castShadow&&O.pushShadow(G);else if(G.isSprite){let Fe=pt.isArrayCamera?Vt:_t;if(!G.frustumCulled||G.intersectsFrustum(Fe)){zt&&bt.setFromMatrixPosition(G.matrixWorld).applyMatrix4(kt);let Ee=re.update(G),Pe=G.material;Pe.visible&&H.push(G,Ee,Pe,Zt,bt.z,null,pt)}}else if(G.isMesh||G.isLine||G.isPoints){let Fe=pt.isArrayCamera?Vt:_t;if(!G.frustumCulled||G.intersectsFrustum(Fe)){let Ee=re.update(G),Pe=G.material;if(zt&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),bt.copy(G.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),bt.copy(Ee.boundingSphere.center)),bt.applyMatrix4(G.matrixWorld).applyMatrix4(kt)),Array.isArray(Pe)){let ze=Ee.groups;for(let nn=0,fn=ze.length;nn<fn;nn++){let Se=ze[nn],qe=Pe[Se.materialIndex];qe&&qe.visible&&H.push(G,Ee,qe,Zt,bt.z,Se,pt)}}else Pe.visible&&H.push(G,Ee,Pe,Zt,bt.z,null,pt)}}}let Te=G.children;for(let Fe=0,Ee=Te.length;Fe<Ee;Fe++)Ps(Te[Fe],pt,Zt,zt)}function vr(G,pt,Zt,zt){let{opaque:Xt,transmissive:Te,transparent:Fe}=G;O.setupLightsView(Zt),Dt===!0&&ie.setGlobalState(Z.clippingPlanes,Zt),zt&&ne.viewport(W.copy(zt)),Xt.length>0&&Je(Xt,pt,Zt),Te.length>0&&Je(Te,pt,Zt),Fe.length>0&&Je(Fe,pt,Zt),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Mr(G,pt,Zt,zt){if((Zt.isScene===!0?Zt.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[zt.id]===void 0){let Se=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[zt.id]=new es(1,1,{generateMipmaps:!0,type:Se?As:Wi,minFilter:pr,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mn.workingColorSpace})}let Te=O.state.transmissionRenderTarget[zt.id],Fe=zt.viewport||W;Te.setSize(Fe.z*Z.transmissionResolutionScale,Fe.w*Z.transmissionResolutionScale);let Ee=Z.getRenderTarget(),Pe=Z.getActiveCubeFace(),ze=Z.getActiveMipmapLevel();Z.setRenderTarget(Te),Z.getClearColor(et),yt=Z.getClearAlpha(),yt<1&&Z.setClearColor(16777215,.5),Z.clear(),Mt&&K.render(Zt);let nn=Z.toneMapping;Z.toneMapping=Ws;let fn=zt.viewport;if(zt.viewport!==void 0&&(zt.viewport=void 0),O.setupLightsView(zt),Dt===!0&&ie.setGlobalState(Z.clippingPlanes,zt),Je(G,Zt,zt),Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let qe=0,Vn=pt.length;qe<Vn;qe++){let Ln=pt[qe],{object:In,geometry:ci,material:Be,group:ii}=Ln;if(Be.side===Hi&&In.layers.test(zt.layers)){let vn=Be.side;Be.side=Ti,Be.needsUpdate=!0,vo(In,Zt,zt,ci,Be,ii),Be.side=vn,Be.needsUpdate=!0,Se=!0}}Se===!0&&(Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te))}Z.setRenderTarget(Ee,Pe,ze),Z.setClearColor(et,yt),fn!==void 0&&(zt.viewport=fn),Z.toneMapping=nn}function Je(G,pt,Zt){let zt=pt.isScene===!0?pt.overrideMaterial:null;for(let Xt=0,Te=G.length;Xt<Te;Xt++){let Fe=G[Xt],{object:Ee,geometry:Pe,group:ze}=Fe,nn=Fe.material;nn.allowOverride===!0&&zt!==null&&(nn=zt),Ee.layers.test(Zt.layers)&&vo(Ee,pt,Zt,Pe,nn,ze)}}function vo(G,pt,Zt,zt,Xt,Te){U!==null&&Xt.isNodeMaterial&&U.setObject(G,Xt),G.onBeforeRender(Z,pt,Zt,zt,Xt,Te),G.modelViewMatrix.multiplyMatrices(Zt.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),Xt.onBeforeRender(Z,pt,Zt,zt,G,Te),Xt.transparent===!0&&Xt.side===Hi&&Xt.forceSinglePass===!1?(Xt.side=Ti,Xt.needsUpdate=!0,Z.renderBufferDirect(Zt,pt,zt,Xt,G,Te),Xt.side=zr,Xt.needsUpdate=!0,Z.renderBufferDirect(Zt,pt,zt,Xt,G,Te),Xt.side=Hi):Z.renderBufferDirect(Zt,pt,zt,Xt,G,Te),G.onAfterRender(Z,pt,Zt,zt,Xt,Te)}function Ac(G){let pt=0;for(let Zt of G)Zt.texture!==null&&pt++;return pt}function Kn(G,pt,Zt){pt.isScene!==!0&&(pt=ee);let zt=ve.get(G),Xt=O.state.lights,Te=O.state.shadowsArray,Fe=Xt.state.version,Ee=Kt.getParameters(G,Xt.state,Te,pt,Zt,O.state.lightProbeGridArray),Pe=Kt.getProgramCacheKey(Ee),ze=zt.programs;zt.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?pt.environment:null,zt.fog=pt.fog;let nn=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;zt.envMap=J.get(G.envMap||zt.environment,nn),zt.envMapRotation=zt.environment!==null&&G.envMap===null?pt.environmentRotation:G.envMapRotation,ze===void 0&&(G.addEventListener("dispose",Tn),ze=new Map,zt.programs=ze,zt.programVariants=new Map);let fn=ze.get(Pe);if(fn!==void 0){if(zt.currentProgram===fn&&zt.lightsStateVersion===Fe)return xa(G,Ee),fn}else Ee.uniforms=Kt.getUniforms(G),U!==null&&G.isNodeMaterial&&U.build(G,Zt,Ee),G.onBeforeCompile(Ee,Z),fn=Kt.acquireProgram(Ee,Pe),ze.set(Pe,fn),zt.uniforms=Ee.uniforms;let Se=zt.uniforms;return(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(Se.clippingPlanes=ie.uniform),xa(G,Ee),zt.needsLights=Tc(G),zt.lightsStateVersion=Fe,zt.needsLights&&(Se.ambientLightColor.value=Xt.state.ambient,Se.lightProbe.value=Xt.state.probe,Se.sunLights.value=Xt.state.sun,Se.sunLightShadows.value=Xt.state.sunShadow,Se.directionalLights.value=Xt.state.directional,Se.directionalLightShadows.value=Xt.state.directionalShadow,Se.spotLights.value=Xt.state.spot,Se.spotLightShadows.value=Xt.state.spotShadow,Se.rectAreaLights.value=Xt.state.rectArea,Se.ltc_1.value=Xt.state.rectAreaLTC1,Se.ltc_2.value=Xt.state.rectAreaLTC2,Se.pointLights.value=Xt.state.point,Se.pointLightShadows.value=Xt.state.pointShadow,Se.hemisphereLights.value=Xt.state.hemi,Se.sunShadowMatrix.value=Xt.state.sunShadowMatrix,Se.sunShadowCascade.value=Xt.state.sunShadowCascade,Se.directionalShadowMatrix.value=Xt.state.directionalShadowMatrix,Se.spotLightMatrix.value=Xt.state.spotLightMatrix,Se.spotLightMap.value=Xt.state.spotLightMap,Se.pointShadowMatrix.value=Xt.state.pointShadowMatrix),zt.numLightProbeGrids=Ac(O.state.lightProbeGridArray),zt.currentProgram=fn,zt.uniformsList=null,fn}function Ei(G,pt,Zt,zt,Xt){let Te=ve.get(G),Fe=Te.currentProgram.id+","+zt+","+Xt,Ee=Te.programVariants.get(Fe);return Ee===void 0?(Ee=Kn(G,pt,Zt),Te.programVariants.set(Fe,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=zt,Te.toneMapping=Xt),Ee}function en(G){if(G.uniformsList===null){let pt=G.currentProgram.getUniforms();G.uniformsList=ca.seqWithValue(pt.seq,G.uniforms)}return G.uniformsList}function xa(G,pt){let Zt=ve.get(G);Zt.outputColorSpace=pt.outputColorSpace,Zt.batching=pt.batching,Zt.batchingColor=pt.batchingColor,Zt.instancing=pt.instancing,Zt.instancingColor=pt.instancingColor,Zt.instancingMorph=pt.instancingMorph,Zt.skinning=pt.skinning,Zt.morphTargets=pt.morphTargets,Zt.morphNormals=pt.morphNormals,Zt.morphColors=pt.morphColors,Zt.morphTargetsCount=pt.morphTargetsCount,Zt.numClippingPlanes=pt.numClippingPlanes,Zt.numIntersection=pt.numClipIntersection,Zt.vertexAlphas=pt.vertexAlphas,Zt.vertexTangents=pt.vertexTangents,Zt.toneMapping=pt.toneMapping}function Ls(G,pt,Zt,zt,Xt){pt.isScene!==!0&&(pt=ee),Ue.resetTextureUnits();let Te=pt.fog,Fe=zt.isMeshStandardMaterial||zt.isMeshLambertMaterial||zt.isMeshPhongMaterial?pt.environment:null,Ee=k===null?Z.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Mn.workingColorSpace,Pe=zt.isMeshStandardMaterial||zt.isMeshLambertMaterial&&!zt.envMap||zt.isMeshPhongMaterial&&!zt.envMap,ze=J.get(zt.envMap||Fe,Pe),nn=zt.vertexColors===!0&&!!Zt.attributes.color&&Zt.attributes.color.itemSize===4,fn=!!Zt.attributes.tangent&&(!!zt.normalMap||zt.anisotropy>0),Se=!!Zt.morphAttributes.position,qe=!!Zt.morphAttributes.normal,Vn=!!Zt.morphAttributes.color,Ln=Ws;zt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ln=Z.toneMapping);let In=Zt.morphAttributes.position||Zt.morphAttributes.normal||Zt.morphAttributes.color,ci=In!==void 0?In.length:0,Be=ve.get(zt),ii=O.state.lights;if(Dt===!0&&(Ot===!0||G!==B)){let On=G===B&&zt.id===E;ie.setState(zt,G,On)}let vn=!1,Zi=!1;zt.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==ii.state.version||Xt.isBatchedMesh&&Be.batching===!1||!Xt.isBatchedMesh&&Be.batching===!0||Xt.isBatchedMesh&&Be.batchingColor===!0&&Xt._colorsTexture===null||Xt.isBatchedMesh&&Be.batchingColor===!1&&Xt._colorsTexture!==null||Xt.isInstancedMesh&&Be.instancing===!1||!Xt.isInstancedMesh&&Be.instancing===!0||Xt.isSkinnedMesh&&Be.skinning===!1||!Xt.isSkinnedMesh&&Be.skinning===!0||Xt.isInstancedMesh&&Be.instancingColor===!0&&Xt.instanceColor===null||Xt.isInstancedMesh&&Be.instancingColor===!1&&Xt.instanceColor!==null||Xt.isInstancedMesh&&Be.instancingMorph===!0&&Xt.morphTexture===null||Xt.isInstancedMesh&&Be.instancingMorph===!1&&Xt.morphTexture!==null||Be.envMap!==ze||zt.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==nn||Be.vertexTangents!==fn||Be.morphTargets!==Se||Be.morphNormals!==qe||Be.morphColors!==Vn||Be.morphTargetsCount!==ci||Be.numLightProbeGrids!==Ac(O.state.lightProbeGridArray)?vn=!0:(Be.outputColorSpace!==Ee||Be.toneMapping!==Ln)&&(Zi=!0):(vn=!0,Be.__version=zt.version);let fi=Be.currentProgram;(vn===!0||Zi===!0)&&(fi=Zi===!0?Ei(zt,pt,Xt,Ee,Ln):Kn(zt,pt,Xt),U&&zt.isNodeMaterial&&U.onUpdateProgram(zt,fi,Be));let Fi=!1,Gi=!1,Ji=!1,dn=fi.getUniforms(),Hn=Be.uniforms;if(ne.useProgram(fi.program)&&(Fi=!0,Gi=!0,Ji=!0),zt.id!==E&&(E=zt.id,Gi=!0),Fi||B!==G){ne.buffers.depth.getReversed()&&G.reversedDepth!==!0&&(G._reversedDepth=!0,G.updateProjectionMatrix()),dn.setValue($,"projectionMatrix",G.projectionMatrix),dn.setValue($,"viewMatrix",G.matrixWorldInverse);let Un=dn.map.cameraPosition;Un!==void 0&&Un.setValue($,ht.setFromMatrixPosition(G.matrixWorld)),me.logarithmicDepthBuffer&&dn.setValue($,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),(zt.isMeshPhongMaterial||zt.isMeshToonMaterial||zt.isMeshLambertMaterial||zt.isMeshBasicMaterial||zt.isMeshStandardMaterial||zt.isShaderMaterial)&&dn.setValue($,"isOrthographic",G.isOrthographicCamera===!0),B!==G&&(B=G,Gi=!0,Ji=!0)}if(Be.needsLights&&(ii.state.sunShadowMap.length>0&&dn.setValue($,"sunShadowMap",ii.state.sunShadowMap,Ue),ii.state.directionalShadowMap.length>0&&dn.setValue($,"directionalShadowMap",ii.state.directionalShadowMap,Ue),ii.state.spotShadowMap.length>0&&dn.setValue($,"spotShadowMap",ii.state.spotShadowMap,Ue),ii.state.pointShadowMap.length>0&&dn.setValue($,"pointShadowMap",ii.state.pointShadowMap,Ue)),Xt.isSkinnedMesh){dn.setOptional($,Xt,"bindMatrix"),dn.setOptional($,Xt,"bindMatrixInverse");let On=Xt.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),dn.setValue($,"boneTexture",On.boneTexture,Ue))}Xt.isBatchedMesh&&(dn.setOptional($,Xt,"batchingTexture"),dn.setValue($,"batchingTexture",Xt._matricesTexture,Ue),dn.setOptional($,Xt,"batchingIdTexture"),dn.setValue($,"batchingIdTexture",Xt._indirectTexture,Ue),dn.setOptional($,Xt,"batchingColorTexture"),Xt._colorsTexture!==null&&dn.setValue($,"batchingColorTexture",Xt._colorsTexture,Ue));let Mi=Zt.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&At.update(Xt,Zt,fi),(Gi||Be.receiveShadow!==Xt.receiveShadow)&&(Be.receiveShadow=Xt.receiveShadow,dn.setValue($,"receiveShadow",Xt.receiveShadow)),(zt.isMeshStandardMaterial||zt.isMeshLambertMaterial||zt.isMeshPhongMaterial)&&zt.envMap===null&&pt.environment!==null&&(Hn.envMapIntensity.value=pt.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=__()),Gi){if(dn.setValue($,"toneMappingExposure",Z.toneMappingExposure),Be.needsLights&&_a(Hn,Ji),Te&&zt.fog===!0&&Me.refreshFogUniforms(Hn,Te),Me.refreshMaterialUniforms(Hn,zt,Nt,Ct,O.state.transmissionRenderTarget[G.id]),Be.needsLights&&Be.numLightProbeGrids>0){let On=I,Un=0;for(let En of O.state.lightProbeGridArray)En.texture!==null&&(On.textures[Un]=En.texture,On.min[Un]=En.boundingBox.min,On.max[Un]=En.boundingBox.max,On.resolution[Un]=En.resolution,Un++);for(let En in On)On[En].length=Un;Hn.probesSH.value=On.textures,Hn.probesMin.value=On.min,Hn.probesMax.value=On.max,Hn.probesResolution.value=On.resolution}ca.upload($,en(Be),Hn,Ue)}if(zt.isShaderMaterial&&zt.uniformsNeedUpdate===!0&&(ca.upload($,en(Be),Hn,Ue),zt.uniformsNeedUpdate=!1),zt.isSpriteMaterial&&dn.setValue($,"center",Xt.center),dn.setValue($,"modelViewMatrix",Xt.modelViewMatrix),dn.setValue($,"normalMatrix",Xt.normalMatrix),dn.setValue($,"modelMatrix",Xt.matrixWorld),zt.uniformsGroups!==void 0){let On=zt.uniformsGroups;for(let Un=0,En=On.length;Un<En;Un++){let bi=On[Un];_e.update(bi,fi),_e.bind(bi,fi)}}return fi}function _a(G,pt){G.ambientLightColor.needsUpdate=pt,G.lightProbe.needsUpdate=pt,G.sunLights.needsUpdate=pt,G.sunLightShadows.needsUpdate=pt,G.directionalLights.needsUpdate=pt,G.directionalLightShadows.needsUpdate=pt,G.pointLights.needsUpdate=pt,G.pointLightShadows.needsUpdate=pt,G.spotLights.needsUpdate=pt,G.spotLightShadows.needsUpdate=pt,G.rectAreaLights.needsUpdate=pt,G.hemisphereLights.needsUpdate=pt}function Tc(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(G,pt,Zt){let zt=ve.get(G);zt.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,zt.__autoAllocateDepthBuffer===!1&&(zt.__useRenderToTexture=!1),ve.get(G.texture).__webglTexture=pt,ve.get(G.depthTexture).__webglTexture=zt.__autoAllocateDepthBuffer?void 0:Zt,zt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,pt){let Zt=ve.get(G);Zt.__webglFramebuffer=pt,Zt.__useDefaultFramebuffer=pt===void 0},this.setRenderTarget=function(G,pt=0,Zt=0){k=G,V=pt,L=Zt;let zt=null,Xt=!1,Te=!1;if(G){let Ee=ve.get(G);if(Ee.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer($.FRAMEBUFFER,Ee.__webglFramebuffer),W.copy(G.viewport),nt.copy(G.scissor),gt=G.scissorTest,ne.viewport(W),ne.scissor(nt),ne.setScissorTest(gt),E=-1;return}else if(Ee.__webglFramebuffer===void 0)Ue.setupRenderTarget(G);else if(Ee.__hasExternalTextures)Ue.rebindTextures(G,ve.get(G.texture).__webglTexture,ve.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let nn=G.depthTexture;if(Ee.__boundDepthTexture!==nn){if(nn!==null&&ve.has(nn)&&(G.width!==nn.image.width||G.height!==nn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(G)}}let Pe=G.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Te=!0);let ze=ve.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Array.isArray(ze[pt])?zt=ze[pt][Zt]:zt=ze[pt],Xt=!0):G.samples>0&&Ue.useMultisampledRTT(G)===!1?zt=ve.get(G).__webglMultisampledFramebuffer:Array.isArray(ze)?zt=ze[Zt]:zt=ze,W.copy(G.viewport),nt.copy(G.scissor),gt=G.scissorTest}else W.copy(q).multiplyScalar(Nt).floor(),nt.copy(Y).multiplyScalar(Nt).floor(),gt=rt;if(Zt!==0&&(zt=z),ne.bindFramebuffer($.FRAMEBUFFER,zt)&&ne.drawBuffers(G,zt),ne.viewport(W),ne.scissor(nt),ne.setScissorTest(gt),Xt){let Ee=ve.get(G.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ee.__webglTexture,Zt)}else if(Te){let Ee=pt;for(let Pe=0;Pe<G.textures.length;Pe++){let ze=ve.get(G.textures[Pe]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,Zt,Ee)}}else if(G!==null&&Zt!==0){let Ee=ve.get(G.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ee.__webglTexture,Zt)}E=-1};function gi(G){let pt=ve.get(G);return(pt.__readFormat!==G.format||pt.__readType!==G.type)&&(pt.__readFormat=G.format,pt.__readType=G.type,pt.__formatReadable=me.textureFormatReadable(G.format),pt.__typeReadable=me.textureTypeReadable(G.type)),pt}this.readRenderTargetPixels=function(G,pt,Zt,zt,Xt,Te,Fe,Ee=0){if(!(G&&G.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ve.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ne.bindFramebuffer($.FRAMEBUFFER,Pe);try{let ze=G.textures[Ee],nn=ze.format,fn=ze.type;G.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ee);let Se=gi(ze);if(Se.__formatReadable===!1){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pt>=0&&pt<=G.width-zt&&Zt>=0&&Zt<=G.height-Xt&&$.readPixels(pt,Zt,zt,Xt,xe.convert(nn),xe.convert(fn),Te)}finally{let ze=k!==null?ve.get(k).__webglFramebuffer:null;ne.bindFramebuffer($.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(G,pt,Zt,zt,Xt,Te,Fe,Ee=0){if(!(G&&G.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ve.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(pt>=0&&pt<=G.width-zt&&Zt>=0&&Zt<=G.height-Xt){ne.bindFramebuffer($.FRAMEBUFFER,Pe);let ze=G.textures[Ee],nn=ze.format,fn=ze.type;G.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ee);let Se=gi(ze);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,qe),$.bufferData($.PIXEL_PACK_BUFFER,Te.byteLength,$.STREAM_READ),$.readPixels(pt,Zt,zt,Xt,xe.convert(nn),xe.convert(fn),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Vn=k!==null?ve.get(k).__webglFramebuffer:null;ne.bindFramebuffer($.FRAMEBUFFER,Vn);let Ln=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Tp($,Ln,4),$.bindBuffer($.PIXEL_PACK_BUFFER,qe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Te),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(qe),$.deleteSync(Ln),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(G,pt=null,Zt=0){let zt=Math.pow(2,-Zt),Xt=Math.floor(G.image.width*zt),Te=Math.floor(G.image.height*zt),Fe=pt!==null?pt.x:0,Ee=pt!==null?pt.y:0;Ue.setTexture2D(G,0),$.copyTexSubImage2D($.TEXTURE_2D,Zt,0,0,Fe,Ee,Xt,Te),ne.unbindTexture()},this.copyTextureToTexture=function(G,pt,Zt=null,zt=null,Xt=0,Te=0){let Fe,Ee,Pe,ze,nn,fn,Se,qe,Vn,Ln=G.isCompressedTexture?G.mipmaps[Te]:G.image;if(Zt!==null)Fe=Zt.max.x-Zt.min.x,Ee=Zt.max.y-Zt.min.y,Pe=Zt.isBox3?Zt.max.z-Zt.min.z:1,ze=Zt.min.x,nn=Zt.min.y,fn=Zt.isBox3?Zt.min.z:0;else{let dn=Math.pow(2,-Xt);Fe=Math.floor(Ln.width*dn),Ee=Math.floor(Ln.height*dn),G.isDataArrayTexture?Pe=Ln.depth:G.isData3DTexture?Pe=Math.floor(Ln.depth*dn):Pe=1,ze=0,nn=0,fn=0}zt!==null?(Se=zt.x,qe=zt.y,Vn=zt.z):(Se=0,qe=0,Vn=0);let In=xe.convert(pt.format),ci=xe.convert(pt.type),Be;pt.isData3DTexture?(Ue.setTexture3D(pt,0),Be=$.TEXTURE_3D):pt.isDataArrayTexture||pt.isCompressedArrayTexture?(Ue.setTexture2DArray(pt,0),Be=$.TEXTURE_2D_ARRAY):(Ue.setTexture2D(pt,0),Be=$.TEXTURE_2D),ne.activeTexture($.TEXTURE0),ne.pixelStorei($.UNPACK_FLIP_Y_WEBGL,pt.flipY),ne.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),ne.pixelStorei($.UNPACK_ALIGNMENT,pt.unpackAlignment);let ii=ne.getParameter($.UNPACK_ROW_LENGTH),vn=ne.getParameter($.UNPACK_IMAGE_HEIGHT),Zi=ne.getParameter($.UNPACK_SKIP_PIXELS),fi=ne.getParameter($.UNPACK_SKIP_ROWS),Fi=ne.getParameter($.UNPACK_SKIP_IMAGES);ne.pixelStorei($.UNPACK_ROW_LENGTH,Ln.width),ne.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ln.height),ne.pixelStorei($.UNPACK_SKIP_PIXELS,ze),ne.pixelStorei($.UNPACK_SKIP_ROWS,nn),ne.pixelStorei($.UNPACK_SKIP_IMAGES,fn);let Gi=G.isDataArrayTexture||G.isData3DTexture,Ji=pt.isDataArrayTexture||pt.isData3DTexture;if(G.isDepthTexture){let dn=ve.get(G),Hn=ve.get(pt),Mi=ve.get(dn.__renderTarget),On=ve.get(Hn.__renderTarget);ne.bindFramebuffer($.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Un=0;Un<Pe;Un++)Gi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ve.get(G).__webglTexture,Xt,fn+Un),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ve.get(pt).__webglTexture,Te,Vn+Un)),$.blitFramebuffer(ze,nn,ze+Fe,nn+Ee,Se,qe,Se+Fe,qe+Ee,$.DEPTH_BUFFER_BIT,$.NEAREST);ne.bindFramebuffer($.READ_FRAMEBUFFER,null),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(Xt!==0||G.isRenderTargetTexture||ve.has(G)){let dn=ve.get(G),Hn=ve.get(pt);ne.bindFramebuffer($.READ_FRAMEBUFFER,y),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,R);for(let Mi=0;Mi<Pe;Mi++)Gi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dn.__webglTexture,Xt,fn+Mi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dn.__webglTexture,Xt),Ji?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Hn.__webglTexture,Te,Vn+Mi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Hn.__webglTexture,Te),Xt!==0?$.blitFramebuffer(ze,nn,ze+Fe,nn+Ee,Se,qe,Se+Fe,qe+Ee,$.COLOR_BUFFER_BIT,$.NEAREST):Ji?$.copyTexSubImage3D(Be,Te,Se,qe,Vn+Mi,ze,nn,Fe,Ee):$.copyTexSubImage2D(Be,Te,Se,qe,ze,nn,Fe,Ee);ne.bindFramebuffer($.READ_FRAMEBUFFER,null),ne.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ji?G.isDataTexture||G.isData3DTexture?$.texSubImage3D(Be,Te,Se,qe,Vn,Fe,Ee,Pe,In,ci,Ln.data):pt.isCompressedArrayTexture?$.compressedTexSubImage3D(Be,Te,Se,qe,Vn,Fe,Ee,Pe,In,Ln.data):$.texSubImage3D(Be,Te,Se,qe,Vn,Fe,Ee,Pe,In,ci,Ln):G.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Te,Se,qe,Fe,Ee,In,ci,Ln.data):G.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Te,Se,qe,Ln.width,Ln.height,In,Ln.data):$.texSubImage2D($.TEXTURE_2D,Te,Se,qe,Fe,Ee,In,ci,Ln);ne.pixelStorei($.UNPACK_ROW_LENGTH,ii),ne.pixelStorei($.UNPACK_IMAGE_HEIGHT,vn),ne.pixelStorei($.UNPACK_SKIP_PIXELS,Zi),ne.pixelStorei($.UNPACK_SKIP_ROWS,fi),ne.pixelStorei($.UNPACK_SKIP_IMAGES,Fi),Te===0&&pt.generateMipmaps===!0&&pt.mipmapsAutoUpdate===!0&&$.generateMipmap(Be),ne.unbindTexture()},this.initRenderTarget=function(G){ve.get(G).__webglFramebuffer===void 0&&Ue.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?Ue.setTextureCube(G,0):G.isData3DTexture?Ue.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?Ue.setTexture2DArray(G,0):Ue.setTexture2D(G,0),ne.unbindTexture()},this.resetState=function(){V=0,L=0,k=null,ne.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Mn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Mn._getUnpackColorSpace()}};var je=(i,t=0,e=1)=>i<t?t:i>e?e:i,Bt=(i,t,e)=>i+(t-i)*e,xn=(i,t,e)=>{let n=je((e-i)/(t-i));return n*n*(3-2*n)},$e=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},zh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},yr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Bt(Bt($e(e,n),$e(e+1,n),o),Bt($e(e,n+1),$e(e+1,n+1),o),a)},uo=(i,t)=>yr(i,t)*.6+yr(i*2.3+7,t*2.3+3)*.28+yr(i*5.1,t*5.1+9)*.12,po=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),da=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),mo=(i,t)=>{let e=r=>Math.hypot(1,da(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},f0=new Map,M=i=>{let t=f0.get(i);if(!t){let e=new Ze(i);t=[e.r,e.g,e.b],f0.set(i,t)}return t},ot=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ei=(i,t,e)=>[Bt(i[0],t[0],e),Bt(i[1],t[1],e),Bt(i[2],t[2],e)],ce=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],ct={x:0,y:0,z:0,rx:1,rz:0},De=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],p=n[2]-t[2],u=a*p-l*h,f=l*c-o*p,d=o*h-a*c,x=Math.hypot(u,f,d)||1;r=[u/x,f/x,d/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,l,c){let h=[t,e,n,t,n,s],p=[r,o,a,r,a,l];for(let u=0;u<6;u++)this.p.push(...h[u]),this.n.push(...p[u]),this.c.push(...c)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,l,c){let h=(F,I,H)=>ce(t,F,I,H),p=h(e,s,a),u=h(n,s,a),f=h(n,r,a),d=h(e,r,a),x=h(e,s,o),m=h(n,s,o),g=h(n,r,o),w=h(e,r,o);this.quad(p,u,f,d,l),this.quad(m,x,w,g,l),this.quad(u,m,g,f,l),this.quad(x,p,d,w,l),this.quad(d,f,g,w,c||l)}gable(t,e,n,s,r,o,a,l,c){let h=(w,F,I)=>ce(t,w,F,I),p=(e+n)/2,u=h(e,s,a),f=h(n,s,a),d=h(p,s+r,a),x=h(e,s,o),m=h(n,s,o),g=h(p,s+r,o);this.quad(f,m,g,d,l),this.quad(x,u,d,g,l),this.tri(u,f,d,c),this.tri(m,x,g,c)}geo(){let t=new Xn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("color",new ln(this.c,3)),t}get empty(){return!this.p.length}},os={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},y_={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},v_=(i,t)=>({...os[i],ex:[],...t}),ai=(i,t,...e)=>{for(let n of e)os[n]=v_(i,t)};ai("city",{},"wcity","mumbai");ai("coast",{hs:1.2},"ocean","subsea");os.ocean.oc=1;ai("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");ai("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");ai("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");ai("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");ai("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");ai("desert",{ex:[["camel",1.4]]},"jodhpur");ai("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");ai("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");ai("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");ai("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");ai("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");ai("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");ai("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");ai("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");ai("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");ai("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");ai("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");ai("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");ai("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in os)for(let t of["vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])os[i][t]=os[i][t]||0;var M_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],Bn=120,qn=8,Js=23,as=3.5,bc=6.4,pi=null,yo=.7,Lu=1.6,yi=.5,wc=i=>i<.1?Bt(1.4,Lu,i/.1):i<.76?Lu:Lu*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),u0=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=je((r-i[o][0])/e[o]),l=a*a,c=l*a;return i[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+i[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},Ys=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Vr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],b_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Vr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Vr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Ys},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Vr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Vr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Ys},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Vr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Vr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Ys},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Ys},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Ys},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Ys},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Ys},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Vr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Vr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Ys},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Ys},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Ys}};function S_(i,t,e){let n=b_[i];if(Js=t?25:23,as=e?4.2:3.5,bc=n?n.L:6.4,pi=null,!n)return;let s=u0(n.top),r=u0(n.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};pi={top:s,wid:r,ls:je(bc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(bc<4.5?.78:.7))]}}var Li=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=pi?Math.sin(t*Math.PI/2):0,o=as*(pi?pi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*wc(e)*(pi?pi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),yi+a+e*(o-a)]};function Wh(i){let t=i.g.map(([n,s])=>[n,M(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,M(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ei(r[1],o[1],o[0]>r[0]?je((n-r[0])/(o[0]-r[0])):0)}}function Dh(i,t){let e=[0,.05,.1,Bu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function Nn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,u=Math.sin(h),f=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=n+u*r,g=s+f*r,w=n+d*r,F=s+x*r;i.squad([t,m,g],[e,m,g],[e,w,F],[t,w,F],[0,u,f],[0,u,f],[0,d,x],[0,d,x],a),l&&(i.tri([e,n,s],[e,w,F],[e,m,g],l),i.tri([t,n,s],[t,m,g],[t,w,F],l))}}function Gn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,u=Math.sin(h),f=Math.cos(h),d=Math.sin(p),x=Math.cos(p),m=t+f*r,g=e+u*r,w=t+x*r,F=e+d*r;i.squad([m,n,g],[m,s,g],[w,s,F],[w,n,F],[f,0,u],[f,0,u],[x,0,d],[x,0,d],a),i.tri([t,s,e],[w,s,F],[m,s,g],l)}}function js(i,t,e,n,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];i.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var Ks=.46,Rs=1.3,Bu=.16;function w_(i){let t=new De,e=M("#a9b1bb"),n=M("#5d6672"),s=M("#14181d"),r=M("#8b949f");if(Nn(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])Nn(t,o,o+.12,0,0,.3,i,r,M("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Nn(t,...a(.765,.8),0,0,Ks+.032,i,e),Nn(t,...a(.8,.93),0,0,Ks,i,e,e),Nn(t,...a(.93,.938),0,0,Ks*.83,i,n);for(let l=0;l<6;l++){let c=l/6*6.2832;Nn(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,i>20?8:5,s)}Nn(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function A_(i){let t=new De,e=M("#4b5461"),n=M("#7a8491"),s=M("#1b2026"),r=M("#c9962e"),o=i?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,u,f)=>js(t,...l(h,p),u,f);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=u=>u.map(f=>[f[0]*h,f[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[Rs,.53],[Rs,.4]]),n),Nn(t,...l(.99,1.17),Ks,h*Rs,.145,o,e,n),Nn(t,...l(1.17,1.2),Ks,h*Rs,.085,o,n,s);for(let u=0;u<(i?4:2);u++)Gn(t,a*1.1,h*Rs,.6+u*.05,.63+u*.05,.095,o,u%2?n:r);t.box(ct,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(ct,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Gn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Nn(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(ct,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(ct,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(ct,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(ct,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(ct,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function d0(i,t,e){let n=new De,s=new De,r=new De,o=new De,a=new De,l=new De,c=new De,h=new De,p=[],u=[],f=Wh(i),d=-Js/2,x=Js/2,m=t?d+bc:d,g=Dh(i,!1),w=.2,F=M("#b9bfc8"),I=M("#12181f"),H=M("#0b1016"),O=M("#59616b"),S=Y=>Y>.93&&!i.rf?ei(f(1-Y),F,.55):f(1-Y),A=g.reduce((Y,rt)=>Math.abs(rt-Bu)<Math.abs(Y-Bu)?rt:Y,9),Q=yi+A*as,Z=[t?m+2.45:d+4,x-4],D=Z.map(Y=>[Y-2.02,Y+2.02]),U=Y=>m-bc*Math.sin(Y*Math.PI/2),z=Y=>[...Y,...Y.slice(0,-1).reverse().map(rt=>2-rt)],y=(Y,rt)=>{let _t=Li(je(Y-.004,0,2),rt),Vt=Li(je(Y+.004,0,2),rt),Dt=Vt[1]-_t[1],Ot=_t[0]-Vt[0],kt=0,ht=Math.hypot(Dt,Ot)||1;if(Dt/=ht,Ot/=ht,rt>0){let ee=Math.min(1,rt+.02),Mt=Math.max(0,rt-.02),Ut=Li(Y,ee),$=Li(Y,Mt),ue=U(ee)-U(Mt)||-.01;kt=-(Dt*(Ut[0]-$[0])+Ot*(Ut[1]-$[1]))/ue}let bt=Math.hypot(Dt,Ot,kt)||1;return[Dt/bt,Ot/bt,kt/bt]};{let Y=z(g),rt=t?m:d+w,_t=x-w;for(let Ot=0;Ot<Y.length-1;Ot++){let kt=Li(Y[Ot],0),ht=Li(Y[Ot+1],0),bt=(Y[Ot]+Y[Ot+1])/2,ee=bt<=1?bt:2-bt,Mt=y(Y[Ot],0),Ut=y(Y[Ot+1],0);for(let[$,ue]of ee<A?[[rt,D[0][0]],[D[0][1],D[1][0]],[D[1][1],_t]]:[[rt,_t]])ue>$&&n.squad([kt[0],kt[1],$],[ht[0],ht[1],$],[ht[0],ht[1],ue],[kt[0],kt[1],ue],Mt,Ut,Ut,Mt,S(ee))}let Vt=(Ot,kt,ht,bt,ee)=>{let Mt=e?5:3,Ut=me=>{let ne=me/Mt*Math.PI/2,Ce=1-Math.cos(ne),ve=Math.sin(ne);return $.map(Ue=>{let J=Li(Ue,ht),P=y(Ue,ht),Rt=Math.hypot(P[0],P[1])||1,re=P[0]/Rt,Kt=P[1]/Rt;return{p:[J[0]-re*bt*Ce,Math.max(yi,J[1]-Kt*bt*Ce),Ot+kt*bt*ve],n:[re*Math.cos(ne),Kt*Math.cos(ne),kt*ve]}})},$=ht?z(Dh(i,!0)):Y,ue=Ut(0);for(let me=1;me<=Mt;me++){let ne=Ut(me);for(let Ce=0;Ce<$.length-1;Ce++){let ve=($[Ce]+$[Ce+1])/2,Ue=ee(ve<=1?ve:2-ve),J=ue[Ce],P=ue[Ce+1],Rt=ne[Ce+1],re=ne[Ce];kt>0?n.squad(J.p,P.p,Rt.p,re.p,J.n,P.n,Rt.n,re.n,Ue):n.squad(re.p,Rt.p,P.p,J.p,re.n,Rt.n,P.n,J.n,Ue)}ue=ne}let Re=$.length-1;for(let me=0;me<Re/2;me++){let ne=ue[me].p,Ce=ue[me+1].p,ve=ue[Re-me-1].p,Ue=ue[Re-me].p,J=($[me]+$[me+1])/2,P=ee(J);kt>0?n.quad(Ue,ne,Ce,ve,P,[0,0,1]):n.quad(ne,Ue,ve,Ce,P,[0,0,-1])}},Dt=Ot=>ot(S(Ot),.8);if(Vt(x-w,1,0,w,Dt),!t)Vt(d+w,-1,0,w,Dt);else{let Ot=z(Dh(i,e)),kt=Ot.length-1,ht=Ot.map(bt=>{let ee=Li(bt,1);return{p:[ee[0],ee[1],U(1)],n:y(bt,1)}});for(let bt=0;bt<kt/2;bt++){let ee=ht[bt],Mt=ht[bt+1],Ut=ht[kt-bt-1],$=ht[kt-bt];n.squad(ee.p,$.p,Ut.p,Mt.p,ee.n,$.n,Ut.n,Mt.n,f(1-(Ot[bt]+Ot[bt+1])/2))}}}let R=(Y,rt,_t,Vt,Dt)=>n.quad([-Y,rt,_t],[Y,rt,_t],[Y,rt,Vt],[-Y,rt,Vt],Dt,[0,-1,0]);for(let[Y,rt]of D)R(1.58,Q,Y,rt,I),n.quad([-1.56,yi,Y],[1.56,yi,Y],[1.56,Q,Y],[-1.56,Q,Y],I,[0,0,1]),n.quad([1.56,yi,rt],[-1.56,yi,rt],[-1.56,Q,rt],[1.56,Q,rt],I,[0,0,-1]);R(1.4,yi,D[0][1],D[1][0],I);let V=(Y,rt)=>wc(je((Y-yi)/as,0,1))+rt,L=(Y,rt,_t,Vt,Dt)=>{let Ot=0,kt=0;for(let ht of _t)Ot+=ht[0]/_t.length,kt+=ht[1]/_t.length;for(let ht=0;ht<_t.length;ht++){let bt=_t[ht],ee=_t[(ht+1)%_t.length],Mt=Ut=>[rt*V(Ut[1],Vt),Ut[1],Ut[0]];rt>0?Y.tri(Mt([Ot,kt]),Mt(ee),Mt(bt),Dt,[1,0,0]):Y.tri(Mt([Ot,kt]),Mt(bt),Mt(ee),Dt,[-1,0,0])}},k=(Y,rt,_t,Vt,Dt,Ot=e?4:2)=>{let kt=[];for(let[ht,bt,ee]of[[rt-Dt,Vt-Dt,0],[Y+Dt,Vt-Dt,1],[Y+Dt,_t+Dt,2],[rt-Dt,_t+Dt,3]])for(let Mt=0;Mt<=Ot;Mt++){let Ut=(ee+Mt/Ot)*Math.PI/2;kt.push([ht+Math.cos(Ut)*Dt,bt+Math.sin(Ut)*Dt])}return kt},E=(Y,rt,_t,Vt,Dt,Ot,kt,ht)=>{let bt=[Dt,...g.filter(ee=>ee>Dt+.002&&ee<Ot-.002),Ot];for(let ee=0;ee<bt.length-1;ee++){let Mt=Li(bt[ee],0),Ut=Li(bt[ee+1],0),$=rt*(Mt[0]+kt),ue=rt*(Ut[0]+kt);rt>0?Y.quad([$,Mt[1],Vt],[$,Mt[1],_t],[ue,Ut[1],_t],[ue,Ut[1],Vt],ht):Y.quad([$,Mt[1],_t],[$,Mt[1],Vt],[ue,Ut[1],Vt],[ue,Ut[1],_t],ht)}},B=Y=>yi+Y*as;if(t){let Y=Dh(i,e),rt=z(Y),_t=[];{let kt=e?44:20;for(let ht=0;ht<=kt;ht++)_t.push(1-Math.pow(1-ht/kt,1.25))}for(let kt=0;kt<_t.length-1;kt++){let ht=_t[kt],bt=_t[kt+1],ee=(ht+bt)/2;for(let Mt=0;Mt<rt.length-1;Mt++){let Ut=Li(rt[Mt],ht),$=Li(rt[Mt+1],ht),ue=Li(rt[Mt+1],bt),Re=Li(rt[Mt],bt),me=(rt[Mt]+rt[Mt+1])/2,ne=me<=1?me:2-me;n.squad([Re[0],Re[1],U(bt)],[ue[0],ue[1],U(bt)],[$[0],$[1],U(ht)],[Ut[0],Ut[1],U(ht)],y(rt[Mt],bt),y(rt[Mt+1],bt),y(rt[Mt+1],ht),y(rt[Mt],ht),ei(S(ne),f(1-ne),xn(.02,.2,ht)))}}let Vt=(kt,ht,bt,ee,Mt,Ut)=>Dt(kt,($,ue)=>[Bt(Bt(ht[0][0],ht[1][0],$),Bt(ht[3][0],ht[2][0],$),ue),Bt(Bt(ht[0][1],ht[1][1],$),Bt(ht[3][1],ht[2][1],$),ue)],bt,ee,Mt,Ut),Dt=(kt,ht,bt,ee,Mt=6,Ut=3)=>{let $=(ue,Re)=>{let[me,ne]=ht(ue,Re),Ce=Li(me,ne),ve=y(me,ne);return[[Ce[0]+ve[0]*bt,Ce[1]+ve[1]*bt,U(ne)+ve[2]*bt],ve]};for(let ue=0;ue<Mt;ue++)for(let Re=0;Re<Ut;Re++){let me=$(ue/Mt,Re/Ut),ne=$((ue+1)/Mt,Re/Ut),Ce=$((ue+1)/Mt,(Re+1)/Ut),ve=$(ue/Mt,(Re+1)/Ut),Ue=[0,1,2].map(Rt=>ne[0][Rt]-me[0][Rt]),J=[0,1,2].map(Rt=>Ce[0][Rt]-me[0][Rt]);(Ue[1]*J[2]-Ue[2]*J[1])*me[1][0]+(Ue[2]*J[0]-Ue[0]*J[2])*me[1][1]+(Ue[0]*J[1]-Ue[1]*J[0])*me[1][2]>0?kt.squad(me[0],ne[0],Ce[0],ve[0],me[1],ne[1],Ce[1],ve[1],ee):kt.squad(ve[0],Ce[0],ne[0],me[0],ve[1],Ce[1],ne[1],me[1],ee)}},Ot=kt=>(ht,bt)=>{let ee=(bt-.5)*2,Mt=Bt(pi?pi.w[0]:.27,pi?pi.w[1]:.78,bt)+ee*kt*.5,Ut=Math.pow(Math.max(0,1-Math.pow(Math.abs(ee),3.2)),.5)*(.245-.07*Math.abs(ee))+kt;return[1+(ht*2-1)*Ut,Mt]};Dt(s,Ot(.012),.012,O,e?28:12,e?48:20),Dt(r,Ot(0),.022,H,e?28:12,e?48:20);for(let kt of[0,1]){let ht=Ut=>kt?2-Ut:Ut,bt=Ut=>Ut.map($=>[ht($[0]),$[1]]),ee=Ut=>bt(pi?Ut.map($=>[$[0],1-(1-$[1])*pi.ls]):Ut),Mt=Ut=>pi?Bt(pi.w[0],pi.w[1],(Ut-.27)/.51):Ut;Vt(r,ee([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,H,8,3),Vt(c,ee([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Vt(c,ee([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Vt(h,ee([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Vt(r,bt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,H,4,3),Vt(s,bt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,O,14,1),Vt(s,bt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,O,1,8);for(let[Ut,$]of[[[.955,.735],[.86,.56]]])Vt(s,bt([[Ut[0],Mt(Ut[1])],[$[0],Mt($[1])],[$[0]+.012,Mt($[1])+.008],[Ut[0]+.012,Mt(Ut[1])+.008]]),.035,M("#2b3138"),6,1)}pi||Vt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,O,6,1);{let kt=U(1)-.005,ht=.78,bt=1.18;for(let[ee,Mt,Ut,$]of[[-.36,.36,ht,ht+.02],[-.36,.36,bt,bt+.02],[-.38,-.36,ht,bt+.02],[.36,.38,ht,bt+.02]])s.box(ct,ee,Mt,Ut,$,kt-.02,kt+.1,O)}{let kt=[];for(let ee=0;ee<=10;ee++){let Mt=.42+ee*.058,Ut=Li(0,Mt);kt.push([Ut[0]*.97,U(Mt)])}let ht=[...kt,...kt.map(ee=>[-ee[0],ee[1]]).reverse()],bt=M("#2a3038");ht.splice(11,0,[.4,U(1)-.17],[-.4,U(1)-.17]);for(let ee=0;ee<ht.length-1;ee++){let Mt=ht[ee],Ut=ht[ee+1];s.quad([Ut[0],.14,Ut[1]+.12],[Mt[0],.14,Mt[1]+.12],[Mt[0],.6,Mt[1]],[Ut[0],.6,Ut[1]],bt),s.quad([Ut[0],.2,Ut[1]+.09],[Mt[0],.2,Mt[1]+.09],[Mt[0],.25,Mt[1]+.06],[Ut[0],.25,Ut[1]+.06],M("#c9962e"))}}u.push([m+4.75,m+10.4])}let W=i.win!=="box",nt=1-i.wy,gt=1-i.wy-i.wh,et=[t?m+1.5:d+1.8,x-1.8],yt=et[0]+1.1,vt=et[1]-1.1,Ct=[1,.83,.55],Nt=[.98,.9,.72];for(let Y of[1,-1]){let rt=Y>0?a:l;(i.wy2!=null?[[gt,nt],[1-i.wy2-i.wh,1-i.wy2]]:[[gt,nt]]).forEach(([ht,bt],ee)=>{let Mt=B(ht),Ut=B(bt);W&&(L(s,Y,k(yt-.2,vt+.2,Mt-.1,Ut+.1,.16),.008,O),L(r,Y,k(yt-.17,vt+.17,Mt-.07,Ut+.07,.14),.014,H));let $=Math.max(4,Math.round((vt-yt)/1.75)),ue=(vt-yt)/$;for(let Re=0;Re<$;Re++){let me=yt+Re*ue+.09,ne=yt+(Re+1)*ue-.09;if(W?Re&&E(s,Y,me-.12,me-.06,ht-.01,bt+.01,.02,M("#262d35")):(L(s,Y,k(me-.07,ne+.07,Mt-.07,Ut+.07,.14),.01,O),L(r,Y,k(me,ne,Mt,Ut,.1),.016,H)),!ee&&Re===(Y>0?0:$-1)&&W){p.push([Y,me+.04,ne-.04,Mt+.3*(Ut-Mt),Mt+.78*(Ut-Mt)]);continue}let Ce=Re%5===3?Nt:Ct,ve=Bt(Mt,Ut,.4),Ue=.022;if(L(o,Y,k(me+.05,ne-.05,ve,Ut-.05,.07,2),Ue,Ce),e&&!ee)for(let P of[1,3]){let Rt=$e(Re*7+P,Y*3+(t?9:2));if(Rt>.68)continue;let re=Bt(me+.05,ne-.05,(P+.5)/5),Kt=ve+.02,Me=M(ti[(Rt*97|0)%ti.length]);L(s,Y,k(re-.15,re+.15,Kt-.05,Kt+.13,.05,2),.026,ot(Me,.5)),L(s,Y,k(re-.085,re+.085,Kt+.12,Kt+.32,.08,3),.026,ot(M(Ni[(Rt*61|0)%Ni.length]),.6))}let J=e?5:1;for(let P=0;P<J;P++){let Rt=Bt(me+.05,ne-.05,P/J),re=Bt(me+.05,ne-.05,(P+1)/J);L(o,Y,[[Rt,Mt+.05],[Rt,ve+.07*(P%2?1:0)],[re,ve+.07*(P%2?1:0)],[re,Mt+.05]].reverse(),Ue,ot(Ce,P%2?.26:.9))}}});let _t=A+.012,Vt=as>4?.62:.74;for(let ht of et){E(s,Y,ht-.72,ht+.72,_t-.012,Vt+.018,.006,O),E(s,Y,ht-.64,ht+.64,_t,Vt,.012,I),E(o,Y,ht-.6,ht+.6,_t,Vt,.016,[.9,.74,.5]);for(let Ut of[-.36,.36])E(s,Y,ht+Ut-.02,ht+Ut+.02,_t,Vt,.02,M("#e0b13a"));let bt=[_t,...g.filter(Ut=>Ut>_t+.003&&Ut<Vt-.003),Vt];for(let Ut=0;Ut<bt.length-1;Ut++)E(rt,Y,ht-.62,ht+.62,bt[Ut],bt[Ut+1],.034,ot(f(1-(bt[Ut]+bt[Ut+1])/2),.95));let ee=Vt-.29,Mt=Vt-.05;L(rt,Y,k(ht-.31,ht+.31,B(ee),B(Mt),.13),.04,I),L(rt,Y,k(ht-.27,ht+.27,B(ee+.01),B(Mt-.01),.1),.046,M("#1d2a38")),L(rt,Y,k(ht+.4,ht+.47,B(.36),B(.5),.03,1),.05,M("#aeb6bf")),L(s,Y,k(ht-.12,ht+.12,B(Vt+.025),B(Vt+.042),.02,1),.03,M("#d98a2b")),E(s,Y,ht-.6,ht+.6,_t-.03,_t-.012,.07,M("#c7ccd2"))}E(s,Y,t?m:d+w,x-w,.806,.811,.008,O);let Dt=D[0][1]+.35,Ot=D[1][0]-.35,kt=5;for(let ht=0;ht<=kt;ht++){let bt=Bt(Dt,Ot,ht/kt);E(s,Y,bt-.012,bt+.012,.02,A+.03,.006,O)}if(E(s,Y,Dt,Ot,A+.028,A+.033,.006,O),e)for(let ht of[0,2,3]){let bt=Bt(Dt,Ot,ht/kt)+.3,ee=Bt(Dt,Ot,(ht+1)/kt)-.3;E(s,Y,bt,ee,.045,A-.012,.008,M("#2a3139"));for(let Mt=0;Mt<5;Mt++)E(s,Y,bt+.06,ee-.06,.052+Mt*.018,.058+Mt*.018,.016,M("#79828d"))}for(let[ht,bt]of D)for(let[ee,Mt]of[[ht,1],[bt,-1]]){let Ut=ot(S(A-.02),.97),$=.2,ue=Q;L(n,Y,Mt>0?[[ee,ue],[ee,ue-$],[ee+$*.3,ue-$*.3],[ee+$,ue]]:[[ee,ue],[ee-$,ue],[ee-$*.3,ue-$*.3],[ee,ue-$]],0,Ut)}}let at=M("#a7aeb8"),Lt=yi+as,q=M("#2c333c");for(let Y of t?[1,7.5]:[-7.5,0,7.5]){let rt=Y-1.6,_t=Y+1.6,Vt=Lt-.3,Dt=Lt+.14,Ot=(Mt,Ut,$)=>[Mt,Ut,$],kt=1.12,ht=.94,bt=.18,ee=ot(at,1.1);if(n.quad(Ot(-ht,Dt,_t-bt),Ot(ht,Dt,_t-bt),Ot(ht,Dt,rt+bt),Ot(-ht,Dt,rt+bt),ee),n.quad(Ot(kt,Vt,_t),Ot(kt,Vt,rt),Ot(ht,Dt,rt+bt),Ot(ht,Dt,_t-bt),at),n.quad(Ot(-kt,Vt,rt),Ot(-kt,Vt,_t),Ot(-ht,Dt,_t-bt),Ot(-ht,Dt,rt+bt),at),n.quad(Ot(-kt,Vt,_t),Ot(kt,Vt,_t),Ot(ht,Dt,_t-bt),Ot(-ht,Dt,_t-bt),at),n.quad(Ot(kt,Vt,rt),Ot(-kt,Vt,rt),Ot(-ht,Dt,rt+bt),Ot(ht,Dt,rt+bt),at),e)for(let Mt of[-.72,.72]){Gn(s,0,Y+Mt,Dt-.02,Dt+.035,.5,18,ot(at,.8),ot(at,.8)),Gn(s,0,Y+Mt,Dt,Dt+.04,.43,18,q);for(let Ut=0;Ut<3;Ut++){let $=Ut*1.047,ue=Math.sin($)*.43,Re=Math.cos($)*.43,me=.022;s.up([-Re-ue*me,Dt+.05,Y+Mt-ue+Re*me],[-Re+ue*me,Dt+.05,Y+Mt-ue-Re*me],[Re+ue*me,Dt+.05,Y+Mt+ue-Re*me],[Re-ue*me,Dt+.05,Y+Mt+ue+Re*me],M("#8d96a1"))}Gn(s,0,Y+Mt,Dt,Dt+.06,.1,10,at)}}for(let Y of[-1.22,1.22])s.box(ct,Y-.05,Y+.05,B(wc(.94)>1.2?.955:.93)-.02,B(.965),t?m+.6:d+.6,x-.6,ot(at,.82));if(t){s.box(ct,-.05,.05,Lt-.05,Lt+.3,m+.5,m+.75,q);for(let Y of[-.16,.16])Nn(s,Y-.05,Y+.05,Lt+.03,m-.1,.06,8,M("#c7ccd2"))}{let Y=D[0][1]+.4,rt=D[1][0]-.4,_t=(Y+rt)/2;for(let[Vt,Dt,Ot,kt]of[[Y,_t-1.4,1.22,.2],[_t-1.1,_t+.9,1.1,.28],[_t+1.2,rt,1.22,.18]])s.box(ct,-Ot,Ot,kt,yi+.04,Vt,Dt,q);if(e)for(let Vt of[1,-1])Nn(s,Vt>0?.5:-1.16,Vt>0?1.16:-.5,.3,_t+1.05,.12,10,M("#6c7682"))}for(let Y of t?[x-1.1]:[d+1.1,x-1.1])s.box(ct,-.35,.35,.62,.95,Y-.6,Y+.6,q);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:u,bg:Z,dz:et}}function T_(i){let t=new De,e=M("#2b3138"),n=M("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-yo/2-.04,a=yo/2+.04,l=(h,p)=>[wc(h)*p,1+(h*as+yi-1)*p],c=h=>{let p=r.map(u=>l(u,h));return[...p,...p.slice(0,-1).reverse().map(u=>[-u[0],u[1]])]};for(let h=0;h<s;h++){let p=Bt(o,a,h/s),u=Bt(o,a,(h+1)/s),f=c(h%2?.93:.87),d=c(h%2?.87:.93);for(let x=0;x<f.length-1;x++)t.quad([f[x][0],f[x][1],p],[f[x+1][0],f[x+1][1],p],[d[x+1][0],d[x+1][1],u],[d[x][0],d[x][1],u],h%2?e:n)}t.box(ct,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(ct,-.3,.3,.56,.92,-.1,.1,M("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let u=g=>.95-.28*Math.sin(g*Math.PI),f=p/4,d=(p+1)/4,x=Bt(o,a,f),m=Bt(o,a,d);js(t,h-.03,h+.03,[[x,u(f)],[m,u(d)],[m,u(d)-.06],[x,u(f)-.06]],M("#1b2026"))}return t}function Du(i,t,e){let n=[],s=[],r=[];for(let[a,l,c,h,p]of i){let u=m=>a*(e||wc((m-yi)/as)+t),[f,d]=a>0?[c,l]:[l,c],x=[[u(h),h,f,0,0],[u(h),h,d,1,0],[u(p),p,d,1,1],[u(p),p,f,0,1]];for(let m of[0,1,2,0,2,3])n.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new Xn;return o.setAttribute("position",new ln(n,3)),o.setAttribute("normal",new ln(r,3)),o.setAttribute("uv",new ln(s,2)),o}function Nu(i="#39424e",t=5.53){let e=new De,n=M(i),s=yi+as,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,u)=>{let f=[a-u,l,c],d=[a+u,l,c],x=[a+u,h,p],m=[a-u,h,p];e.quad(f,d,x,m,n,[0,1,0]),e.quad(d,f,m,x,n,[0,1,0])};e.box(ct,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(ct,-.9,.9,t-.07,t,.02,.12,n),e.box(ct,-.9,.9,t-.07,t,.3,.4,n),e}var Di=23,qi=.64,Uu=.45,Es=20.6,Gh=1.62,Xi=1.05,Wr=2.95,ms=Di/5.4,Hr=.52*ms,xr=.46,Xr=1.25;function We(i,t,e,n,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?i.squad(...t,...p,n):i.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],n)}var kn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],l=n[o],c=n[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?i.tri(r(a),r(l),r(c),s,[t,0,0]):i.tri(r(a),r(c),r(l),s,[t,0,0])}},Ve=(i,t,e,n,s,r,o,a)=>kn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),mi=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},b0=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function Fu(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function ma(i,t,e,n,s=1){let r=M("#6A6561"),o=M("#1C1D21"),a=n?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,u,f,d,x)=>{let[m,g]=l(u,f);for(let w=0;w<a;w++){let F=w/a*6.2832,I=(w+1)/a*6.2832,H=[Math.cos(F),Math.sin(F)],O=[Math.cos(I),Math.sin(I)];We(i,[[h+H[0]*d,p+H[1]*d,m],[h+H[0]*d,p+H[1]*d,g],[h+O[0]*d,p+O[1]*d,g],[h+O[0]*d,p+O[1]*d,m]],[H[0],H[1],0],x);let S=e>0?g:m;i.tri(...e>0?[[h,p,S],[h+H[0]*d,p+H[1]*d,S],[h+O[0]*d,p+O[1]*d,S]]:[[h,p,S],[h+O[0]*d,p+O[1]*d,S],[h+H[0]*d,p+H[1]*d,S]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,M("#A8ACB2")),c(h,1.08,.49,.55,.23,o);i.box(ct,-.16,.16,.94,1.16,...l(0,.42),o),i.box(ct,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(ct,h-.035,h+.035,.55,1,...l(.08,.16),o)}function E_(i,t,e,n){let s=new De,r=new De,o=new De,a=new De,l=new De,c=new De,h=[],p=i.k==="dd",u=i.k||"g",f=p?.95:Xi,d=p?3.35:Wr,x=q=>f+(1-q)*d,m=-Di/2,g=Di/2,w=Gh,F=(q,Y=0)=>$e(q*7+n*31,Y+3),I=q=>M(q),H=I("#B9BCC1"),O=I("#15181d"),S=I("#2c3037"),A=I("#6a7078"),Q=I("#0d131a"),Z=I("#aab1b9"),D=I(i.rail||"#D8DCE2"),U=i.g?Wh(i):null,z=I(i.door||i.g[Math.min(1,i.g.length-1)][1]),y=q=>q<.15?U?ei(U(.02),H,.7):H:U?U(q):I(u==="icf"?q<.33?i.body:q<.64?i.band:i.body2:u==="lhb"?q<.71?i.body:i.low:u==="vis"&&q>.78&&q<.85?i.teal:i.body),R=i.four?[Hr,Hr+(Di-2*Hr)/3,Di-Hr-(Di-2*Hr)/3,Di-Hr].map(q=>m+q):[m+Hr,g-Hr],V=Xr-.06,L=x(p?.24:.2);{let q=new Set([.15,1,(f+d-V)/d,(f+d-L)/d]);if(i.g){for(let[Dt]of i.g)q.add(Dt);for(let[Dt,Ot]of i.bands||[])q.add(Dt),q.add(Dt+Ot)}else for(let Dt of u==="icf"?[.33,.64]:u==="lhb"?[.71]:u==="vis"?[.78,.85]:[])q.add(Dt);let Y=[...q].filter(Dt=>Dt>=.15&&Dt<=1).sort((Dt,Ot)=>Dt-Ot),rt=[m,...R.flatMap(Dt=>[Dt-xr,Dt+xr]),g];for(let Dt of[1,-1])for(let Ot=0;Ot<Y.length-1;Ot++){let kt=x(Y[Ot+1]),ht=x(Y[Ot]),bt=(Y[Ot]+Y[Ot+1])/2,ee=y(bt);if(!(Y[Ot+1]-Y[Ot]<.001))for(let Mt=0;Mt<rt.length-1;Mt++)Mt%2&&(kt+ht)/2>V&&(kt+ht)/2<L||Ve(s,Dt,w,rt[Mt],rt[Mt+1],kt,ht,ee)}let _t=t?9:5,Vt=[];for(let Dt=0;Dt<=_t*2;Dt++){let Ot=Dt/(_t*2)*Math.PI,kt=Math.sin(Ot),ht=Math.cos(Ot);Vt.push([[Math.sign(ht)*Math.pow(Math.abs(ht),.72)*w,x(.15)+Math.pow(kt,.86)*d*.15],[ht*.9,kt+.12]])}for(let Dt=0;Dt<Vt.length-1;Dt++){let[Ot,kt]=Vt[Dt],[ht,bt]=Vt[Dt+1],ee=y(.15-Math.sin((Dt+.5)/(_t*2)*Math.PI)*.15);We(s,[[Ot[0],Ot[1],m],[Ot[0],Ot[1],g],[ht[0],ht[1],g],[ht[0],ht[1],m]],[(kt[0]+bt[0])/2,(kt[1]+bt[1])/2,0],ee,[[...kt,0],[...kt,0],[...bt,0],[...bt,0]]);for(let[Mt,Ut]of[[m,-1],[g,1]])We(s,[[Ot[0],Ot[1],Mt],[ht[0],ht[1],Mt],[ht[0],f,Mt],[Ot[0],f,Mt]],[0,0,Ut],ot(y(.9),.85))}for(let Dt of[m+.02,g-.02])for(let Ot of[-w,w])r.box(ct,Ot-.03,Ot+.03,f,x(.15),Dt-.05,Dt+.05,ot(y(.3),.8));for(let Dt of[1,-1])r.box(ct,...Dt>0?[w-.02,w+.035]:[-w-.035,-w+.02],x(.15)-.03,x(.15)+.02,m,g,ot(H,.75)),Ve(r,Dt,w+.006,m,g,f,f+.05,S);We(s,[[-w,f,m],[w,f,m],[w,f,g],[-w,f,g]],[0,-1,0],O)}let k=(q,Y,rt=.004)=>{for(let _t of[1,-1])for(let Vt of[1,-1])kn(r,_t,w+rt,q.map(([Dt,Ot])=>[Vt*(Di/2-Dt*ms),x(Ot)]),I(Y))};if(u==="lhb"&&(k([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let q of[0,.1])for(let Y of[1,-1])kn(r,Y,w+.005,[[.82+q,.88],[.87+q,.88],[1.02+q,.7],[.97+q,.7]].map(([rt,_t])=>[g-rt*ms,x(_t)]),I(i.body));if(u==="vis"&&(k([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),k([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),k([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),p)for(let q of[1,-1])kn(r,q,w+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([Y,rt])=>[g-Y*ms,x(rt)]),I(i.mid));if(p){let q=1.66*ms;r.box(ct,-w,w,.42,f,m+q,g-q,I(i.mid))}let E=0,B=[.98,.92,.76],W=[1,.82,.52],nt=(q,Y,rt,_t,Vt)=>{let Dt=E++,Ot=x(_t),kt=x(rt),ht=q+Y;for(let bt of[1,-1]){let ee=Dt*2+(bt>0?1:0);if(kn(r,bt,w+.008,mi(q-.06,ht+.06,Ot-.06,kt+.06,Vt?.03:.12),Vt?Z:A),Vt&&F(ee,9)<.1){for(let Ut=0;Ut<6;Ut++)Ve(r,bt,w+.014,q,ht,Bt(Ot,kt,Ut/6)+.012,Bt(Ot,kt,(Ut+1)/6),I(Ut%2?"#86a9b5":"#A4CFDD"));continue}kn(o,bt,w+.014,mi(q,ht,Ot,kt,Vt?.02:.09),Q);let Mt=Vt?W:B;if(F(ee,5)<.9&&kn(a,bt,w+.018,mi(q+.03,ht-.03,Ot+.03,kt-.03,.04),ot(Mt,.8)),t){let Ut=Y>1.2?2:1;for(let $=0;$<Ut;$++)if(F(ee,$)<.72){let ue=Bt(q,ht,($+.5)/Ut)+(F(ee,$+20)-.5)*.2,Re=Ot+.02,me=ot(M(ti[F(ee,$+40)*ti.length|0]),.55);kn(r,bt,w+.021,mi(ue-.19,ue+.19,Re,Re+.24,.07),me),kn(r,bt,w+.021,mi(ue-.095,ue+.095,Re+.23,Re+.45,.09,3),ot(M(Ni[F(ee,$+60)*Ni.length|0]),.65))}}if(Vt)for(let Ut=1;Ut<(t?6:3);Ut++){let $=Bt(Ot,kt,Ut/(t?6:3));Ve(r,bt,w+.028,q,ht,$-.011,$+.011,I("#c3cad1"))}else Ve(o,bt,w+.02,q+.05,q+.05,Ot,kt,Q)}},gt=(q,Y,rt,_t,Vt,Dt,Ot)=>b0(q,Y,rt,_t).forEach(kt=>nt(kt,_t,Vt,Dt,Ot)),et=xr+.28,yt=R[0]+et,vt=R[R.length-1]-et,Ct=q=>g-q*ms,Nt=q=>{for(let rt of[1,-1]){let _t=x(.95),Vt=x(.2);Ve(r,rt,w+.006,q-1.12-.08,q+1.12+.08,_t-.04,Vt+.08,ot(z,.5)),Ve(r,rt,w+.012,q-1.12,q+1.12,_t,Vt,ei(z,[1,1,1],.12));for(let Dt=1;Dt<(t?11:5);Dt++){let Ot=Bt(_t,Vt,Dt/(t?11:5));Ve(r,rt,w+.018,q-1.12,q+1.12,Ot-.014,Ot+.014,ot(z,.6))}Ve(r,rt,w+.02,q-.02,q+.02,_t,Vt,O);for(let Dt of[-.2,.2])r.box(ct,...rt>0?[w+.01,w+.06]:[-w-.06,-w-.01],1.95,2.3,q+Dt-.025,q+Dt+.025,I("#E4E6EA"));r.box(ct,...rt>0?[w,w+.05]:[-w-.05,-w],Vt+.07,Vt+.12,q-1.12-1,q+1.12+1,A)}};if(i.van){let q=u==="icf"||u==="g",Y=q?1:1.45;i.van===1?(Nt(Ct(1.95)),gt(yt,Ct(2.42),q?6:4,Y,.34,.6,q&&u==="icf"),nt(Ct(1.42),.8,.34,.6,0)):(Nt(Ct(1.5)),Nt(Ct(3.9)),gt(Ct(3.35),Ct(2.05),2,Y,.34,.6,q))}else if(u==="icf")i.tin?gt(yt,vt,9,1.28,.36,.61,0):R.slice(1).forEach((q,Y)=>gt(R[Y]+et,q-et,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(u==="lhb")gt(yt,vt,i.n,i.w*ms,.31,.59,0);else if(u==="vis"){gt(yt+.6,vt-.6,6,2.25,.2,.68,0);let q=yt+.6,Y=vt-.6,rt=6;for(let _t=0;_t<rt;_t++){let Vt=Bt(q,Y,_t/rt)+.12,Dt=Bt(q,Y,(_t+1)/rt)-.12;for(let Ot of[1,-1]){let kt=(bt,ee,Mt)=>[Ot*bt,ee,Mt],ht=x(0);We(o,[kt(1.42,ht-.16,Vt),kt(1.42,ht-.16,Dt),kt(.18,ht+.035,Dt),kt(.18,ht+.035,Vt)],[Ot*.3,1,0],I("#2a5a68")),We(a,[kt(1.4,ht-.13,Vt+.05),kt(1.4,ht-.13,Dt-.05),kt(.2,ht+.055,Dt-.05),kt(.2,ht+.055,Vt+.05)],[Ot*.3,1,0],[.6,.5,.34])}}}else p?(gt(yt+.4,vt-.4,7,1.35,.2,.42,0),gt(m+1.75*ms,g-1.75*ms,6,1.3,.7,.93,0)):gt(yt,vt,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let at=I("#b9b3a4"),Lt=(q,Y,rt,_t,Vt)=>{let Dt=M(ti[F(_t,71)*ti.length|0]),Ot=M(Ni[F(_t,72)*Ni.length|0]),kt=Xr;q.box(ct,Y-.11,Y+.11,kt,kt+.8,rt-.15,rt+.15,I("#2b3240")),q.box(ct,Y-.13,Y+.13,kt+.78,kt+1.38,rt-.2,rt+.2,Dt),q.box(ct,Y-.1,Y+.1,kt+1.42,kt+1.66,rt-.095,rt+.095,Ot),q.box(ct,Y-.11,Y+.11,kt+1.6,kt+1.72,rt-.105,rt+.105,O),q.box(ct,...Vt>0?[Y,Y+.42]:[Y-.42,Y],kt+1.1,kt+1.2,rt+.17,rt+.26,Ot)};if(R.forEach((q,Y)=>{for(let rt of[1,-1]){let _t=q-xr,Vt=q+xr,Dt=rt*.55,Ot=rt*w,kt=[rt,0,0];We(r,[[Dt,V,_t],[Dt,V,Vt],[Dt,L,Vt],[Dt,L,_t]],kt,at),We(a,[[Dt+rt*.02,V,_t],[Dt+rt*.02,V,Vt],[Dt+rt*.02,L,Vt],[Dt+rt*.02,L,_t]],kt,[.62,.5,.32]),We(r,[[Dt,V,_t],[Ot,V,_t],[Ot,L,_t],[Dt,L,_t]],[0,0,1],ot(at,.8)),We(r,[[Dt,V,Vt],[Ot,V,Vt],[Ot,L,Vt],[Dt,L,Vt]],[0,0,-1],ot(at,.8)),We(r,[[Dt,V,_t],[Ot,V,_t],[Ot,V,Vt],[Dt,V,Vt]],[0,1,0],I("#6b655b")),We(r,[[Dt,L,_t],[Ot,L,_t],[Ot,L,Vt],[Dt,L,Vt]],[0,-1,0],ot(at,.6));for(let ht of[-1,1])Gn(r,rt*(w+.055),q+ht*(xr+.09),1.35,2.75,.02,t?6:4,D);for(let[ht,bt]of[[.98,0],[.68,-.06]])r.box(ct,...rt>0?[w-.28+bt,w+.02+bt]:[-w-.02-bt,-w+.28-bt],ht-.03,ht,q-.42,q+.42,I("#9aa0a8"));for(let ht of[-.42,.42])r.box(ct,...rt>0?[w-.1,w-.06]:[-w+.06,-w+.1],.66,f,q+ht-.02,q+ht+.02,S);i.four&&F(Y*3+(rt>0?1:0),77)<.5&&Lt(r,rt*(w-.32),q+.2,Y*3+(rt>0?1:0),rt)}}),!i.four){let q=(Y,rt,_t,Vt)=>{Y.box({x:rt,y:0,z:_t,rx:1,rz:0},-.025,.025,V,L,0,xr*2,z);for(let Dt of[1,-1])Ve(Y,Dt,Vt*0+Dt*rt+.03,_t+.22,_t+.7,2.3,2.95,A),Ve(Y,Dt,Dt*rt+.034,_t+.26,_t+.66,2.34,2.91,Q),Ve(Y,Dt,Dt*rt+.034,_t+.78,_t+.85,1.95,2.2,I("#d8dce2"))};q(l,0,0,1);for(let Y of R)q(r,w-.06,Y-xr,1)}{let q=x(0);if(i.ac||u==="lhb"||u==="g")for(let Y of[-Di*.3,Di*.3]){let rt=Y<0?1:-1;if(r.box(ct,-1,1,q-.1,q+.2,Y-1.7,Y+1.7,I("#a5aab1")),r.box(ct,-.8,.8,q+.2,q+.25,Y-1.5,Y+1.5,I("#8b9098")),t)for(let _t of[-.8,.8])Gn(r,0,Y+_t,q+.25,q+.28,.48,14,S)}else if(u==="icf")for(let Y=0;Y<6;Y++)for(let rt of[-.62,.62]){let _t=Bt(m+2.4,g-2.4,Y/5);r.box(ct,rt-.16,rt+.16,q-.14,q+.06,_t-.22,_t+.22,I("#8f949b"))}if(t&&u!=="vis")for(let Y=1;Y<9;Y++){let rt=Bt(m,g,Y/9);r.box(ct,-.9,.9,q-.06,q+.012,rt-.02,rt+.02,ot(H,.8))}}if(!p){let q=I("#4b4f57");if(r.box(ct,-1.2,1.2,.46,f,-4.2,-2.5,I("#5A5E66")),r.box(ct,-1.25,1.25,.38,f,-1.9,.5,q),t)for(let Y=0;Y<5;Y++)for(let rt of[1,-1])Ve(r,rt,1.255,-1.75+Y*.46,-1.45+Y*.46,.46,.95,I("#343840"));r.box(ct,-1.2,1.2,.5,f,1.3,2.7,I("#61656D")),Nn(r,-1.1,1.1,.72,3.7,.26,10,I("#6B7078"))}for(let q of[-.95,.95])r.box(ct,q-.06,q+.06,.9,f,m+.1,g-.1,S);ma(r,m,-1,t,.58),ma(r,g,1,t,.58);for(let[q,Y]of[[m,-1],[g,1]]){let rt=Y>0?[q,q+.06]:[q-.06,q];r.box(ct,-.62,.62,Xr-.1,3.3,...rt,O)}if(e){r.box(ct,-.45,.45,Xr,3.2,g+.05,g+.1,ot(y(.9),.8));for(let q of[-1.2,1.2])r.box(ct,q-.14,q+.14,1.6,1.92,g,g+.09,O),c.box(ct,q-.09,q+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(ct,-1.42,-.82,2.35,2.85,g+.01,g+.05,I("#F2C230"));for(let[q,Y,rt,_t]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(ct,q,Y,rt,_t,g+.05,g+.06,O);{let q=(Y,rt)=>[Y,rt,g+.06];We(r,[q(-1.1,2.78),q(-1.04,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],O),We(r,[q(-.92,2.78),q(-.86,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],O)}}return!i.van&&!p&&u!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:R,bg:[m+1.12*ms,g-1.12*ms],ny:[x(.268),x(.172)],dcol:z}}var S0=16.2,R_=1.28,Nh=5.2,Qe=1.2,Vh=1.02;function Ou(i,t,e,n,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],u=Math.hypot(h,p)||1;return[h/u,-p/u]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),l=Math.cos(n[o]),c=Math.sin(n[o+1]),h=Math.cos(n[o+1]),p=(n[o]+n[o+1])/2;for(let u=0;u<e.length-1;u++){let[f,d]=[e[u],e[u+1]],[x,m]=[r[u],r[u+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];We(i,[[l*f[1],t+a*f[1],f[0]],[l*d[1],t+a*d[1],d[0]],[h*d[1],t+c*d[1],d[0]],[h*f[1],t+c*f[1],f[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(f[0]+d[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function ha(i,t,e,n,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let u=p/o*Math.PI,f=Math.sin(u),d=Math.cos(u);h.push([Math.sign(d)*Math.pow(Math.abs(d),c)*t,e+Math.pow(f,.9)*n,d*.7,f+.15])}for(let p=0;p<o;p++){let u=h[p],f=h[p+1],d=[u[2],u[3],0],x=[f[2],f[3],0];We(i,[[u[0],u[1],s],[u[0],u[1],r],[f[0],f[1],r],[f[0],f[1],s]],[(d[0]+x[0])/2,(d[1]+x[1])/2,0],a,[d,d,x,x]);for(let[m,g]of[[s,-1],[r,1]])We(i,[[u[0],u[1],m],[f[0],f[1],m],[f[0],e-.01,m],[u[0],e-.01,m]],[0,0,g],l)}}var Uh=(i,t,e,n,s,r,o,a,l,c)=>{let h=Math.hypot(r-n,o-s)||1,p=-(o-s)/h*a,u=(r-n)/h*a;js(i,...t>0?[e,e+l]:[-e-l,-e],[[n+p,s+u],[r+p,o+u],[r-p,o-u],[n-p,s-u]],c)};function C_(i){let t=new De,e=M("#54463f"),n=M("#8a7a70"),s=M("#1d1b1a"),r=M("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,u,f)=>js(t,...l(h,p),u,f);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=u=>u.map(f=>[f[0]*h,f[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Nn(t,...l(1,1.24),Ks,h*Vh,.15,o,e,n),Nn(t,...l(1.24,1.27),Ks,h*Vh,.09,o,n,s)}for(let h of[-.26,0,.26])for(let p=0;p<(i?4:2);p++)Gn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?n:r)}t.box(ct,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(ct,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(ct,-.2,.2,.8,.95,-.2,.2,s),t}function I_(i,t,e){let n=new De,s=new De,r=new De,o=new De,a=new De,l=[],c=y=>M(y),h=i.t,p=S0/2,u=.85,f=-p+u,d=p-u,x=1.52,m=d-f,g=h==="ds",w=c("#E9B622"),F=c("#33353B"),I=c(g?"#8E3A30":"#33353B"),H=c("#15181d"),O=t?14:8,S=[1,-1],A=y=>S.forEach(y),Q=(y,R,V,L=[-1.36,-.5,.5,1.36])=>{for(let k of L)s.box(ct,k-.025,k+.025,Qe,V,y-.025,y+.025,w);for(let k of[Bt(Qe,V,.5),V])s.box(ct,L[0],L[L.length-1],k-.025,k+.025,y-.025,y+.025,w);A(k=>{for(let E of[Bt(Qe,V,.5),V])s.box(ct,k*1.36-.025,k*1.36+.025,E-.025,E+.025,Math.min(y,R),Math.max(y,R),w)})},Z=y=>{for(let R of[-1,1])Q(R*(p-.12),R*(d+.06),y)};s.box(ct,-.34,.34,.86,Qe,-p+.05,p-.05,F),A(y=>s.box(ct,...y>0?[1.28,1.46]:[-1.46,-1.28],.95,Qe,-p+.08,p-.08,I));for(let y of[-1,1])s.box(ct,-1.46,1.46,.88,Qe,...y>0?[p-.28,p-.02]:[-p+.02,-p+.28],I);s.box(ct,-1.4,1.4,Qe-.05,Qe,-p+.1,p-.1,ot(I,.8));for(let y of[-Nh,Nh])s.box(ct,-1.3,1.3,.92,1.16,y-.22,y+.22,F);ma(s,-p,-1,t,1.15),ma(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(Ou(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:O+1},(y,R)=>R/O*6.2832),()=>c("#54504E")),s.box(ct,-.9,.9,.6,.95,1.1,1.35,F));{let y=h==="boxn"||h==="bcfc"?f+.5:m*.14,R=h==="boxn"||h==="bcfc"?1.45:.82,V=.3,L=c(g?"#E0A820":"#B5382E");A(k=>{for(let E=0;E<10;E++){let B=E/10*6.2832,W=(E+1)/10*6.2832;Uh(s,k,1.56,y+Math.cos(B)*V,R+Math.sin(B)*V,y+Math.cos(W)*V,R+Math.sin(W)*V,.022,.04,L)}Uh(s,k,1.56,y-V,R,y+V,R,.018,.03,L),Uh(s,k,1.56,y,R-V,y,R+V,.018,.03,L),Nn(s,...k>0?[1.4,1.6]:[-1.6,-1.4],R,y,.04,6,F)})}let D=(y,R,V=x)=>{A(L=>Ve(n,L,V,f,d,Qe,y,R));for(let[L,k]of[[f,-1],[d,1]])We(n,[[-V,Qe,L],[V,Qe,L],[V,y,L],[-V,y,L]],[0,0,k],ot(R,.92))},U=(y,R,V,L,k=.06,E=.055)=>A(B=>s.box(ct,...B>0?[x,x+E]:[-x-E,-x],R,V,y-k,y+k,L)),z=(y,R,V=.62)=>{l.push([0,y,y+V*3.1,R,R+V,"a"+i.i])};if(h==="bcn"){let y=c("#A63A32"),R=ot(y,.66),V=3.42,L=-1.3,k=1.3;D(V,y),ha(n,x+.04,V,.56,f-.05,d+.05,t?14:8,c("#A9ACB0"),ot(y,.9),.6);for(let E=1;E<12;E++){let B=f+E*m/12;ha(s,x+.05,V+.012,.565,B-.025,B+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&A(E=>{for(let B=1;B<11;B++)Ve(s,E,x+.004,f,d,Qe+B*(V-Qe)/11-.008,Qe+B*(V-Qe)/11+.008,ot(y,.82))});for(let E=0;E<=5;E++)for(let B of[f+E*(L-f)/5,k+E*(d-k)/5])U(je(B,f+.06,d-.06),Qe,V,R);A(E=>{let B=(W,nt)=>E>0?[x+W,x+nt]:[-x-nt,-x-W];s.box(ct,...B(0,.06),Qe+.06,V-.08,L+.1,k-.1,ei(y,[1,1,1],.05)),s.box(ct,...B(.02,.09),V-.1,V-.02,L-.5,k+.5,R),s.box(ct,...B(.02,.09),Qe,Qe+.07,L-.5,k+.5,R);for(let W of[-.012,0])Ve(s,E,x+.064,W-.012,W+.014,Qe+.07,V-.1,R);Ve(s,E,x+.064,L+.1,k-.1,2.28,2.32,R);for(let W of[-.22,.18])s.box(ct,...B(.06,.1),2,2.75,W-.02,W+.02,c("#D8C6B8")),s.box(ct,...B(.06,.1),2.3,2.36,W-.16,W+.16,c("#D8C6B8"));for(let W of[f+.2,d-1.05])Ve(s,E,x+.065,W,W+.85,1.48,1.64,w)});for(let[E,B]of[[f,-1],[d,1]])for(let W of[-.75,0,.75])s.box(ct,W-.05,W+.05,Qe,V,...B>0?[E,E+.05]:[E-.05,E],R);Z(2.95),z(f+1.35,2.42)}else if(h==="tank"){let V=Math.asin(.15),L=[];{let vt=t?14:8;for(let Ct=0;Ct<=vt;Ct++)L.push(V+Ct/vt*(Math.PI-2*V));L.push(Math.PI+V);for(let Ct=1;Ct<=vt;Ct++)L.push(Math.PI+V+Ct/vt*(Math.PI-2*V));L.push(2*Math.PI+V)}let k=c("#F3F1EC"),E=c("#E5641E"),B=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],W=vt=>f-.05+vt,nt=vt=>d+.05-vt;Ou(n,2.72,[...B.map(vt=>[W(vt[0]),vt[1]*1.3/1.3]),...[...B].reverse().map(vt=>[nt(vt[0]),vt[1]*1.3/1.3])],L,(vt,Ct)=>Math.abs(vt)<.14&&Math.abs(Ct)<d-.5?E:k);let gt=Array.from({length:(t?24:14)+1},(vt,Ct)=>Ct/(t?24:14)*6.2832);for(let vt of[.16,.36,.64,.84]){let Ct=f+m*vt;Ou(s,2.72,[[Ct-.07,1.3],[Ct-.065,1.3+.022],[Ct+.065,1.3+.022],[Ct+.07,1.3]],gt,()=>c("#B9BCC1"))}for(let vt of[.16,.84]){let Ct=f+m*vt;A(Nt=>js(s,...Nt>0?[.55,1.2]:[-1.2,-.55],[[Ct-.38,Qe],[Ct+.38,Qe],[Ct+.2,1.95],[Ct-.2,1.95]],c("#4A4D53")))}let et=2.72+1.3,yt=c("#A6AAB0");Gn(s,0,0,et-.1,et+.28,.42,O,c("#C3C6CB"),c("#8E9298")),Gn(s,0,0,et+.2,et+.25,.5,O,c("#8E9298")),s.box(ct,-.5,.5,et-.02,et+.03,-3.6,3.6,c("#8f939a"));for(let vt of[-.5,.5])for(let[Ct,Nt]of[[-3.6,-.7],[.7,3.6]]){for(let at of[.24,.45])s.box(ct,vt-.018,vt+.018,et+at-.018,et+at+.018,Ct,Nt,yt);for(let at of[Ct,(Ct+Nt)/2,Nt])s.box(ct,vt-.018,vt+.018,et-.1,et+.45,at-.018,at+.018,yt)}A(vt=>{let Ct=Nt=>vt>0?[1.4000000000000001+Nt,1.44+Nt]:[-1.44-Nt,-1.4000000000000001-Nt];for(let Nt of[-.22,.22])s.box(ct,...Ct(0),Qe,2.72+.75,Nt-.02,Nt+.02,yt);for(let Nt=0;Nt<9;Nt++)s.box(ct,...Ct(0),Qe+.15+Nt*.26,Qe+.18+Nt*.26,-.22,.22,yt);for(let Nt of[-.22,.22]){let at=[[vt*1.42,3.47],[vt*.9359999999999999,3.838],[vt*.5,et+.02]];for(let Lt=0;Lt<2;Lt++){let[q,Y]=[at[Lt],at[Lt+1]];We(s,[[q[0],q[1],Nt-.02],[q[0],q[1],Nt+.02],[Y[0],Y[1],Nt+.02],[Y[0],Y[1],Nt-.02]],[vt*.5,.8,0],yt)}}}),Z(2.35),l.push([0,f+m*.2,f+m*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,f+m*.7,f+m*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let R=Qe+.02,V=m/2-.04,L=1.22,k=t?24:10;for(let E=0;E<2;E++)for(let B=0;B<2;B++){let W=c(i.cs[E][B]),nt=ot(W,.62),gt=E?f:f+V+.08,et=gt+V,yt=R+B*2.6,vt=yt+2.6-.02,Ct=.05,Nt=[];for(let at=0;at<k;at++){let Lt=(et-gt-.24)/k,q=gt+.12+at*Lt;Nt.push([q,L],[q+Lt*.3,L],[q+Lt*.5,L-Ct],[q+Lt*.8,L-Ct])}if(Nt.push([et-.12,L]),A(at=>{for(let Lt=0;Lt<Nt.length-1;Lt++){let q=Nt[Lt],Y=Nt[Lt+1],rt=(q[1]-Y[1])/Math.max(.001,Y[0]-q[0]);We(n,[[at*q[1],yt+.12,q[0]],[at*Y[1],yt+.12,Y[0]],[at*Y[1],vt-.1,Y[0]],[at*q[1],vt-.1,q[0]]],[at,0,rt],q[1]<L&&Y[1]<L?ot(W,.9):W)}for(let[Lt,q]of[[yt,yt+.13],[vt-.11,vt]])s.box(ct,...at>0?[L-.08,L+.012]:[-L-.012,-L+.08],Lt,q,gt,et,nt);for(let Lt of[gt,et-.13])s.box(ct,...at>0?[L-.1,L+.014]:[-L-.014,-L+.1],yt,vt,Lt,Lt+.13,nt);for(let Lt of[gt-.005,et-.165])for(let q of[yt-.005,vt-.1])s.box(ct,...at>0?[L-.12,L+.022]:[-L-.022,-L+.12],q,q+.11,Lt,Lt+.17,H)}),n.box(ct,-L+.05,L-.05,vt-.05,vt-.015,gt+.02,et-.02,W),t)for(let at=1;at<14;at++){let Lt=Bt(gt,et,at/14);s.box(ct,-L+.12,L-.12,vt-.02,vt+.006,Lt-.07,Lt+.07,ot(W,.86))}for(let[at,Lt]of[[gt,-1],[et,1]]){We(n,[[-L+.05,yt,at+Lt*-.03],[L-.05,yt,at+Lt*-.03],[L-.05,vt,at+Lt*-.03],[-L+.05,vt,at+Lt*-.03]],[0,0,Lt],ot(W,.92));for(let q of[[yt,yt+.13],[vt-.11,vt]])s.box(ct,-L,L,...q,...Lt>0?[at-.04,at]:[at,at+.04],nt);if(Lt>0){s.box(ct,-.02,.02,yt+.13,vt-.1,at-.03,at-.01,H);for(let q of[-.85,-.35,.35,.85])s.box(ct,q-.025,q+.025,yt+.1,vt-.08,at-.02,at+.035,c("#b9bec6"))}}i.nm[E][B]&&l.push([0,gt+.5,gt+.5+V*.62,yt+1,yt+1.75,"n"+i.nm[E][B]+(i.dk[E][B]?1:0),L+.02])}for(let E=0;E<7;E++){let B=Bt(f+.1,d-.1,E/6);A(W=>s.box(ct,...W>0?[1.2,1.5]:[-1.5,-1.2],Qe-.14,Qe+.06,B-.1,B+.1,w))}for(let E of[-1,1])Q(E*(p-.12),E*(d+.1),2.3)}else if(h==="boxn"){let y=c("#4A7296"),R=ei(y,[1,1,1],.12),V=ot(y,.66),L=3.62,k=2.12,E=1.5,B=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);A(Ct=>Ve(n,Ct,E,f,d,k,L,y));for(let[Ct,Nt]of[[f,-1],[d,1]])We(n,[[-E,k,Ct],[E,k,Ct],[E,L,Ct],[-E,L,Ct]],[0,0,Nt],ot(y,.94));A(Ct=>{Ve(s,Ct,E+.004,f,d,k-.02,k+.1,V);for(let Nt=0;Nt<6;Nt++){let at=f+Nt*m/6,Lt=at+m/6;Uh(s,Ct,E,...Nt%2?[at,L-.1,Lt,k+.12]:[at,k+.12,Lt,L-.1],.085,.055,R)}for(let Nt=0;Nt<=6;Nt++){let at=je(f+Nt*m/6,f+.09,d-.09);s.box(ct,...Ct>0?[E,E+.1]:[-E-.1,-E],k-.05,L,at-.09,at+.09,V)}s.box(ct,...Ct>0?[E-.08,E+.12]:[-E-.12,-E+.08],L-.05,L+.07,f-.08,d+.08,R);for(let Nt of[f+.15,d-.95])Ve(s,Ct,E+.06,Nt,Nt+.8,2.52,2.66,w)});for(let[Ct,Nt]of[[f,-1],[d,1]]){s.box(ct,-E-.1,E+.1,L-.05,L+.07,Ct-.08,Ct+.08,R);for(let at of[-.9,0,.9])s.box(ct,at-.06,at+.06,k,L,...Nt>0?[Ct,Ct+.07]:[Ct-.07,Ct],V)}let W=.62,nt=.5,gt=.95,et=ot(y,.72),yt=[-3.08,0,3.08],vt=[f+.2,-1.54,1.54,d-.2];yt.forEach((Ct,Nt)=>{let at=vt[Nt],Lt=vt[Nt+1];A(q=>We(n,[[q*E,k,at],[q*E,k,Lt],[q*gt,W,Ct+nt],[q*gt,W,Ct-nt]],[q,-.3,0],et)),We(n,[[-E,k,at],[E,k,at],[gt,W,Ct-nt],[-gt,W,Ct-nt]],[0,-.3,-1],ot(et,.85)),We(n,[[-E,k,Lt],[E,k,Lt],[gt,W,Ct+nt],[-gt,W,Ct+nt]],[0,-.3,1],ot(et,.85)),s.box(ct,-gt-.1,gt+.1,W-.2,W+.08,Ct-nt-.06,Ct+nt+.06,c("#6A5B52")),A(q=>Nn(s,...q>0?[gt+.08,gt+.22]:[-gt-.22,-gt-.08],W-.06,Ct,.13,O,c("#A89A8E")))});for(let[Ct,Nt]of[[f,-1],[d,1]])for(let at of[-1.3,1.3])js(s,at-.05,at+.05,[[Ct-.04,Qe],[Ct+.04,Qe],[Ct+.04,k],[Ct-.04,k]],V);{let Ct=t?54:24,Nt=t?10:6,at=(q,Y)=>{let rt=q/Ct,_t=Y/Nt*2-1,Vt=Math.min(1,Math.min(rt,1-rt)*14);return L-.1+(.1+.34*Math.abs(Math.sin(rt*Math.PI*3))*(1-_t*_t*.75)+.16*$e(q*31+Y,i.i*7+3)*(1-_t*_t*.4))*Vt},Lt=(q,Y)=>[(Y/Nt*2-1)*(E-.06),at(q,Y),Bt(f+.06,d-.06,q/Ct)];for(let q=0;q<Ct;q++)for(let Y=0;Y<Nt;Y++){let rt=B[Math.floor($e(q*7+Y,i.i)*3)],_t=Lt(q,Y),Vt=Lt(q,Y+1),Dt=Lt(q+1,Y+1),Ot=Lt(q+1,Y);n.up(_t,Vt,Dt,Ot,rt)}}Z(2.35),l.push([0,f+.3,f+2.1,3,3.56,"a"+i.i,E+.012])}else if(h==="acr"){let y=c("#2E5A8A"),R=c("#1E3E66"),V=c("#244A74"),L=3.95;D(L,y),ha(n,x+.02,L,.3,f,d,t?10:6,ot(y,1.1),y,.6);for(let k=0;k<=14;k++)U(je(f+k*m/14,f+.06,d-.06),Qe,L,V,.05);A(k=>{let E=k>0?[x,x+.075]:[-x-.075,-x];s.box(ct,...E,2.5,2.66,f,d,R),s.box(ct,...E,L-.12,L,f,d,R);for(let B=0;B<14;B++)for(let[W,nt]of[[1.72,2.36],[2.95,3.62]]){if(B>0&&B<3&&W>2)continue;let gt=f+B*m/14+.12,et=f+(B+1)*m/14-.12,yt=t?4:2;for(let vt=0;vt<yt;vt++)Ve(s,k,x+.006,gt,et,Bt(W,nt,vt/yt),Bt(W,nt,(vt+.55)/yt),H)}}),l.push([0,f+1.35,f+3.1,2.98,3.6,"a"+i.i]);for(let[k,E]of[[f,-1],[d,1]]){s.box(ct,-.02,.02,Qe,L,...E>0?[k,k+.03]:[k-.03,k],H);for(let B of[-.7,.7])s.box(ct,B-.03,B+.03,Qe+.1,L-.1,...E>0?[k,k+.07]:[k-.07,k],c("#9fb3c8"))}Z(2.3)}else if(h==="bcfc"){let y=c("#8E9298"),R=c("#74787E"),V=3.3,L=2.05;A(W=>Ve(n,W,x,f,d,L,V,y));for(let[W,nt]of[[f,-1],[d,1]])We(n,[[-x,L,W],[x,L,W],[x,V,W],[-x,V,W]],[0,0,nt],ot(y,.92));ha(n,x,V,.6,f,d,t?14:8,ei(y,[1,1,1],.12),ot(y,.92),.75);for(let W=0;W<=8;W++)U(je(f+W*m/8,f+.06,d-.06),L,V,R);let k=[-3.3,0,3.3],E=[f+.2,-1.65,1.65,d-.2],B=.66;k.forEach((W,nt)=>{let gt=E[nt],et=E[nt+1],yt=ot(y,.8);A(vt=>We(n,[[vt*x,L,gt],[vt*x,L,et],[vt*.8,B,W+.35],[vt*.8,B,W-.35]],[vt,-.3,0],yt)),We(n,[[-x,L,gt],[x,L,gt],[.8,B,W-.35],[-.8,B,W-.35]],[0,-.3,-1],ot(yt,.85)),We(n,[[-x,L,et],[x,L,et],[.8,B,W+.35],[-.8,B,W+.35]],[0,-.3,1],ot(yt,.85)),Nn(s,-1.1,1.1,B-.04,W,.14,O,c("#55585F")),Gn(s,0,W,V+.52,V+.72,.34,O,c("#6f737a"),c("#5b5f66"))}),s.box(ct,-.75,-.45,V+.58,V+.62,f+.2,d-.2,c("#5b5f66")),s.box(ct,.45,.75,V+.58,V+.62,f+.2,d-.2,c("#5b5f66"));for(let[W,nt]of[[f,-1],[d,1]])for(let gt of[-1.3,1.3])js(s,gt-.05,gt+.05,[[W-.04,Qe],[W+.04,Qe],[W+.04,L],[W-.04,L]],R);Z(2.35),l.push([0,f+.3,f+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let y=c("#8E3A26"),R=c("#6E2A1A"),V=3.5;D(V,y),ha(n,x+.02,V,.48,f-.03,d+.03,t?14:8,c("#8d9096"),ot(y,.9),.65),A(L=>{let k=(E,B)=>L>0?[x+E,x+B]:[-x-B,-x-E];Ve(s,L,x+.004,f,d,3.16,3.3,c("#F2C230"));for(let E of[.3,.7]){let B=f+m*E;s.box(ct,...k(0,.05),Qe+.05,3.02,B-1.2,B+1.2,R),s.box(ct,...k(.02,.08),3.02,3.1,B-1.9,B+1.9,ot(R,.8)),Ve(s,L,x+.055,B-.015,B+.015,Qe+.08,3,H);for(let W of[-.15,.15])s.box(ct,...k(.05,.09),1.95,2.5,B+W-.02,B+W+.02,c("#D8C6B8"));if(t)for(let W=1;W<8;W++)for(let nt of[-1.15,.05])Ve(s,L,x+.054,B+nt,B+nt+1.1,Qe+.05+W*.23,Qe+.066+W*.23,ot(R,.8))}for(let E of[.06,.5,.94]){let B=f+m*E;for(let W=0;W<4;W++)Ve(s,L,x+.006,B-.35,B+.35,2.75+W*.09,2.8+W*.09,H)}});for(let[L,k]of[[f,-1],[d,1]])for(let E of[-.75,0,.75])s.box(ct,E-.05,E+.05,Qe,V,...k>0?[L,L+.05]:[L-.05,L],R);Z(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let y=c("#A63A32"),R=p-3.05,V=3.5,L=[[-R+.75,-R+2],[R-2,R-.75]];A(k=>Ve(n,k,x,-R,R,Qe,V,y));for(let k of[-1,1])We(n,[[-x,Qe,k*R],[x,Qe,k*R],[x,V,k*R],[-x,V,k*R]],[0,0,k],ot(y,.92));ha(n,x+.12,V,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),We(n,[[-x-.1,V,-p+.06],[x+.1,V,-p+.06],[x+.1,V,p-.06],[-x-.1,V,p-.06]],[0,-1,0],c("#d9d5c8")),Gn(s,.5,R-1,V+.3,V+.8,.1,8,c("#3E4046"));for(let k=0;k<=9;k++)U(je(-R+k*2*R/9,-R+.05,R-.05),Qe,V,ot(y,.8),.03,.02);A(k=>{Ve(s,k,x+.03,-R,R,1.62,1.74,w);for(let[E,B]of L)kn(s,k,x+.032,mi(E-.07,B+.07,2.18,3.17,.06),c("#E8E4D8")),kn(r,k,x+.038,mi(E,B,2.25,3.1,.05),c("#0d131a")),kn(o,k,x+.044,mi(E+.03,B-.03,2.28,3.07,.05),ot([1,.83,.52],.75));s.box(ct,...k>0?[x+.02,x+.05]:[-x-.05,-x-.02],Qe+.04,3.22,-.6,.6,ot(y,.76)),kn(r,k,x+.056,mi(-.34,.34,2.45,3.05,.05),c("#0d131a")),kn(o,k,x+.062,mi(-.31,.31,2.48,3.02,.05),ot([1,.83,.52],.75));for(let E of[-.72,.72])Gn(s,k*(x+.07),E,1.4,2.9,.02,5,w);for(let E of[.5,.82])s.box(ct,...k>0?[1.2,1.58]:[-1.58,-1.2],E-.03,E,-.6,.6,c("#7C7F85"))});for(let k of[-1,1]){s.box(ct,-.42,.42,Qe,3.2,...k>0?[R,R+.03]:[-R-.03,-R],ot(y,.76));{let B=k*(R+.035);We(r,[[-.25,2.4,B],[.25,2.4,B],[.25,3,B],[-.25,3,B]],[0,0,k],c("#0d131a")),We(o,[[-.23,2.42,B+k*.006],[.23,2.42,B+k*.006],[.23,2.98,B+k*.006],[-.23,2.98,B+k*.006]],[0,0,k],[.8,.66,.42])}let E=k*(p-.14);for(let B of[-1.42,1.42])s.box(ct,B-.035,B+.035,Qe,V+.02,E-.035,E+.035,w);for(let B of[-.95,-.48,0,.48,.95])s.box(ct,B-.02,B+.02,Qe,2.25,E-.02,E+.02,w);for(let B of[1.75,2.25])s.box(ct,-1.42,1.42,B-.025,B+.025,E-.025,E+.025,w);A(B=>{for(let W of[1.75,2.25])s.box(ct,B*1.42-.025,B*1.42+.025,W-.025,W+.025,Math.min(E,k*(R+.9)),Math.max(E,k*(R+.9)),w);for(let W=0;W<3;W++){let nt=Bt(E,k*(R+.9),(W+1)/3);s.box(ct,B*1.42-.02,B*1.42+.02,Qe,2.25,nt-.02,nt+.02,w)}})}{let k=0;gs(s,{x:.75,y:Qe,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][k++%6])}if(e){let k=p;s.box(ct,-.14,.14,2.36,2.68,k-.12,k-.02,H),a.box(ct,-.1,.1,2.42,2.62,k-.02,k,[1,1,1]);for(let E of[-1.25,1.25])s.box(ct,E-.12,E+.12,1.34,1.6,k-.08,k,H),a.box(ct,E-.08,E+.08,1.39,1.55,k,k+.02,[1,1,1]);s.box(ct,.5,1.1,2.42,2.92,k-.1,k-.06,c("#F2C230"));for(let[E,B,W,nt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(ct,E,B,W,nt,k-.06,k-.05,H);{let E=(B,W)=>[B,W,k-.05];We(s,[E(.8,2.84),E(.86,2.84),E(.94,2.5),E(.9,2.5)],[0,0,1],H),We(s,[E(.98,2.84),E(1.04,2.84),E(.94,2.5),E(.9,2.5)],[0,0,1],H)}}l.push([0,-R+2.15,-R+3.6,2,2.4,"g"]),l.push([0,R-3.35,R-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-Nh,Nh],mk:l.map(y=>[y[1],y[2],y[3],y[4],y[5],y[6]||x+.06])}}function P_(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=Cs(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let u=o%4*256,f=Math.floor(o/4)*96;n.set(a,[u/1024,1-(f+96)/(e*96),(u+256)/1024,1-f/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(u+1,f+1,254,94),r.fillStyle=p,r.fillRect(u+8,f+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let d=(x,m,g,w)=>{r.font=`${w} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?u+4:u+128,m,246)};c?(d(l,f+32,54,700),d(c,f+76,32,600)):d(l,f+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function L_(i,t){let e=[],n=[],s=[];for(let[o,a,l,c,h,p]of i){let u=t.get(h);if(u)for(let f of[1,-1]){let[d,x]=f>0?[a,o]:[o,a],m=[[l,d,u[0],u[1]],[l,x,u[2],u[1]],[c,x,u[2],u[3]],[c,d,u[0],u[3]]];for(let g of[0,1,2,0,2,3])e.push(f*p,m[g][0],m[g][1]),n.push(f,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new Xn;return r.setAttribute("position",new ln(e,3)),r.setAttribute("normal",new ln(n,3)),r.setAttribute("uv",new ln(s,2)),r}function D_(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(f,d,x)=>[f,d,f,d,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let f=Wh(e),d=M("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>a(x,x+m,g)),base:x=>x<.15?ei(d,f(0),x<.1?0:.35):f(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:M(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let c=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(M),h=t?null:[e.top,e.top2,e.low,e.low2].map(M),p=t?M(r):null,u=t?f=>f<.15?s==="roof"||s==="split"?p:ei(c[0],M("#c3c9d1"),.5):s==="split"&&f<.6?p:f<.6?ei(c[0],c[1],f/.6):ei(c[1],c[2],(f-.6)/.4):f=>f<.15?ei(M(e.roof),h[0],f<.1?0:.35):f<.62?ei(h[0],h[1],f/.62):ei(h[2],h[3],(f-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:u,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function N_(i,t,e,n,s){let r=new De,o=new De,a=new De,l=new De,c=new De,h=new De,p=new De,u=new De,f=i.L,d=Gh,x=Wr,m=Xi,g=at=>m+(1-at)*x,w=-f/2,F=f/2,I=t<0?w+i.NZ:w,H=t>0?F-i.NZ:F,O=i.d.map(at=>w+f*at),S=i.DH,A=(at,Lt=0)=>$e(at*7+s*31,Lt+3),Q=M("#15181d"),Z=M("#2c3037"),D=M("#5d646e"),U=M("#0d131a"),z=Xr-.06,y=g(i.me?.13:.19),R=at=>1-(at-m)/x,V=(at,Lt)=>Bt(at[0],at[2],(Lt-w)/f),L=(at,Lt)=>Bt(at[1],at[3],(Lt-w)/f),k=(at,Lt,q,Y,rt)=>{for(let _t of i.st)kn(at,Lt,q,[[Y,g(L(_t,Y))],[rt,g(L(_t,rt))],[rt,g(V(_t,rt))],[Y,g(V(_t,Y))]],M(_t[4]))},E=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((at,Lt)=>at-Lt);{let at=[...E,R(z),R(y)].filter(q=>q>=.15).sort((q,Y)=>q-Y),Lt=[I,...O.flatMap(q=>[q-S,q+S]),H];for(let q of[1,-1]){for(let Y=0;Y<at.length-1;Y++){let rt=g(at[Y+1]),_t=g(at[Y]);if(!(_t-rt<.004))for(let Vt=0;Vt<Lt.length-1;Vt++)Vt%2&&(rt+_t)/2>z&&(rt+_t)/2<y||Ve(r,q,d,Lt[Vt],Lt[Vt+1],rt,_t,i.base((at[Y]+at[Y+1])/2))}for(let Y=0;Y<Lt.length-1;Y+=2)k(o,q,d+.004,Lt[Y],Lt[Y+1]);Ve(o,q,d+.006,I,H,m,m+.07,Z),o.box(ct,...q>0?[d-.02,d+.035]:[-d-.035,-d+.02],g(.15)-.025,g(.15)+.02,I,H,ot(i.base(.1),.75))}We(r,[[-d,m,w],[d,m,w],[d,m,F],[-d,m,F]],[0,-1,0],Q)}let B=e?9:5,W=[],nt=t>0?F:w,gt=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(at=>[V(at,nt),L(at,nt)])])].filter(at=>at>=.15).sort((at,Lt)=>Lt-at);for(let at of gt)W.push([d,g(at),1,0,at]);for(let at=1;at<B*2;at++){let Lt=at/(B*2)*Math.PI,q=Math.sin(Lt),Y=Math.cos(Lt);W.push([Math.sign(Y)*Math.pow(Math.abs(Y),.72)*d,g(.15)+Math.pow(q,.86)*x*.15,Y*.9,q+.12,.15-q*.15])}for(let at of[...gt].reverse())W.push([-d,g(at),-1,0,at]);for(let at=0;at<W.length-1;at++){let Lt=W[at],q=W[at+1],Y=(Lt[4]+q[4])/2;Y<.15&&We(r,[[Lt[0],Lt[1],I],[Lt[0],Lt[1],H],[q[0],q[1],H],[q[0],q[1],I]],[Lt[2]+q[2],Lt[3]+q[3],0],i.base(Y),[[Lt[2],Lt[3],0],[Lt[2],Lt[3],0],[q[2],q[3],0],[q[2],q[3],0]]);for(let[rt,_t]of[[w,-1],[F,1]])_t!==t&&We(r,[[Lt[0],Lt[1],rt],[q[0],q[1],rt],[q[0],m,rt],[Lt[0],m,rt]],[0,0,_t],ot(i.base(.9),.8))}if(t){let at=t<0?I:H,Lt=t<0?w:F,q=Mt=>(Mt-m)/x,Y=Mt=>{for(let Ut of i.st)if(Mt>=V(Ut,Lt)&&Mt<L(Ut,Lt))return M(Ut[4]);return i.base(Mt)},rt=e?8:4,_t=(Mt,Ut)=>{let $=1-Math.cos(Ut*Math.PI/2),ue=Math.sin(Ut*Math.PI/2);return[Mt[0]*(1-i.tp*$),m+(Mt[1]-m)*(1-.035*$*q(Mt[1])),at+t*(i.NZ*ue-i.lean*q(Mt[1])*ue*ue)]},Vt=(Mt,Ut)=>{let $=Math.sin(Ut*Math.PI/2);return[Mt[2]*(1-$*.8),Mt[3]*(1-$*.8)+$*.15,t*$]},Dt=M(i.face);for(let Mt=0;Mt<rt;Mt++)for(let Ut=0;Ut<W.length-1;Ut++){let $=W[Ut],ue=W[Ut+1],Re=Mt/rt,me=(Mt+1)/rt,ne=($[4]+ue[4])/2,Ce=i.me&&ne>.06&&ne<.56&&Re>=.24||i.cf&&ne>.13&&Re>=.24?Dt:Y(ne);We(r,[_t($,Re),_t($,me),_t(ue,me),_t(ue,Re)],[$[2]+ue[2],$[3]+ue[3],t*(Re+me)*.6],Ce,[Vt($,Re),Vt($,me),Vt(ue,me),Vt(ue,Re)])}let Ot=W.length-1,kt=[0,.12,t];for(let Mt=0;Mt<Ot/2-.5;Mt++){let Ut=W[Mt],$=W[Mt+1],ue=W[Ot-Mt-1],Re=W[Ot-Mt],me=(Ut[4]+$[4])/2;We(r,[_t(Ut,1),_t($,1),_t(ue,1),_t(Re,1)],kt,i.me?me<.56?Dt:Y(me):i.cf&&me>.13?Dt:Y(me))}let ht=(Mt,Ut,$=.012)=>{let ue=_t([Mt/(1-i.tp),g(Ut)],1);return[ue[0],ue[1],ue[2]+t*$]},bt=(Mt,Ut,$,ue,Re,me,ne)=>{for(let Ce of Ut<0&&$>0?[0]:[1,-1]){let ve=Ce||1;We(Mt,[ht(ve*Ut,Re,me),ht(ve*$,Re,me),ht(ve*$,ue,me),ht(ve*Ut,ue,me)],kt,ne)}},ee=(Mt,Ut,$,ue,Re,me)=>{for(let ne of[1,-1]){let Ce=[],ve=e?14:8;for(let J=0;J<ve;J++){let P=J/ve*6.2832;Ce.push(ht(ne*Ut+Math.cos(P)*ue,$+Math.sin(P)*ue/x,Re))}let Ue=ht(ne*Ut,$,Re);for(let J=0;J<ve;J++){let P=Ce[J],Rt=Ce[(J+1)%ve];We(Mt,[Ue,P,Rt,Rt],kt,me)}}};if(i.me)bt(a,-1.16,1.16,.2,.53,.014,U),bt(o,-.012,.012,.2,.53,.02,D),bt(o,-1.1,1.1,.905,.915,.012,D),bt(a,.62,1.2,.6,.68,.014,U),bt(p,.7,1.12,.615,.64,.03,[1,1,1]),bt(u,.7,1.12,.652,.668,.03,[1,1,1]),o.box(ct,-.28,.28,.62,.98,...t<0?[w-.28,w+.4]:[F-.4,F+.28],Z),bt(o,.2,.215,.3,.52,.03,Z);else{bt(o,.04,1.34,.225,.545,.01,D),bt(a,.08,1.3,.24,.53,.018,U),bt(o,.5,.52,.36,.53,.03,Z),bt(o,-.02,.02,.2,.93,.014,ot(i.base(.8),.6)),ee(o,1.02,.735,.2,.014,Z),ee(p,1.02,.735,.15,.03,[1,1,1]),ee(u,1.02,.86,.085,.03,[1,1,1]),ee(o,.55,.8,.1,.02,M("#2a2d34")),bt(o,.25,.42,.78,.83,.016,Q);let Mt=t<0?w:F;ma(o,Mt,t,e,.7);for(let Ut of[1,-1])o.box(ct,Ut*1.1-.5,Ut*1.1+.5,.35,.95,...t<0?[Mt-.02,Mt+.1]:[Mt-.1,Mt+.02],Z);for(let Ut of[1,-1]){let $=t<0?I+.12:H-1.3,ue=$+1.18;Ve(o,Ut,d+.006,$-.05,ue+.05,g(.55),g(.215),D),Ve(a,Ut,d+.012,$,ue,g(.535),g(.23),U),Ve(o,Ut,d+.02,$+.57,$+.62,g(.535),g(.23),D)}}i.led={e:t,P:[ht(-t*.74,.205,.03),ht(t*.74,.205,.03),ht(t*.74,.145,.03),ht(-t*.74,.145,.03)]},i.me&&(i.led.P=[ht(-t*.7,.185,.03),ht(t*.7,.185,.03),ht(t*.7,.12,.03),ht(-t*.7,.12,.03)]),bt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,Q)}let et=t?i.led.P:null,yt=0,vt=(at,Lt,q,Y,rt)=>{let _t=yt++,Vt=g(Y),Dt=g(q);for(let Ot of[1,-1]){let kt=_t*2+(Ot>0?1:0);if(kn(o,Ot,d+.008,mi(at-.06,Lt+.06,Vt-.06,Dt+.06,rt===2?.03:.13),D),kn(a,Ot,d+.014,mi(at,Lt,Vt,Dt,rt===2?.02:.1),U),A(kt,5)<.94&&kn(l,Ot,d+.018,mi(at+.03,Lt-.03,Vt+.03,Dt-.03,.05),ot(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let bt=Math.max(1,Math.round((Lt-at)/.62));for(let ee=0;ee<bt;ee++)if(A(kt,ee)<.8){let Mt=Bt(at,Lt,(ee+.5)/bt)+(A(kt,ee+20)-.5)*.16,Ut=A(kt,ee+30)<(i.me?.55:.35)?.2:0,$=Vt+.02;kn(o,Ot,d+.021,mi(Mt-.17,Mt+.17,$,$+.24+Ut,.07),ot(M(ti[A(kt,ee+40)*ti.length|0]),.55)),kn(o,Ot,d+.021,mi(Mt-.09,Mt+.09,$+.23+Ut,$+.44+Ut,.085,3),ot(M(Ni[A(kt,ee+60)*Ni.length|0]),.65))}}let ht=M("#cfd5db");if(rt===2)for(let bt of[.34,.67])Ve(o,Ot,d+.028,at,Lt,Bt(Vt,Dt,bt)-.018,Bt(Vt,Dt,bt)+.018,ht);if(rt){let bt=(at+Lt)/2;Ve(o,Ot,d+.028,bt-.02,bt+.02,Vt,Dt,ht)}}};{let at=[w+(t<0?i.me?3:99:.12),...O.flatMap(Lt=>[Lt-S-.12,Lt+S+.12]),F-(t>0?i.me?3:99:.12)];for(let Lt=0;Lt<at.length;Lt+=2){let q=at[Lt],Y=at[Lt+1];if(i.me)Y-q>.9&&vt(q+.2,Y-.2,.18,.56,0);else if(Y>q){let rt=Lt===0||Lt===at.length-2?2:3,_t=1.6;for(let Vt of b0(q,Y,rt,_t))vt(Vt,Vt+_t,.245,.525,i.ac?1:2)}}}let Ct=M(i.me?"#d8dbde":"#c9c4b4"),Nt=(at,Lt,q,Y)=>{let rt=Xr;o.box(ct,at-.11,at+.11,rt,rt+.8,Lt-.15,Lt+.15,M("#2b3240")),o.box(ct,at-.13,at+.13,rt+.78,rt+1.38,Lt-.2,Lt+.2,M(ti[A(q,71)*ti.length|0])),o.box(ct,at-.1,at+.1,rt+1.42,rt+1.66,Lt-.095,Lt+.095,M(Ni[A(q,72)*Ni.length|0])),o.box(ct,at-.11,at+.11,rt+1.6,rt+1.72,Lt-.105,Lt+.105,Q)};if(O.forEach((at,Lt)=>{for(let q of[1,-1]){let Y=at-S,rt=at+S,_t=q*.5,Vt=q*d,Dt=[q,0,0];if(We(o,[[_t,z,Y],[_t,z,rt],[_t,y,rt],[_t,y,Y]],Dt,Ct),We(l,[[_t+q*.02,z,Y],[_t+q*.02,z,rt],[_t+q*.02,y,rt],[_t+q*.02,y,Y]],Dt,i.ac?[.72,.7,.62]:[.62,.52,.34]),We(o,[[_t,z,Y],[Vt,z,Y],[Vt,y,Y],[_t,y,Y]],[0,0,1],ot(Ct,.8)),We(o,[[_t,z,rt],[Vt,z,rt],[Vt,y,rt],[_t,y,rt]],[0,0,-1],ot(Ct,.8)),We(o,[[_t,z,Y],[Vt,z,Y],[Vt,z,rt],[_t,z,rt]],[0,1,0],M("#6b655b")),We(o,[[_t,y,Y],[Vt,y,Y],[Vt,y,rt],[_t,y,rt]],[0,-1,0],ot(Ct,.6)),Gn(o,q*1.05,at,Xr,y,.022,5,M("#e3b93a")),i.ac)for(let Ot of[-1,1]){let kt=q>0?o:Ot<0?c:h,ht=Math.min(at,at+Ot*S),bt=Math.max(at,at+Ot*S),ee=d+.03;if(i.me)for(let Mt=0;Mt<E.length-1;Mt++){let Ut=Math.max(g(E[Mt+1]),z-.03),$=Math.min(g(E[Mt]),y+.03);$>Ut&&Ve(kt,q,ee,ht,bt,Ut,$,i.base((E[Mt]+E[Mt+1])/2))}else Ve(kt,q,ee,ht,bt,z-.03,y+.03,M(i.door));i.me&&Ve(kt,q,ee,ht,bt,y-.05,y+.03,i.base(.2)),k(kt,q,ee+.004,ht,bt),Ve(kt,q,ee+.008,Ot<0?bt-.025:ht,Ot<0?bt:ht+.025,z,y,Q);for(let Mt of[ht,bt])Ve(kt,q,ee+.006,Mt-.012,Mt+.012,z-.03,y+.03,D);kn(kt,q,ee+.008,mi(ht+.13,bt-.13,g(.55),g(.2),.1),D),kn(kt,q,ee+.012,mi(ht+.17,bt-.17,g(.54),g(.212),.08),U)}else{for(let Ot of[Y,rt])Ve(o,q,d+.01,Ot-.07,Ot+.07,z-.05,y+.07,M(i.door));Ve(o,q,d+.01,Y,rt,y,y+.07,M(i.door)),Ve(o,q,d+.012,Y,rt,z-.06,z,M("#aeb4bb"));for(let[Ot,kt]of[[-.5,.8],[.5,.8],[0,.45]])A(Lt*9+Ot*4,q+5)<kt&&Nt(q*(d-.3+(Ot?0:-.4)),at+Ot,Lt*9+Ot*4+q,q)}}}),i.ac)for(let at of O)for(let Lt of[1,-1])o.box(ct,...Lt>0?[d,d+.06]:[-d-.06,-d],y+.04,y+.1,at-S*2,at+S*2,D);{let at=g(0),Lt=M("#a5aab1");if(i.ac){for(let Y of[-f*.28,f*.28])if(o.box(ct,-1,1,at-.12,at+.2,Y-1.6,Y+1.6,Lt),o.box(ct,-.8,.8,at+.2,at+.25,Y-1.4,Y+1.4,M("#8b9098")),e)for(let rt of[-.75,.75])Gn(o,0,Y+rt,at+.25,at+.28,.46,14,Z)}else for(let Y=0;Y<7;Y++)if(!(n&&Math.abs(Y-3)<2))for(let rt of[-.6,.6])o.box(ct,rt-.16,rt+.16,at-.14,at+.07,Bt(w+2.2,F-2.2,Y/6)-.2,Bt(w+2.2,F-2.2,Y/6)+.2,Lt);for(let Y of[-1.05,1.05])o.box(ct,Y-.04,Y+.04,at-.17,at-.05,I+.4,H-.4,ot(Lt,.8));if(i.dz&&t){o.box(ct,-.7,.7,at-.1,at+.22,-1.6,1.6,M("#5b6068"));for(let Y of[-.8,.8])Gn(o,0,Y,at+.2,at+.42,.2,e?12:7,M("#3a3d43"),Q)}let q=i.me?[w+3.9,F-3.9]:[w+3.3,F-3.3];for(let[Y,rt,_t,Vt,Dt]of[[q[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,q[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(ct,-_t,_t,Vt,m,Y,rt,M(Dt)),e)for(let Ot of[1,-1])for(let kt=Y+.25;kt<rt-.4;kt+=.5)Ve(o,Ot,_t+.005,kt,kt+.3,Vt+.12,.94,ot(M(Dt),.72));for(let Y of[-.95,.95])o.box(ct,Y-.06,Y+.06,.9,m,I+.1,H-.1,Z);for(let Y of[-1,1])Y!==t&&o.box(ct,-.2,.2,.6,.92,...Y<0?[w-.34,w+.6]:[F-.6,F+.34],Z);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:u,bg:q,DC:O,ledP:et}}}function p0(i){let t=new De,e=M("#2B2D33"),n=M("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Bt(-qi/2,qi/2,r/s),a=Bt(-qi/2,qi/2,(r+1)/s),l=r%2?1.46:1.37;t.box(ct,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function m0(i,t,e,n,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a(je(c-.01,-1,1),h),u=a(je(c+.01,-1,1),h),f=a(c,Math.max(0,h-.01)),d=a(c,Math.min(1,h+.01)),x=[u[0]-p[0],u[1]-p[1],u[2]-p[2]],m=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],w=Math.hypot(...g)||1;return g=g.map(F=>F/w),g[2]>0?g.map(F=>-F):g};return{at:a,N:l,wf:o,shell(c,h,p,u,f){let d=[];for(let x=0;x<=p;x++)d.push(Math.sin((x/p-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],w=u((m+g)/2);for(let F=0;F<p;F++)We(c,[a(d[F],m),a(d[F+1],m),a(d[F+1],g),a(d[F],g)],[0,.05,-1],w,[l(d[F],m),l(d[F+1],m),l(d[F+1],g),l(d[F],g)]);for(let F of[1,-1]){let I=a(F,m),H=a(F,g),O=m<.1?.6:0;We(c,[I,H,[H[0],H[1],f],[I[0],I[1],f]],[F,O,0],w)}}for(let x=0;x<p;x++){let m=a(d[x],0),g=a(d[x+1],0);c.up(m,g,[g[0],g[1],f],[m[0],m[1],f],u(0))}},sheet(c,h,p,u,f=5,d=3){let x=(m,g)=>{let w=Bt(Bt(h[0][0],h[1][0],m),Bt(h[3][0],h[2][0],m),g),F=Bt(Bt(h[0][1],h[1][1],m),Bt(h[3][1],h[2][1],m),g),I=a(w,F),H=l(w,F);return[[I[0]+H[0]*p,I[1]+H[1]*p,I[2]+H[2]*p],H]};for(let m=0;m<f;m++)for(let g=0;g<d;g++){let w=x(m/f,g/d),F=x((m+1)/f,g/d),I=x((m+1)/f,(g+1)/d),H=x(m/f,(g+1)/d);We(c,[w[0],F[0],I[0],H[0]],w[1],u,[w[1],F[1],I[1],H[1]])}}}}var g0=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Bt(i[e][1],i[e+1][1],je((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function U_(i,t){let e=new De,n=new De,s=new De,r=new De,o=new De,a=new De,l=new De,c=Es/2-.55,h=1.55,p=A=>Xi+(1-A)*Wr,u=A=>M(A),f=u("#15181d"),d=u("#33353b"),x=u("#0d141c"),m=u(i.rail),g=u("#50565f"),w=u("#9aa0a8"),F=i.k==="hood",I=i.k==="dual",H=[1,1,1],O=(A,Q=-1)=>{let Z=-c,D=u("#2b2e34");for(let[U,z]of[[-1.4,0],[0,1.4]]){let y=U<0?[U,z]:[U,z];We(A,[[y[0],.95,Z+(U<0?.1:-.12)],[y[1],.95,Z+(U<0?-.12:.1)],[y[1],.28,Z+(U<0?-.3:.02)],[y[0],.28,Z+(U<0?.02:-.3)]],[0,0,-1],D);for(let R=0;R<4;R++){let V=(R+.5)/4,L=Bt(y[0],y[1],V),k=Z+(U<0?Bt(.08,-.16,V):Bt(-.16,.08,V))-.06;A.box(ct,L-.05,L+.05,.34,.9,k-.03,k,m)}}A.box(ct,-1.45,1.45,.94,1.06,Z-.02,Z+.4,d),ma(A,Z,-1,t)},S=(A,Q,Z,D,U,z,y,R,V)=>{let L=p(y),k=p(z);Ve(A,Q,Z+.004,D-.05,U+.05,L-.05,k+.05,ot(g,.8)),Ve(A,Q,Z+.009,D,U,L,k,V?u("#33363B"):f);for(let E=0;E<R;E++)if(V){let B=Bt(D,U,(E+.5)/R),W=(U-D)/R*.28;Ve(A,Q,Z+.02,B-W,B+W,L,k,u("#85888C"))}else{let B=Bt(L,k,(E+.5)/R),W=(k-L)/R*.28;Ve(A,Q,Z+.02,D,U,B-W,B+W,u("#6d7279"))}};if(!F&&!I){let A=i.k==="aero",Q=A?y=>1.77*Math.pow(je((.7-y)/.7),1.9):g0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),Z=m0(c,h,p,Q,A?1.15:.42,A?2.5:4.5),D=i.lou,U=y=>y<.035?u("#A9ADB3"):u(D?y<.6?i.body:y<.69?i.s1:y<.74?i.body:i.low:y<.58?i.body:y<.66?i.s1:y<.72?i.s2:i.low),z=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];Z.shell(e,z,t?22:12,U,0);for(let y of[1,-1]){let R=(V,L)=>[y*V,L];Z.sheet(n,[R(.05,.1),R(A?.74:.86,.1),R(A?.8:.9,.41),R(.05,.41)],.012,f),Z.sheet(s,[R(.075,.12),R(A?.71:.83,.12),R(A?.77:.87,.39),R(.075,.39)],.022,x),Z.sheet(n,[R(.3,.4),R(.33,.4),R(.5,.17),R(.48,.17)],.05,u("#20242b"),1,3),Z.sheet(n,[R(.52,.6),R(.82,.6),R(.82,.7),R(.52,.7)],.015,f,3,2),Z.sheet(r,[R(.69,.615),R(.79,.615),R(.79,.685),R(.69,.685)],.03,H,2,2),Z.sheet(o,[R(.55,.615),R(.65,.615),R(.65,.685),R(.55,.685)],.03,H,2,2),Z.sheet(n,[R(.3,.8),R(.9,.8),R(.9,.82),R(.3,.82)],.04,m,4,1)}Z.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,f,4,2);for(let y of[-.2,.03])Z.sheet(r,[[y,.48],[y+.17,.48],[y+.17,.56],[y,.56]],.03,H,2,2);for(let y of[1,-1]){let R=E=>-(c-E*Wr),V=h;kn(n,y,V+.004,(A?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([E,B])=>[R(E),p(B)]),g),kn(s,y,V+.01,(A?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([E,B])=>[R(E),p(B)]),x);let L=R(.92),k=R(.68);for(let E of[[L-.02,L],[k,k+.02]])Ve(n,y,V+.005,E[0]+.02-.02,E[1]+.01,p(.95),p(.09),g);Ve(n,y,V+.005,k,L,p(.095),p(.085),g),Ve(s,y,V+.01,k-.12-.46+0,k-.12,p(.36),p(.14),x);for(let E of[k+.09,L-.09-0])Gn(n,y*(V+.06),E+(E===k+.09,0),1.15,2.85,.02,5,m);for(let E of[.5,.78])n.box(ct,...y>0?[1.2,1.6]:[-1.6,-1.2],E-.03,E,L,k,u("#7C7F85"));if(D)for(let E of[1.6,2.05,2.5])S(n,y,V,R(E)+0,R(E)+1.05,.2,.51,t?7:4,0);else S(n,y,V,-5.4,-2.1,.17,.48,t?16:8,1),A||S(n,y,V,-1.55,-.75,.27,.39,4,0);Ve(n,y,V+.003,-c+3.2,0,p(.972),p(.96),g)}{let y=p(0);n.box(ct,-.95,.95,y-.02,y+.1,-6.6,-3.6,u("#8D9197")),n.box(ct,-.9,.9,y-.02,y+.22,-1.9,0,u("#7f848b")),n.box(ct,-.03,.03,y+.42,y+.47,-5.2,0,u("#4C4F55"));for(let R of[-5,-3.2,-1.4])Gn(n,0,R,y+.08,y+.43,.07,7,u("#7A3A2C"));Nn(n,.35,.4,y+.1,-6.9,.07,6,w);for(let R of[-.45,-.2])n.box(ct,R-.05,R+.05,y,y+.12,-8.2,-7.7,u("#c7ccd2"))}n.box(ct,-1.3,1.3,.42,Xi,-2.9,-1.7,u("#57534F")),n.box(ct,-1.35,1.35,.36,Xi,-1.4,0,u("#6A6561")),O(n),We(e,[[-h,Xi,-c+.3],[h,Xi,-c+.3],[h,Xi,0],[-h,Xi,0]],[0,-1,0],f);for(let y of[e,n,s])Fu(y)}else{let A=u(i.body),Q=u(i.deck),Z=p(.86),D=(z,y,R,V,L=.95)=>{n.box(ct,z-.02,z+.02,Z+L-.04,Z+L,y,R,m),n.box(ct,z-.015,z+.015,Z+L*.5,Z+L*.5+.03,y,R,m);for(let k=0;k<=V;k++){let E=Bt(y,R,k/V);n.box(ct,z-.02,z+.02,Z,Z+L,E-.02,E+.02,m)}},U=(z,y,R,V,L,k=1)=>{let B=[[z,Z],[z,Bt(Z,y,.22)],[z,p(.6)],[z,p(.51)],[z,p(.36)],[z,p(.34)],[z,y-.28],[z-.084,y-.084],[z-.28,y],[0,y]].filter((W,nt,gt)=>!nt||W[1]>=gt[nt-1][1]);for(let W of[1,-1])for(let nt=0;nt<B.length-1;nt++){let gt=B[nt],et=B[nt+1],yt=[(et[1]-gt[1])*W,gt[0]-et[0],0],vt=Math.hypot(yt[0],yt[1])||1;if(!(vt<.001)&&(We(e,[[W*gt[0],gt[1],R],[W*et[0],et[1],R],[W*et[0],et[1],V],[W*gt[0],gt[1],V]],yt.map(Ct=>Ct/vt),L(1-((gt[1]+et[1])/2-Xi)/Wr)),k))for(let[Ct,Nt]of[[R,-1],[V,1]])We(e,[[W*gt[0],gt[1],Ct],[W*et[0],et[1],Ct],[0,et[1],Ct],[0,gt[1],Ct]],[0,0,Nt],L(1-((gt[1]+et[1])/2-Xi)/Wr))}};e.box(ct,-1.52,1.52,Xi-.08,Z,-c,c,Q);for(let z of[1,-1])Ve(n,z,1.525,-c,c,Z-.05,Z-.02,u("#d9dce0"));Nn(n,-1.2,1.2,.62,-1.1,.36,t?14:8,u("#4E4A48")),n.box(ct,-1.2,1.2,.28,Xi-.1,-1.1,1.1,u("#4E4A48")),Nn(n,-1.2,1.2,.62,1.1,.36,t?14:8,u("#4E4A48"));for(let z of[1,-1])for(let y of[1,-1])for(let R=0;R<3;R++)n.box(ct,...z>0?[1.25,1.56]:[-1.56,-1.25],.42+R*.24,.45+R*.24,y*(c-.45)-.28,y*(c-.45)+.28,m);{let z=new De;O(z),Fu(z);for(let y of["p","n","c"])for(let R of z[y])n[y].push(R)}if(I){let z=W=>u(W<.34?i.body:W<.51?i.w:W<.64?i.ye:i.body),y=W=>u(W<.54?i.cab:W<.67?i.ye:i.body),R=-c+3.35,V=new De,L=new De,k=new De,E=m0(c-.12,1.5,p,g0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);U(1.18,p(.05),R,-R,z,0),E.shell(V,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,y,R),We(V,[[-1.5,Z,R],[1.5,Z,R],[1.5,p(.03),R],[-1.5,p(.03),R]],[0,0,1],u(i.cab));for(let W of[1,-1]){let nt=(et,yt)=>[W*et,yt],gt=et=>-(c-et*Wr);E.sheet(L,[nt(.05,.13),nt(.82,.13),nt(.86,.43),nt(.05,.43)],.012,f),E.sheet(k,[nt(.08,.15),nt(.79,.15),nt(.83,.41),nt(.08,.41)],.022,x),E.sheet(L,[nt(.3,.42),nt(.33,.42),nt(.5,.2),nt(.48,.2)],.05,f,1,3),E.sheet(L,[nt(.5,.69),nt(.82,.69),nt(.82,.78),nt(.5,.78)],.015,f,3,2),E.sheet(r,[nt(.68,.7),nt(.8,.7),nt(.8,.77),nt(.68,.77)],.03,H,2,2),E.sheet(o,[nt(.53,.7),nt(.64,.7),nt(.64,.77),nt(.53,.77)],.03,H,2,2);for(let[et,yt]of[[.4,.6],[.68,.92]])Ve(L,W,1.505,gt(yt)-.04-0,gt(et)+.04-0,p(.44),p(.14),g),Ve(k,W,1.512,gt(yt),gt(et),p(.42),p(.16),x)}E.sheet(L,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,f,4,2);for(let W of[-.19,.03])E.sheet(r,[[W,.57],[W+.16,.57],[W+.16,.65],[W,.65]],.03,H,2,2);for(let[W,nt]of[[V,e],[L,n],[k,s]]){Fu(W);for(let gt of["p","n","c"])for(let et of W[gt])nt[gt].push(et)}for(let W of[-1.46,1.46])D(W,R+.1,-R-.1,t?11:7);for(let W of[1,-1]){S(n,W,1.18,-R-3.6,-R-.4,.18,.72,t?16:8,1);for(let nt=0;nt<=6;nt++){let gt=Bt(R+.4,-R-4.1,nt/6);if(Ve(n,W,1.186,gt-.012,gt+.012,Z,p(.14),g),nt<6&&t)for(let et=0;et<5;et++)Ve(n,W,1.187,gt+.25,gt+.95,p(.3+et*.04),p(.315+et*.04),ot(A,.55))}}let B=p(.05);for(let W of[-3.4,-1.9,3.6])Gn(n,0,W,B-.02,B+.12,.55,t?14:8,ot(A,.75),f);n.box(ct,-.25,.25,B,B+.34,.3,1.2,u("#3E4046"))}else{let z=E=>u(E>=.36&&E<.6?i.band:i.body),y=-c+1.35,R=y+1.35,V=R+2.1,L=c-1.35;U(1.05,p(.1),y,R+.1,z),U(1.15,p(.07),V-.1,L,z);{let B=p(-.03),W=p(.12);for(let nt of[1,-1]){for(let[gt,et]of[[.12,.36],[.36,.6],[.6,.86]])Ve(e,nt,1.5,R,V,p(et),p(gt),z((gt+et)/2));We(e,[[nt*1.5,W,R],[nt*1.5,W,V],[nt*.9,B,V],[nt*.9,B,R]],[nt*.6,.8,0],ot(A,.75));for(let[gt,et]of[[R+.18,R+.95],[R+1.12,R+1.9]])kn(n,nt,1.5+.006,mi(gt-.06,et+.06,2.6,3.45,.08),u("#E8E4D8")),kn(s,nt,1.5+.014,mi(gt,et,2.66,3.39,.06),x)}e.up([-.9,B,R],[.9,B,R],[.9,B,V],[-.9,B,V],ot(A,.75));for(let[nt,gt]of[[R,-1],[V,1]]){for(let[et,yt]of[[.12,.36],[.36,.6],[.6,.86]])We(e,[[-1.5,p(yt),nt],[1.5,p(yt),nt],[1.5,p(et),nt],[-1.5,p(et),nt]],[0,0,gt],z((et+yt)/2));We(e,[[-1.5,W,nt],[1.5,W,nt],[.9,B,nt],[-.9,B,nt]],[0,0,gt],A);for(let et of[1,-1]){let yt=(Ct,Nt)=>et>0?[Ct,Nt]:[-Nt,-Ct],vt=gt*.012;for(let[Ct,Nt,at,Lt]of[[.03,u("#E8E4D8"),n,0],[0,x,s,gt*.008]]){let[q,Y]=yt(1.1-Ct,1.42+Ct);We(at,[[q,2.66-Ct,nt+vt+Lt],[Y,2.66-Ct,nt+vt+Lt],[Y,3.38+Ct,nt+vt+Lt],[q,3.38+Ct,nt+vt+Lt]],[0,0,gt],Nt)}}}}for(let[E,B,W]of[[r,y,-1],[a,L,1]]){let nt=p(.16);n.box(ct,-.34,.34,nt-.16,nt+.16,...W<0?[B-.08,B]:[B,B+.08],f);for(let gt of[-.16,.16])E.box(ct,gt-.11,gt+.11,nt-.11,nt+.11,...W<0?[B-.1,B-.08]:[B+.08,B+.1],H)}for(let E of[-.75,.75])o.box(ct,E-.08,E+.08,2,2.16,y-.04,y-.01,H);for(let E of[-1.46,1.46])D(E,V+.1,c-.1,t?9:6),D(E,-c+.1,R-.1,2);for(let E of[-c+.08,c-.08])for(let B of[[-1.46,-.45],[.45,1.46]]){n.box(ct,B[0],B[1],Z+.91,Z+.95,E-.02,E+.02,m);for(let W of B)n.box(ct,W-.02,W+.02,Z,Z+.95,E-.02,E+.02,m)}for(let E of[1,-1]){S(n,E,1.15,L-3,L-.4,.2,.7,t?13:7,1);for(let B=0;B<=7;B++){let W=Bt(V+.3,L-3.4,B/7);if(Ve(n,E,1.156,W-.012,W+.012,Z,p(.18),g),B<7&&t&&B%2===0)for(let nt=0;nt<6;nt++)Ve(n,E,1.157,W+.2,W+.85,p(.26+nt*.045),p(.28+nt*.045),ot(A,.5))}}let k=p(.07);for(let E of[L-1,L-2.5])Gn(n,0,E,k-.02,k+.1,.6,t?14:8,ot(A,.75),f);n.box(ct,-.2,.2,k,k+.32,.6,1.4,u("#3E4046")),n.box(ct,-.5,.5,k-.02,k+.12,-1.6,-.4,ot(A,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!F&&!I}}var pa=1.75,ku=.54;function F_(i){let t=new De,e=M("#4A4644"),n=M("#8a847e"),s=M("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];js(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),js(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),js(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-pa,0,pa])t.box(ct,...a(1.02,1.22),ku-.18,.78,l-.24,l+.24,M("#5d5854")),Nn(t,...a(1.22,1.27),ku,l,.13,r,n,s);for(let l of[-pa/2,pa/2])for(let c=0;c<(i?4:2);c++)Gn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?n:s);Nn(t,...a(1.16,1.3),.86,-2.15,.12,r,M("#33302E")),Nn(t,...a(1.16,1.3),.86,2.15,.12,r,M("#33302E"))}return t.box(ct,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function O_(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new Qo(t);return n.colorSpace=Ai,n.anisotropy=8,n}var vc=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function vi(i,t,e,n,s,r,o,a){let l=vc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,n+c[2]*s*h]});for(let[c,h,p]of vc.f)i.tri(l[c],l[h],l[p],ot(o,.82+(vc.v[c][1]+vc.v[h][1]+vc.v[p][1])/3*.26))}function jn(i,t,e,n,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let u=p/5*6.2832,f=(p+1)/5*6.2832;i.quad([t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+l+Math.cos(u)*o,e+s,n+c+Math.sin(u)*o],[t+l+Math.cos(f)*o,e+s,n+c+Math.sin(f)*o],a)}}var un=(i,t)=>i[t()*i.length|0];function x0(i,t,e,n,s,r,o,a){let l=ot(M(un(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,u=(o()-.5)*2.6,f=(o()-.5)*2.6,d=a?6:8,x=o()*6,m=[t+u,e+p,n+f];jn(i,t,e,n,p,.2,.13,M("#8a7355"),u,f);for(let g=0;g<d;g++){let w=x+g/d*6.2832,F=Math.cos(w),I=Math.sin(w),H=2.6+o()*.9,O=[m[0]+F*H*.55,m[1]+.55,m[2]+I*H*.55],S=[m[0]+F*H,m[1]-.9-o()*.6,m[2]+I*H],A=.42,Q=[O[0]-I*A,O[1]-.16,O[2]+F*A],Z=[O[0]+I*A,O[1]-.16,O[2]-F*A],D=ot(l,.6);i.tri(m,Q,O,l),i.tri(m,O,Z,l),i.tri(Q,S,O,l),i.tri(O,S,Z,l),i.tri(m,O,Q,D),i.tri(m,Z,O,D),i.tri(Q,O,S,D),i.tri(O,Z,S,D)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let u=8+o()*9,f=u*.2,d=ot(M(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;jn(i,t,e,n,u*.25,.25,.2,M("#5a4433"));for(let m=0;m<3;m++){let g=e+u*(.16+m*.25),w=g+u*.36,F=f*(1-m*.26);for(let I=0;I<x;I++){let H=I/x*6.2832,O=(I+1)/x*6.2832;i.tri([t+Math.cos(O)*F,g,n+Math.sin(O)*F],[t+Math.cos(H)*F,g,n+Math.sin(H)*F],[t,w,n],ot(d,1+m*.1))}}return}if(p<s.pine+s.pop){let u=10+o()*7;jn(i,t,e,n,u*.4,.2,.14,M("#8d8573")),vi(i,t,e+u*.55,n,u*.1,u*.46,ot(M(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;jn(i,t,e,n,h+.6,.22*c,.15*c,M("#6b5138")),vi(i,t,e+h+1.5*c,n,2.3*c,1.9*c,l,o),a||vi(i,t+(o()-.5)*2.2*c,e+h+2.5*c,n+(o()-.5)*2.2*c,1.5*c,1.3*c,ot(l,1.12),o)}var B_=(i,t,e,n,s,r)=>vi(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,ot(M(un(s.lf,r)),.9),r),w0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],k_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],z_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Zs(i,t,e,n,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,u)=>ce(t,e,p,u);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function G_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,l=a?o*1.9:o,c=M(un(w0,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,M(un(k_,n)),c):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,ot(c,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,M("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let u of[-r*.27,r*.2])n()<.72&&Zs(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,u,u+1.1,1)}function V_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,l=M(un(z_,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,ot(l,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,ot(l,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,ot(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,M(un(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>n()<.62?1:.22;for(let u=0;u<o;u++){let f=u*3.1+1;for(let d of[1,-1])for(let x=0;x<c;x++)if(n()<.78){let m=-r/2+(x+.22)*r/c;Zs(t,e,d*(s/2+.04),d,f,f+1.35,m,m+r/c*.56,p())}for(let d=0;d<h;d++)if(n()<.75){let x=-s/2+(d+.22)*s/h,m=x+s/h*.56,g=p(),w=[g,.8*g,.5*g],F=r/2+.04;t.quad(ce(e,x,f,F),ce(e,m,f,F),ce(e,m,f+1.35,F),ce(e,x,f+1.35,F),w),t.quad(ce(e,m,f,-F),ce(e,x,f,-F),ce(e,x,f+1.35,-F),ce(e,m,f+1.35,-F),w)}}}var go=(i,t,e,n,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;i.tri(ce(t,e+Math.cos(p)*s,r,n+Math.sin(p)*s),ce(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),ce(t,e,o,n),l)}},H_=(i,t,e,n,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,n,s),h=o(-e,n,s),p=o(-e,-1,-s),u=o(e,-1,-s),f=o(e,n,-s),d=o(-e,n,-s);i.quad(a,l,c,h,r),i.quad(u,p,d,f,r),i.quad(l,u,f,c,r),i.quad(p,a,h,d,r),i.up(h,c,f,d,ot(r,1.1))},W_=new Set(["mangrove","flamingo","salt"]),_o=(i,t,e,n)=>{let s=ce(i,t,e,n);return{...i,x:s[0],y:s[1],z:s[2]}},$s={strawrow(i,t,e){for(let n=0;n<5;n++){let s=n*1.7-3.4;i.box(t,s-.45,s+.45,-.5,.22,-12,12,M("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){i.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,ot(M("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;i.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,M("#e02b3a"))}}}gs(i,_o(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(i,t,e){for(let n=0;n<3;n++){let s=n*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,p=.8+Math.sin(a)*2.7,u=ot(M("#eef4f4"),r%2?.94:1);i.quad(ce(t,l,h,11),ce(t,c,p,11),ce(t,c,p,-11),ce(t,l,h,-11),u);for(let f of[11,-11]){let d=ce(t,s,.6,f),x=ce(t,l,h,f),m=ce(t,c,p,f);f>0?i.tri(d,m,x,ot(u,.88)):i.tri(d,x,m,ot(u,.88))}}i.box(t,s-3.1,s+3.1,-.6,.8,-11,11,M("#dfe8e8"))}},stall(i,t,e){i.box(t,-2.6,2.6,-.4,1,-.8,.8,M("#a8764a"));for(let n of[-2.5,2.5])for(let s of[-1.4,1.4])i.box(t,n-.06,n+.06,-.4,2.6,s-.06,s+.06,M("#6a4a2e"));for(let n=0;n<6;n++)i.box(t,n-3,n-2,2.6,2.75,-1.7,1.7,M(n%2?"#f6f2ea":"#e02b3a"));for(let n=0;n<12;n++){let s=-2.3+n*.42;i.box(t,s-.15,s+.15,1,1.24,-.4,.4,M("#e02b3a"))}gs(i,_o(t,0,0,-1.3),e),gs(i,_o(t,1.2,0,1.6),e)},flowers(i,t,e){let n=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=n[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;i.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,M(e()<.7?s:n[e()*4|0]))}},wada(i,t,e){let n=M("#6e675a"),s=M("#8a5a34");i.box(t,-5,5,-1,6,-15,15,n),i.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])i.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,M("#2e2018"))}i.gable(t,-6,6,10,3,-14.5,14.5,M("#a3482c"),s);for(let r of[-5.05,5.05])i.box(t,r-.06,r+.06,-1,4,-1.9,1.9,M("#241a12")),i.box(t,r-.06,r+.06,4,5,-1.1,1.1,M("#241a12"));for(let r of[-15,15])jn(i,...ce(t,5,-1,r),9.5,2.6,2.1,n);i.box(t,-.08,.08,13,20,-.08,.08,M("#4a3a2a")),i.box(t,-.03,.03,17.6,19.8,.08,3.4,M("#f26a1b"))},buruj(i,t,e){let n=M("#6e675a");jn(i,...ce(t,0,-2,0),10,5,4.1,n),i.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,ot(n,1.1));for(let s=0;s<10;s++){let r=s*.6283;i.box(_o(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,ot(n,.9+e()*.2))}i.box(t,-1.7,1.7,-2,5,-18,-4,ot(n,.95)),i.box(t,-1.7,1.7,-2,5,4,18,ot(n,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&i.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,n);i.box(t,-.35,.35,8.3,8.95,-.5,4.6,M("#24262a")),i.box(t,-.07,.07,8,15,-.07,.07,M("#4a3a2a")),i.box(t,-.03,.03,12.7,14.8,.07,2.9,M("#f26a1b"))},chhatri(i,t,e){let n=M("#e0bc92");i.box(t,-3,3,-1,.8,-3,3,ot(n,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;i.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,n)}i.box(t,-2.9,2.9,4,4.4,-2.9,2.9,ot(n,1.06));let s=ce(t,0,4.5,0);vi(i,...s,2.3,2.1,M("#f2e2c6"),()=>.5),i.box(t,-.07,.07,6.4,7.6,-.07,.07,M("#d8a52e"))},palace(i,t,e){let n=M(un(["#e6a883","#f2e6d0","#e6c49a"],e)),s=ot(n,.72);i.box(t,-8,8,-2,9,-30,30,n),i.box(t,-6,6,9,15,-21,21,ot(n,1.05)),i.box(t,-4,4,15,20,-9,9,n);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;i.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),i.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let p of[-.7,.7])i.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*p-.2,a+l*p+.2,n);i.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,ot(n,1.08));let c=ce(t,r,o+3.1,a);vi(i,...c,l*.95,l*.9,M("#f6ead4"),()=>.5),i.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,M("#d8a52e"))}},lakepalace(i,t,e){i.box(t,-14,14,-4,1.4,-36,36,M("#d8c6a8")),$s.palace(i,_o(t,0,3,0),()=>.5);for(let n=0;n<10;n++){let s=n*7-31.5,r=ce(t,n%2?11:-11,1.4,s);jn(i,...r,2.4,.25,.2,M("#6b5138")),vi(i,r[0],r[1]+3.4,r[2],1.7,1.6,M("#4f8a44"),e)}},bamboo(i,t,e){for(let n=0;n<16;n++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=ot(M(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,p=c+Math.sin(s)*o,u=.09,f=ce(t,l-u,-.5,c),d=ce(t,l+u,-.5,c),x=ce(t,h+u,r,p),m=ce(t,h-u,r,p);i.quad(f,d,x,m,a),i.quad(d,f,m,x,a);let g=ce(t,h,r*.86,p);vi(i,...g,.95,.8,ot(a,.9),e)}},chital(i,t,e){for(let n=0;n<6;n++){let s=_o(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=M("#b5703a");i.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])i.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,ot(r,.8));i.box(s,-.1,.1,1.05,1.75,.5,.72,r),i.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])i.box(s,-.235,.235,.98,1.06,o,o+.08,M("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])i.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,M("#6a4a2e")),i.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,M("#6a4a2e"))}},tigers(i,t,e){let n=M("#e8862a"),s=M("#221a14"),r=M("#f8eedc");i.box(t,-.3,.3,.6,1.2,-1,1,n),i.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])i.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,n);for(let o=0;o<7;o++)i.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);i.box(t,-.27,.27,.85,1.38,1,1.5,n),i.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])i.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);i.box(t,-.05,.05,1,1.1,-1.8,-1,n),i.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(i,t,e){let n=M("#5a7040"),s=M("#1e2022");i.box(t,-.85,.85,.5,1.15,-2.1,2.1,n),i.box(t,-.8,.8,1.15,1.25,.9,2.05,ot(n,1.1)),i.box(t,-.8,.8,1.15,1.7,.8,.86,M("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])i.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;i.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,M(un(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),i.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,M("#8a5a3a"))}},fboat(i,t,e){let n=M(un(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=M("#f4e9cf"),r=(l,c,h)=>ce(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),p=r(l*o[c+1][0],a[c+1],o[c+1][2]),u=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),f=r(l*o[c][0]*.45,o[c][1],o[c][2]);i.quad(h,p,u,f,n),i.quad(f,u,p,h,n)}i.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),i.box(t,-.5,.5,.2,1.2,3.1,3.5,n),i.box(t,-.06,.06,.6,4.4,-.2,-.08,M("#6a4a2e")),i.box(t,.06,1.2,3.6,4.3,-.17,-.12,M("#ef6c2a"))},trawler(i,t,e){let n=M(un(["#2f6ea8","#b8433a","#2e8c5a"],e));i.box(t,-2.1,2.1,-1,1.3,-6,6,n),i.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,n,n),i.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,M("#f4c63a")),i.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,M("#f2efe6")),i.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,M("#2b3a48")),i.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,n),i.box(t,-.1,.1,1.6,8.5,-1.2,-1,M("#6a4a2e")),i.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,M("#ef6c2a"))},seafort(i,t,e){let n=M("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,p=Math.sin(a)*38,u=11,f=ot(n,.88+e()*.2);i.quad(ce(t,h,-4,p),ce(t,l,-4,c),ce(t,l,u,c),ce(t,h,u,p),f),i.quad(ce(t,l,-4,c),ce(t,h,-4,p),ce(t,h,u,p),ce(t,l,u,c),ot(f,.8)),jn(i,...ce(t,l,-4,c),17,5.4,4.8,ot(n,.95)),i.up(ce(t,0,9,0),ce(t,l,9,c),ce(t,h,9,p),ce(t,0,9,0),M("#8e9a58"))}i.box(t,-9,4,9,15,-6,5,M("#8a8070"));for(let r=0;r<7;r++){let o=ce(t,(e()-.5)*70,9,(e()-.5)*38);jn(i,...o,5,.3,.2,M("#6b5138")),vi(i,o[0],o[1]+6,o[2],2.6,2.2,M("#3f7d3a"),e)}i.box(t,-.2,.2,9,30,-.2,.2,M("#4a4038")),i.box(t,.2,7,24.6,29.6,-.06,.06,M("#ff7a1a"))},mangorow(i,t,e){for(let n=0;n<2;n++)for(let s=0;s<4;s++){let r=ce(t,n*8.5-4+e(),-.3,s*8-12+e()),o=ot(M("#34703a"),.85+e()*.3);jn(i,...r,2.4,.34,.24,M("#5f4a36")),vi(i,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,p=M(e()<.7?"#f6b52c":"#e8842a"),u=r[0]+Math.cos(l)*h,f=r[2]+Math.sin(l)*h;i.box({x:u,y:c,z:f,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,p)}}},crates(i,t,e){for(let n=0;n<9;n++){let s=n%3*1.25-1.8,r=n<6?0:.62,o=(n<6?n/3|0:.5)*1-.5;i.box(t,s,s+1.1,r,r+.55,o,o+.85,M("#b98a52")),i.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,M("#f6b52c"))}},deepmala(i,t,e){let n=M("#57524e");i.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,ot(n,1.2)),jn(i,...ce(t,0,1.2,0),12,1.5,.7,n);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;i.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,M("#c9a45a"))}i.box(t,-.9,.9,13.2,13.7,-.9,.9,ot(n,1.2))},ghats(i,t,e){let n=M("#b5aca0");for(let s=0;s<8;s++)i.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,ot(n,.8+s*.035));for(let s of[-15,15])i.box(t,-3,1,.4,4.4,s-2,s+2,M("#e9dcc0")),go(i,t,-1,s,2.5,4.4,9.4,8,M("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;i.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,M(un(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),i.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,M("#8a5a3a"))}for(let s of[-8,0,8])i.box(t,-9.6,-9.5,-3,3.2,s,s+.1,M("#6a4a2e")),i.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,M("#f26a1b"))},cave(i,t,e){let n=M("#6a6656"),s=M("#1d1a15"),r=M("#a39a7e"),o=46,a=24;i.box(t,-16,10,-12,a,-o,o,n,M("#8e8a56")),i.box(t,-16,11.5,7.5,9,-o-2,o+2,ot(n,.8)),i.box(t,-18,7,a,a+9,-o*.7,o*.8,ot(n,1.1),M("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,p=h?7.4:5.4,u=h?13:6.6;if(i.box(t,10,10.1,0,u,c-p,c+p,s),h)for(let f=0;f<6;f++){let d=p*(1-f*f/30);i.box(t,10,10.14,u+f*.8,u+f*.8+.8,c-d*.8,c+d*.8,s)}for(let f=0;f<5;f++){let d=c-p+.6+f*(p*2-1.2)/4;i.box(t,10.1,11.6,0,u,d-.55,d+.55,r),i.box(t,10.1,11.9,u-.9,u,d-.95,d+.95,ot(r,.9))}i.box(t,10,12.2,u,u+1,c-p-.8,c+p+.8,ot(r,.95)),i.box(t,10,13.4,-1.5,0,c-p-1,c+p+1,ot(r,.8))}},mangrove(i,t,e){let n=ot(M(un(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=ce(t,a*1.1,s-.3,l*1.1),h=ce(t,a*.2,1,l*.2);i.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],M("#5d4a36")),i.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],M("#5d4a36"))}vi(i,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,n,e)},salt(i,t,e){for(let n=0;n<5;n++)go(i,t,n%2*3.4-1.7,n*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,ot(M("#f2f4f3"),.92+e()*.08));i.box(t,-5,5,-.6,.05,-8,-7.6,M("#8d7d64")),i.box(t,-5,5,-.6,.05,7.6,8,M("#8d7d64"))},flamingo(i,t,e){for(let n=0;n<9;n++){let s=(e()-.5)*11,r=(e()-.5)*11,o=ot(M("#f3a1b0"),.9+e()*.15),a=e()<.5,l=M("#d9657c");i.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),i.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),i.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),i.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),i.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(i,t,e){let n=M("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;i.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,n)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])i.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,n);for(let o of[-r,r])i.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,n)}for(let s of[20,24,28])i.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,n)},buffalo(i,t,e){$s.cow(i,t,e,"#33302f")},paddy(i,t,e){for(let n=0;n<4;n++){let s=.05+n*.35,r=n*4.6-9,o=ot(M("#7ccc54"),.9+e()*.2);i.box(t,r,r+4.4,s-2,s,-9,9,o),i.box(t,r-.25,r+.1,s-2,s+.2,-9,9,M("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;i.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,ot(o,1.12))}}},fort(i,t,e){let n=M("#5f5a50"),s=26+e()*16,r=44,o=34,a=M("#8f8a58"),l=M("#6b6656"),c=(d,x,m)=>[[-d,m,-x*.5],[-d*.5,m,-x],[d*.5,m,-x],[d,m,-x*.5],[d,m,x*.5],[d*.5,m,x],[-d*.5,m,x],[-d,m,x*.5]].map(g=>ce(t,...g)),h=c(r*2.3,o*2.6,-14).map(d=>t.gy?[d[0],t.gy(d)-3,d[2]]:d),p=c(r*1.2,o*1.2,s*.62),u=c(r,o,s);for(let d=0;d<8;d++){let x=(d+1)%8;i.quad(h[x],h[d],p[d],p[x],ot(a,.9+e()*.14)),i.quad(p[x],p[d],u[d],u[x],ot(l,.86+e()*.2))}for(let d=1;d<7;d++)i.up(u[0],u[d],u[d+1],u[0],ot(a,1.06));for(let d=0;d<8;d++){let x=(d+1)%8,m=u[d],g=u[x],w=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let F=0;F<w;F++){let I=(F+.5)/w,H=Bt(m[0],g[0],I),O=Bt(m[2],g[2],I),S={x:H,y:m[1],z:O,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},A=Math.hypot(g[0]-m[0],g[2]-m[2])/w/2;H_(i,S,A,3.4+F%2*.9,.7,ot(n,.9+e()*.2))}jn(i,m[0],m[1]-3,m[2],9,3.4,2.9,ot(n,.95))}i.box(t,-.15,.15,s,s+13,-.15,.15,M("#4a4038"));let f=M("#ff7a1a");for(let d of[0,.05])i.quad(ce(t,.1,s+12.8,d),ce(t,.1,s+8.4,d),ce(t,5.4,s+9,d),ce(t,5.4,s+12.2,d),f,[0,1,0]);i.quad(ce(t,5.4,s+12.2,0),ce(t,5.4,s+9,0),ce(t,.1,s+8.4,0),ce(t,.1,s+12.8,0),f,[0,1,0]),i.box(t,8,14,s,s+4,-3,3,M("#8a8070")),i.gable(t,7.6,14.4,s+4,2,-3.4,3.4,M("#7a4a34"),M("#8a8070"))},sheep(i,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?M("#4a4038"):ot(M("#ece4d4"),.88+e()*.14);i.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),i.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,ot(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])i.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,ot(a,.6))}let n=5.6;i.box(t,n-.22,n+.22,0,1.4,-.15,.15,M("#f2ede0")),i.box(t,n-.12,n+.12,1.42,1.66,-.12,.12,M("#8a5a3a")),i.box(t,n-.2,n+.2,1.62,1.84,-.2,.2,M("#c8322e")),i.box(t,n+.36,n+.41,0,1.9,-.02,.03,M("#6a5138"))},cane(i,t,e){let n=5+e()*3,s=8+e()*5,r=2.5+e()*.7;i.box(t,-n,n,-1.2,r*.55,-s,s,ot(M("#5f8f36"),.8));for(let o=-n;o<=n;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,u=Math.cos(p)*.55,f=Math.sin(p)*.55,d=ot(M("#7cb046"),.78+e()*.4),x=ce(t,l,h,c),m=ce(t,l+u,r*.5,c+f),g=ce(t,l-u,r*.5,c-f);i.tri(m,x,g,d,[0,1,0]),i.tri(g,x,m,d,[0,1,0]),e()<.22&&i.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,M("#e2d8c2"))}},mill(i,t,e){let n=M("#c4c9cc");i.box(t,-10,10,-1,9,-26,10,n);for(let s=0;s<3;s++)i.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,M("#7a8894"),n);i.box(t,-6,6,-1,14,10,20,ot(n,.9)),jn(i,...ce(t,0,-1,26),44,2.1,1.3,M("#b0654a")),jn(i,...ce(t,0,36,26),3,1.62,1.5,M("#f0ece2"));for(let s=0;s<5;s++)vi(i,...ce(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,M("#e2e4e4"),e);for(let s=0;s<3;s++)i.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,M("#7a9a48")),i.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,M("#3a3f45"))},banana(i,t,e){for(let n=0;n<7;n++){let s=n%3*2.6-2.6+e(),r=(n/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=ce(t,s,o,r);jn(i,...ce(t,s,-.2,r),o,.17,.13,M("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),u=ot(M("#62a84a"),.85+e()*.3),f=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],d=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],x=[f[0]-p*.35,f[1],f[2]+h*.35],m=[f[0]+p*.35,f[1],f[2]-h*.35];for(let g of[[a,x,m],[a,m,x],[x,d,m],[m,d,x]])i.tri(...g,u,[0,1,0])}}},bullock(i,t,e){for(let s of[-.75,.75]){let r=ce(t,s,0,-2.6);$s.cow(i,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let n=M("#8a6238");i.box(t,-.9,.9,.95,1.1,-.6,2.2,n),i.box(t,-.95,-.88,1.1,1.7,-.6,2.2,n),i.box(t,.88,.95,1.1,1.7,-.6,2.2,n),i.box(t,-.06,.06,.95,1.06,-3,-.5,n),i.box(t,-.85,.85,1.1,2.2,-.4,2.1,M("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=ce(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=ce(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=ce(t,s,.8,.8);i.tri(a,l,c,n),i.tri(l,a,c,n)}},vine(i,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)i.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,M("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=ot(M("#5d9440"),.82+e()*.36);i.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,ot(c,1.1)),e()<.6&&i.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,M("#5d3268"))}}},onionshed(i,t,e){let n=M("#7a5c3c");i.box(t,-1.1,1.1,.5,2.1,-6,6,M("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])i.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,n);i.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,M("#a2a9ae"),n)},onionrow(i,t,e){for(let n=-5;n<=5;n+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=ot(M("#6f9c52"),.85+e()*.35),o=ce(t,n,.48+e()*.15,s),a=ce(t,n,-.1,s-.3),l=ce(t,n,-.1,s+.3);i.tri(o,a,l,r,[0,1,0]),i.tri(o,l,a,r,[0,1,0])}},laterite(i,t,e){let n=M("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)i.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,ot(n,.84+e()*.3))},cotton(i,t,e){for(let n=-6;n<=6;n+=1.7)for(let s=-9;s<=9;s+=1.35){let r=ot(M("#6c8a40"),.8+e()*.4),o=n+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,u=p+1.571;i.tri(ce(t,o+Math.cos(u)*l,.1,a+Math.sin(u)*l),ce(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),ce(t,o,c,a),ot(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,u=.4+e()*.45,f=.4*(1-u*.4),d=.13,x=o+Math.cos(p)*f,m=a+Math.sin(p)*f,g=[1,1,.97];i.tri(ce(t,x-d,u,m+d),ce(t,x+d,u,m+d),ce(t,x,u+.26,m),g,[0,1,0]),i.tri(ce(t,x+d,u,m-d),ce(t,x-d,u,m-d),ce(t,x,u+.26,m),g,[0,1,0]),i.tri(ce(t,x+d,u,m+d),ce(t,x+d,u,m-d),ce(t,x,u+.26,m),g,[0,1,0]),i.tri(ce(t,x-d,u,m-d),ce(t,x-d,u,m+d),ce(t,x,u+.26,m),g,[0,1,0])}}},factory(i,t,e){let n=M(un(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;i.box(t,-r,r,-2,6.4,-s,s,n,ot(n,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=ce(t,-r,6.4,c),p=ce(t,r,6.4,c),u=ce(t,r,9.2,c),f=ce(t,-r,9.2,c),d=ce(t,-r,6.4,c+a),x=ce(t,r,6.4,c+a),m=M("#9cc4d8"),g=ot(M("#d5dadd"),.95);i.quad(p,h,f,u,m),i.up(f,u,x,d,g),i.tri(h,d,f,n),i.tri(x,p,u,n)}for(let l of[-r-.04,r+.04])i.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,M("#33506a")),i.box(t,l-.05,l+.05,0,3,-2.2,2.2,M("#4c535b"));e()<.5&&jn(i,...ce(t,r-2,6,s-4),11,.6,.5,M("#c9ced2"))},wtank(i,t,e){let n=M("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])i.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,ot(n,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])i.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,ot(n,.85)),i.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,ot(n,.85));jn(i,...ce(t,0,16,0),5.5,4.2,4.4,n),go(i,t,0,0,4.6,21.5,23.2,10,ot(n,.92)),jn(i,...ce(t,0,18,0),1.3,4.36,4.4,M("#2a6fb0"))},cow(i,t,e,n){n=M(n||un(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=ot(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=M("#b58a55"),s=ot(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),go(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e,n){let s=.7+e()*2.2;vi(i,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,ot(M(n||"#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=M("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>ce(t,Math.cos(c)*h,p,Math.sin(c)*h);i.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n),t.c.T.push([t,e()*2])},rotor(i){let t=M("#eef1f3");for(let e=0;e<3;e++){let n=e*2.0944,s=Math.cos(n),r=Math.sin(n),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?i.tri(l[0],l[c+1],l[c],t):i.tri(l[0],l[c],l[c+1],t)}}},temple(i,t,e){let n=M(un(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,ot(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,ot(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,M("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,M("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,M("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,M("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,M(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,M("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,M("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,M("#e0b23a"))},dome(i,t,e){let n=M("#f6f4ee"),s=(r,o,a)=>ce(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,ot(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=M(a>2?"#e5b73b":"#f6f4ee");vi(i,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),go(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,M("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,M("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,M("#e8731f"))},church(i,t,e){let n=M("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,M("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),go(i,t,0,-9,2.7,12,17,4,M("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=M("#f6f1e7"),n=ot(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;i.box(t,o-a/2,o+a/2,c,l+6,-s,s,M("#a9a08f")),i.box(t,-s,s,c,l+6,o-a/2,o+a/2,M("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,u=c;for(let f=1;f<=8;f++){let d=f/8,x=l*(f<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((d-.25)/.75,2)))*1.04),m=c+l*2*d;for(let g=0;g<h;g++){let w=g/h*6.2832,F=(g+1)/h*6.2832,I=(O,S,A)=>ce(t,o+Math.cos(O)*S,A,a+Math.sin(O)*S),H=O=>[Math.cos(O)*.8,.5,Math.sin(O)*.8];i.squad(I(w,p,u),I(w,x,m),I(F,x,m),I(F,p,u),H(w),H(w),H(F),H(F),e)}p=x,u=m}go(i,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,M("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(u,f,d)=>ce(t,o+Math.cos(u)*f,d,a+Math.sin(u)*f);i.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function _0(i,t,e){let n=e(),s=M(un(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=M("#15181c"),o=M("#27313d");if(n<.34){let a=M("#e9c21d"),l=M("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,M("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var ti=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ni=["#8a5a3a","#a06c48","#6f4730"];function gs(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,M(un(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,M(un(ti,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,M(un(Ni,e)),M("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,M(un(["#2f4a6a","#7a3434","#333333"],e)))}function Cs(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Qo(n);return s.colorSpace=Ai,s}var X_=()=>{let i=Cs(256,256,t=>{let e=zh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Wo,i},y0=(i,t)=>Cs(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",qr(e,i.toUpperCase(),384,50,710,58),qr(e,t,384,98,600,32)}),q_=(i,t)=>Cs(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),Y_=()=>{let i=Cs(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=oa,i},Hh='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',qr=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Hh}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},Z_=(i,t)=>Cs(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(qr(e,t,224,40,420,52),qr(e,i.toUpperCase(),224,94,420,46)):qr(e,i.toUpperCase(),224,66,420,60)}),J_=(i,t)=>Cs(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Hh}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),$_=()=>Cs(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),xo={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},j_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],Yi=(i,t,e,n,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],p=n[1]-t[1],u=n[2]-t[2],f=s[0]-t[0],d=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[p*x-u*d,u*f-h*x,h*d-p*f]:[l*u-c*p,c*h-a*u,a*p-l*h];m[0]*(t[0]+n[0]-2*o[0])+m[1]*(t[1]+n[1]-2*o[1])+m[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},zu=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],u=s[0]-t[0],f=s[1]-t[1],d=s[2]-t[2],x=h*d-p*f,m=p*u-c*d,g=c*f-h*u,w=Math.hypot(x,m,g)||1,F=[t,e,n,s],I=[[r,o],[a,o],[a,l],[r,l]];for(let H of[0,1,2,0,2,3])this.p.push(...F[H]),this.n.push(x/w,m/w,g/w),this.u.push(...I[H])}get empty(){return!this.p.length}geo(){let t=new Xn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("uv",new ln(this.u,2)),t}};function K_(i,t=.27){let e=new De,n=M("#17181b"),s=M("#b8bec6"),r=M("#50565e");Nn(e,-t/2,t/2,0,0,.5,i,n,M("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Nn(e,...a(t/2,t/2+.012),0,0,.31,i,s,s),Nn(e,...a(t/2+.012,t/2+.02),0,0,.2,i,r,r),Nn(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(ct,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var fa={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},Q_="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",Fh=i=>{let t=M(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},ty=(i,t)=>"#"+new Ze(i).multiplyScalar(t).getHexString();function ey(i,t,e,n,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,u=g=>l-g*p,f=(g,w,F,I,H)=>{i.fillStyle=H;let O=n(g),S=n(w);i.fillRect(Math.min(O,S),s(I),Math.abs(S-O),s(F)-s(I))},d=(g,w,F,I,H,O,S,A)=>{let Q=D=>n(a*(1-D)),Z=D=>s(u(D));i.fillStyle=A,i.beginPath(),i.moveTo(Q(0),Z(g)),i.bezierCurveTo(Q(F[0]),Z(F[1]),Q(I[0]),Z(I[1]),Q(H[0]),Z(H[1])),i.bezierCurveTo(Q(O[0]),Z(O[1]),Q(S[0]),Z(S[1]),Q(0),Z(w)),i.closePath(),i.fill()},x=t.wy[0],m=Fh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")f(0,a,c,l,o[1]),f(0,a,c,x-.06,o[0]),f(0,a,c+.52,c+.6,o[2]||"#f2c22e"),f(0,a,c,c+.07,"#22262c"),f(0,a,2.46,2.5,o[0]),r(Q_,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")f(0,a,c,l,o[0]),d(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),d(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),f(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")f(0,a,c,l,o[0]),d(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(f(a*.1,a*.68,c+.22,c+.28,o[2]),d(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")f(0,a,c,l,o[0]),f(0,a,l-.16,l,o[1]),d(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),d(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),f(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=Fh(o[0])>.75;f(0,a,c,l,o[0]),g?d(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(f(0,a,c,c+.5,ty(o[0],.72)),f(0,a,c+.62,c+.72,o[1])),f(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")f(0,a,c,l,o[0]),d(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{f(0,a,c,l,o[0]);let g=c+(x-c)*.62,w=o[2]||o[1];f(0,a,c,g,w),f(0,a,g,g+.1,o[1]),f(0,a,l-.12,l,o[1]),h==="evan"&&d(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,Fh(w)>.6?"#1b2540":"#ffffff")}f(0,a,c,c+.06,"#1c2026");for(let g of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var ny=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=Cs(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,n,s),o.clip();let u=n/i.L,f=s/(i.H-i.y0),d=g=>h>0?n-g*u:g*u,x=g=>p*s+(i.H-g)*f;ey(o,i,t,d,x,(g,w,F,I,H,O)=>{if(!g)return;o.save(),o.translate(d(w),x(F)),o.scale(u/f,1),o.fillStyle=O;let S=I*f*1.1;do o.font=`800 ${S}px ${Hh}`,S-=2;while(o.measureText(g).width*(u/f)>H*u&&S>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=n*.125,c=n/4;(t.signs||[]).forEach(([h,p,u,f=2],d)=>{u&&(o.fillStyle=u,o.fillRect(d*c,a,c,l)),o.save(),o.translate((d+.5)*c,a+l/2),o.scale(2/f,1),o.fillStyle=p;let x=l*.68;do o.font=`800 ${x}px ${Hh}`,x-=2;while(o.measureText(h).width>c*.92*f/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},_r=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function A0(i,t,e,n,s,r,o){let{W:a,H:l,y0:c,wy:h}=i,[p,u,f]=i.nose,d=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,m=Math.min(d-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,d],[a-.04,d+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],w=g.length,F=[0,(c+l)/2,0],I=-e/2,H=(D,U)=>{let z=D<0?p:.22,y=D<0?f:.14,R=U*Math.PI/2,V=y*(1-Math.cos(R)),L=z*Math.sin(R),k=D<0?u:.06;return g.map(([E,B])=>{let W=xn(x-.05,l,B);return[E*(a-V)/a,B>d?B-V*.55:B<c+.1?B+V*.15:B,D*(e/2-z+L*(1-k*W))]})},O=D=>[-D[0],D[1],D[2]],S=[0,.4,.7,.88,1],A=(D,U)=>(U<0?n:r)(D);for(let D of[-1,1]){let U=H(D,0);for(let z=1;z<S.length;z++){let y=H(D,S[z]);for(let R=0;R<w-1;R++){let V=(g[R][1]+g[R+1][1])/2,L=R===2&&z>(D<0?1:3)&&!(D>0&&i.truck),k=L?t.gk:R>=5?s:A(V,D),E=L?t.gls:t.body;Yi(E,U[R],y[R],y[R+1],U[R+1],k,F),Yi(E,O(U[R]),O(y[R]),O(y[R+1]),O(U[R+1]),k,F)}U=y}for(let z=0;z<w-1;z++){let y=(g[z][1]+g[z+1][1])/2,R=z===2&&!(D>0&&i.truck);Yi(R?t.gls:t.body,U[z],U[z+1],O(U[z+1]),O(U[z]),R?t.gk:z>=5?s:A(y,D),[0,U[z][1],0])}}t.front=D=>I+p*u*xn(x-.05,l,D);let Q=H(-1,0),Z=H(1,0);for(let D=o?4:0;D<w-1;D++){let U=D>=5?s:n((g[D][1]+g[D+1][1])/2);Yi(t.body,Q[D],Z[D],Z[D+1],Q[D+1],U,F),Yi(t.body,O(Q[D]),O(Z[D]),O(Z[D+1]),O(Q[D+1]),U,F)}if(Yi(t.body,Q[0],Z[0],O(Z[0]),O(Q[0]),M("#15181c"),F),o){let D=I+p,U=e/2-.22,z=R=>1-.4*(l-R)/(l-c),y=R=>(R-I)/e;t.tx.add([a,c,U],[a,c,D],[a,d,D],[a,d,U],[1-y(U),.6,1-y(D),z(d)]),t.tx.add([-a,c,D],[-a,c,U],[-a,d,U],[-a,d,D],[y(D),.2,y(U),z(d)-.4])}}var Oh=()=>({body:new De,det:new De,gls:new De,glow:new De,lamp:new De,tail:new De,amb:new De,tx:new zu,gk:M("#1d2833")}),Sc=(i,t,e,n,s,r,o,a)=>{let l=[t*e,r,n],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,n];t>0?i.quad(c,l,p,h,a):i.quad(l,c,h,p,a)};function T0(i,t,e,n){let{W:s,H:r,y0:o}=t,a=i.det,l=M("#1a1d22"),c=M("#b9c0c8"),h=-e/2,p=i.front,u=t.truck?o+.42:o+.36,f=t.van;a.box(ct,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||M("#2a2e34"));for(let x of[1,-1]){let m=(w,F)=>x>0?[w,F]:[-F,-w];a.box(ct,...m(s-.56,s-.2),u-.02,u+.2,p(u)-.03,p(u)+.2,c),i.lamp.box(ct,...m(s-.53,s-.35),u+.02,u+.17,p(u)-.045,p(u)-.02,[1,1,1]),i.amb.box(ct,...m(s-.32,s-.23),u+.02,u+.17,p(u)-.045,p(u)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:f?t.wy[0]+.1:r-.45;a.box(ct,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(ct,...m(s+.14,s+.32),g-(f?.02:.42),g+(f?.2:.03),h+.1,h+.2,l)}a.box(ct,-.42,.42,u+.02,u+.17,p(u)-.02,p(u)+.1,l);for(let x=0;x<3;x++)a.box(ct,-.4,.4,u+.04+x*.045,u+.055+x*.045,p(u)-.03,p(u),c);a.box(ct,-.26,.26,o-.02,o+.1,h-.105,h-.08,M("#f2c230"));let d=f?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=p(d)-.02,g=p(d+.55)-.02;a.quad([x,d+.02,m],[x-.03,d+.02,m],[x+.3,d+.55,g],[x+.33,d+.55,g],l)}}function Bh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];i.det.box(ct,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,M("#2a1416")),i.tail.box(ct,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(ct,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(ct,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,M("#2a2e34"))}function iy(i,t){let e=Oh(),{L:n,W:s,H:r,y0:o,wy:a}=i,l=t.kind,c=t.cl,h=-n/2,p=M("#12161b"),u=M("#263544"),f=M(c[0]),d=zh(91+n*10|0),x=e.det,m=a[0],g=M(c[1]||c[0]),w=M(c[2]||c[1]||c[0]),F=l==="ord"?U=>U<m-.3?f:g:i.st?U=>U<m-.35?w:f:()=>f,I=l==="ord"||l==="ecity"?g:ot(f,Fh(c[0])>.6?.97:1.12);A0(i,e,n,F,I,F,!0),T0(e,i,n);let H=[a].concat(i.wy2?[i.wy2]:[]),O=(i.w[1]-i.w[0])/i.n,S=!!i.wy2,A=t.ac||S;for(let U of[1,-1])for(let[z,y]of H){let R=(B,W,nt,gt,et,yt,vt)=>Sc(B,U,W,h+nt,h+gt,et,yt,vt),V=(B,W)=>U<0&&i.dr.find(nt=>W>nt[0]-.02&&B<nt[1]+.02),L=(B,W)=>{if(i.strip||R(x,s+.006,B-.04,W+.04,z-.05,y+.05,p),R(e.gls,s+.012,B,W,z,y,ot(u,.85+d()*.4)),R(e.glow,s+.024,B,W,z,y,ot([1,.82,.52],.45+d()*.45)),!S&&d()<.8){let nt=Bt(B,W,.35+d()*.3),gt=ot(M(un(Ni,d)),.62),et=ot(M(un(ti,d)),.5),yt=z+(y-z)*.42;R(x,s+.016,nt-.2,nt+.2,z,yt-.02,et),R(x,s+.016,nt-.1,nt+.1,yt,yt+.25,gt),R(x,s+.018,nt-.11,nt+.11,yt+.17,yt+.27,ot(p,1.3))}if(A){let nt=ot(M(S?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);R(x,s+.02,B,B+(W-B)*.16,z,y,nt),R(x,s+.02,W-(W-B)*.16,W,z,y,nt)}if(i.bars){R(x,s+.02,(B+W)/2-.02,(B+W)/2+.02,z,y,M("#b9c0c8"));for(let nt of[.22,.4])R(x,s+.02,B,W,z+(y-z)*nt,z+(y-z)*nt+.025,M("#b9c0c8"))}};if(i.strip)for(let[B,W]of U>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((nt,gt)=>[nt[1],i.dr[gt+1]?i.dr[gt+1][0]:i.w[1]])))W-B>.05&&R(x,s+.006,B,W,z-.07,y+.07,p);for(let B=0;B<i.n;B++){let W=i.w[0]+B*O+.05,nt=i.w[0]+(B+1)*O-.05,gt=V(W,nt);gt?gt[0]-W>.35?L(W,gt[0]-.06):nt-gt[1]>.35&&L(gt[1]+.06,nt):L(W,nt)}let k=i.nose[0]*.8,E=(U<0?i.dr[0][0]:i.w[0])-.08;E-k>.4&&z===m&&(R(x,s+.01,k,E,z-.05,y+.05,p),R(e.gls,s+.016,k+.05,E-.05,z,y,u))}let Q=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[U,z]of i.dr){let y=h+U,R=h+z,V=(B,W,nt,gt,et,yt,vt)=>Sc(B,-1,W,nt,gt,et,yt,vt),L=z-U,k=Math.max(1,Math.round((i.fl-o)/.28));V(x,s+.026,y-.05,R+.05,o-.02,Q+.05,M("#31363d")),V(x,s+.029,y,R,o,Q,M("#0b0d10"));for(let B=0;B<k;B++)V(x,s+.031,y,R,o+B*(i.fl-o)/k+.2,o+B*(i.fl-o)/k+.25,M("#9aa1a9"));V(e.glow,s+.033,y,R,o,Q,[.5,.42,.28]);let E=(B,W)=>{let nt=new De,gt=l==="ord"||i.van?i.st?w:f:p,et=i.van||i.bars?m:.75,yt=(vt,Ct,Nt,at,Lt,q,Y)=>nt.box(ct,Nt,at,vt,Ct,W>0?Lt:-q,W>0?q:-Lt,Y);return yt(o+.02,Q,-.025,.025,0,B,gt),yt(et+.05,Q-.1,-.035,-.025,.09,B-.09,u),yt(o+.14,Math.max(o+.3,et-.12),-.035,-.025,.09,B-.09,i.van||i.bars?ot(gt,.85):u),yt(et-.02,et+.4,-.07,-.035,B-.12,B-.09,M("#f2c230")),nt};L>1.05?e.doors.push([y,E(L/2-.01,1),1],[R,E(L/2-.01,-1),-1]):e.doors.push([y,E(L,1),1])}e.gate=i.dr.map(([U,z])=>h+(U+z)/2);let Z=(U,z,y,R,V)=>x.box(ct,-U,U,r-.02,r+z,h+y,h+R,V),D=M("#8b929b");if(i.carrier||i.rack){let U=n*(i.carrier?.42:i.van?.4:.24),z=n-.35,y=s-.14,R=i.carrier?.32:.26,V=i.carrier?D:p;for(let E of[.1,R]){for(let B of[1,-1])x.box(ct,B*y-.02,B*y+.02,r+E-.04,r+E,h+U,h+z,V);for(let B of[U,z])x.box(ct,-y,y,r+E-.04,r+E,h+B-.02,h+B+.02,V)}for(let E=U;E<=z+.01;E+=(z-U)/6){for(let B of[1,-1])x.box(ct,B*y-.02,B*y+.02,r-.08,r+R,h+E-.02,h+E+.02,V);x.box(ct,-y,y,r+.06,r+.1,h+E-.03,h+E+.03,V)}let L=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let E=U+.2;E<z-.7;){let B=.5+d()*.5;if(d()<(i.carrier?.45:.8)){let W=-y+.12+d()*.5;x.box(ct,W,Math.min(y-.08,W+.6+d()*.6),r+.1,r+.32+d()*.34,h+E,Math.min(h+z-.05,h+E+B),M(un(L,d)))}E+=B+.08}let k=n/2+.05;for(let E of[.35,.75])x.box(ct,E-.02,E+.02,o+.6,r+.1,k-.02,k+.03,V);for(let E=o+.75;E<r;E+=.32)x.box(ct,.35,.75,E,E+.035,k-.01,k+.03,V)}if(i.tanks){for(let U of[-.75,-.25,.25,.75])x.box(ct,U-.2,U+.2,r,r+.32,-2.4,2,ot(M("#d3d8dd"),U>0?1:.95));x.box(ct,-1,1,r-.02,r+.12,-2.6,2.2,D)}if(i.pod){let U=M(i.pod);Z(s-.2,.34,n*.18,n*.46,U),Z(s-.2,.34,n*.5,n*.76,U);for(let z of[1,-1])for(let y of[.2,.52])for(let R=0;R<4;R++)Sc(x,z,s-.19,h+n*y+R*.7,h+n*y+R*.7+.5,r+.08,r+.26,p)}else t.ac&&!i.van&&(Z(s-.35,.24,n*.4,n*.66,ot(I,.94)),Z(s-.5,.1,n*.12,n*.2,ot(I,.9)));if(i.bull){for(let U of[-.5,0,.5])x.box(ct,U-.03,U+.03,o-.1,o+.75,h-.2,h-.14,p);for(let U of[.1,.45,.75])x.box(ct,-s+.2,s-.2,o+U-.03,o+U+.03,h-.2,h-.14,p)}i.batt&&x.box(ct,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,M("#39424d")),Bh(e,i,n/2,o+.25);{let U=n/2+.012,z=s-.42;x.quad([-z,m+.05,U],[z,m+.05,U],[z,a[1],U],[-z,a[1],U],p),e.gls.quad([-z+.06,m+.1,U+.006],[z-.06,m+.1,U+.006],[z-.06,a[1]-.05,U+.006],[-z+.06,a[1]-.05,U+.006],u),e.tx.add([-.3,o+.7,U+.01],[.3,o+.7,U+.01],[.3,o+.88,U+.01],[-.3,o+.88,U+.01],_r(0))}if(!i.van){let U=r-.36,z=r-.1,y=e.front,R=Math.min(.95,s-.35),V=y(U)-.04,L=(k,E,B,W,nt,gt)=>k.quad([E,B,nt],[-E,B,nt],[-E,W,nt],[E,W,nt],gt);x.box(ct,-R-.06,R+.06,U-.03,z+.03,V+.004,V+.5,p),e.led=[[R,U,V],[-R,U,V],[-R,z,V],[R,z,V]]}return e.wh=i.ax.map((U,z)=>({z:h+U,x:s-.15,dual:i.dual[z]})),[{o:e,L:n,off:0,h:n*.28}]}function sy(i,t,e){let{L:n,W:s,H:r,y0:o,cab:a}=i,l=t.kind,c=t.cl,h=!!i.tr,p=h?6.1:n,u=M("#1b1e23"),f=M("#3a3f47"),d=M("#b9c0c8"),x=M(c[2]||"#f28c28"),m=-p/2,g=Oh(),w=Oh(),F=m+a/2;A0(i,w,a,()=>x,ot(x,1.05),()=>ot(x,.85),!1),T0(w,i,a,l==="truck"?M("#c0392b"):null);for(let D of["body","det","gls","glow","lamp","tail","amb"]){let U=w[D],z=g[D];for(let y=0;y<U.p.length;y+=3)z.p.push(U.p[y],U.p[y+1],U.p[y+2]+F);for(let y of U.n)z.n.push(y);for(let y of U.c)z.c.push(y)}let I=g.det;for(let D of[1,-1]){let U=(z,y,R,V,L,k,E)=>Sc(z,D,y,R,V,L,k,E);U(I,s+.008,m+.42,m+a-.4,i.wy[0]-.05,i.wy[1]+.05,u),U(g.gls,s+.014,m+.48,m+a-.46,i.wy[0],i.wy[1],M("#2b3b4a"));for(let z of[m+.4,m+a-.4])U(I,s+.008,z,z+.03,o+.1,i.wy[1],ot(x,.6));I.box(ct,...D>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,d),U(I,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?M("#f2c230"):ot(x,.75))}for(let D of[-.45,.45])I.box(ct,D-.07,D+.07,.72,.95,m+.6,p/2-.1,f);if(I.box(ct,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,d),I.box(ct,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,f),g.wh=i.ax.map((D,U)=>({z:m+D,x:s-.14,dual:i.dual[U]})),l==="truck"){let D=m+a+.12,U=n/2,z=1.02,y=2.75,R=7,V=(U-D)/R,L=M(c[0]),k=M("#f2c230"),E=M("#c0392b");I.box(ct,-s,s,z-.14,z,D,U,M("#2a7a3a")),g.body.box(ct,-s+.03,s-.03,z,y,D,U,L);for(let W of[1,-1]){let nt=(gt,et)=>W>0?[s-.03+gt,s-.03+et]:[-s+.03-et,-s+.03-gt];for(let gt=0;gt<=R;gt++){let et=D+gt*V;I.box(ct,...nt(0,.05),z,y+.04,Math.max(D,et-.05),Math.min(U,et+.05),k)}for(let gt of[z+.02,z+.58,z+1.14,y-.06])I.box(ct,...nt(0,.045),gt,gt+.08,D,U,gt>y-.1?E:k);for(let gt=0;gt<R;gt++)for(let et=0;et<3;et++){let yt=D+(gt+.5)*V,vt=z+.36+et*.56,Ct=.16,Nt=W*(s-.012);Yi(I,[Nt,vt-Ct,yt],[Nt,vt,yt+Ct],[Nt,vt+Ct,yt],[Nt,vt,yt-Ct],(gt+et)%2?k:E,[0,vt,yt])}}let B=M(t.load||"#66793a");for(let W=0;W<6;W++){let gt=Bt(D+.06,U-.1,W/6),et=Bt(D+.06,U-.1,(W+1)/6),yt=vt=>.62*Math.sqrt(je(Math.min(vt,1-vt)*4.8+.15));for(let vt=0;vt<9;vt++){let Ct=Y=>{let rt=Math.PI*Y/9;return[-Math.cos(rt)*(s-.02),Math.pow(Math.sin(rt),.6)]},Nt=Ct(vt),at=Ct(vt+1),Lt=yt(W/6),q=yt((W+1)/6);Yi(g.body,[Nt[0],y+Nt[1]*Lt,gt],[at[0],y+at[1]*Lt,gt],[at[0],y+at[1]*q,et],[Nt[0],y+Nt[1]*q,et],ot(B,.9+.16*((W+vt)%2)),[0,1.5,(gt+et)/2])}}for(let W of[D+.06,U-.1])g.body.box(ct,-s+.1,s-.1,y-.1,y+.22,W-.02,W+.02,ot(B,.85));return I.box(ct,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,E),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],_r(1)),I.box(ct,-s+.02,s-.02,z+.05,y,U-.02,U+.03,k),I.box(ct,-s+.12,s-.12,z+.62,y-.1,U+.03,U+.04,L),g.tx.add([-s+.15,z+.14,U+.045],[s-.15,z+.14,U+.045],[s-.15,z+.56,U+.045],[-s+.15,z+.56,U+.045],_r(0)),g.tx.add([-.7,z+1.02,U+.045],[.7,z+1.02,U+.045],[.7,z+1.42,U+.045],[-.7,z+1.42,U+.045],_r(2)),Bh(g,{...i,y0:.72},U,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}I.box(ct,-.5,.5,.95,1.12,m+3.9,m+5.1,u),I.box(ct,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,ot(x,1.02)),Bh(g,{...i,y0:.72},p/2,.6,1.1);let H=Oh(),O=H.det,S=i.tr,A=-S/2,Q=S/2;for(let D of[-.5,.5])O.box(ct,D-.09,D+.09,.98,1.24,A+.2,Q-.05,f);let Z=i.tx.map(D=>A+D);for(let D of[1,-1]){let U=(z,y)=>D>0?[z,y]:[-y,-z];for(let z of[.62,.85])O.box(ct,...U(s-.085,s-.035),z,z+.08,A+3.4,Z[0]-.75,d);O.box(ct,...U(.64,.76),.2,1,A+2.6,A+2.75,f);for(let z of Z)O.box(ct,...U(s-.42,s),1.1,1.14,z-.6,z+.6,u)}if(l==="cont"){let D=M(c[0]),U=1.28,z=3.98,y=1.22,R=(L,k,E)=>L>0?[y+k,y+E]:[-y-E,-y-k];H.body.box(ct,-y,y,U,z,A,Q,D,ot(D,1.12));let V=e?46:24;for(let L of[1,-1]){for(let B=0;B<V;B++){let W=A+.25+(B+.5)*(S-.5)/V;Sc(O,L,y+.02,W-.06,W+.06,U+.14,z-.14,ot(D,.82))}for(let B of[A,Q-.16])O.box(ct,...R(L,0,.03),U,z,B,B+.16,ot(D,.7));for(let B of[U,z-.13])O.box(ct,...R(L,0,.03),B,B+.13,A,Q,ot(D,.7));let k=L>0?[1.9,-4.6]:[-4.6,1.9],E=L>0?[-1,-4.2]:[-4.2,-1];H.tx.add([L*(y+.034),2.75,k[0]],[L*(y+.034),2.75,k[1]],[L*(y+.034),3.6,k[1]],[L*(y+.034),3.6,k[0]],_r(1)),H.tx.add([L*(y+.034),2.15,E[0]],[L*(y+.034),2.15,E[1]],[L*(y+.034),2.5,E[1]],[L*(y+.034),2.5,E[0]],_r(2))}for(let L of[-.8,-.25,.25,.8])O.box(ct,L-.02,L+.02,U+.1,z-.1,Q+.01,Q+.05,d);O.box(ct,-.01,.01,U,z,Q,Q+.015,u)}else{let D=e?24:14,U=t.lpg?1.15:.98,z=t.lpg?1.15:1.22,y=1.32+U,R=M(c[0]),V=M(c[1]),L=[[A,.02],[A+.06,.62],[A+.22,.88],[A+.5,1],[Q-.5,1],[Q-.22,.88],[Q-.06,.62],[Q,.02]];for(let k=0;k<L.length-1;k++)for(let E=0;E<D;E++){let B=(et,yt)=>{let vt=et/D*6.2832;return[Math.sin(vt)*z*L[yt][1],y+Math.cos(vt)*U*L[yt][1],L[yt][0]]},W=et=>{let yt=et/D*6.2832,vt=k<3?-.6:k>3?.6:0,Ct=1-Math.abs(vt)*.4;return[Math.sin(yt)*Ct,Math.cos(yt)*Ct,vt]},nt=Math.cos((E+.5)/D*6.2832),gt=nt<.02&&nt>-.4?V:R;H.body.squad(B(E,k),B(E,k+1),B(E+1,k+1),B(E+1,k),W(E),W(E),W(E+1),W(E+1),gt)}for(let k of[1,-1]){let E=k*(z+.02),B=k>0?[2.6,-2.6]:[-2.6,2.6],W=k>0?[Q-.9,Q-1.9]:[Q-1.9,Q-.9];H.tx.add([E*.99,y+.1,B[0]],[E*.99,y+.1,B[1]],[E*.93,y+.5,B[1]],[E*.93,y+.5,B[0]],_r(1)),H.tx.add([E,y-.38,W[0]],[E,y-.38,W[1]],[E,y+.02,W[1]],[E,y+.02,W[0]],_r(2))}for(let k=0;k<5;k++){let E=A+1+k*(S-2)/4;O.box(ct,-.8,.8,1.2,1.5,E-.08,E+.08,f)}if(!t.lpg){O.box(ct,-.3,.3,y+U-.02,y+U+.05,A+.6,Q-.6,d);for(let k=0;k<4;k++)Gn(O,0,A+1.6+k*(S-3.2)/3,y+U,y+U+.16,.24,12,d,d)}for(let k of[-.22,.22])O.box(ct,k-.02,k+.02,1.2,y+U,Q+.02,Q+.06,d);for(let k=1.35;k<y+U;k+=.3)O.box(ct,-.22,.22,k,k+.03,Q+.02,Q+.06,d)}return Bh(H,{...i,y0:.72},Q,.6,1.15),H.tx.add([-.3,.9,Q+.065],[.3,.9,Q+.065],[.3,1.08,Q+.065],[-.3,1.08,Q+.065],_r(0)),H.wh=Z.map(D=>({z:D,x:s-.14,dual:1})),[{o:g,L:p,off:n/2-p/2,h:1.6},{o:H,L:S,off:-n/2+S/2,h:3.4}]}function Mc(i,t,e,n){let s=M("#15181c"),r=M("#27313d"),o=(u,f,d)=>{for(let x of u)for(let m of[d,-d])i.box(t,x-f,x+f,0,f*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=M(un(a,e)),c=(u,f,d)=>{for(let x of[f,-f])i.box(t,u-.02,u+.02,d,d+.14,x-.1,x+.1,M("#d8322b"))};if(n==="auto"){let u=M("#e9c21d"),f=M("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,f),i.box(t,-1.2,.75,1,1.72,-.6,.6,u),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let u of[-.65,.68])i.box(t,u-.28,u+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,M(un(ti,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,M(un(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,M("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,M(un(ti,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,M("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let u=n==="jeep",f=u?.25:0,d=u?2.15:1.95;i.box(t,-d,d,.3+f*.3,.9+f,-.82,.82,l);let x=[[-d+.15,.9+f],[d-.95,.9+f],[d-1.55,1.45+f*1.4],[-d+(u?.2:.7),1.45+f*1.4]],m=(w,F)=>ce(t,x[w][0],x[w][1],F*(w<2?.76:.66)),g=ce(t,0,1.1,0);return Yi(i,m(0,1),m(1,1),m(2,1),m(3,1),r,g),Yi(i,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),Yi(i,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),Yi(i,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),Yi(i,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-d+.7,d-.75],u?.36:.31,.76),c(-d-.01,.62,.62+f),[d+.01,.6,.62+f]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let u=un([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,M(u[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,M(u[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let f=0;f<7;f++)i.box(t,-5+f*1.4,-4.9+f*1.4,1.55,2.4,-1.245,1.245,M(u[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=M(un(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=M(un(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let u=0;u<8;u++){let f=u/8*6.2832,d=(u+1)/8*6.2832,x=(m,g)=>ce(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);Yi(i,x(f,-4),x(d,-4),x(d,1.4),x(f,1.4),ot(M("#d9dde2"),.9+.1*(u%2)),ce(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,M("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,ot(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var kh=55,v0=i=>i<0||$e(i,44)<.15?null:{s:(i+.15+$e(i,41)*.6)*kh,l:$e(i,42)<.6},ua=(i,t="#0b6b3a",e=512,n=192)=>Cs(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>qr(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),ry=(i,t,e)=>Cs(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",qr(n,i,48,66,86,20),qr(n,String(t),48,102,80,36)}),oy=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.r3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab}.r3 canvas:active{cursor:grabbing}
.r3 button{font:inherit;color:inherit;border:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.r3 button:focus-visible,.r3 canvas:focus-visible{outline:2px solid #fff;outline-offset:2px}.r3 canvas:focus-visible{outline-offset:-4px}
.r3-p{position:absolute;background:rgba(9,14,32,.68);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 8px 28px rgba(0,0,0,.24)}
.r3-t{left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));display:flex;align-items:center;gap:4px;border-radius:16px;padding:4px 16px 4px 4px;max-width:calc(100% - 400px)}
.r3 .r3-i{display:inline-grid;place-items:center;flex:none;width:44px;height:44px;border-radius:12px;background:transparent}.r3 .r3-i:hover{background:rgba(255,255,255,.12)}
.r3 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.r3-t div{min-width:0}.r3-t b,.r3-t small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r3-t b{font-size:14px;font-weight:700}.r3-t small{font-size:12px;color:rgba(255,255,255,.8)}
.r3-d{display:flex;gap:2px;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));border-radius:16px;padding:4px}.r3 .r3-d button{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 12px;border-radius:12px;background:transparent;font-weight:600}.r3 .r3-d button:hover,.r3 .r3-d button[aria-pressed=true]{background:rgba(255,255,255,.14)}
.r3-b{left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(1010px,calc(100% - 28px));box-sizing:border-box;border-radius:18px;padding:9px 6px 6px 16px;display:flex;align-items:center;gap:18px;overflow:hidden}
.r3-v{flex:none;min-width:92px;display:flex;align-items:baseline;gap:5px}.r3-v b{font-size:28px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.02em}.r3-v small{font-size:13px;color:rgba(255,255,255,.8)}
.r3-n{flex:1;min-width:0}.r3-n small{display:block;font-size:12px;line-height:1.35;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r3-n b{display:block;font-size:15px;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r3-g{position:absolute;left:0;right:0;top:0;height:4px;background:rgba(255,255,255,.2)}.r3-g i{position:absolute;left:0;top:0;bottom:0;background:#ffc94d}.r3-g u{position:absolute;top:0;width:2px;height:4px;margin-left:-1px;background:rgba(255,255,255,.75)}
.r3-c{flex:none;display:grid;grid-template-columns:repeat(9,62px);gap:2px}.r3 .r3-c button{min-height:44px;padding:0;border-radius:12px;background:transparent;font-weight:600;font-size:13px;color:rgba(255,255,255,.88)}.r3 .r3-c button:hover{background:rgba(255,255,255,.1)}.r3 .r3-c button[aria-pressed=true]{background:#fff;color:#10172e}
.r3-x{right:calc(14px + env(safe-area-inset-right));top:calc(74px + env(safe-area-inset-top));width:290px;max-width:calc(100% - 28px);box-sizing:border-box;border-radius:16px;padding:12px 14px;font-size:13px;font-variant-numeric:tabular-nums}.r3-x[hidden]{display:none}.r3-x p{margin:0 0 8px;line-height:1.4;color:#ffd88a;font-weight:600}.r3-x p:empty{display:none}
.r3-k{display:flex;align-items:center;gap:10px;margin-bottom:8px;color:rgba(255,255,255,.88)}.r3-k span{flex:1}.r3-k div{text-align:right}.r3-k small{display:block;font-size:12px;color:rgba(255,255,255,.8)}.r3-k b{font-size:16px}
.r3 .r3-m{flex:none;width:58px;height:32px;stroke-width:9;stroke:rgba(255,255,255,.22)}.r3 .r3-m [data-g]{stroke:#ffd88a}.r3 .r3-m line{stroke:#fff;stroke-width:4;transform-origin:60px 60px}.r3 .r3-m circle{fill:#fff;stroke:none}
.r3-e{display:flex;justify-content:space-between;gap:12px;margin-top:2px;color:rgba(255,255,255,.88)}.r3-e span:empty{display:none}
.r3 .r3-x button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;margin-top:10px;padding:0 12px;border-radius:12px;background:rgba(255,255,255,.1);font-weight:600;font-size:13px}.r3 .r3-x button:hover{background:rgba(255,255,255,.18)}.r3-x button svg{width:16px;height:16px}
.r3-p{transition:opacity .2s,visibility .2s}.r3.z .r3-p{opacity:0;visibility:hidden}
.r3-h{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 14px;border-radius:12px;background:rgba(9,14,32,.68);font-size:13px;font-weight:600;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s}.r3-h.y{opacity:1}
.r3-l{position:absolute;inset:0;display:grid;place-items:center;background:#0b1026;transition:opacity .45s;font-weight:600}.r3-l.x{opacity:0;pointer-events:none}
@media (max-width:1020px){.r3-c{grid-template-columns:repeat(5,62px)}}
@media (max-width:700px){.r3-b{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;padding:11px 6px 6px}.r3-v{min-width:84px;padding-left:8px}.r3-v b{font-size:26px}.r3-c{grid-column:1/-1;grid-template-columns:repeat(5,1fr)}.r3-n{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:baseline;gap:10px;padding-right:8px}.r3-n small{flex:none}.r3-t{max-width:calc(100% - 184px);box-sizing:border-box}.r3-d span{display:none}.r3 .r3-d button{padding:0;width:44px;justify-content:center}}
@media (max-height:480px){.r3-x{top:calc(70px + env(safe-area-inset-top));padding:8px 12px}.r3-x .r3-k{display:none}.r3 .r3-x button{margin-top:6px}}
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,ay={vb:{p:1.98,w:1.74,h:.43,r:.13,wl:"#ece9e2",fr:"#23272e",st:"#2d568c",s2:"#d98a35",fl:"#6b7078",seat:"chair",blind:"#b9b4a8"},ac:{p:1.72,w:1.36,h:.36,r:.1,wl:"#e8e0cf",fr:"#3b3f46",st:"#3c5f8c",s2:"#f1ede3",fl:"#75695a",seat:"chair",cur:"#9a5140"},slp:{p:2.5,w:1.34,h:.42,r:.06,wl:"#ddd6bf",fr:"#8d949b",st:"#2c5f8e",fl:"#7a746a",seat:"berth",bars:[.17,.34,.51,.68],sill:1},emu:{p:1.72,w:1.34,h:.37,r:.06,wl:"#e2e6e1",fr:"#868e95",st:"#3d7d88",s2:"#3d7d88",fl:"#82867f",seat:"bench",bars:[.16,.32,.48],rail:1},metro:{p:2.1,w:1.84,h:.46,r:.17,wl:"#eef1f3",fr:"#23272e",st:"#b5bdc4",fl:"#8f959b",seat:"long",rail:1},coach:{p:1.85,w:1.72,r:.1,wl:"#dcdad5",fr:"#1f2329",st:"#4a3550",s2:"#f1ede3",fl:"#55504c",seat:"chair",cur:"#7a5a6a"},cbus:{p:1.6,w:1.46,r:.08,wl:"#dfe2e3",fr:"#2a2f36",st:"#2f6f8f",s2:"#2f6f8f",fl:"#6b7076",seat:"bench",rail:1},bus:{p:1.5,w:1.34,r:.06,wl:"#d9d4c6",fr:"#5b626a",st:"#8d3d36",s2:"#8d3d36",fl:"#6e675d",seat:"bench",bars:[.2,.38],mul:1},cab:{p:2.5,w:1.42,r:.1,h:.36,wl:"#9aa0a5",fr:"#23272e",st:"#3a3f47",fl:"#4c5056",seat:"",one:1}};function cy(i,t,e,n){let s=ay[i],r=new De,o=new De,a=new De,l=M(s.wl),c=M(s.fr),h=M(s.st),p=n?n[0]:e-s.h,u=n?n[1]:e+s.h,f=n?u+.34:e+1,d=n?Math.min(p-.75,e-1.1):e-1.28,x=-.3,m=.1,g=s.one?x-s.p/2:-5.2,w=s.one?x+s.p/2:3.1,F=(A,Q,Z,D,U,z,y)=>r.box(ct,A,Q,Z,D,U,z,y),I=(A,Q,Z,D=[1,1,1,1])=>{let U=y=>ot(Q,D[y]),z=r.c.length;r.quad(A[0],A[1],A[2],A[3],Q,Z),[0,1,2,0,2,3].forEach((y,R)=>{let V=U(y);r.c[z+R*3]=V[0],r.c[z+R*3+1]=V[1],r.c[z+R*3+2]=V[2]})},H=A=>{let Q=Math.sin(A*127.1+3.7)*43758.5453;return Q-Math.floor(Q)},O=(A,Q)=>{let Z=s.r+Q,D=[],U=s.w/2+Q,z=p-Q,y=u+Q;for(let[R,V,L]of[[A+U-Z,y-Z,0],[A-U+Z,y-Z,1],[A-U+Z,z+Z,2],[A+U-Z,z+Z,3]])for(let k=0;k<=6;k++){let E=(L+k/6)*Math.PI/2;D.push([R+Math.cos(E)*Z,V+Math.sin(E)*Z])}return D},S=(A,Q,Z)=>{let D=Q*(t-m),U=Q*t,z=O(A,0),y=O(A,.028),R=A-s.p/2,V=A+s.p/2,L=p-.16,k=u+.13,E=z.length,B=[-Q,0,0],W=gt=>{let et=Math.floor(gt/7);return[et===0||et===3?V:R,et<2?k:L]};for(let gt=0;gt<E;gt++){let et=(gt+1)%E,yt=y[gt],vt=y[et],Ct=W(gt),Nt=W(et);I([[D,yt[1],yt[0]],[D,vt[1],vt[0]],[D,Nt[1],Nt[0]],[D,Ct[1],Ct[0]]],l,B,[.97,.97,.84,.84]);let at=z[gt],Lt=z[et],q=D-Q*.012;I([[q,at[1],at[0]],[q,Lt[1],Lt[0]],[q,vt[1],vt[0]],[q,yt[1],yt[0]]],c,B,[1.15,1.15,.95,.95]),I([[q,yt[1],yt[0]],[q,vt[1],vt[0]],[D,vt[1],vt[0]],[D,yt[1],yt[0]]],c,B,[.8,.8,.8,.8]);let Y=(at[1]+Lt[1])/2,rt=Y<e-.2?1.12:Y>e+.2?.62:.86;I([[q,at[1],at[0]],[q,Lt[1],Lt[0]],[U,Lt[1],Lt[0]],[U,at[1],at[0]]],ei(l,c,.35),B,[rt*.85,rt*.85,rt,rt])}I([[D,d,R],[D,d,V],[D,L,V],[D,L,R]],ot(l,.9),B,[.5,.5,.9,.9]),I([[D,k,R],[D,k,V],[D-Q*.04,f-.18,V],[D-Q*.04,f-.18,R]],l,B,[.84,.84,.78,.78]);let nt=D-Q*(s.sill?.07:.045);if(r.box(ct,Math.min(nt,D),Math.max(nt,D),L+.06,L+.085,R,V,ot(l,.98)),!!Z){if(s.bars)for(let gt of s.bars){let et=p+gt;r.box(ct,t-.047,t-.037,et,et+.01,A-s.w/2,A+s.w/2,M("#9aa2a9"))}if(s.mul&&r.box(ct,t-.07,t-.03,p,u,A+s.w*.24,A+s.w*.24+.03,c),s.blind&&(F(t-m-.02,t-m+.03,u-.085,u+.05,A-s.w/2-.02,A+s.w/2+.02,M(s.blind)),F(t-m-.026,t-m+.036,u-.1,u-.085,A-s.w/2-.02,A+s.w/2+.02,ot(M(s.blind),.8))),s.cur){let gt=M(s.cur);F(t-m-.075,t-m-.06,u+.07,u+.085,R,V,M("#b9b2a2"));for(let et of[-1,1]){let Ct=A+et*(s.w/2+.03);for(let Nt=0;Nt<9;Nt++){let at=Ct-et*Nt*.17/9,Lt=Ct-et*(Nt+1)*.17/9,q=t-m-.04-(Nt%2?.045:0),Y=t-m-.04-(Nt%2?0:.045),rt=Nt%2?1.02:.74;I([[q,p-.08,at],[Y,p-.08,Lt],[Y,u+.08,Lt],[q,u+.08,at]],gt,[-1,0,0],[rt*.82,rt*.82,rt,rt])}}}if(!s.bars){let gt=t-.03,et=(yt,vt)=>[gt,Bt(p,u,vt),A+s.w*(yt-.5)];for(let[yt,vt,Ct]of[[.62,.1,.5],[.75,.035,.36]])o.quad(et(yt,0),et(yt+vt,0),et(yt+vt+.16,1),et(yt+.16,1),[Ct,Ct,Ct],[-1,0,0]);for(let yt=0;yt<70;yt++){let vt=A+(H(yt+A*9)-.5)*s.w,Ct=p+H(yt*3.1+5)*(u-p),Nt=.012+H(yt*7.7)*.05,at=.0028+H(yt*1.9)*.003,Lt=.5+H(yt*5.3)*.4;for(let q of[0,u-p])a.quad([gt-.004,Ct+q,vt],[gt-.004,Ct+q,vt+at],[gt-.004,Ct+q+Nt,vt+at+Nt*.5],[gt-.004,Ct+q+Nt,vt+Nt*.5],[Lt,Lt,Lt],[-1,0,0])}}}};if(s.one)S(x,1,1),I([[t-m,f,g],[t-m,f,w],[t-1.5,f+.06,w],[t-1.5,f+.06,g]],ot(l,.8),[0,-1,0]);else{for(let D=-2;D<=1;D++){let U=x+D*s.p;if(U-s.p/2<w&&U+s.p/2>g-s.p)for(let z of[1,-1])S(U,z,z>0)}let A=x-2.5*s.p,Q=x+1.5*s.p,Z=t-m;I([[-Z,d,A],[Z,d,A],[Z,d,Q],[-Z,d,Q]],M(s.fl),[0,1,0],[.6,.6,.8,.8]);for(let D of[1,-1])I([[D*(Z-.04),f-.18,A],[D*(Z-.04),f-.18,Q],[D*(Z-.36),f,Q],[D*(Z-.36),f,A]],l,[0,-1,0],[.8,.8,.9,.9]);I([[-Z+.36,f,A],[Z-.36,f,A],[Z-.36,f,Q],[-Z+.36,f,Q]],l,[0,-1,0],[.9,.9,.96,.96]);for(let D of[-Z*.42,Z*.42])I([[D-.05,f-.006,A],[D+.05,f-.006,A],[D+.05,f-.006,Q],[D-.05,f-.006,Q]],[1.25,1.22,1.12],[0,-1,0]);for(let[D,U]of[[A,1],[Q,-1]]){I([[-Z,d,D],[Z,d,D],[Z,f,D],[-Z,f,D]],l,[0,0,U],[.6,.6,.86,.86]);let z=D+U*.01;I([[-.36,d,z],[.36,d,z],[.36,d+1.95,z],[-.36,d+1.95,z]],c,[0,0,U],[1.5,1.5,1.9,1.9]),I([[-.2,d+1,z+U*.01],[.2,d+1,z+U*.01],[.2,d+1.75,z+U*.01],[-.2,d+1.75,z+U*.01]],M("#9fb4c4"),[0,0,U])}if(s.seat==="chair"||s.seat==="bench"){let D=s.seat==="bench",U=D?.98:1.17,z=D?1.05:1,y=[[t-m-.5,t-m-.06],[t-m-.98,t-m-.54]],R=M(s.s2),V=y.concat(y.map(([L,k])=>[-k,-L])).filter(([L,k])=>t>1.45||Math.abs(L+k)/2>.3);for(let L=1;L<5;L++){let k=.12-z*L-.06;if(k<A+.3)break;for(let[E,B]of V){F(E,B,d+.38,d+U-.1,k-.09,k,h);for(let nt=0;nt<16;nt++){let gt=nt/16,et=(nt+1)/16,yt=(1-Math.sqrt(1-gt*gt))*.62;F(E+yt*.16,B-yt*.16,d+U-.1+gt*.1,d+U-.1+et*.1,k-.085,k-.005,h)}D?F(E+.02,B-.02,d+U+0,d+U+.03,k-.07,k-.04,M("#b7bec4")):(F(E+.05,B-.05,d+U-.24,d+U-.02,k-.095,k+.006,R),F(E+.06,B-.06,d+.66,d+.9,k,k+.022,M("#70757c")),F(E+.18,B-.18,d+.9,d+.925,k,k+.03,c),F(E+.04,B-.04,d+.42,d+.6,k,k+.016,ot(h,.7))),F(E,B,d+.36,d+.46,k-.56,k-.08,ot(h,.9))}}for(let[L,k]of y)F(L,k,d+.36,d+.46,-.1,.5,ot(h,.95));for(let[L,k]of V)F(L,k,d+.4,d+U-.1,.62,.72,h)}if(s.seat==="berth")for(let D of[1,-1])for(let U of[-1.5,1]){let z=D>0?t-m-1.75:-t+m,y=D>0?t-m:-t+m+.62;if(D<0&&U<0)continue;let R=U<0?1:-1,V=(L,k)=>R>0?[U+L,U+k]:[U-k,U-L];F(z,y,d,f-.02,U-.03,U+.03,ot(l,.95)),F(z+.05,y-.02,d+.62,d+1.12,...V(.03,.1),h),F(z+.05,y-.02,d+.36,d+.46,...V(.03,.62),h),F(z+.05,y-.02,d+1.66,d+1.73,...V(.03,.66),h),F(z+.05,y-.02,d+1.64,d+1.66,...V(.03,.68),M("#9aa2a9")),F(z+.06,z+.085,d+1.66,f,...V(.6,.62),M("#9aa2a9"))}if(s.seat==="long")for(let D of[1,-1]){let U=D>0?t-m-.46:-t+m,z=D>0?t-m:-t+m+.46,y=D>0?z-.07:U,R=D>0?z:U+.07;F(U,z,d+.4,d+.45,-1.55,1.4,h),F(y,R,d+.45,p-.2,-1.55,1.4,h);for(let L=-1.1;L<1.4;L+=.46)F(y-(D>0?.004:0),R+(D>0?0:.004),d+.45,p-.2,L-.006,L+.006,ot(h,.6));let V=D*(t-m-.5);F(V-.017,V+.017,d,f,-1.6,-1.566,M("#d3d9de")),F(V-.017,V+.017,d,f,1.45,1.484,M("#d3d9de"))}if(s.rail)for(let D of[1,-1]){let U=D*(t-m-.3),z=f-.3,y=M("#d3d9de"),R=M(i==="metro"?"#e8a23a":"#e9ecee");F(U-.015,U+.015,z,z+.03,A,Q,y);for(let V=-4.3;V<2.4;V+=.42){F(U-.01,U+.01,z-.13,z,V-.014,V+.014,M("#4b5057"));for(let L of[-.052,.04])F(U-.008,U+.008,z-.25,z-.13,V+L,V+L+.012,R);F(U-.008,U+.008,z-.26,z-.246,V-.052,V+.052,R),F(U-.008,U+.008,z-.142,z-.13,V-.052,V+.052,R)}}if(s.sill){let D=d+.8,U=-.95,z=M("#b9c0c6");F(t-m-.34,t-m,D,D+.022,-1.12,-.5,M("#b8a98a")),jn(r,t-m-.1,D+.02,U,.19,.034,.034,M("#8fbcd8")),jn(r,t-m-.1,D+.21,U,.05,.03,.013,M("#8fbcd8")),jn(r,t-m-.1,D+.26,U,.022,.016,.016,M("#2c6fb0")),jn(r,t-m-.14,D+.02,-.68,.085,.026,.034,z)}}for(let A=0;A<r.n.length;A+=3){let Q=r.n,Z=Q[A+1]>.5?1.1:Q[A+1]<-.5?.94:Math.abs(Q[A+2])>.5?.88:.95;for(let D=0;D<3;D++)r.c[A+D]*=Z}return{b:r,g:o,d:a,H:u-p,y0:p,y1:u}}var M0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],ly={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},hy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',fy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',uy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',dy=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Xb(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${oy}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${dy(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${M0.map(([b,_,C])=>`<button type="button" data-c="${b}" aria-pressed="${!b}" title="${C}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=b=>n.querySelector(b),r=s("canvas"),o;try{o=new Ih({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(b){throw n.remove(),b}let a=i.unit?D_(i.unit):null,l=i.hsr||null,c=i.road||null,h=i.metro||l?10.4:0,p=c?0:a?a.n*(a.L+qi):i.rake?(i.rake.cars.length+1)*(Di+qi)+Es:16*(Js+yo),u=c?-.3:-.9-h,f=c?j_:M_,d=a,x=c?45:Math.max(i.metro?62:130,Math.min(i.rake&&i.rake.goods?170:300,p/2+9)),m=x;d&&(d.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,w=e.saver?720:1200,F=e.saver?360:600,I=w,H=F;c&&(c.K=fa[c.kind]||fa.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),S_(l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=Ai,o.shadowMap.enabled=!e.saver,o.shadowMap.type=oo;let O=new Xa,S=new Ii(50,1,.3,4200);O.fog=new Wa("#bcd3e6",220,e.saver?680:1080);let A=new ec("#dcebff","#8b8468",1.5),Q=new oc("#fff2dc",2.6),Z=new sc("#fff3d6",0,220,.27,1,1);if(O.add(A,Q,Q.target,Z,Z.target),!e.saver){let b=e.phone?1024:2048;Q.castShadow=!0,Q.shadow.mapSize.set(b,b),Q.shadow.bias=-6e-4,Q.shadow.normalBias=.06,Q.shadow.camera.near=10,Q.shadow.camera.far=700}let D={top:{value:new Ze},hor:{value:new Ze},sunC:{value:new Ze},sd:{value:new Gt(0,1,0)},md:{value:new Gt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},U=new mn(new Qa(3800,32,20),new is({uniforms:D,side:Ti,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));U.renderOrder=-10,U.frustumCulled=!1,O.add(U);let z=(()=>{let b=zh(11),_=[];for(let T=0;T<900;T++){let Pt=b()*6.2832,Et=.06+b()*.94,Wt=Math.sqrt(1-Et*Et);_.push(Math.cos(Pt)*Wt*3600,Et*3600,Math.sin(Pt)*Wt*3600)}let C=new Xn;C.setAttribute("position",new ln(_,3));let N=new Ko(C,new ro({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return N.renderOrder=-9,N.frustumCulled=!1,N})();O.add(z);let y=(()=>{let b=new Xn,_=180,C=[],N=[];for(let Pt=0;Pt<=_;Pt++){let Et=Pt/_*6.2832;if(C.push(Math.sin(Et)*1500,-1,Math.cos(Et)*1500,Math.sin(Et)*1500,.2+uo(Math.cos(Et)*5+20,Math.sin(Et)*5+20),Math.cos(Et)*1500),Pt<_){let Wt=Pt*2;N.push(Wt,Wt+1,Wt+2,Wt+1,Wt+3,Wt+2)}}b.setAttribute("position",new ln(C,3)),b.setIndex(N);let T=new mn(b,new oi({color:"#88aaaa",fog:!1,side:Hi,depthWrite:!1}));return T.frustumCulled=!1,T.renderOrder=-8,T})(),R=(()=>{let b=y.geometry.attributes.position.array,_=[],C=[],N=180;for(let Et=0;Et<=N;Et++){let Wt=b[Et*6],X=b[Et*6+2],mt=b[Et*6+4],St=.6+.07*yr(Et*1.3,5);if(_.push(Wt*.999,Math.min(mt,St),X*.999,Wt*.999,Math.max(mt,St*0+Math.min(mt,St)),X*.999),Et<N){let se=Et*2;C.push(se,se+1,se+2,se+1,se+3,se+2)}}let T=new Xn;T.setAttribute("position",new ln(_,3)),T.setIndex(C);let Pt=new mn(T,new oi({color:"#ffffff",fog:!1,side:Hi,depthWrite:!1}));return Pt.frustumCulled=!1,Pt.renderOrder=-7,Pt.visible=!1,Pt})();O.add(y,R);let V=X_(),L=$_(),k=new ss({vertexColors:!0}),E=new oi({vertexColors:!0}),B=new ss({map:V}),W=new $o({color:"#3a4048"}),nt=new ur({vertexColors:!0,roughness:.42,metalness:.08}),gt=new oi({vertexColors:!0,transparent:!0,blending:dr,depthWrite:!1,fog:!1}),et=new ur({vertexColors:!0,roughness:.07,metalness:.35}),yt=new oi({color:"#ffffff"}),vt=new oi({color:"#4a1a1c"}),Ct=new ro({map:L,color:"#ffe3a8",size:5,transparent:!0,blending:dr,depthWrite:!1}),Nt=new oi({color:"#ffca7a",transparent:!0,opacity:0,blending:dr,depthWrite:!1}),at=new oi({color:"#ffffff"}),Lt=new oi({vertexColors:!0,side:Hi}),q=new oi({color:"#ff3333"}),Y=new oi({color:"#ff3333"}),rt=new oi({color:"#b0641c"}),_t=[];if(V.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let b=Y_();nt.envMap=et.envMap=b,nt.roughness=.34}let Vt=[[-1e9,"nh2"]],Dt=null,Ot="",kt="",ht=1e3,bt=[],ee=[],Mt=[],Ut=[],$=[],ue=[],Re=0;function me(){if(kt=t.key,Xh=-1,En={i:-1,ti:-1e3,T:0},ht=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),bt=t.st.map(C=>({s:C[2]*ht,en:C[0],mr:C[1],tag:C[3]})),!c){let C=1e9;for(let N=1;N<bt.length;N++)C=Math.min(C,Math.abs(bt[N].s-bt[N-1].s));x=Math.min(m,Math.max(i.metro?62:130,C*.4))}c&&(Vt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(C=>[C[0]*ht,xo[C[1]]?C[1]:"nh2"]),Vt[0][0]=-1e9,xe=NaN),ee=t.rg.map(C=>[C[0]*ht,os[y_[C[1]]||C[1]]||os.plains]);let b=C=>bt.reduce((N,T)=>Math.abs(T.s-C)<Math.abs(N-C)?T.s:N,-1e9),_=C=>{let N=b((C[0]+C[1])/2);return N<C[0]+(C[1]-C[0])/2?C[0]=Math.max(C[0],N+x+(c?75:190)):C[1]=Math.min(C[1],N-x-(c?75:190)),C};if(c){let C=(t.rx||[]).map(N=>{let T=/tunnel|uwt/.test(N[2]),Pt=(N[0]+N[1])/2*ht,Et=je((N[1]-N[0])*ht,T?170:N[2]==="bridge"?60:130,T||N[2]==="elev"?9e3:700);return[T,N,_([Pt-Et/2,Pt+Et/2])]}).filter(N=>N[2][1]-N[2][0]>50);Ut=C.filter(N=>N[0]).map(([,N,T])=>[T[0],T[1],(N[3]||"").split(" \xB7 ")[0],N[1]-N[0]]),Mt=C.filter(N=>!N[0]).map(([,N,T])=>{let Pt=N[2]==="bridge"||/river|creek|sea|setu|lake/i.test(N[3]||"");return[T[0],T[1],Pt?11:8,Pt?"c":"f",N[3]||"",Pt?50:110]}).sort((N,T)=>N[0]-T[0]),Mt=Mt.filter((N,T)=>!Ut.some(Pt=>Pt[1]>N[0]-N[5]-40&&Pt[0]<N[1]+N[5]+40)&&!(T&&Mt[T-1][1]+Mt[T-1][5]+N[5]+10>N[0])),$=[]}else Ut=(t.tn||[]).map(C=>{let N=(C[0]+C[1])/2*ht,T=Math.max(170,(C[1]-C[0])*ht);return _([N-T/2,N+T/2,C[2],C[1]-C[0]])}).filter(C=>C[1]-C[0]>120),Mt=(t.br||[]).filter(C=>!h||C[2]).map(C=>{let N=C[3]||"",T=N&&N!=="Chenab Bridge",Pt=C[2]?N?T?"v":"a":"r":"m",Et=Pt==="m"?je(C[1]*2e3,24,60):T?C[1]*2e3:je(C[1]*1e3,160,900);return _([C[0]*ht-Et/2,C[0]*ht+Et/2,{m:5,r:15,v:N==="Panval viaduct"?60:38,a:130}[Pt],Pt,N,Pt==="m"?14:Pt==="r"?70:Pt==="v"?90:220])}).filter(C=>C[1]-C[0]>20&&!Ut.some(N=>N[1]>C[0]-C[5]-30&&N[0]<C[1]+C[5]+30)).sort((C,N)=>C[0]-N[0]),$=(t.gt||[]).map(C=>C*ht).filter(C=>Math.abs(b(C)-C)>x+120&&!Ut.some(N=>C>N[0]-90&&C<N[1]+90)&&!Mt.some(N=>C>N[0]-N[5]-30&&C<N[1]+N[5]+30));t.rg.forEach((C,N)=>{let T=C[0]*ht,Pt=(N+1<t.rg.length?t.rg[N+1][0]:t.tot)*ht;if(!(Pt-T<500)){if(C[1]==="subsea"){let Et=_([T+150,Pt-150,"Undersea tunnel",(Pt-T)/ht]);Et[1]-Et[0]>200&&Ut.push(Et)}else if(C[1]==="ocean"){let Et=_([T+120,Pt-120,15,"o","Sea bridge",90]);Et[1]-Et[0]>200&&(Mt=Mt.filter(Wt=>Wt[1]<Et[0]-160||Wt[0]>Et[1]+160),Mt.push(Et),$=$.filter(Wt=>Wt<Et[0]-150||Wt>Et[1]+150))}}}),Ut=Ut.filter(C=>!Mt.some(N=>N[3]==="o"&&C[1]>N[0]-140&&C[0]<N[1]+140)),ue=[],ve=null,t.st.forEach((C,N)=>{C[0]==="Agra"&&ue.push([C[2]*ht+700,-330,"taj"],[C[2]*ht-900,-330,"taj"])}),Re=$e(t.st.length,Math.round(t.tot*10))*1e6|0;{let C=t.st[t.st.length-1];yt.map&&yt.map.dispose(),yt.map=Z_(C[0],C[1]),yt.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(C=>`<u style="left:${(C[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),Ot=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=Ot}let ne=b=>{let _=0;for(;_<ee.length-1&&ee[_+1][0]<=b;)_++;let C=ee[_][1],N=ee[_+1],T=ee[_-1],Pt=280;return N&&N[0]-b<Pt?[C,N[1],.5*(1-(N[0]-b)/Pt)]:T&&b-ee[_][0]<Pt?[C,T[1],.5*(1-(b-ee[_][0])/Pt)]:[C,C,0]},Ce=(b,_)=>Bt(b[0][_],b[1][_],b[2]),ve=null,Ue=[],J=[],P=[],Rt=b=>{let _=Math.floor(b/100);if(_!==ve){ve=_;let C=_*100-240,N=C+580;Ue=Ut.filter(T=>T[1]>C&&T[0]<N),J=Mt.filter(T=>T[1]+T[5]>C&&T[0]-T[5]<N),P=$.filter(T=>T>C&&T<N)}},re=b=>{Rt(b);let _=0;for(let C of J)_=Math.max(_,xn(C[0]-C[5],C[0]+C[5]*.12,b)*(1-xn(C[1]-C[5]*.12,C[1]+C[5],b)));return _},Kt=(b,_=0)=>{for(let C of Ut)if(b>C[0]-_&&b<C[1]+_)return C;return null},Me=(b,_)=>{let C=1-Math.abs(2*yr(b,_)-1),N=1-Math.abs(2*yr(b*2.1+9,_*2.1+4)-1);return Math.pow(C*.68+N*.32,1.6)};function oe(b,_,C){C=C||ne(b),Rt(b);let N=Math.abs(_),T=Ce(C,"r"),Pt=Ce(C,"l"),Et=Ce(C,"sea"),Wt=Ce(C,"mt"),X=Ce(C,"tc"),mt=Ce(C,"lag"),St=u,se=0,Jt=null;c&&(Jt=_e(b),se=1-xn(60,130,hn(b)[0]));let $t=c?Jt.XR+2+6*se:13,jt=c?Bt(14,40,se)-Math.min(0,Jt.XL+6):31;if(_>$t?St+=xn($t,(T>40?190:130)+$t-13,_)*T*(.25+1.1*uo(b/210,_/170+3)):_<-jt&&(St+=xn(jt,Pt<0?170:150,N)*Pt*(.25+1.1*uo(b/230+40,_/180))),N>330&&(St+=xn(330,820,N)*Ce(C,"far")*uo(b/420+9,_/400)*(_>0?1-Et:1)),Wt&&N>95&&(St+=xn(95,560,N)*Wt*Me(b/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-Et:1)),X&&St>12){let ye=St/42,Ne=Math.floor(ye);St=Bt(St,(Ne+xn(.45,.95,ye-Ne))*42,X)}if(Et&&_>32){let ye=c?_-Math.max(0,Jt.XR-22):_;St=Bt(St,-6-h,xn(34,60+14*yr(b/70,5),ye)*Et)}if(mt&&_<-36&&(St=Bt(St,-4.5-h,xn(38,52+10*yr(b/60,8),N)*(1-xn(150,175+30*yr(b/90,3),N))*mt)),!(Et>.3&&_>30))for(let ye of P){let Ne=(1-xn(7,34,Math.abs(b-ye)))*(1-xn(70,170,N));Ne&&(St=Bt(St,-.9-h,Ne))}if(J.length){let ye=re(b);if(ye){let Ne=15,an=0;for(let _n of J)b>_n[0]-_n[5]&&b<_n[1]+_n[5]&&(Ne=_n[2],an=_n[3]==="o");St=Bt(St,-Ne+(N>300&&!an?6:0)+(Ne>20?N*.12*(.4+uo(b/90,_/90)):0),ye)}}for(let ye of Ue){let Ne=Math.max(ye[0]-b,b-ye[1]);if(Ne>130)continue;let an=1-.55*xn(60,330,N),_n=Ne<=0?17+Math.min(70,-Ne*.3)*(.45+uo(b/90,_/90)):17,Zn=Ne<=0?1:1-xn(0,130,Ne),Dn=Bt(St,Math.max(St,_n*an),Zn);if(c){let Fn=Jt.XL-2.5,Qn=Jt.XR+2.5;St=Ne<=0?Dn:_<Fn?Bt(St,Dn,je((Fn-_)/7)):_>Qn?Bt(St,Dn,je((_-Qn)/7)):St}else St=Ne<=0?Dn:_<-6.4?Bt(St,Dn,je((-6.4-_)/7.6)):_>11.2?Bt(St,Dn,je((_-11.2)/6.8)):St}let le=Ce(C,"vl");le&&_<-42&&(St=Bt(St,-150+60*uo(b/160,_/120),le*xn(42,190,-_)*(1-xn(480,820,-_))));let ge=Ce(C,"est");return ge&&_>-330&&(St=Bt(St,Math.min(St,-6-h),ge*(h?1:xn(13,24,Math.abs(_-2)))*(1-xn(250,330,-_)))),St}let Qt=new Map,ie=null;function ut(b,_,C,N){let T=da(_),Pt=Math.hypot(1,T);return[po(_)-b.cx+C/Pt,N,-(_-b.s0)+C*T/Pt]}function K(b,_,C,N,T=0){let Pt=ut(b,_,C,N),Et=Math.atan2(da(_),1)+T;return{c:b,x:Pt[0],y:Pt[1],z:Pt[2],rx:Math.cos(Et),rz:Math.sin(Et)}}function At(b,_,C,N,T,Pt,Et,Wt=15){let X=Math.max(1,Math.ceil((N-C)/Wt));for(let mt=0;mt<X;mt++){let St=Bt(C,N,mt/X),se=Bt(C,N,(mt+1)/X);b.quad(ut(_,se,...T),ut(_,se,...Pt),ut(_,St,...Pt),ut(_,St,...T),Et)}}let te=M("#8d959e"),we=b=>{let _=b.n*b.w-b.w/2,C=_+b.m;return[-b.w/2,_,C,C+b.n*b.w,b.l,b.w]},xe=NaN,be=null;function _e(b){if(b===xe)return be;let _=0;for(;_<Vt.length-1&&Vt[_+1][0]<=b;)_++;let C=xo[Vt[_][1]],N=Vt[_+1],T=Vt[_-1],Pt=C,Et=0;N&&N[0]-b<40?(Pt=xo[N[1]],Et=.5*(1-(N[0]-b)/40)):T&&b-Vt[_][0]<40&&(Pt=xo[T[1]],Et=.5*(1-(b-Vt[_][0])/40));let Wt=we(C),X=Et?we(Pt):Wt,mt=Wt.map((St,se)=>Bt(St,X[se],Et));return xe=b,be={L:mt[0],OR:mt[1],OL:mt[2],OE:mt[3],sh:mt[4],w:mt[5],A:C,ty:Vt[_][1],XL:mt[0]-mt[4],XR:mt[3]+mt[4],t:Et}}let hn=b=>{let _=1e9,C=null;for(let N of bt){let T=Math.abs(N.s-b);T<_&&(_=T,C=N)}return[_,C]},de=b=>/toll/i.test(b.en)||!c.city&&/check ?naka/i.test(b.en)?"toll":c.truck?"truck":b.tag||/mall|dhaba|food/i.test(b.en)?"food":"bus";function Xe(b,_,C,N,T,Pt,Et,Wt,X,mt,St,se,Jt){let $t=!e.saver,jt=(v,j,st,lt,ft,Yt=_,it=C,wt=N,xt=15)=>{let tt=Math.max(1,Math.ceil((it-Yt)/xt)),qt=(Tt,Ft)=>typeof Tt=="function"?Tt(Ft):Tt;for(let Tt=0;Tt<tt;Tt++){let Ft=Bt(Yt,it,Tt/tt),fe=Bt(Yt,it,(Tt+1)/tt),Ht=_e(Ft),dt=_e(fe),It=ut(b,fe,qt(j,dt),qt(lt,dt)),ae=ut(b,fe,qt(v,dt),qt(st,dt)),he=ut(b,Ft,qt(v,Ht),qt(st,Ht)),Ae=ut(b,Ft,qt(j,Ht),qt(lt,Ht));wt.quad(It,ae,he,Ae,typeof ft=="function"?ft(_e((Ft+fe)/2),(Ft+fe)/2):ft)}},le=(v,j,st,lt,ft,Yt,it)=>jt(v,j,st,st,lt,ft,Yt,it),ge=(v,j,st,lt,ft,Yt,it,wt,xt,tt=N)=>tt.box(K(b,v,j,0),st,lt,ft,Yt,it,wt,xt),ye=(v,j,st,lt,ft,Yt,it)=>{se(v);let wt=se(new ss({map:v,emissive:"#ffffff",emissiveMap:v,emissiveIntensity:0})),xt=new mn(se(new ns(j,st)),wt),tt=K(b,lt,ft,0);return _t.push(wt),xt.rotation.y=it-Math.atan2(tt.rz,tt.rx),xt.position.set(tt.x,Yt,tt.z),b.g.add(xt),xt},Ne=(v,j,st,lt=8)=>{let ft=K(b,v,j,0),Yt=M("#8a929b");N.box(ft,-.08,.08,0,lt,-.08,.08,Yt),N.box(ft,st>0?0:-2.2,st>0?2.2:0,lt-.1,lt+.02,-.05,.05,Yt),T.box(ft,st>0?1.4:-2.3,st>0?2.3:-1.4,lt-.2,lt-.1,-.16,.16,[1,.9,.68]),Et.push(...ut(b,v,j+st*1.85,lt-.3))},an=(v,j,st=0)=>{for(let lt=Math.ceil((_-st)/v)*v+st;lt<C;lt+=v)j(lt,_e(lt))},_n=(v,j=0)=>Kt(v,j),Zn=v=>re(v)>.02,Dn=v=>Wt.find(j=>Math.abs(j.s-v)<x+12),Fn=M("#e9e6dc"),Qn=M("#eeb82e"),Rn=M("#c4c0b8"),Us=M("#22252a"),Jn=M("#9aa2ab"),Eo=M("#6f8f46");le(v=>v.XL,v=>v.L,-.025,v=>M(v.A.sh)),le(v=>v.OE,v=>v.XR,-.025,v=>M(v.A.sh));let $n=(v,j)=>ot(M(v.A.c),.95+$e(Math.round(j),3)*.1);le(v=>v.L,v=>v.OR,0,$n),le(v=>v.OL,v=>v.OE,0,$n),jt(v=>v.XL-1.5,v=>v.XL,-.4,-.025,v=>ot(M(v.A.sh),.85)),jt(v=>v.XR,v=>v.XR+1.5,-.025,-.4,v=>ot(M(v.A.sh),.85));for(let v=0;v<qn;v++){let j=_+v*15,st=j+15,lt=_e(j+7.5),ft=lt.A,Yt=.03;if(!ft.ln)continue;let it=(wt,xt,tt)=>le(qt=>wt(qt)-xt/2,qt=>wt(qt)+xt/2,Yt,tt,j,st);ft.ln>1&&(it(wt=>wt.L+.14,.12,Fn),it(wt=>wt.OE-.14,.12,Fn)),ft.m&&(it(wt=>wt.OR-.14,.12,Qn),it(wt=>wt.OL+.14,.12,Qn)),ft.ln===3&&(it(wt=>wt.OR-.1,.1,Qn),it(wt=>wt.OR+.1,.1,Qn))}an(9,(v,j)=>{if(!j.A.ln||j.t>.3)return;let st=lt=>N.up(ut(b,v,lt-.07,.03),ut(b,v,lt+.07,.03),ut(b,v+3,lt+.07,.03),ut(b,v+3,lt-.07,.03),Fn);!j.A.m&&j.A.ln!==3&&st(j.OR);for(let lt=1;lt<j.A.n;lt++)st(j.L+lt*j.w),st(j.OL+lt*j.w)});for(let v=0;v<qn;v++){let j=_+v*15,st=j+15,lt=_e(j+7.5),ft=lt.A;if(lt.OL-lt.OR<.7)continue;let Yt=(xt,tt,qt,Tt)=>le(xt,tt,qt,Tt,j,st),it=xt=>xt.OR,wt=xt=>xt.OL;if(ft.rail){if(Yt(it,wt,.02,ot(M(ft.sh),.95)),ft===xo.nh8){let xt=tt=>(tt.OR+tt.OL)/2;jt(tt=>xt(tt)-.3,tt=>xt(tt)-.12,0,.9,Rn,j,st),jt(tt=>xt(tt)+.12,tt=>xt(tt)+.3,.9,0,Rn,j,st),Yt(tt=>xt(tt)-.12,tt=>xt(tt)+.12,.9,ot(Rn,1.05))}}else jt(it,it,0,.24,Rn,j,st),jt(wt,wt,.24,0,Rn,j,st),Yt(it,tt=>tt.OR+.25,.24,Rn),Yt(tt=>tt.OL-.25,wt,.24,Rn),Yt(tt=>tt.OR+.25,tt=>tt.OL-.25,.24,ft.m>2?Eo:ot(Rn,.9))}Wt.some(v=>de(v)==="toll")||an(5,(v,j)=>{let st=j.OL-j.OR,lt=(j.OR+j.OL)/2;if(!(st<.7||_n(v,4)||Zn(v)&&st>2)){if(st>2&&!j.A.rail){if(X()<.9){let ft=ut(b,v+X()*2,lt+(X()-.5)*.8,.75);vi(N,...ft,.8+X()*.4,.6+X()*.35,ot(M(un(mt.lf,X)),.95+X()*.2),X),X()<.5&&vi(N,ft[0]+.3,ft[1]+.45,ft[2],.38,.25,M(un(["#d9487d","#e8e4da","#e07a3a"],X)),X)}}else if(st<2){for(let ft=0;ft<4;ft++){let Yt=K(b,v+ft*1.25,lt,.24);N.box(Yt,-.03,.03,0,.95,-.03,.03,M("#2f7a4a"))}jt(ft=>(ft.OR+ft.OL)/2-.02,ft=>(ft.OR+ft.OL)/2-.02,1,1.08,M("#2f7a4a"),v,v+5),jt(ft=>(ft.OR+ft.OL)/2+.02,ft=>(ft.OR+ft.OL)/2+.02,1.08,1,M("#2f7a4a"),v,v+5)}}});let wi=(v,j,st,lt)=>{jt(ft=>v(ft)+(j>0?.05:-.05),ft=>v(ft)+(j>0?.05:-.05),...j>0?[.78,.48]:[.48,.78],Jn,st,lt),jt(ft=>v(ft)-(j>0?.03:-.03),ft=>v(ft)-(j>0?.03:-.03),...j>0?[.48,.78]:[.78,.48],ot(Jn,.75),st,lt)};for(let v=0;v<qn;v++){let j=_+v*15,st=j+15,lt=j+7.5,ft=_e(lt);if(!ft.A.rail||_n(lt,12)||Zn(lt))continue;let Yt=[];Dn(lt)||Yt.push([it=>it.XL-.3,1],[it=>it.XR+.3,-1]),ft.ty==="acx"&&Yt.push([it=>it.OR+.6,-1],[it=>it.OL-.6,1]);for(let[it,wt]of Yt){wi(it,wt,j,st);for(let xt=0;xt<($t?4:2);xt++)ge(j+2+xt*3.75,it(ft),-.05,.05,-.3,.8,-.05,.05,ot(Jn,.7))}}for(let v=0;v<qn;v++){let j=_+v*15,st=j+15,lt=j+7.5,ft=_e(lt);if(!(_n(lt,10)||Zn(lt))){if(ft.ty==="city"){let Yt=M("#b4aca0");Dn(lt)||le(it=>it.XL-13.5,it=>it.XL-3,-.06,ot(M("#9d968a"),1),j,st);for(let it of[1,0]){if(it&&Dn(lt))continue;let wt=it?tt=>tt.XL-3:tt=>tt.XR,xt=it?tt=>tt.XL:tt=>tt.XR+3;le(wt,xt,.17,Yt,j,st),jt(it?xt:wt,it?xt:wt,...it?[.17,-.02]:[-.02,.17],Rn,j,st),jt(it?wt:xt,it?wt:xt,...it?[-.4,.17]:[.17,-.4],Rn,j,st);for(let tt=0;tt<($t?8:0);tt++){let qt=j+tt*1.875,Tt=it?Ft=>Ft.XL+.005:Ft=>Ft.XR-.005;jt(Tt,Tt,...it?[.17,-.02]:[-.02,.17],tt%2?Us:Qn,qt,qt+1.875),le(it?Ft=>Ft.XL-.28:Ft=>Ft.XR,it?Ft=>Ft.XL:Ft=>Ft.XR+.28,.18,tt%2?Us:Qn,qt,qt+1.875)}}}else if(ft.ty==="ghat"&&!Dn(lt))for(let Yt=0;Yt<6;Yt++)for(let it of Ce(St,"l")<0?[ft.XL-.35]:[ft.XL-.35,ft.XR+.35])ge(j+1.25+Yt*2.5,it,-.2,.2,-.5,.72,-.85,.85,Yt&1?Fn:Us)}}for(let v=Math.floor(_/kh);v*kh<C;v++){let j=v0(v);if(!j||j.s<_||j.s>=C)continue;let st=_e(j.s);if(st.ty!=="city"||_n(j.s,10)||Zn(j.s)||j.l&&bt.some(it=>Math.abs(it.s-j.s)<x+16)||bt.some(it=>de(it)==="toll"&&Math.abs(it.s-j.s)<70))continue;let lt=K(b,j.s,j.l?st.XL-2.45:st.XR+2.45,.17),ft=M(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][v&3]),Yt=M("#f4efe2");N.box(lt,-.42,.42,.45,.95,-.95,.95,ft),N.box(lt,-.48,.48,.95,1,-1.02,1.02,M("#c9cdd2"));for(let it of[-.65,.65])N.box(lt,-.5,.5,0,.5,it-.05,it+.05,M("#22252a"));for(let it of[-.95,.95])N.box(lt,-.03,.03,1,2.15,it-.03,it+.03,Jn);for(let it=0;it<4;it++)N.box(lt,-.75,.75,2.15,2.22,-1.15+it*.575,-.575+it*.575,it&1?Yt:ft);for(let[it,wt,xt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])N.box(lt,-.2,.2,1,1+wt,it-.2,it+.2,M(xt));$t&&(T.box(lt,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),Et.push(...ut(b,j.s,j.l?st.XL-2.45:st.XR+2.45,2.2)))}for(let v of["city","nh6","nh8"])an(xo[v].lamp,(j,st)=>{if(st.ty!==v||_n(j,4)||st.OL-st.OR<.7||Wt.some(ft=>de(ft)==="toll"&&Math.abs(ft.s-j)<30))return;let lt=(st.OR+st.OL)/2;Ne(j,lt,-1,v==="city"?8:10),Ne(j,lt,1,v==="city"?8:10)});an(45,(v,j)=>{if(!j.A.pole||_n(v,20)||Zn(v)||_n(v+45,20))return;let st=j.XR+4.2,lt=oe(v,st),ft=M("#9c968a"),Yt=_e(v+45),it=Yt.XR+4.2,wt=oe(v+45,it);if(ge(v,st,-.11,.11,lt-.5,lt+8,-.11,.11,ft),ge(v,st,-.9,.9,lt+7.4,lt+7.52,-.05,.05,ft),!Zn(v+45)&&Yt.A.pole)for(let xt of[-.8,0,.8])for(let tt=0;tt<4;tt++){let qt=Tt=>ut(b,v+45*Tt,Bt(st,it,Tt)+xt,Bt(lt,wt,Tt)+7.6-2.4*Tt*(1-Tt));Pt.push(...qt(tt/4),...qt((tt+1)/4))}}),mt.tr>6&&an(17,(v,j)=>{if(!/state|nh2|pukka|single/.test(j.ty)||_n(v,12)||Zn(v)||Dn(v)||X()<.35)return;let st=j.XR+2+X()*1.2,lt=ut(b,v+X()*5,st,oe(v,st)-.1);if(x0(N,...lt,mt,X()<mt.palm*.4,X,!1),!mt.pine)for(let[ft,Yt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])N.box({...ct,x:lt[0],y:lt[1],z:lt[2]},-.27,.27,ft+.1,ft+.5,-.27,.27,M(Yt))});let Kr=v=>bt.find(j=>j.s>v+60)||bt[bt.length-1];an(ht*(ht>400?1:Math.ceil(700/ht)),(v,j)=>{if(v<ht*.5||_n(v,6)||Zn(v)||Dn(v))return;let st=Kr(v),lt=j.XL-(j.ty==="city"?3.4:1.1),ft=/nh|acx/.test(j.ty)?"#f2c230":j.ty==="pukka"||j.ty==="single"?"#ff8a1a":"#2e9d4a";ge(v,lt,-.32,.32,-.5,.92,-.14,.14,Fn),ge(v,lt,-.33,.33,.62,.93,-.145,.145,M(ft)),ye(ry(st.en,Math.max(1,Math.round((st.s-v)/ht)),ft),.64,.86,v-.16,lt,.47,0)}),an(3600,(v,j)=>{if(_n(v,60)||_n(v+120,60)||Zn(v)||Dn(v))return;let st=bt.indexOf(Kr(v)),lt=bt.slice(st,st+2).map(ft=>ft.en+"   "+Math.max(1,Math.round((ft.s-v)/ht)));if(j.A.n>1){let ft=M("#5c7a68"),Yt=j.XL-.9,it=(j.OR+j.OL)/2,wt=6.1;for(let Tt of[Yt,it])ge(v,Tt,-.16,.16,-.5,wt+2.3,-.16,.16,ft);for(let Tt of[wt+.2,wt+1.9])jt(()=>Yt,()=>it,Tt,Tt,ft,v-.1,v+.1);let xt=K(b,v,0,0);for(let Tt of[wt,wt+1.9])N.box(xt,Yt,it,Tt,Tt+.16,-.12,.12,ft);let tt=(Yt+it)/2,qt=Math.min(7,(it-Yt)*.75);N.box(xt,tt-qt/2-.05,tt+qt/2+.05,wt-.1,wt+2.35,-.1,.14,ft),ye(ua(lt,"#0b6b3a",768,256),qt,2.4,v-.16,tt,wt+1.12,0)}else{let ft=j.XL-2;for(let Yt of[-1.1,1.1])ge(v,ft+Yt,-.05,.05,-.5,3.3,-.05,.05,Jn);ge(v,ft,-1.45,1.45,1.95,3.3,.02,.06,Jn),ye(ua(lt,"#0b6b3a",512,224),2.8,1.26,v,ft,2.63,0)}},2100);for(let v of Mt){let j=v[5],st=Math.max(v[0]-j,_),lt=Math.min(v[1]+j,C);if(lt<=st)continue;let ft=xt=>xt.XL-.1,Yt=xt=>xt.XR+.1,it=v[3]==="f",wt=(xt,tt)=>{jt(xt,xt,...tt>0?[.95,-.03]:[-.03,.95],Rn,st,lt);let qt=Tt=>xt(Tt)-tt*.28;jt(qt,qt,...tt>0?[-1.5,.95]:[.95,-1.5],ot(Rn,.93),st,lt),le(tt>0?qt:xt,tt>0?xt:qt,.95,ot(Rn,1.06),st,lt)};wt(ft,1),wt(Yt,-1),jt(xt=>Yt(xt)+.28,xt=>ft(xt)-.28,-1.5,-1.5,ot(Rn,.6),st,lt);for(let xt=Math.ceil(st/6)*6;xt<lt;xt+=6){let tt=_e(xt),qt=Math.min(oe(xt,tt.XL-1),oe(xt,tt.XR+1));if(qt>-3.4){let Tt=Ft=>Ft;for(let[Ft,fe]of[[tt.XL-.38,-1],[tt.XR+.38,1]]){let Ht=_e(Math.min(lt,xt+6)),dt=fe<0?Ht.XL-.38:Ht.XR+.38;jt(()=>Tt(Ft),()=>Tt(Ft),...fe<0?[-4,-1.4]:[-1.4,-4],ot(Rn,.88),xt,Math.min(lt,xt+6),N,6)}}else if(Math.round(xt/6)%5===0){let Tt=(tt.XL+tt.XR)/2,Ft=(tt.XR-tt.XL)/2,fe=Ft>9?3:2;for(let Ht=0;Ht<fe;Ht++)ge(xt,Tt+(Ht-(fe-1)/2)*Ft*.75,-.8,.8,qt-2,-2.4,-.8,.8,ot(Rn,.92));ge(xt,Tt,-Ft,Ft,-2.4,-1.5,-1.1,1.1,Rn)}}for(let xt=Math.ceil(st/30)*30;xt<lt;xt+=30)!/city|nh6|nh8/.test(_e(xt).ty)&&v[1]-v[0]>90&&Ne(xt+15,_e(xt+15).XL-.24,1,8);if(it){let xt=(v[0]+v[1])/2,tt=(qt,Tt)=>Ce(St,"lag")>.05?Math.max(oe(qt,Tt),-1.3):oe(qt,Tt);if(xt>=_&&xt<C&&!/sea|metro/i.test(v[4]||"")){let qt=tt(xt,0)+.1,Tt=M("#45454b");for(let Ft=-170;Ft<170;Ft+=8.5)N.up(ut(b,xt-5,Ft,tt(xt-5,Ft)+.2),ut(b,xt-5,Ft+8.5,tt(xt-5,Ft+8.5)+.2),ut(b,xt+5,Ft+8.5,tt(xt+5,Ft+8.5)+.2),ut(b,xt+5,Ft,tt(xt+5,Ft)+.2),Tt);for(let Ft=0;Ft<7;Ft++){let fe=-70+X()*150,Ht=X()<.5;Mc(N,K(b,xt+(Ht?2.4:-2.4),fe,tt(xt,fe)+.14,Ht?0:Math.PI),X,un(["car","auto","scoot","van","bus"],X))}}}}for(let v of Jt){let j=_e((v[0]+v[1])/2),st=j.OL-j.OR>2,lt=st?[[j.XL-.5,j.OR+.6],[j.OL-.6,j.XR+.5]]:[[j.XL-.5,j.XR+.5]],ft=Math.max(v[0],_),Yt=Math.min(v[1],C),it=4,wt=new De,xt=0,tt=lt.map(([Tt,Ft])=>{let fe=(Tt+Ft)/2,Ht=(Ft-Tt)/2,dt=Math.min(3.6,Ht*.62),It=[[Tt,-.4],[Tt,1.5],[Tt,it]];for(let ae=1;ae<10;ae++){let he=Math.PI*(1-ae/10);It.push([fe+Ht*Math.cos(he),it+dt*Math.sin(he)])}return It.push([Ft,it],[Ft,1.5],[Ft,-.4]),xt=Math.max(xt,it+dt),It}),qt=xt+1.6;if(Yt>ft){let Tt=Math.max(1,Math.ceil((Yt-ft)/6));tt.forEach((Ft,fe)=>{let Ht=Ft[0][0],dt=Ft[Ft.length-1][0];for(let It=0;It<Tt;It++){let ae=Bt(ft,Yt,It/Tt),he=Bt(ft,Yt,(It+1)/Tt),Ae=(ae+he)/2,ke=Math.abs((Ae%18+18)%18-9)/9,He=Math.max(0,1-Math.min(Ae-v[0],v[1]-Ae)/40);for(let pe=0;pe<Ft.length-1;pe++){let Ye=Ft[pe],tn=Ft[pe+1],Pn=(Ye[1]+tn[1])/2,yn=.24+.5*(1-ke)*Math.max(.35,1-Math.abs(Pn-4.2)/6)+He*.3;wt.quad(ut(b,ae,...Ye),ut(b,ae,...tn),ut(b,he,...tn),ut(b,he,...Ye),ot(Pn<2.2?ei([.82,.78,.66],[.8,.84,.88],He):ei([.6,.55,.46],[.75,.8,.85],He),yn*(.94+.1*$e(Math.round(Ae),pe))))}wt.up(ut(b,ae,Ht,.015),ut(b,ae,dt,.015),ut(b,he,dt,.015),ut(b,he,Ht,.015),ot([.34,.33,.32],.35+.45*(1-ke)+He*.4));for(let pe of fe?[j.OL+.14,j.OE-.14]:[j.L+.14,st?j.OR-.14:j.OE-.14])wt.up(ut(b,ae,pe-.06,.04),ut(b,ae,pe+.06,.04),ut(b,he,pe+.06,.04),ut(b,he,pe-.06,.04),[.5,.48,.42])}for(let It=1;It<j.A.n;It++)for(let ae of st?[(fe?j.OL:j.L)+It*j.w]:[j.L+It*j.w,j.OL+It*j.w])for(let he=Math.ceil(ft/9)*9;he<Yt;he+=9)wt.up(ut(b,he,ae-.07,.04),ut(b,he,ae+.07,.04),ut(b,he+3,ae+.07,.04),ut(b,he+3,ae-.07,.04),[.5,.48,.42]);for(let It=Math.ceil(ft/18)*18;It<Yt;It+=18)for(let ae of[Ht+.12,dt-.12])wt.box(K(b,It,ae,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),b.g.add(new mn(se(wt.geo()),Lt))}for(let[Tt,Ft]of[[v[0],-1],[v[1],1]]){if(Tt<_||Tt>=C)continue;let fe=pe=>ot(M("#b0a898"),.92+$e(pe,3)*.16),Ht=Tt+Ft*.35,dt=(pe,Ye,tn=Ht)=>ut(b,tn,pe,Ye),It=(pe,Ye)=>N.quad(...Ft<0?pe:[...pe].reverse(),Ye),ae=j.XL-10,he=j.XR+10;tt.forEach(pe=>{let Ye=(pe[0][0]+pe[pe.length-1][0])/2;for(let tn=0;tn<pe.length-1;tn++){let Pn=pe[tn],yn=pe[tn+1];Math.abs(Pn[0]-yn[0])>.01&&It([dt(...Pn),dt(...yn),dt(yn[0],qt),dt(Pn[0],qt)],fe(tn));let hs=to=>{let Ra=to[0]-Ye,Oi=Math.max(0,to[1]-it),Bi=Math.hypot(Ra,Oi)||1;return[to[0]+Ra/Bi*.5,to[1]+Oi/Bi*.5]},fs=Tt+Ft*.6;It([dt(...Pn,fs),dt(...yn,fs),dt(...hs(yn),fs),dt(...hs(Pn),fs)],tn&1?Fn:Us);let Qr=[dt(...Pn,Tt),dt(...yn,Tt),dt(...yn,fs),dt(...Pn,fs)];N.quad(...Ft<0?Qr:Qr.reverse(),ot(Rn,.7))}});let Ae=[ae,...lt.flat(),he];for(let pe=0;pe<Ae.length;pe+=2)for(let Ye=-.5;Ye<qt;Ye+=(qt+.5)/5)for(let tn=0;tn<3;tn++)It([dt(Bt(Ae[pe],Ae[pe+1],tn/3),Ye),dt(Bt(Ae[pe],Ae[pe+1],(tn+1)/3),Ye),dt(Bt(Ae[pe],Ae[pe+1],(tn+1)/3),Ye+(qt+.5)/5),dt(Bt(Ae[pe],Ae[pe+1],tn/3),Ye+(qt+.5)/5)],fe(tn*7+Math.round(Ye*9)+pe));let ke=K(b,Tt,(ae+he)/2,0),He=(he-ae)/2;N.box(ke,-He-.6,He+.6,qt,qt+.8,...Ft<0?[-.6,.9]:[-.9,.6],Rn),It([dt(ae,qt+.7),dt(he,qt+.7),dt(he,18.4),dt(ae,18.4)],M("#6b5f52")),v[2]&&ye(y0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*100)*10+" m"),7.5,1.25,Tt+Ft*.66,st?(lt[0][0]+lt[0][1])/2:(ae+he)/2,qt-.75,Ft<0?0:Math.PI)}}for(let v of Wt){let j=de(v),st=Math.max(v.s-x,_),lt=Math.min(v.s+x,C),ft=_e(v.s),Yt=Ft=>Ft>=_&&Ft<C,it=c.city||mt===os.city,wt=M("#c9c2b4"),xt=M("#b8312f"),tt=M("#efe6d0"),qt=M("#dfe6ea");if(j==="toll"){let Ft=K(b,v.s,0,0);if(Yt(v.s)){let fe=ft.XL-2.2,Ht=ft.XR+2.2;N.box(Ft,fe,Ht,5.5,6.9,-7,7,qt),N.box(Ft,fe-.1,Ht+.1,5.9,6.5,-7.1,7.1,M("#1f5fa8"));for(let It=fe+2;It<Ht-1;It+=4)T.box(Ft,It-.8,It+.8,5.42,5.5,-4,4,[1,.96,.85]),Et.push(...ut(b,v.s,It,5.3));let dt=[];for(let It=0;It<=ft.A.n;It++)dt.push(It?ft.L+It*ft.w:ft.L-.35);for(let It=0;It<=ft.A.n;It++)dt.push(It<ft.A.n?ft.OL+It*ft.w:ft.OE+.35);for(let It of dt)N.box(Ft,It-.2,It+.2,0,.26,-9,9,Qn),N.box(Ft,It-.18,It+.18,0,5.5,-5.2,-4.9,Jn),N.box(Ft,It-.18,It+.18,0,5.5,4.9,5.2,Jn),N.box(Ft,It-.2,It+.2,.26,2.5,-1.1,1.1,qt),Zs(T,Ft,It+.22,1,1.2,2.1,-.8,.8,1),Zs(T,Ft,It-.22,-1,1.2,2.1,-.8,.8,1),N.box(Ft,It-.06,It+.06,.2,1.2,-2.6,-2.45,Qn),N.box(Ft,It-.05,It+.05,1.1,4,-2.56,-2.48,xt),T.box(Ft,It-.16,It+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);ye(ua([v.mr&&v.mr!==v.en?v.mr:v.en,v.en===v.mr?"TOLL PLAZA":v.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Ht-fe)*.6),1.2,v.s-7.15,(ft.XL+ft.OR)/2+1,6.2,0),N.box(K(b,v.s-4,fe-9,0),-3.5,3.5,-.4,3.4,-7,7,tt)}continue}if(lt>st&&(le(j==="bus"&&it?-9:-40,fe=>fe.XL,fe=>j==="bus"&&it?-.02:-.05,M(j==="bus"?"#8e8c86":"#a3988a"),st,lt),j==="bus"&&(le(-8.6,-1.95,.16,wt,st,lt),jt(-1.95,-1.95,.16,-.03,ot(wt,.8),st,lt),le(-2.15,-1.95,.17,Qn,st,lt),jt(-8.6,-8.6,-.05,.16,ot(wt,.8),st,lt))),j==="bus"){let Ft=Je/2-1.6;for(let Ht=0;Ht<(it?2:3);Ht++){let dt=v.s+Ft-16+Ht*8;if(!Yt(dt))continue;let It=K(b,dt,0,.16),ae=it?qt:xt;N.box(It,-8.3,-3.5,2.95,3.1,-4,4,ae),N.box(It,-3.56,-3.44,2.75,3.15,-4,4,it?M("#1f6fb2"):tt);for(let he of[-3.6,3.6])N.box(It,-7.95,-7.8,0,3,he-.06,he+.06,Jn);N.box(It,-7.95,-7.85,it?1.9:0,it?2.95:2.2,-4,4,it?qt:tt),N.box(It,-7.6,-7.1,.4,.48,-2.8,2.8,M("#8a5a35"));for(let he of[-2.4,2.4])N.box(It,-7.4,-7.3,0,.4,he-.05,he+.05,Jn);T.box(It,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Et.push(...ut(b,dt,-5.9,2.9)),Ht===0&&N.box(It,-7.7,-4.6,.3,2.4,4.02,4.12,Jn)}if((Ht=>!!Yt(Ht))(v.s+Ft-22.5)){let Ht=v.s+Ft-22.5,dt=-6;for(let It of[-2,2])ge(Ht,dt+It,-.06,.06,0,3.9,-.06,.06,Jn);ge(Ht,dt,-2.3,2.3,2.5,3.95,.02,.08,xt),ye(ua([v.mr||v.en,...v.mr&&v.mr!==v.en?[v.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Ht,dt,3.22,0);{let It=b.g.children[b.g.children.length-1].clone(),ae=K(b,Ht+.1,dt,0);It.rotation.y+=Math.PI,It.position.set(ae.x,3.22,ae.z),b.g.add(It)}}if(!it&&Yt(v.s)){let Ht=K(b,v.s-2,-27,-.1);N.box(Ht,-5,5,0,4.6,-15,15,tt),N.box(Ht,-5.4,9,4.6,4.95,-15.6,15.6,xt);for(let dt=-13;dt<=13;dt+=5.2)N.box(Ht,8,8.3,0,4.6,dt-.15,dt+.15,tt),Zs(T,Ht,5.04,1,1,3,dt-1.6,dt+1.6,X()<.8?1:.35);T.box(Ht,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),ye(ua([(v.mr||v.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,v.s-2,-17.9,5.7,Math.PI/2),N.box(Ht,8.8,9,5.05,6.35,-6.6,6.6,xt);for(let dt=0;dt<3;dt++){let It=v.s+[-27,24,31][dt];Yt(It)&&Mc(N,K(b,It,-16-dt%2*2,-.04,dt?-.35:.35),X,"bus")}}}else{if(Yt(v.s)){let Ft=K(b,v.s,-30,-.1),fe=M(j==="truck"?"#d98a3a":"#e9d9b8"),Ht=j==="food";N.box(Ft,-6,6,0,Ht?5.5:3.6,-13,13,fe),N.box(Ft,-6.6,Ht?9:10.5,Ht?5.5:3.6,Ht?5.9:3.8,-13.8,13.8,M(Ht?"#c0392b":"#7d7468"));for(let dt=-11;dt<=11;dt+=4.4)N.box(Ft,8.2,8.4,0,Ht?5.5:3.6,dt-.1,dt+.1,Jn),Zs(T,Ft,6.04,1,.6,Ht?3.4:2.5,dt-1.6,dt+1.6,1),Ht||(N.box(Ft,7,9.4,.7,.76,dt-.5,dt+.5,M("#8a5a35")),gs(N,K(b,v.s-dt-1,-21.4,-.05,X()*6),X));for(let dt=-12;dt<=12;dt+=1.2)T.box(Ft,10.4,10.5,Ht?5.2:3.4,Ht?5.32:3.52,dt-.05,dt+.05,un([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],X));Et.push(...ut(b,v.s-8,-20,3.4),...ut(b,v.s+8,-20,3.4)),ye(ua([v.mr&&v.mr!==v.en?v.mr:v.en,j==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],j==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,v.s,-19.2,Ht?7:4.9,Math.PI/2),N.box(Ft,10.5,10.7,Ht?5.9:3.8,Ht?8:5.9,-4.7,4.7,Jn)}for(let Ft=0;Ft<6;Ft++){let fe=v.s-36+Ft*12+X()*4;Yt(fe)&&Math.abs(fe-v.s)>5&&Mc(N,K(b,fe,-13.5-X()*2,-.03,(X()<.5?0:Math.PI)+.2),X,un(j==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],X))}}let Tt=j==="truck"?3:lt>st?Math.round((lt-st)/(it?6:7)*(e.saver?.5:1)):0;for(let Ft=0;Ft<Tt;Ft++){let fe=st+X()*Math.max(0,lt-st);if(Math.abs(fe-v.s-Je*.3)<9&&j==="bus"){gs(N,K(b,fe,-6-X()*1.1,.16,X()*6.28),X);continue}gs(N,K(b,fe,j==="bus"?-4.6-X()*3:-11-X()*8,j==="bus"?.16:-.04,X()*6.28),X)}}if(mt===os.city||mt.hs>1.5&&Wt.length)for(let v of[1,0])for(let j=_+6;j<C-4;){let st=8+X()*5,lt=j+st/2,ft=_e(lt);if(j+=st+(X()<.25?6:.6),ft.ty==="acx"||_n(lt,60)||Zn(lt)||Dn(lt)&&v||X()<.12)continue;let Yt=1+(X()*(mt===os.city?4:2)|0),it=3.5+Yt*3.1-3.1,wt=8+X()*3,xt=v?ft.XL-(ft.ty==="city"?13.5:15):ft.XR+(ft.ty==="city"?4.6:8),tt=K(b,lt,xt,oe(lt,xt)),qt=v?-1:1,Tt=M(un(w0,X)),Ft=(dt,It)=>qt>0?[dt,It]:[-It,-dt];N.box(tt,...Ft(0,wt),-.5,it+.4,-st/2,st/2,Tt,ot(Tt,.8));let fe=-qt,Ht=qt>0?-.03:.03;for(let dt=-st/2+.4,It=0;dt+3<st/2+.2;dt+=3.4,It++)Zs(T,tt,Ht,fe,.25,2.5,dt,dt+2.9,X()<.8?1:.2),N.box(tt,...Ft(-.9,0),2.75,2.85,dt-.1,dt+3,M(un(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],X))),N.box(tt,...Ft(-.14,0),2.9,3.6,dt,dt+2.9,M(un(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],X)));for(let dt=1;dt<Yt;dt++)for(let It=-st/2+1;It<st/2-1.4;It+=2.6)Zs(T,tt,Ht,fe,.9+dt*3.1,2.3+dt*3.1,It,It+1.3,X()<.6?1:.25);for(let dt=1;dt<Yt;dt++)X()<.6&&N.box(tt,...Ft(-.9,0),dt*3.1+.35,dt*3.1+.45,-st/2+.6,st/2-.6,ot(Tt,.85))}}function cn(){let b=c.K,_=b.truck?sy(b,c,gi):iy(b,c),C=en(ny(b,c,gi&&!e.phone)),N=en(new ur({map:C,alphaTest:.45,roughness:.4,metalness:.05,envMap:nt.envMap}));Dt=N;for(let T of _){let Pt=T.o,Et=new ri,Wt=(mt,St,se)=>{let Jt=new mn(en(mt),St);return Jt.castShadow=se>0,Jt.receiveShadow=se>=0,Et.add(Jt),Jt};for(let[mt,St,se]of[[Pt.body,nt,1],[Pt.det,nt,0],[Pt.tx,N,1],[Pt.gls,et,0],[Pt.glow,gt,-1],[Pt.lamp,at,-1],[Pt.tail,Y,-1],[Pt.amb,rt,-1]])mt.empty||Wt(mt.geo(),St,se);if(Pt.led){let mt=new Xn,St=[];for(let se of[0,1,2,0,2,3])St.push(...Pt.led[se]);mt.setAttribute("position",new ln(St,3)),mt.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),Wt(mt,yt,-1)}let X={g:Et,off:T.off,h:T.h,leaf:[]};for(let[mt,St,se]of Pt.doors||[]){let Jt=Wt(St.geo(),nt,0);Jt.position.set(-b.W-.06,0,mt),Jt.userData.k=se,X.leaf.push(Jt)}for(let mt of Pt.gate||[])pt.push(X.off-mt);O.add(Et),Kn.push(X);for(let mt of Pt.wh)for(let St of[1,-1])_a.push({c:X,z:mt.z,x:St*(mt.x-(mt.dual?.13:0)),r:b.r,w:mt.dual?1.9:1})}Ls=new Hs(en(K_(gi?30:16).geo()),Zt,_a.length),Ls.frustumCulled=!1,Ls.castShadow=!0,O.add(Ls),Ei.push(Ls)}function Ie(b){let _={i:b,s0:b*Bn,cx:po(b*Bn),g:new ri,own:[],T:[]},C=_.s0,N=C+Bn,T=new De,Pt=new De,Et=[],Wt=[],X=zh(Re+b*7919),mt=ne(C+Bn/2),St=X()<mt[2]?mt[1]:mt[0],se=bt.filter(v=>v.s+x+60>C&&v.s-x-60<N),Jt=v=>(_.own.push(v),v),$t=M("#e2cf9c"),jt=M("#7d7866"),le=M("#6b5f52"),ge=M("#f3f7fb"),ye=M("#8d8560"),Ne=[];for(let v=0;v<=qn;v++)Ne.push(C+Bn*v/qn);let an=Ut.filter(v=>v[1]>C-40&&v[0]<N+40);for(let v of an)for(let j of[v[0],v[1]])j>C+.1&&j<N-.1&&Ne.push(j-.002,j+.002);Ne.sort((v,j)=>v-j);let _n=Ne.map(v=>{let j=ne(v);return f.map(st=>ut(_,v,st,oe(v,st,j)))});for(let v=0;v<Ne.length-1;v++){if(Ne[v+1]-Ne[v]<.01)continue;let j=(Ne[v]+Ne[v+1])/2,st=Ne[v+1]-Ne[v],lt=Math.min(qn-1,Math.floor((j-C)/Bn*qn)),ft=ne(j),Yt=re(j),it=Yt>.15&&J.some(tt=>(tt[2]>20||tt[3]==="f")&&j>tt[0]-tt[5]&&j<tt[1]+tt[5]),wt=Ce(ft,"sea"),xt=Ce(ft,"lag");for(let tt=0;tt<f.length-1;tt++){let qt=(f[tt]+f[tt+1])/2,Tt=_n[v][tt],Ft=_n[v][tt+1],fe=_n[v+1][tt+1],Ht=_n[v+1][tt],dt=$e(b*qn+lt,tt+50)<ft[2]?ft[1]:ft[0],It=dt.fld&&Math.abs(qt)>28&&$e(Math.floor(j/45),tt*3+1)<dt.fld?$e(Math.floor(j/60),tt+9):$e(b*qn+lt,tt),ae=(Tt[1]+Ft[1]+fe[1]+Ht[1])/4,he=Math.max(Math.abs(Tt[1]-Ft[1])/(f[tt+1]-f[tt]),Math.abs(Tt[1]-Ht[1])/st),Ae=ot(M(dt.g[It*dt.g.length|0]),.93+$e(b*qn+lt,tt+7)*.14);(!dt.fld||dt.mt>300)&&(Ae=ei(Ae,M(dt.g[0]),.82)),wt>.5&&qt>28&&ae<-1.3-h?Ae=ot($t,.95+$e(lt,tt)*.08):xt>.5&&qt<-30&&ae<-2-h||Yt>.15&&!it?Ae=ye:he>.95?Ae=ei(dt.mt>200||dt.tc?le:jt,Ae,.15+$e(lt+b*qn,tt)*.35):qt>-14&&qt<18&&ae<2&&(Ae=ot(Ae,.9)),dt.sn&&ae>dt.sn*(.8+.4*$e(b*qn+lt,tt+3))&&(Ae=he>1.3?ei(Ae,ge,.45):ot(ge,.93+$e(lt,tt)*.07)),T.up(Tt,Ft,fe,Ht,Ae)}}if(Ce(mt,"est")>.05)for(let v=0;v<qn;v++)for(let[j,st]of[[-340,-120],[-120,-30],[-30,38]]){let lt=C+Bn*v/qn,ft=lt+Bn/qn;T.up(ut(_,lt,j,-2.5-h),ut(_,lt,st,-2.5-h),ut(_,ft,st,-2.5-h),ut(_,ft,j,-2.5-h),ot(M(j<-200?"#2f93a8":"#3f9cae"),.94+$e(b*qn+v,j)*.13))}if(Ce(mt,"sea")>.05){for(let v=0;v<qn;v++)for(let[j,st]of[[38,80],[80,200],[200,420],[420,900]]){let lt=C+Bn*v/qn,ft=lt+Bn/qn;T.up(ut(_,lt,j,-2.5-h),ut(_,lt,st,-2.5-h),ut(_,ft,st,-2.5-h),ut(_,ft,j,-2.5-h),ot(M(j<50?"#58b3b4":j<120?"#2f93a8":"#1f7596"),.94+$e(b*qn+v,j)*.13))}if(X()<.45){let v=K(_,C+X()*Bn,170+X()*260,-2.5-h,X()*6),j=[ce(v,0,1.2,-2.5),ce(v,0,1.2,3),ce(v,0,8,0)],st=M("#f5f0e4");T.box(v,-1.1,1.1,0,1,-4,4,M(un(["#b8433a","#2f5f8f","#e0a63a"],X))),T.tri(j[0],j[1],j[2],st),T.tri(j[1],j[0],j[2],st)}}if(Ce(mt,"vr")&&(b%7+7)%7===3){let v=K(_,C+40,330,-2.5-h),j=M("#6e6157");for(let lt=0;lt<7;lt++){let ft=ce(v,(X()-.5)*70,0,(X()-.5)*60);vi(T,ft[0],ft[1],ft[2],16+X()*12,6+X()*4,j,X)}$s.temple(T,{...v,y:v.y+7},X);let st={...ce(v,30,0,10)};T.box(v,24,34,0,14,-5,5,M("#9a8f82")),T.box(v,27,31,14,38,-2,2,M("#8e8070"));{let lt=ce(v,29,40,0);vi(T,...lt,2.2,2.6,M("#8e8070"),X)}}if(Ce(mt,"lag")>.05&&Ce(mt,"est")<.5){for(let v=0;v<qn;v+=2){let j=C+Bn*v/qn,st=j+Bn/qn*2;T.up(ut(_,j,-230,-2.1-h),ut(_,j,-34,-2.1-h),ut(_,st,-34,-2.1-h),ut(_,st,-230,-2.1-h),ot(M("#5d9a96"),.94+$e(b,v)*.12))}if(X()<.35){let v=K(_,C+X()*Bn,-80-X()*50,-2.1-h,X()*.6),j=M("#8a6a45");T.box(v,-2,2,0,1,-8,8,M("#4a3524")),T.box(v,-1.7,1.7,1,2.6,-5.5,6,j),T.gable(v,-2.1,2.1,2.6,1,-6,6.5,M("#b08d5c"),j)}}for(let v of Mt){let j=v[5],st=v[2],lt=v[3],ft=Math.max(v[0]-j,C),Yt=Math.min(v[1]+j,N);if(Yt<=ft)continue;if(lt!=="f")if(st<20)for(let[Tt,Ft]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])T.up(ut(_,ft,Tt,-st*.8),ut(_,ft,Ft,-st*.8),ut(_,Yt,Ft,-st*.8),ut(_,Yt,Tt,-st*.8),ot(M("#3f86a0"),.95+$e(b,Tt)*.1));else{let Tt=(v[0]+v[1])/2,Ft=Math.min(16,(v[1]-v[0])*.16);for(let fe=0;fe<2;fe++){let Ht=Math.max(ft,Tt-Ft+fe*Ft),dt=Math.min(Yt,Tt+fe*Ft);if(dt>Ht)for(let[It,ae]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])T.up(ut(_,Ht,It,-st+Math.max(Math.abs(It),0)*.11+1.4),ut(_,Ht,ae,-st+Math.abs(ae)*.11+1.4),ut(_,dt,ae,-st+Math.abs(ae)*.11+1.4),ut(_,dt,It,-st+Math.abs(It)*.11+1.4),ot(M("#6fa9b4"),.95+fe*.06))}}if(h||c)continue;let it=lt==="m"?4:30,wt=Math.max(v[0]-it,C),xt=Math.min(v[1]+it,N),tt=M(lt==="a"?"#8f9aa4":"#6f7c8a"),qt=M("#bdb6a8");if(!(xt<=wt))if(lt==="v"){let Tt=(Ft,fe,Ht,dt,It)=>{At(T,_,wt,xt,[fe,Ht],[fe,dt],It),At(T,_,wt,xt,[Ft,dt],[Ft,Ht],It),At(T,_,wt,xt,[fe,dt],[Ft,dt],ot(It,1.08))};if(Tt(-3.6,-3.3,-1.1,.5,qt),Tt(8,8.3,-1.1,.5,qt),At(T,_,wt,xt,[8,-.95],[-3.3,-.95],ot(qt,.8)),v[2]>50){At(T,_,wt,xt,[8.3,-3.4],[8.3,-1.1],qt),At(T,_,wt,xt,[-3.6,-1.1],[-3.6,-3.4],qt),At(T,_,wt,xt,[-3.6,-3.4],[8.3,-3.4],ot(qt,.7));for(let Ft=Math.ceil((wt-v[0])/40)*40+v[0];Ft<xt;Ft+=40){let fe=oe(Ft,2,0);if(fe>-6)continue;let Ht=K(_,Ft,2.35,0);for(let dt=0;dt<4;dt++){let It=Bt(fe-2,-3.4,dt/4),ae=Bt(fe-2,-3.4,(dt+1)/4),he=3.6-dt*.45;T.box(Ht,-he,he,It,ae,-he*.55,he*.55,qt)}}}else for(let Ht=Math.floor((wt-v[0])/16)*16+v[0];Ht<xt;Ht+=16)for(let dt=0;dt<8;dt++){let It=Ht+16*dt/8,ae=Ht+16*(dt+1)/8;if(It<wt-.01||It>=xt)continue;let he=tn=>{let Pn=je((tn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-Pn*Pn))},Ae=Math.min(oe(It,0),oe(ae,0))-2,ke=dt===0||dt===7,He=ke?Math.min(Ae,-4):he(dt/8),pe=ke?Math.min(Ae,-4):he((dt+1)/8),Ye=ot(M("#8d7f6d"),.92+$e(Math.round(It),dt)*.14);if(T.quad(ut(_,It,8.3,He),ut(_,ae,8.3,pe),ut(_,ae,8.3,-1.1),ut(_,It,8.3,-1.1),Ye),T.quad(ut(_,ae,-3.6,pe),ut(_,It,-3.6,He),ut(_,It,-3.6,-1.1),ut(_,ae,-3.6,-1.1),Ye),!ke)T.quad(ut(_,It,-3.6,He),ut(_,ae,-3.6,pe),ut(_,ae,8.3,pe),ut(_,It,8.3,He),ot(Ye,.75));else{let tn=dt?It:ae,Pn=dt?1:-1,yn=[ut(_,tn,-3.6,Ae),ut(_,tn,8.3,Ae),ut(_,tn,8.3,he(dt?dt/8:1/8)),ut(_,tn,-3.6,he(dt?dt/8:1/8))];T.quad(...dt?yn:yn.reverse(),ot(Ye,.8))}}}else{for(let Tt of[0,4.7])At(T,_,wt,xt,[Tt+2,-2.6],[Tt+2,-.3],tt),At(T,_,wt,xt,[Tt-2,-.3],[Tt-2,-2.6],tt),At(T,_,wt,xt,[Tt-2,-2.6],[Tt+2,-2.6],tt);for(let Tt of[-2.6,7.3])At(T,_,wt,xt,[Tt+.06,.75],[Tt-.06,.75],M("#c7ced6")),At(T,_,wt,xt,[Tt+.05,.65],[Tt+.05,.75],tt),At(T,_,wt,xt,[Tt-.05,.75],[Tt-.05,.65],tt);if(lt==="m")for(let Tt of[v[0]+1,(v[0]+v[1])/2,v[1]-1])Tt>=C&&Tt<N&&T.box(K(_,Tt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,M("#b9b2a4"));else if(lt==="r"||lt==="o")for(let Tt=Math.ceil(wt/30)*30;Tt<xt;Tt+=30)T.box(K(_,Tt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,M("#b9b2a4"));else{let Tt=(v[0]+v[1])/2,Ft=(v[1]-v[0])*.36,fe=Ht=>-4-(st-26)*Math.pow(Math.min(1,Math.abs(Ht-Tt)/Ft),2);for(let Ht=Math.max(C,Math.ceil((Tt-Ft)/10)*10);Ht<Math.min(N,Tt+Ft);Ht+=10)for(let dt of[-3,7.7]){let It=Math.min(Ht+10,Tt+Ft),ae=ut(_,Ht,dt,fe(Ht)),he=ut(_,It,dt,fe(It)),Ae=1.6,ke=tn=>[tn[0],tn[1]+Ae,tn[2]],He=tn=>[tn[0],tn[1]-Ae,tn[2]],pe=.9,Ye=(tn,Pn)=>[tn[0]+Pn,tn[1],tn[2]];T.quad(Ye(He(ae),pe),Ye(He(he),pe),Ye(ke(he),pe),Ye(ke(ae),pe),tt),T.quad(Ye(He(he),-pe),Ye(He(ae),-pe),Ye(ke(ae),-pe),Ye(ke(he),-pe),tt),T.up(Ye(ke(ae),-pe),Ye(ke(ae),pe),Ye(ke(he),pe),Ye(ke(he),-pe),ot(tt,1.1)),T.quad(Ye(He(ae),-pe),Ye(He(he),-pe),Ye(He(he),pe),Ye(He(ae),pe),ot(tt,.7))}for(let Ht=Math.ceil(wt/30)*30;Ht<xt;Ht+=30){let dt=Math.abs(Ht-Tt)<Ft,It=dt?fe(Ht):oe(Ht,2,0)-2;if(It<-3.5)for(let ae of[-3,7.7])T.box(K(_,Ht,ae,0),-.7,.7,It,-2.6,-.7,.7,tt);dt&&It<-6&&T.box(K(_,Ht,2.35,0),-5.3,5.3,It-.5,It+.5,-.5,.5,tt)}}if(lt==="r"&&v[1]-v[0]>=160){let Tt=v[0]-5,Ft=v[1]+5,fe=Math.max(Tt,C),Ht=Math.min(Ft,N),dt=Ps?9.4:8.6;if(Ht>fe)for(let It of[-2.9,7.6])At(T,_,fe,Ht,[It+.2,dt],[It-.2,dt],tt),At(T,_,fe,Ht,[It+.2,dt-.45],[It+.2,dt],tt),At(T,_,fe,Ht,[It-.2,dt],[It-.2,dt-.45],tt),At(T,_,fe,Ht,[It-.2,dt-.45],[It+.2,dt-.45],tt);for(let It=Tt,ae=0;It<=Ft+.1;It+=10,ae++)if(!(It<C||It>=N)){for(let he of[-2.9,7.6])if(T.box(K(_,It,he,0),-.14,.14,-.6,dt,-.16,.16,tt),It+10<=Ft+.1)for(let Ae of[1,-1]){let ke=ae%2?[-.3,dt-.2]:[dt-.2,-.3],He=ut(_,It,he,ke[0]),pe=ut(_,It+10,he,ke[1]),Ye=.17,tn=[[He[0],He[1]-Ye,He[2]],[pe[0],pe[1]-Ye,pe[2]],[pe[0],pe[1]+Ye,pe[2]],[He[0],He[1]+Ye,He[2]]];T.quad(...Ae>0?tn:tn.reverse(),tt)}T.box(K(_,It,2.35,0),-5.2,5.2,dt-.5,dt-.1,-.12,.12,tt)}}else if(lt==="m")for(let Tt=Math.ceil(wt/5)*5;Tt<xt;Tt+=5)for(let Ft of[-2.6,7.3])T.box(K(_,Tt,Ft,0),-.05,.05,-.4,.75,-.05,.05,tt)}}for(let v of c?[]:an){let j=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Yt=1;Yt<10;Yt++){let it=Math.PI*(1-Yt/10);j.push([2.35+5.85*Math.cos(it),3.8+5*Math.sin(it)])}j.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let st=Math.max(v[0],C),lt=Math.min(v[1],N),ft=new De;if(lt>st){let Yt=Math.max(1,Math.ceil((lt-st)/6));for(let it=0;it<Yt;it++){let wt=Bt(st,lt,it/Yt),xt=Bt(st,lt,(it+1)/Yt),tt=(wt+xt)/2,qt=Math.abs((tt%24+24)%24-12)/12,Tt=Math.min(tt-v[0],v[1]-tt),Ft=Math.max(0,1-Tt/40);for(let fe=0;fe<j.length-1;fe++){let Ht=j[fe],dt=j[fe+1],It=1-Math.abs((Ht[1]+dt[1])/2-4.4)/6,ae=.16+.5*(1-qt)*Math.max(.25,It)+Ft*.3;ft.quad(ut(_,wt,...Ht),ut(_,wt,...dt),ut(_,xt,...dt),ut(_,xt,...Ht),ot(ei([.62,.55,.44],[.75,.8,.85],Ft),ae*(.94+.1*$e(Math.round(tt),fe))))}ft.up(ut(_,wt,-3.5,-.9),ut(_,wt,8.2,-.9),ut(_,xt,8.2,-.9),ut(_,xt,-3.5,-.9),ot([.4,.36,.3],.3+.4*(1-qt)+Ft*.4))}for(let[it,wt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(it<0?1:-1)>0?At(ft,_,st,lt,[it,wt+.1],[it,wt],[.05,.05,.06]):At(ft,_,st,lt,[it,wt],[it,wt+.1],[.05,.05,.06]);for(let it=Math.ceil(st/24)*24;it<lt;it+=24)for(let[wt,xt]of[[-3.4,.14],[7.96,.14]])ft.box(K(_,it,wt,0),0,xt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new mn(Jt(ft.geo()),Lt))}for(let[Yt,it]of[[v[0],-1],[v[1],1]]){if(Yt<C||Yt>=N)continue;let wt=Ht=>ot(M("#a2988a"),.9+$e(Ht,3)*.2),xt=Yt+it*.35,tt=(Ht,dt,It=xt)=>ut(_,It,Ht,dt),qt=(Ht,dt)=>T.quad(...it<0?Ht:[...Ht].reverse(),dt),Tt=12.2;for(let Ht=0;Ht<j.length-1;Ht++){let dt=j[Ht],It=j[Ht+1];Math.abs(dt[0]-It[0])>.01&&qt([tt(...dt),tt(...It),tt(It[0],Tt),tt(dt[0],Tt)].map((ke,He)=>ke),wt(Ht));let ae=ke=>{let He=ke[0]-2.35,pe=Math.max(0,ke[1]-3.8),Ye=Math.hypot(He,pe)||1;return[ke[0]+He/Ye*.9,ke[1]+pe/Ye*.9]},he=Yt+it*.6;qt([tt(...dt,he),tt(...It,he),tt(...ae(It),he),tt(...ae(dt),he)],ot(M("#c9c0b0"),Ht%2?1:.9));let Ae=[tt(...dt,Yt),tt(...It,Yt),tt(...It,he),tt(...dt,he)];T.quad(...it<0?Ae:Ae.reverse(),ot(M("#8d8474"),.8))}if(h)for(let Ht=0;Ht<7;Ht++)for(let dt=0;dt<6;dt++){let It=Bt(-14.5,18.5,dt/6),ae=Bt(-14.5,18.5,(dt+1)/6),he=Bt(-2-h,-1.2,Ht/7),Ae=Bt(-2-h,-1.2,(Ht+1)/7);qt([tt(It,he),tt(ae,he),tt(ae,Ae),tt(It,Ae)],wt(dt*5+Ht*3))}for(let[Ht,dt]of[[-14.5,-3.5],[8.2,18.5]])for(let It=-1.2;It<Tt;It+=1.675)for(let ae=0;ae<4;ae++)qt([tt(Bt(Ht,dt,ae/4),It),tt(Bt(Ht,dt,(ae+1)/4),It),tt(Bt(Ht,dt,(ae+1)/4),It+1.675),tt(Bt(Ht,dt,ae/4),It+1.675)],wt(ae*7+Math.round(It*9)));let Ft=K(_,Yt,2.35,0),fe=it<0?[-.4,.9]:[-.9,.4];if(T.box(Ft,-17.2,16.6,Tt,Tt+.8,...it<0?[-.6,.9]:[-.9,.6],M("#bdb4a4")),T.box(Ft,-14,14,Tt+.8,Tt+2.6,...it<0?[-.1,.9]:[-.9,.1],M("#9a9082")),qt([tt(-14.5,Tt+.7),tt(18.5,Tt+.7),tt(18.5,18),tt(-14.5,18)].map((Ht,dt)=>Ht),le),v[2]){let Ht=Jt(y0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*1e3/10)*10+" m")),dt=Jt(new ss({map:Ht,emissive:"#ffffff",emissiveMap:Ht,emissiveIntensity:0})),It=Jt(new ns(9,1.5)),ae=new mn(It,dt),he=ut(_,Yt+it*.72,2.35,10.95);_t.push(dt),ae.position.set(...he),ae.rotation.y=-Math.atan2(Ft.rz,Ft.rx)+(it<0?0:Math.PI),_.g.add(ae)}}}for(let v of $){if(v<C||v>=N)continue;let j=M("#4b4b50"),st=it=>(Ce(mt,"lag")>.05?Math.max(oe(v-3,it),oe(v+3,it),-1.4):oe(v,it))+.1,lt=[];for(let it=-260;it<-14;it+=12)lt.push(it);lt.push(-14,-6.4);for(let it=0;it<lt.length-1;it++)T.up(ut(_,v-3.2,lt[it],st(lt[it])),ut(_,v-3.2,lt[it+1],st(lt[it+1])),ut(_,v+3.2,lt[it+1],st(lt[it+1])),ut(_,v+3.2,lt[it],st(lt[it])),j);let ft=[11.2,18,30,60,100,170,260];for(let it=0;it<(Ce(ne(v),"sea")>.3?1:ft.length-1);it++)T.up(ut(_,v-3.2,ft[it],st(ft[it])),ut(_,v-3.2,ft[it+1],st(ft[it+1])),ut(_,v+3.2,ft[it+1],st(ft[it+1])),ut(_,v+3.2,ft[it],st(ft[it])),j);for(let[it,wt,xt,tt]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])T.up(ut(_,v-3.2,it,xt),ut(_,v-3.2,wt,tt),ut(_,v+3.2,wt,tt),ut(_,v+3.2,it,xt),M("#5a5752"));for(let[it,wt]of[[-5.2,1],[10,-1]]){let xt=K(_,v,it,-.8);T.box(xt,-.25,.25,0,1.2,wt*4-.25,wt*4+.25,M("#d8d4c8"));for(let tt=0;tt<8;tt++)T.box(xt,-.05,.05,1,1.12,wt*4-(wt>0?(tt+1)*1.02:-tt*1.02),wt*4-(wt>0?tt*1.02:-(tt+1)*1.02),M(tt%2?"#f4f2ec":"#c62828"));T.box(xt,-.06,.06,0,3,wt*-4.6-.06,wt*-4.6+.06,te);for(let tt of[-.3,.3])T.box(xt,-.16,.16,2.5,2.8,wt*-4.6+tt-.14,wt*-4.6+tt+.14,M("#e8382c"))}let Yt=K(_,v+9,-11,-.9);T.box(Yt,-1.8,1.8,0,2.9,-1.8,1.8,M("#e8dfc8")),T.gable(Yt,-2.2,2.2,2.9,1.1,-2.2,2.2,M("#9a4a2a"),M("#e8dfc8")),Zs(Pt,Yt,1.84,1,1.1,2.1,-1.2,-.1,1),gs(T,K(_,v+5.5,-7.6,-.85),X);for(let[it,wt]of Ce(ne(v),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let xt=it;for(let tt=0,qt=2+X()*3|0;tt<qt;tt++){let Tt=xt+wt*2.4,Ft=K(_,v+(wt<0?1.5:-1.5),Tt,st(Tt),wt<0?0:Math.PI);_0(T,Ft,X),xt+=wt*7}for(let tt=0;tt<3;tt++)gs(T,K(_,v+(X()-.5)*5,it+wt*(X()*1.2-.8),st(it)-.05,X()*6),X)}}if(!h&&!c){let v=[],j=[],st=[],ft=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let wt of[0,4.7])for(let xt=0;xt<8;xt++){let tt=C+Bn*xt/8,qt=tt+Bn/8;for(let Tt=0;Tt<3;Tt++){let Ft=ft[Tt],fe=ft[Tt+1];for(let[Ht,dt]of[[tt,Ft],[tt,fe],[qt,fe],[tt,Ft],[qt,fe],[qt,Ft]])v.push(...ut(_,Ht,wt+dt[0],dt[1])),j.push(Tt===0?-.5:Tt===2?.5:0,Tt===1?1:.86,0),st.push(dt[2],(Ht-C)/2.4)}}let Yt=Jt(new Xn);Yt.setAttribute("position",new ln(v,3)),Yt.setAttribute("normal",new ln(j,3)),Yt.setAttribute("uv",new ln(st,2));let it=new mn(Yt,B);it.receiveShadow=!0,_.g.add(it)}if(i.unit&&i.unit.rack&&Ce(mt,"rk")>.5)for(let v of[0,4.7]){T.box(K(_,C,v,0),-.001,.001,-.3,-.29,0,.01,M("#555555")),At(T,_,C,N,[v+.07,-.1],[v-.07,-.1],M("#6a7078")),At(T,_,C,N,[v+.07,-.3],[v+.07,-.1],M("#4e545c")),At(T,_,C,N,[v-.07,-.1],[v-.07,-.3],M("#4e545c"));for(let j=C;j<N;j+=.8)T.box(K(_,j,v,0),-.07,.07,-.1,.03,-.2,.2,M("#8a9098"))}let Zn=M("#9aa0a6"),Dn=M("#6e5a4a"),Fn=M("#8d959e"),Qn=M("#7a3b2c");for(let v of c?[]:[-.84,.84,3.86,5.54])At(T,_,C,N,[v+.04,0],[v-.04,0],Zn),At(T,_,C,N,[v+.04,-.17],[v+.04,0],Dn),At(T,_,C,N,[v-.04,0],[v-.04,-.17],Dn);for(let v of c?[]:[C+30,C+90]){if(Kt(v,3)||h&&bt.some(st=>Math.abs(st.s-v)<x+4))continue;let j=bt.some(st=>Math.abs(st.s-v)<x+8);for(let[st,lt]of[[j?-9.3:-3.3,0],[j?13.6:8,4.7]]){let ft=K(_,v,st,0),Yt=Math.sign(lt-st),it=Math.abs(lt-st),wt=(xt,tt)=>T.box(ft,Yt>0?.1:-it-.2,Yt>0?it+.2:-.1,xt,xt+tt,-.04,.04,Fn);T.box(ft,-.13,.13,-1.4,Mr+.8,-.13,.13,Fn),wt(Mr-.05,.08),wt(vr+.32,.06),T.box(ft,Yt>0?.2:-.65,Yt>0?.65:-.2,Mr-.16,Mr+.14,-.09,.09,Qn)}}for(let v of c?[]:[0,4.7])for(let j of[C+30,C+90])for(let st=0;st<6;st++){let lt=st/6,ft=(st+1)/6,Yt=j+60*lt,it=j+60*ft,wt=tt=>Mr-4*tt*(1-tt)*1.05,xt=(lt+ft)/2;Et.push(...ut(_,Yt,v,wt(lt)),...ut(_,it,v,wt(ft)),...ut(_,Yt,v,vr),...ut(_,it,v,vr),...ut(_,(Yt+it)/2,v,wt(xt)),...ut(_,(Yt+it)/2,v,vr))}if(h){let v=M("#cfcabf"),j=ot(v,.72),st=-.9-h,lt=M("#45454b"),ft=it=>re(it)>.02;At(T,_,C,N,[7.9,-.28],[-3.2,-.28],ot(v,.8));for(let[it,wt,xt,tt]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])At(T,_,C,N,[wt,xt],[wt,tt],v),At(T,_,C,N,[it,tt],[it,xt],v),At(T,_,C,N,[wt,tt],[it,tt],ot(v,1.07));At(T,_,C,N,[8.2,-1.45],[8.2,-1.1],v),At(T,_,C,N,[-3.5,-1.1],[-3.5,-1.45],v),At(T,_,C,N,[5,-3.1],[8.2,-1.45],j),At(T,_,C,N,[-3.5,-1.45],[-.3,-3.1],j),At(T,_,C,N,[-.3,-3.1],[5,-3.1],ot(j,.85));for(let it of[-.84,.84,3.86,5.54])for(let wt=C;wt<N;wt+=3)T.box(K(_,wt+1.5,it,0),-.3,.3,-.3,-.16,-1.05,1.05,ot(v,.7));for(let it=Math.ceil(C/30)*30;it<N;it+=30){let wt=K(_,it,2.35,0),xt=ft(it)?oe(it,2.35)-2:st-.4;for(let tt=0;tt<2;tt++){let qt=tt?.85:1.25,Tt=tt?1.45:1.1;T.box(wt,-Tt,Tt,xt,-4.5,-qt,qt,v)}for(let tt=0;tt<3;tt++){let qt=1.7+tt*.85;T.box(wt,-qt,qt,-4.5+tt*.48,-4.02+tt*.48,-1.25,1.25,ot(v,.97+tt*.03))}T.box(wt,-1.15,1.15,st,st+1.1,-1.35,1.35,M("#e5c33c"))}let Yt=(it,wt,xt,tt)=>At(T,_,C,N,[wt,st+xt],[it,st+xt],tt,15);if(l)!Kt(C+Bn/2,40)&&re(C+Bn/2)<.02&&re(C)<.02&&re(N)<.02&&Yt(-9.2,-5.4,.1,M("#a3967c"));else{for(let[it,wt]of[[-9.6,.6],[4.1,14.3]])Yt(it,wt,.1,lt);Yt(.6,4.1,.3,M("#8f9a6a"));for(let it of[.6,4.1])At(T,_,C,N,it<2?[it,st+.3]:[it,st+.1],it<2?[it,st+.1]:[it,st+.3],M("#d9d4c6"),15);for(let[it,wt]of[[-12.6,-9.6],[14.3,17.3]]){Yt(it,wt,.26,M("#b9b1a1"));let xt=it<0?wt:it;At(T,_,C,N,it<0?[xt,st+.1]:[xt,st+.26],it<0?[xt,st+.26]:[xt,st+.1],M("#d9d4c6"),15)}for(let it=Math.ceil(C/8)*8;it<N;it+=8)for(let wt of[-6.2,-2.8,7.5,10.9])T.up(ut(_,it,wt-.08,st+.13),ut(_,it,wt+.08,st+.13),ut(_,it+3,wt+.08,st+.13),ut(_,it+3,wt-.08,st+.13),M("#ece8da"));for(let[it,wt]of[[-11.2,1],[15.9,-1]])for(let xt=Math.ceil(C/40)*40;xt<N;xt+=40){let tt=K(_,xt+10,it,st+.2);T.box(tt,-.08,.08,0,7,-.08,.08,M("#7d858e")),T.box(tt,wt>0?0:-2.4,wt>0?2.4:0,6.9,7.02,-.05,.05,M("#7d858e")),Pt.box(tt,wt>0?1.5:-2.5,wt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Wt.push(...ut(_,xt+10,it+wt*2,st+7))}for(let it=0;it<(e.saver?2:6);it++){let wt=X()<.5?-10.2-X()*2:14.8+X()*2;gs(T,K(_,C+X()*Bn,wt,st+.26,X()*6.28),X)}}for(let it of se){let wt=it.s-x,xt=it.s+x,tt=Math.max(wt,C),qt=Math.min(xt,N),Tt=M("#d3cfc6"),Ft=M("#aab0b7"),fe=M(l?l.line:(d&&d.c||["#2A7AD0"])[0]),Ht=M("#e9ecef"),dt=M("#c9d0d6"),It=M("#8a929b");if(qt>tt){for(let[he,Ae,ke]of[[-9.2,-1.78,1],[6.48,13.9,0]]){At(T,_,tt,qt,[Ae,.82],[he,.82],Tt),At(T,_,tt,qt,[Ae,-1.2],[Ae,.82],Ft),At(T,_,tt,qt,[he,.82],[he,-1.2],Ft);let He=ke?Ae-.75:he+.6;At(T,_,tt,qt,[He+.18,.835],[He,.835],M("#f2c230"));let pe=ke?he:Ae,Ye=ke?-1:1,tn=(yn,hs,fs)=>{At(T,_,tt,qt,[pe+.07,yn],[pe+.07,hs],fs),At(T,_,tt,qt,[pe-.07,hs],[pe-.07,yn],fs)};tn(.82,1.9,Ht),tn(1.9,2.1,fe),tn(4.5,4.75,fe),At(Pt,_,tt,qt,[pe+.03,2.1],[pe+.03,4.5],[.5,.62,.7]),At(Pt,_,tt,qt,[pe-.03,4.5],[pe-.03,2.1],[.5,.62,.7]);let Pn=[];for(let yn=0;yn<=7;yn++){let hs=yn/7;Pn.push([ke?Bt(pe-1.1,.2,hs):Bt(4.5,pe+1.1,hs),ke?4.55+4.3*Math.sin(hs*1.45):4.55+4.3*Math.sin((1-hs)*1.45)])}for(let yn=0;yn<7;yn++)At(T,_,tt,qt,Pn[yn+1],Pn[yn],ot(Ht,.94+yn%2*.04)),At(T,_,tt,qt,[Pn[yn][0],Pn[yn][1]-.14],[Pn[yn+1][0],Pn[yn+1][1]-.14],ot(dt,.9));for(let yn=Math.ceil(tt/12)*12;yn<qt;yn+=12){let hs=K(_,yn,pe,0);T.box(hs,-.14,.14,-1.2,4.8,-.14,.14,It);for(let Qr=0;Qr<7;Qr++){let to=Pn[Qr],Ra=Pn[Qr+1],Oi=ut(_,yn,to[0],to[1]-.4),Bi=ut(_,yn,Ra[0],Ra[1]-.4),Cr=.07;T.quad([Oi[0],Oi[1],Oi[2]+Cr],[Bi[0],Bi[1],Bi[2]+Cr],[Bi[0],Bi[1]+.3,Bi[2]+Cr],[Oi[0],Oi[1]+.3,Oi[2]+Cr],It),T.quad([Bi[0],Bi[1],Bi[2]-Cr],[Oi[0],Oi[1],Oi[2]-Cr],[Oi[0],Oi[1]+.3,Oi[2]-Cr],[Bi[0],Bi[1]+.3,Bi[2]-Cr],It)}let fs=ke?pe+3:pe-3;Pt.box(K(_,yn+4,fs,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Wt.push(...ut(_,yn+4,fs,5.5)),Math.round(yn/12)%3===1&&T.box(K(_,yn+6,ke?pe+1.1:pe-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,fe)}}if(i.unit&&i.unit.ft){let he=M("#7a7264");for(let[Ae,ke]of[[-9.2,-1],[13.9,1]]){At(T,_,tt,qt,ke>0?[Ae+.5,-5.8]:[Ae-.5,3.1],ke>0?[Ae+.5,3.1]:[Ae-.5,-5.8],he),At(T,_,tt,qt,ke>0?[Ae-.12,3.1]:[Ae+.12,.8],ke>0?[Ae-.12,.8]:[Ae+.12,3.1],ot(he,1.1)),At(T,_,tt,qt,ke>0?[Ae+.5,3.1]:[Ae+.12,3.1],ke>0?[Ae-.12,3.1]:[Ae-.5,3.1],ot(he,1.2));for(let He=Math.ceil(tt/2.4)*2.4;He<qt-1.4;He+=2.4)T.box(K(_,He+.7,Ae+ke*.19,0),-.31,.31,3.1,4.1,-.7,.7,ot(he,.95+$e(Math.round(He),3)*.15));for(let He of[wt+3,it.s,xt-3])if(He>=C&&He<N){let pe=K(_,He,Ae+ke*1.6,0),Ye=ce(pe,0,st,0);jn(T,...Ye,6.2-st,3.4,2.8,he),T.box(pe,-2,2,6.1,6.3,-2,2,ot(he,1.1));for(let tn=0;tn<8;tn++){let Pn=tn*.785;T.box(_o(pe,Math.cos(Pn)*2.6,0,Math.sin(Pn)*2.6),-.5,.5,6,7.3,-.5,.5,ot(he,1.08))}T.box(pe,-.07,.07,6.2,14,-.07,.07,M("#4a3a2a")),T.box(pe,-.03,.03,11.2,13.8,.07,3.4,M("#f26a1b"))}}}At(T,_,tt,qt,[13.9,-5.6],[13.9,-1.2],Tt),At(T,_,tt,qt,[-9.2,-1.2],[-9.2,-5.6],Tt),At(T,_,tt,qt,[-9.2,-5.6],[13.9,-5.6],ot(Tt,.6)),At(T,_,tt,qt,[13.97,-1.6],[13.97,-1.2],fe),At(T,_,tt,qt,[-9.27,-1.2],[-9.27,-1.6],fe);for(let[he,Ae]of[[-9.2,-1],[13.9,1]]){for(let ke=Math.ceil(tt/5)*5;ke<qt-4;ke+=5){let He=ut(_,ke+.4,he+Ae*.04,-4.7),pe=ut(_,ke+4.4,he+Ae*.04,-4.7),Ye=[He,pe,[pe[0],-2.1,pe[2]],[He[0],-2.1,He[2]]];Pt.quad(...Ae>0?Ye:Ye.reverse(),[.86,.8,.62])}for(let ke=Math.ceil(tt/24)*24;ke<qt;ke+=24)T.box(K(_,ke,he-Ae*1.1,0),-.55,.55,st,-5.6,-.55,.55,v)}let ae=Math.round((qt-tt)/5*(e.saver?.5:1));for(let he=0;he<ae;he++){let Ae=tt+X()*(qt-tt),ke=X()<.65?-7-X()*1.8:8.2+X()*5;gs(T,K(_,Ae,ke,.82,X()*6.28),X)}}for(let[ae,he]of[[wt,-1],[xt,1]])if(ae>=C&&ae<N){let Ae=K(_,ae,2.35,0);for(let[ke,He]of[[-11.55,-4.2],[4.2,11.55]])T.box(Ae,ke,He,-5.6,.82,-.12,.12,Tt);T.box(Ae,-11.55,11.55,-5.6,-3.1,-.12,.12,Tt)}for(let[ae,he]of[[-9.2,-1],[13.9,1]])for(let Ae=0;Ae<12;Ae++){let ke=it.s-10-Ae*1.5;if(ke<C||ke>=N)continue;let He=Bt(-4.6,st,Ae/12),pe=K(_,ke,ae+he*1.5,0);T.box(pe,-1.3,1.3,He-.7,He,-.8,.8,Ft);for(let Ye of[-1.3,1.3])T.box(pe,Ye-.05,Ye+.05,He,He+1.1,-.8,.8,fe);Ae%3===0&&T.box(pe,-1.5,1.5,He+2.6,He+2.75,-2.4,2.4,Ht)}}}c&&Xe(_,C,N,T,Pt,Et,Wt,se,X,St,mt,Jt,an);for(let v of c?[]:se){if(!h){let st=Math.max(v.s-x,C),lt=Math.min(v.s+x,N);if(lt>st){let ft=M("#c9c2b4"),Yt=M("#9d968a"),it=M("#5b7f9d"),wt=M("#dfe6ea");for(let[tt,qt,Tt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){At(T,_,st,lt,[qt,.82],[tt,.82],ft),At(T,_,st,lt,[qt,-1],[qt,.82],Yt),At(T,_,st,lt,[tt,.82],[tt,-1],Yt);{let ae=Tt?qt-.75:tt+.6;At(T,_,st,lt,[ae+.16,.835],[ae,.835],M("#f2c230"))}let Ft=Tt?tt-.4:tt+.75,fe=Tt?qt-.75:qt+.4,Ht=(Ft+fe)/2,dt=Math.max(st,v.s-95),It=Math.min(lt,v.s+95);It>dt&&(At(T,_,dt,It,[fe,4.75],[Ht,5.25],it),At(T,_,dt,It,[Ht,5.25],[Ft,4.75],it),At(T,_,dt,It,[Ht,5.13],[fe,4.63],wt),At(T,_,dt,It,[Ft,4.63],[Ht,5.13],wt),At(T,_,dt,It,[fe+.01,4.5],[fe+.01,4.78],wt),At(T,_,dt,It,[Ft-.01,4.78],[Ft-.01,4.5],wt));for(let ae=Math.ceil(st/15)*15;ae<lt;ae+=15)if(Math.abs(ae-v.s)<96){let he=K(_,ae,Ht,.82);T.box(he,-.14,.14,0,4.3,-.14,.14,wt),T.box(he,-2.6,2.6,3.75,3.87,-.06,.06,wt),Pt.box(he,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Wt.push(...ut(_,ae,Ht-1.3,4.3)),Math.round(ae/15)%2&&T.box(K(_,ae+6,Ht,.82),-.35,.35,.05,.5,-1.2,1.2,M("#3f6f8f"))}else if(!Tt||ae<v.s||ae>v.s+120){let he=K(_,ae,(tt+qt)/2,.82);T.box(he,-.07,.07,0,4.6,-.07,.07,Fn),Pt.box(he,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Wt.push(...ut(_,ae,(tt+qt)/2,5.2))}}let xt=Math.round((lt-st)/5*(e.saver?.5:1));for(let tt=0;tt<xt;tt++){let qt=st+X()*(lt-st),Tt=X()<.72?-3.1-X()*5:7.9+X()*5;(Tt>0||qt<v.s+84)&&gs(T,K(_,qt,Tt<0?Math.min(Tt,-7.2):Tt,.82,X()*6.28),X)}}if(v.s>=C&&v.s<N){let ft=St===os.city,Yt=K(_,v.s-18,-17.5,-.9),it=M(ft?"#e9d9b8":"#f0e4c8"),wt=ft?11:6,xt=ft?34:20;T.box(Yt,-5.5,5.5,0,wt,-xt,xt,it),T.gable(Yt,-6.4,6.4,wt,3,-xt-1,xt+1,M("#a6492f"),it),T.box(Yt,5.5,6.6,wt*.45,wt*.45+.3,-xt,xt,M("#5b7f9d"));for(let tt=-xt+2;tt<xt-2;tt+=4)for(let qt=1.2;qt<wt-1.5;qt+=3.6)Zs(Pt,Yt,5.54,1,qt,qt+1.9,tt,tt+1.7,X()<.8?1:.3)}}let j=(h?[[v.s-34,-8.7,1],[v.s-34,13.4,-1],[v.s+20,-8.7,1],[v.s+20,13.4,-1]]:[[v.s-88,-8.9,1],[v.s-88,13.4,-1],[v.s-20,13.4,-1],[v.s+46,-8.9,1],[v.s+46,13.4,-1],[v.s-122,-5.8,0],[v.s+126,-5.8,0]]).filter(st=>st[0]>=C&&st[0]<N);if(j.length){let st=Jt(q_(v.en,v.mr)),lt=Jt(new ss({map:st,emissive:"#ffffff",emissiveMap:st,emissiveIntensity:0})),ft=Jt(new ns(4.6,1.44));_t.push(lt);for(let[Yt,it,wt]of j){let xt=K(_,Yt,it,.82);for(let tt of[0,Math.PI]){let qt=new mn(ft,lt);qt.rotation.y=wt*Math.PI/2-Math.atan2(xt.rz,xt.rx)+tt,qt.position.set(xt.x+Math.sin(qt.rotation.y)*.02,2.95,xt.z+Math.cos(qt.rotation.y)*.02),_.g.add(qt)}for(let tt of[-2.1,2.1])wt?T.box(xt,-.06,.06,0,2.8,tt-.06,tt+.06,Fn):T.box(xt,tt-.06,tt+.06,0,2.8,-.16,-.05,Fn)}}}let Rn=Ce(mt,"sea")>.1,Us=(v,j,st)=>{if(re(v)>.02&&!(Math.abs(j)>40&&J.some(lt=>lt[3]==="f"||lt[2]>20&&Math.abs(v-(lt[0]+lt[1])/2)>26))||P.some(lt=>Math.abs(lt-v)<9+st)||St.lag&&j<-32&&j>-190)return!1;if(c){let lt=_e(v);return j>-43-st&&j<lt.XR+16+st&&se.some(ft=>Math.abs(ft.s-v)<x+25)?!1:j<-16-st-(lt.ty==="city"&&st>3?16:0)||j>lt.XR+3+st+(lt.ty==="city"&&st>3?14:0)}return j>-34-st&&j<20+st&&se.some(lt=>Math.abs(lt.s-v)<x+25)?!1:j<-33-st||j>14.5+st},Jn=(v,j)=>{for(let st=0;st<6;st++){let lt=C+X()*Bn,ft=X(),Yt=c?X()<.5?-(16.1+v+ft*ft*j):_e(lt).XR+3.1+v+ft*ft*(Rn?16:j):X()<.5?-(33.1+v+ft*ft*j):14.6+v+ft*ft*(Rn?16:j);if(Us(lt,Yt,v))return[lt,Yt]}return null},Eo=Math.round(Ce(mt,"tr")*g*(se.length?.7:1));for(let v=0;v<Eo;v++){let j=Jn(1.5,St.tr>100?330:260);if(j){let st=oe(...j);if(St.sn&&st>St.sn*.8)continue;x0(T,...ut(_,j[0],j[1],st-.15),St,X()<St.palm,X,Math.abs(j[1])>90)}}for(let v=0;v<26*g;v++){let j=Jn(0,50);j&&B_(T,...ut(_,j[0],j[1],oe(...j)-.1),St,X)}for(let v=0;v<70*g;v++){let j=C+X()*Bn,st=c?X()<.6?_e(j).XL-1.6-(_e(j).ty==="city"?3:0)-X()*14:_e(j).XR+1.6+(_e(j).ty==="city"?3:0)+X()*6:X()<.75?-6.6-X()*24:11.4+X()*5;if(re(j)>.02||Kt(j,1)||P.some(xt=>Math.abs(xt-j)<5)||se.some(xt=>Math.abs(xt.s-j)<x+25))continue;let[lt,ft,Yt]=ut(_,j,st,oe(j,st)-.05),it=ot(M(un(St.lf,X)),1+X()*.5),wt=.3+X()*.5;for(let xt=0;xt<3;xt++){let tt=X()*6.28,qt=Math.cos(tt)*.35,Tt=Math.sin(tt)*.35,Ft=[lt+qt*1.4,ft+wt,Yt+Tt*1.4];T.tri([lt-Tt*.4,ft,Yt+qt*.4],[lt+Tt*.4,ft,Yt-qt*.4],Ft,it,[0,1,0]),T.tri([lt+Tt*.4,ft,Yt-qt*.4],[lt-Tt*.4,ft,Yt+qt*.4],Ft,it,[0,1,0])}}for(let v=0,j=St.hs*(.5+X());v<j;v++){let st=Jn(6,120);st&&G_(T,Pt,K(_,st[0],st[1],oe(...st),(X()-.5)*.9+(X()<.5?0:1.57)),X)}let $n={mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},wi={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[v,j,st]of St.ex||[])for(let lt=0,ft=j>4&&$n[v]?j*Math.max(.5,g):j,Yt=ft*(.4+1.2*X())+X()|0;lt<Yt;lt++){let it=$n[v],wt=v==="turbine",xt=wi[v];if(xt){if(v==="ghats"&&c)continue;let Tt=C+X()*Bn,Ft=(v==="trawler"&&St.est&&X()<.5?-1:1)*xt[0]+(xt[1]?X()*xt[1]*(v==="trawler"&&St.est?.5:1):0);if(re(Tt)>.02||Kt(Tt,40)||v==="ghats"&&se.some(fe=>Math.abs(fe.s-Tt)<x+30))continue;$s[v](T,K(_,Tt,Ft,v==="ghats"?.2:-2.5-h,v==="ghats"||v==="lakepalace"?0:X()*6),X,st);continue}if(it){let Tt=null;if(W_.has(v)&&St.lag){for(let Ht=0;Ht<6&&!Tt;Ht++){let dt=C+X()*Bn,It=-(v==="mangrove"?31+X()*9:v==="salt"?178+X()*40:46+X()*26);re(dt)<.02&&!Kt(dt,5)&&!se.some(ae=>Math.abs(ae.s-dt)<x+25)&&!(c&&It>-45)&&(Tt=[dt,It])}if(!Tt&&v!=="mangrove")continue}if(Tt||(Tt=Jn(it[0],it[1])),!Tt)continue;let Ft=oe(...Tt);if(v==="fort"){if([-92,-46,46,92].some(dt=>re(Tt[0]+dt)>.02))continue;let Ht=K(_,Tt[0],Tt[1],Ft,0);Ht.gy=dt=>{let It=0,ae=1e9;for(let ke=-60;ke<=60;ke+=5){let He=ut(_,Tt[0]+ke*2,Tt[1],0),pe=(He[0]-dt[0])**2+(He[2]-dt[2])**2;pe<ae&&(ae=pe,It=Tt[0]+ke*2)}let he=ut(_,It,0,0),Ae=ut(_,It,1,0);return oe(It,(dt[0]-he[0])*(Ae[0]-he[0])+(dt[2]-he[2])*(Ae[2]-he[2]))},$s.fort(T,Ht,X,st);continue}if(!it[2]&&Math.abs(Ft-oe(Tt[0],Tt[1]+4))>1.8)continue;let fe=v==="cane"||v==="vine"||v==="cotton"||v==="onionrow"||v==="laterite"||v==="paddy"||v==="strawrow"||v==="poly";$s[v](T,K(_,Tt[0],Tt[1],v==="flamingo"&&St.lag?-1.8-h:Ft,fe?(X()-.5)*.12:v==="cave"?Tt[1]>0?Math.PI:0:v==="fort"?X()*.6:(X()-.5)*.3+(X()<.5?0:1.57)),X,st);continue}let tt=Jn(v==="rock"||v==="cow"||v==="camel"?1:v==="gopuram"||v==="dome"?14:wt?120:9,wt?240:v==="cow"?28:v==="rock"?70:60);if(!tt)continue;let qt=oe(...tt);Math.abs(qt-oe(tt[0],tt[1]+3))>2.4&&v!=="rock"||$s[v](T,K(_,tt[0],tt[1],qt,wt?(X()-.5)*.5:v==="cow"||v==="camel"||v==="rock"?X()*6.28:X()<.5?0:1.57),X,st)}for(let v of ue)v[0]>=C&&v[0]<N&&$s[v[2]](T,K(_,v[0],v[1],oe(v[0],v[1])-1),X);if(X()<Ce(mt,"wf")&&!se.length){let v=C+20+X()*80;if(!re(v)&&!Kt(v,40)){let j=[200,170,145,120,100,86,74,62,52,42,34],st=oe(v,200),lt=1.6+X()*1.6;for(let ft=0;ft<j.length-1;ft++){let Yt=oe(v,j[ft])+.5,it=oe(v,j[ft+1])+.5;Yt-it>1.5&&T.up(ut(_,v-lt,j[ft],Yt),ut(_,v+lt,j[ft],Yt),ut(_,v+lt*1.2,j[ft+1],it),ut(_,v-lt*1.2,j[ft+1],it),ot([.86,.93,.97],.9+X()*.12))}}}for(let v=0;v<St.tw*(e.saver?.5:1);v++){let j=Jn(12,260);j&&V_(T,Pt,K(_,j[0],j[1],oe(...j),(X()-.5)*.3),X)}if(St===os.city&&!h&&!c&&!se.length&&!Mt.some(v=>v[1]+80>C&&v[0]-80<N))for(let v of[-31,13.2]){let j=M("#b3a994");At(T,_,C,N,[v+.12,-1],[v+.12,1.1],j,30),At(T,_,C,N,[v-.12,1.1],[v-.12,-1],j,30),At(T,_,C,N,[v+.12,1.1],[v-.12,1.1],ot(j,1.1),30)}_.T=_.T.map(([v,j])=>{if(!ie){let lt=new De;$s.rotor(lt),Ei.push(ie=lt.geo())}let st=new mn(ie,k);return st.castShadow=!0,st.position.set(v.x,v.y+63,v.z),st.rotation.y=-Math.atan2(v.rz,v.rx),st.userData.a=j,_.g.add(st),st});{let v=new mn(Jt(T.geo()),k);v.castShadow=v.receiveShadow=!0,_.g.add(v)}Pt.empty||_.g.add(new mn(Jt(Pt.geo()),E));let Kr=(v,j,st)=>{let lt=Jt(new Xn);lt.setAttribute("position",new ln(v,3)),_.g.add(new j(lt,st))};Kr(Et,jo,W),Wt.length&&!e.saver&&Kr(Wt,Ko,Ct),O.add(_.g),Qt.set(b,_)}function Tn(b){O.remove(b.g);for(let _ of b.own){_.dispose();let C=_t.indexOf(_);C>=0&&_t.splice(C,1)}Qt.delete(b.i)}function ni(b,_){let C=Math.floor((b-H)/Bn),N=Math.floor((b+I)/Bn),T=Math.floor(b/Bn);for(let Pt of[...Qt.values()])(Pt.i<C-1||Pt.i>N+1)&&Tn(Pt);for(let Pt=0,Et=0;Pt<=N-T&&Et<_;Pt++)for(let Wt of Pt?[T+Pt,T-Pt]:[T])Wt>=C&&Wt<=N&&!Qt.has(Wt)&&Et<_&&(Ie(Wt),Et++)}let Ge=i.rake||null,Is=d?d.L:0,Ui=d?d.n:Ge?Ge.cars.length+1:16,Yr=Ge&&Ge.goods?S0:Di,Qs=Ge&&Ge.goods?R_:qi,ga=Ge&&Ge.goods?.64:Uu,cs=Ge&&Ge.dual?Es*2+.02:Es,Ps=Ge&&Ge.dual,vr=Ps?7.03:5.53,Mr=Ps?8.2:7.1,Je=c?(fa[c.kind]||fa.ord).L:d?Ui*Is+(Ui-1)*qi:Ge?cs+ga-Qs+(Ui-1)*(Yr+Qs)+(Ge.rear?Uu+Es:0):Ui*Js+(Ui-1)*yo,vo=c?(fa[c.kind]||fa.ord).fl:Ge||d?Xr:1.1,Ac=c?.85:d?1.9:Ge?{hood:3.5,dual:2.25}[Ge.eng.k]||2.45:pi?yi+as*.2:1.7,Kn=[],Ei=[],en=b=>(Ei.push(b),b),xa=null,Ls=null,_a=[],Tc=0,gi=!e.saver,G=[],pt=[],Zt=new ur({vertexColors:!0,roughness:.6,metalness:.2}),zt=Ge||d||c?[1,1,1]:Wh(i.livery)(1-.285),Xt=zt[0]*.3+zt[1]*.59+zt[2]*.11,Te=!Ge&&!d&&!c&&(l?!!l.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),Fe=new ur({map:Ge?en(Ge.goods?(xa=P_(Ge.cars)).t:O_(Ge.name)):Te?en(J_(Xt>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)cn();else if(d)Ee();else if(Ge)Pe();else{let b=Et=>{let Wt=(X,mt,St)=>X.empty?null:[en(X.geo()),mt,St];return{m:[Wt(Et.body,nt,1),Wt(Et.det,nt,0),Wt(Et.gls,et,0),Wt(Et.glow,gt,-1),Et.led.length?[en(Du(Et.led,.024)),yt,-1]:null,Te&&Et.name.length?[en(Du([1,-1].map(X=>[X,Et.name[0][0],Et.name[0][1],yi+.24*as,yi+.33*as]),.012)),Fe,-1]:null].filter(Boolean),r:en(Et.doorR.geo()),l:en(Et.doorL.geo()),h:Et.lamp.empty?null:en(Et.lamp.geo()),t:Et.tail.empty?null:en(Et.tail.geo()),bg:Et.bg,dz:Et.dz}},_=b(d0(i.livery,!0,gi)),C=b(d0(i.livery,!1,gi)),N=en(Nu().geo()),T=en(T_(gi).geo()),Pt=en(new ns(3.2,Js-2));Pt.rotateX(-Math.PI/2);for(let Et=0;Et<Ui;Et++){let Wt=Et===Ui-1,X=Et===0||Wt?_:C,mt=new ri,St=new ri,se=(le,ge,ye)=>{let Ne=new mn(le,ge);return Ne.castShadow=ye>0,Ne.receiveShadow=ye>=0,St.add(Ne),Ne};for(let le of X.m)se(...le);let Jt=se(X.r,nt,1),$t=se(X.l,nt,1);if(X.h&&se(X.h,Et?q:at,-1),X.t&&se(X.t,Et?q:vt,-1),(Et===2||Et===5)&&se(N,nt,1),Wt&&(St.rotation.y=Math.PI),mt.add(St),!Wt){let le=new mn(T,nt);le.castShadow=le.receiveShadow=!0,le.position.z=Js/2+yo/2,mt.add(le)}for(let le of[-3.5,3.5]){let ge=new mn(Pt,Nt);ge.position.set(le,-.12,0),mt.add(ge)}O.add(mt);let jt={g:mt,d:Wt?Jt:$t,off:Je/2-Js/2-Et*(Js+yo)};Kn.push(jt);for(let le of X.bg)G.push({c:jt,z:Wt?-le:le,ax:[-Rs,Rs],k:1});for(let le of X.dz)pt.push(jt.off-(Wt?-le:le))}}function Ee(){let b=d,_={},C=en(p0(gi).geo()),N=en(Nu("#8a3a30").geo()),T=en(new ns(3.2,Is-2)),Pt=Ui-1;T.rotateX(-Math.PI/2);for(let Et=0;Et<Ui;Et++){let Wt=Et===0?-1:Et===Pt?1:0,X=b.dz?!1:b.me?Et===1||Ui>3&&Et===Ui-2:Et%3===1,mt=Wt+"|"+(X?1:0)+"|"+(Wt?0:Et%2),St=new ri,se=(jt,le,ge)=>{let ye=new mn(jt,le);return ye.castShadow=ge>0,ye.receiveShadow=ge>=0,St.add(ye),ye},Jt=_[mt]||(_[mt]=(()=>{let jt=N_(b,Wt,gi,X,Et+2),le=ge=>ge.empty?null:en(ge.geo());return{...jt,G:[[le(jt.body),nt,1],[le(jt.det),nt,0],[le(jt.gls),et,0],[le(jt.glow),gt,-1],[le(jt.lamp),Wt<0?at:vt,-1],[le(jt.tail),Wt>0?q:vt,-1]].filter(ge=>ge[0]),A:le(jt.lA),B2:le(jt.lB)}})());for(let jt of Jt.G)se(...jt);if(Jt.ledP){let jt=new Xn,le=[];for(let ge of[0,1,2,0,2,3])le.push(...Jt.ledP[ge]);jt.setAttribute("position",new ln(le,3)),jt.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),se(en(jt),yt,-1)}X&&se(N,nt,1),Et<Pt&&(se(C,nt,1).position.z=Is/2+qi/2);for(let jt of[-3.5,3.5])se(T,Nt,-1).position.set(jt,-.12,0);let $t={g:St,off:Je/2-Is/2-Et*(Is+qi),sl:Jt.A?[se(Jt.A,nt,0),se(Jt.B2,nt,0)]:null};O.add(St),Kn.push($t);for(let jt of Jt.bg)G.push({c:$t,z:jt,ax:[-Rs,Rs],k:1});for(let jt of Jt.DC)pt.push($t.off-jt)}}function Pe(){let b={},_=en(new ns(3.2,Di-2)),C=en(p0(gi).geo()),N=(Wt,X,mt,St)=>{let se=new mn(X,mt);return se.castShadow=St>0,se.receiveShadow=St>=0,Wt.add(se),se},T=(Wt,X,mt)=>{for(let[St,se,Jt]of mt)if(St&&!St.empty){let $t=X+mt.indexOf(mt.find(jt=>jt[0]===St));N(Wt,b[$t]||(b[$t]=en(St.geo())),se,Jt)}};_.rotateX(-Math.PI/2);let Pt=U_(Ge.eng,gi);for(let Wt of Ge.rear?[0,1]:Ps?[0,2]:[0]){let X=new ri,mt=X;if(Wt===1&&(X.rotation.y=Math.PI),T(mt,"e",[[Pt.body,nt,1],[Pt.det,nt,1],[Pt.gls,et,0],[Pt.lamp,Wt?vt:at,-1],[Pt.tail,Wt===1?q:vt,-1],[Pt.lampB,vt,-1]]),Pt.elec){let Jt=en(Nu("#b8362a",vr).geo()),$t=N(mt,Jt,nt,1);$t.position.z=Es/2-4.2;{let jt=new De,le=M("#b8362a"),ge=Xi+Wr;jt.box(ct,-.75,.75,ge-.05,ge+.2,-.9,.9,le);for(let ye of[-.45,.45])jt.box(ct,ye-.05,ye+.05,ge+.24,ge+.32,-.8,.75,le),jt.box(ct,ye-.03,ye+.03,ge+.34,ge+.4,-.75,.4,le);for(let ye of[-.15,.15])jt.box(ct,-.9,.9,ge+.42,ge+.48,ye-.05,ye+.05,le);N(mt,en(jt.geo()),nt,1).position.z=-Es/2+4.2}}let St=new ri;St.add(X),O.add(St);let se={g:St,off:Wt===1?Es/2-Je/2:Je/2-Es/2-(Wt?Es+.02:0),h:8};Kn.push(se);for(let Jt of Pt.bg)G.push({c:se,z:Jt,ax:[-pa,0,pa],k:ku/Ks,e:1})}if(Ge.goods){Ge.cars.forEach((Wt,X)=>{let mt=I_(Wt,gi,X===Ge.cars.length-1),St=new ri,se=L_(mt.mk,xa.at);T(St,"w"+X,[[mt.body,nt,1],[mt.det,nt,1],[mt.gls,et,0],[mt.glow,gt,-1],[mt.tail,q,-1]]),se&&N(St,en(se),Fe,-1);let Jt={g:St,off:Je/2-cs-ga-Yr/2-X*(Yr+Qs)};O.add(St),Kn.push(Jt);for(let $t of mt.bg)G.push({c:Jt,z:$t,ax:[-Vh,Vh],k:1})});return}let Et={};Ge.cars.forEach((Wt,X)=>{let mt=X===Ge.cars.length-1,St=mt&&!Ge.rear,se=X%2,Jt=Wt.id+(St?"L":"")+(Wt.van?"":se),$t=Et[Jt]||(Et[Jt]=E_(Wt,gi,St,X+3)),jt=new ri;if(T(jt,"c"+Jt,[[$t.body,nt,1],[$t.det,nt,0],[$t.gls,et,0],[$t.glow,gt,-1],[$t.tail,q,-1]]),$t.name.length){let ge="n"+$t.ny;N(jt,b[ge]||(b[ge]=en(Du([1,-1].map(ye=>[ye,...$t.name[0],...$t.ny]),0,Gh+.02))),Fe,-1)}mt||(N(jt,C,nt,1).position.z=Di/2+qi/2);for(let ge of[-3.5,3.5])N(jt,_,Nt,-1).position.set(ge,-.12,0);let le={g:jt,off:Je/2-Es-Uu-Di/2-X*(Di+qi),leaf:[]};if($t.leaf){let ge="l"+Jt;b[ge]=b[ge]||en($t.leaf.geo());for(let ye of $t.DD){let Ne=N(jt,b[ge],nt,0);Ne.position.set(-Gh+.06,0,ye-xr),le.leaf.push(Ne)}}O.add(jt),Kn.push(le);for(let ge of $t.bg)G.push({c:le,z:ge,ax:[-Rs,Rs],k:1});for(let ge of $t.DD)pt.push(le.off-ge)})}let ze=new Hs(en((Ge&&Ge.goods?C_:A_)(gi).geo()),Zt,Math.max(1,G.filter(b=>!b.e).length)),nn=Ge?new Hs(en(F_(gi).geo()),Zt,Ge.rear||Ps?4:2):null,fn=new Hs(en(w_(gi?28:14).geo()),Zt,Math.max(1,G.reduce((b,_)=>b+_.ax.length,0))),Se=new An,qe=new An,Vn=0;for(let b of[ze,fn,nn])b&&(b.frustumCulled=!1,b.receiveShadow=!0,O.add(b),Ei.push(b));c&&(ze.visible=fn.visible=!1),Ei.push(Zt,Fe,et,yt,vt,Y,rt);let Ln=()=>{let b=t&&(t.halt>=0||t.red||t.kmh<$i*3.6/(ht/1e3)-4);Y.color.set(b?"#ff2a20":"#7a1512")};function In(b){b>0&&b<20&&(Vn=(Vn+Math.min(b/Ks,.42))%6.2832);let _=0,C=0,N=0;if(Ls){Tc+=je(b,-.2,.2),_a.forEach((T,Pt)=>{let Et=T.c.g.rotation.y,Wt=Math.sin(Et),X=Math.cos(Et),mt=T.c.g.position;qe.makeRotationX(-(Tc/T.r)%6.2832).scale({x:T.w,y:T.r*2,z:T.r*2}),Se.makeRotationY(Et).setPosition(mt.x+X*T.x+Wt*T.z,T.r,mt.z-Wt*T.x+X*T.z).multiply(qe),Ls.setMatrixAt(Pt,Se)}),Ls.instanceMatrix.needsUpdate=!0;return}for(let T of G){let Pt=T.c.g.rotation.y,Et=Math.sin(Pt),Wt=Math.cos(Pt),X=T.c.g.position;Se.makeRotationY(Pt).setPosition(X.x+Et*T.z,0,X.z+Wt*T.z),T.e?nn.setMatrixAt(N++,Se):ze.setMatrixAt(C++,Se),qe.makeRotationX(-Vn),T.k!==1&&qe.scale({x:1,y:T.k,z:T.k});for(let mt of T.ax){let St=T.z+mt;Se.makeRotationY(Pt).setPosition(X.x+Et*St,Ks*T.k,X.z+Wt*St).multiply(qe),fn.setMatrixAt(_++,Se)}}nn&&(nn.instanceMatrix.needsUpdate=!0),ze.instanceMatrix.needsUpdate=fn.instanceMatrix.needsUpdate=!0}let ci=3.4,Be=[],ii=()=>Math.max(1,Be.length);{let b=Math.max(1,Math.ceil(pt.length/(e.saver?14:34)));for(let _=0;_<pt.length;_+=b)for(let C=0;C<7;C++)Be.push([_,C])}let vn=b=>{let _=new De;return b(_),en(_.geo())},Zi=[1,1,1],fi=new ss({vertexColors:!0}),Fi=(b,_)=>{let C=new Hs(b,fi,_);return C.frustumCulled=!1,C.castShadow=!e.saver,C.visible=!1,C.setColorAt(0,new Ze),O.add(C),Ei.push(C),C},Gi=Fi(vn(b=>{b.box(ct,-.2,.2,.8,1.4,-.12,.12,Zi),b.box(ct,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),ii()),Ji=Fi(vn(b=>{Gn(b,0,0,1.46,1.66,.105,8,Zi),Gn(b,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),ii()),dn=Fi(vn(b=>b.box(ct,-.075,.075,-.8,.02,-.085,.085,Zi)),ii()*2),Hn=Fi(vn(b=>{b.box(ct,-.05,.05,-.56,0,-.06,.06,Zi)}),ii()*2),Mi=Fi(vn(b=>{b.box(ct,-.17,.17,.1,.62,-.11,.11,Zi),b.box(ct,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),ii()),On=[Gi,Ji,dn,Hn,Mi];Ei.push(fi);let Un=c?.16:.82,En={i:-1,ti:-1e3,T:0},bi=new An,br=new An().makeScale(0,0,0),Xh=-1;function E0(b){if(t.halt>=0||t.done){let X=t.done?t.st.length-1:t.halt,mt=t.done?1e3:t.wait?t.wait*3600:60;En.i!==X||!En.in?En={i:X,ti:t.done?$i>1?0:1e3:mt-t.left*3600,T:mt,in:1}:En.ti=t.done?En.ti+b:mt-t.left*3600}else{En.in=0;let X=-1,mt=520;bt.forEach((St,se)=>{let Jt=Math.abs(St.s-Oe);Jt<mt&&(!t.stops||t.stops[se])&&(mt=Jt,X=se)}),X!==En.i?En={i:X,ti:X>=0&&bt[X].s<Oe-2?1e3:-1e3,T:60}:En.ti>-999&&(En.ti+=b)}let _=Be.length>0&&En.i>=0&&Math.abs(bt[En.i].s-Oe)<520&&pn!==3&&!(c&&de(bt[En.i])==="toll");for(let X of On)X.visible=_;if(!_)return;let C=En.i,N=bt[C].s,T=En.ti,Pt=Xh!==C,Et=new Ze,Wt=X=>{let mt=M(X);return Et.setRGB(mt[0],mt[1],mt[2])};Be.forEach(([X,mt],St)=>{let se=$n=>$e(C*131+X*17+mt*5,$n),Jt=C===0?0:1+Math.floor($e(C*7+X,3)*3),$t=C===bt.length-1?0:1+Math.floor($e(C*5+X,8)*4),jt=mt<3,le=jt?mt:mt-3,ge=je((En.T-ci-4)/(1+Jt+$t*1.1+1),.25,1),ye=mo(N,pt[X]),Ne=$e(C,X)<.5?1:-1;if(Pt){Gi.setColorAt(St,Wt(ti[se(1)*ti.length|0])),Ji.setColorAt(St,Wt(Ni[se(2)*Ni.length|0]));let $n=Wt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][se(3)*4|0]);dn.setColorAt(St*2,$n),dn.setColorAt(St*2+1,$n);let wi=Wt(ti[se(1)*ti.length|0]).multiplyScalar(.88);Hn.setColorAt(St*2,wi),Hn.setColorAt(St*2+1,wi),Mi.setColorAt(St,Wt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][se(4)*4|0]))}let an=$n=>{if(jt){if(le>=Jt)return null;let ft=$n-ci-.3-le*ge;if(ft<0)return null;let Yt=N-(c?14:18)+(se(5)-.5)*9,it=-3.7-se(6)*.6,wt=1.15+se(7)*.4;if(ft<1){let Ht=ft;return[ye+(se(8)-.5)*.3,Bt(-1,-2.7,Ht),Ht<.42?vo:Un]}let xt=2.2/wt,tt=ft-1;if(tt<xt){let Ht=tt/xt;return[Bt(ye,ye+Math.sign(Yt-ye)*1.4,Ht),Bt(-2.7,it,Ht),Un]}let qt=ye+Math.sign(Yt-ye)*1.4,Tt=Math.abs(Yt-qt),Ft=(tt-xt)*wt;if(Ft<Tt)return[qt+Math.sign(Yt-qt)*Ft,it,Un];let fe=Ft-Tt;return fe<5?[Yt,it-fe,Un]:null}if(le>=$t)return null;let wi=($n-ci-.3-(Jt+.4)*ge)/(1.1*ge),Kr=wi<=0?0:Math.floor(wi)+xn(0,.5,wi%1),v=ft=>[ye+Ne*(.75+ft*.68),-2.75-ft%2*.1,Un],j=le-Math.min(Kr,le);if(wi>le){let ft=wi-le;if(ft>=1)return null;let Yt=v(0);return ft<.45?[Bt(Yt[0],ye,ft/.45),Bt(Yt[1],-2.45,ft/.45),Un]:[ye,Bt(-2.45,-.9,(ft-.45)/.55),ft>.62?vo:Un]}let st=xn(-3,2.2,$n),lt=v(j);return[Bt(ye+(se(9)-.5)*5,lt[0],st),Bt(-3.1-se(10)*1.5,lt[1],st),Un]},_n=an(T);if(!_n||Math.abs(_n[0]-Oe)>420){for(let $n of[Gi,Ji,Mi])$n.setMatrixAt(St,br);for(let $n of[dn,Hn])$n.setMatrixAt(St*2,br),$n.setMatrixAt(St*2+1,br);return}let Zn=an(T+.12),Dn=on(_n[0],_n[1],_n[2]+Kn[0].g.position.y*0),Fn=Zn&&on(Zn[0],Zn[1],0),Qn=Fn?Math.hypot(Fn.x-Dn.x,Fn.z-Dn.z)/.12:1,Rn=Qn>.15,Us=.9+se(11)*.16,Jn=Fn&&Rn?Math.atan2(Fn.x-Dn.x,Fn.z-Dn.z):Math.PI/2+(T<-2?(se(12)-.5)*2.4:0),Eo=Rn?Math.sin(Ki*7.5+St)*.5:0;Se.makeRotationY(Jn).scale({x:Us,y:Us,z:Us}).setPosition(Dn.x,Dn.y,Dn.z),Gi.setMatrixAt(St,Se),Ji.setMatrixAt(St,Se);for(let $n of[0,1]){let wi=$n?-1:1;qe.makeRotationX(Eo*wi).setPosition(wi*.1,.8,0),bi.multiplyMatrices(Se,qe),dn.setMatrixAt(St*2+$n,bi),qe.makeRotationX(-Eo*wi*.8).setPosition(wi*.255,1.37,0),bi.multiplyMatrices(Se,qe),Hn.setMatrixAt(St*2+$n,bi)}se(13)<.5?(qe.makeTranslation(.36,0,Rn?-.25:0),bi.multiplyMatrices(Se,qe),Mi.setMatrixAt(St,bi)):Mi.setMatrixAt(St,br)}),Xh=C;for(let X of On)X.instanceMatrix.needsUpdate=!0,Pt&&(X.instanceColor.needsUpdate=!0)}let qh=c?e.saver?12:30:0,Yh=c?e.saver?8:16:0,Mo=Math.max(1,qh+Yh),Ec=c?Fi(Gi.geometry,Mo):null,Rc=c?Fi(Ji.geometry,Mo):null,Cc=c?Fi(dn.geometry,Mo*2):null,ya=c?Fi(Hn.geometry,Mo*2):null,va=c?Fi(vn(b=>{b.box(ct,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),b.box(ct,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),Mo):null,Zh=[Ec,Rc,Cc,ya,va],Gu=!1,Vu=(b,_)=>!(_e(b).ty!=="city"||Kt(b,10)||re(b)>.02);function R0(){let b=pn!==3||e.saver===!1;for(let X of Zh)X.visible=b;if(!b)return;let _=new Ze,C=X=>{let mt=M(X);return _.setRGB(mt[0],mt[1],mt[2])},N=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],T=X=>{for(let mt of[Ec,Rc,va])mt.setMatrixAt(X,br);for(let mt of[Cc,ya])mt.setMatrixAt(X*2,br),mt.setMatrixAt(X*2+1,br)},Pt=(X,mt,St,se,Jt,$t,jt)=>{let le=on(mt,St,se),ge=.9+$e(X,61)*.16,ye=$t>2,Ne=ye?11:7.2,an=$t?Math.sin(Ki*Ne+X*1.7)*(ye?.95:.5):0,_n=ye?Math.abs(Math.sin(Ki*Ne+X*1.7))*.09:0,Zn=da(mt);Se.makeRotationY(Jt==null?0:Jt+Math.atan2(Zn,-1)-Math.PI).scale({x:ge,y:ge,z:ge}).setPosition(le.x,le.y+_n,le.z),Ec.setMatrixAt(X,Se),Rc.setMatrixAt(X,Se);let Dn=jt?xn(-.2,.7,Math.sin(Ki*1.5+X*2.3)):0;for(let Fn of[0,1]){let Qn=Fn?-1:1;if(qe.makeRotationX(an*Qn).setPosition(Qn*.1,.8,0),bi.multiplyMatrices(Se,qe),Cc.setMatrixAt(X*2+Fn,bi),jt&&!Fn){let Rn=-.95-Dn*1.15;qe.makeRotationX(Rn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),bi.multiplyMatrices(Se,qe),ya.setMatrixAt(X*2,bi),qe.makeTranslation(.2,1.36-Math.cos(Rn)*.4+.03,.03-Math.sin(Rn)*.4),bi.multiplyMatrices(Se,qe),va.setMatrixAt(X,bi)}else qe.makeRotationX(ye?-.9-an*Qn*.8:jt?-.75:-an*Qn*.8).setPosition(Qn*.255,1.37,0),bi.multiplyMatrices(Se,qe),ya.setMatrixAt(X*2+Fn,bi)}jt||va.setMatrixAt(X,br)};if(!Gu){Gu=!0;for(let X=0;X<Mo;X++){let mt=St=>$e(X*97+31,St);Ec.setColorAt(X,C(ti[mt(1)*ti.length|0])),Rc.setColorAt(X,C(Ni[mt(2)*Ni.length|0])),va.setColorAt(X,_.setRGB(1,1,1));for(let St of[0,1])Cc.setColorAt(X*2+St,C(N[mt(3)*4|0])),ya.setColorAt(X*2+St,C(ti[mt(1)*ti.length|0]).multiplyScalar(.88))}for(let X of Zh)X.instanceColor.needsUpdate=!0}let Et=210;for(let X=0;X<qh;X++){let mt=an=>$e(X*53+11,an),St=X%6===5,se=X%6===2,Jt=mt(1)<.5?1:-1,$t=St?2.7+mt(2)*.8:1.05+mt(2)*.5,jt=Oe-70+((mt(3)*Et+Jt*$t*Ki-Oe)%Et+Et)%Et,le=mt(4)<.55;if(!Vu(jt)){T(X);continue}let ge=_e(jt),ye=le?ge.XL-.5-mt(5)*.85:ge.XR+.5+mt(5)*.85,Ne=.17;if(le){let an=0;for(let _n of bt)de(_n)==="bus"&&(an=Math.max(an,xn(x+16,x,Math.abs(_n.s-jt))));an>0&&(ye=Bt(ye,-8.3,an),ye<ge.XL-3&&(Ne=an>=1?.16:-.06))}Pt(X,jt,ye,Ne,Jt>0?0:Math.PI,$t,se)}let Wt=Math.round(Oe/kh);for(let X=0;X<Yh/4;X++){let mt=Wt-1+X,St=v0(mt),se=(mt%4+4)%4;for(let Jt=0;Jt<4;Jt++){let $t=qh+(se*4+Jt)%Yh;if(!St||!Vu(St.s)||St.l&&bt.some(Ne=>Math.abs(Ne.s-St.s)<x+16)||bt.some(Ne=>de(Ne)==="toll"&&Math.abs(Ne.s-St.s)<70)){T($t);continue}let jt=_e(St.s),le=St.l?-1:1,ge=St.l?jt.XL:jt.XR,ye=St.l?Math.PI/2:-Math.PI/2;Jt===0?Pt($t,St.s,ge+le*3.35,0,-ye,0,1):Pt($t,St.s+(Jt-2)*.95,ge+le*(1.55+$e(mt,Jt+50)*.25),.17,ye+(Jt-2)*.45*le,0,1)}}for(let X of Zh)X.instanceMatrix.needsUpdate=!0}let Ic=[],C0=7;if(c){let b=new ss({vertexColors:!0});Ei.push(b);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},C=e.saver?8:22,N=c.kind==="city"||c.kind==="ecity";for(let T=0;T<C+3;T++){let Pt=0,Et=()=>$e(T*13+7+C0,++Pt),Wt=T>=C?_.x:N?_.city:T%3?_.x:_.v,X=Wt[T%8],mt=new De,St=Mc(mt,{...ct},Et,X),se=new ri,Jt=new mn(en(mt.geo()),b),$t=new De,jt=new De;Jt.castShadow=!0,se.add(Jt);for(let ye of St[1]?[St[1],-St[1]]:[0])$t.box(ct,St[0],St[0]+.03,St[2],St[2]+.14,ye-.12,ye+.12,[1,1,1]);se.add(new mn(en($t.geo()),at)),O.add(se);let le=T>=C,ge=le||T%5>2;Ic.push({m:se,ty:X,own:le?T-C+1:0,fw:ge,j:T%3+(T%7===3?1:0),v:(ge?1:-1)*((X==="auto"||X==="scoot"?9:X==="truck"||X==="bus"?13:18)+$e(T,4)*5),q:$e(T,9)*700,gap:0})}}else if(i.metro){let b=new ss({vertexColors:!0}),_=C=>{let N=0;return()=>$e(C*13+7,++N)};Ei.push(b);for(let C=0;C<(e.saver?8:18);C++){let N=new De;_0(N,{...ct},_(C));let T=new mn(en(N.geo()),b),Pt=C%2===0;T.castShadow=!0,O.add(T),Ic.push({m:T,x:(Pt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(C>>1)%3],v:(Pt?1:-1)*(8+$e(C,4)*6),q:$e(C,9)*640})}}function I0(b){let _=bo&&t.jam,C=t.halt>=0||t.done||$i<1.5;for(let N of Ic){let T,Pt;if(N.own){if(_){N.m.visible=!1,N.gap=420,N.back=220;continue}N.own===3&&(N.back=Math.max(0,(N.back||0)-5*b));let X=[0,62,128,-70][N.own]+18*Math.sin(Ki*.045+N.own*2);N.own<3?(N.gap=je(N.gap+(C?10:-3)*b,0,420),T=Je/2+X+N.gap):T=-Je/2+X-(N.back||0),Pt=0;let mt=_e(Oe+T);if(N.gap>300||N.own===3&&jr()>.2||mt.A===xo.kaccha){N.m.visible=!1;continue}}else{if(N.q+=N.v*b,T=((N.q-Oe)%700+700)%700-240,_&&(T>_.x*ht-8&&T<Zr+30||T<8-_.y*ht&&T>-Jr-30||!N.fw&&Oe+T>_.a*ht-40&&Oe+T<_.b*ht+Zr)?N.hid=1:Math.abs(T)>200&&(N.hid=0),N.hid){N.m.visible=!1;continue}let X=_e(Oe+T),mt=X.A.n;if(/auto|scoot/.test(N.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(X.ty)||N.fw&&(mt<2||X.t>.2)||!N.fw&&N.j>=mt){N.m.visible=!1;continue}Pt=N.fw?X.L+X.w*(1.5+N.j%(mt-1)):X.OL+X.w*(mt-1-N.j+.5)}let Et=on(Oe+T,Pt,0),Wt=on(Oe+T+4,Pt,0);N.m.visible=!0,N.m.position.copy(Et),N.m.rotation.y=Math.atan2(-(Wt.z-Et.z),Wt.x-Et.x)+(N.fw?0:Math.PI)}}let tr=[],Zr=e.saver?95:190,Jr=e.saver?45:85,Jh=e.saver?14:28,bo=null,$h=null,jh=0,Kh=0;if(c){let b=new ss({vertexColors:!0});Ei.push(b),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,C)=>{let N=0,T=new De,Pt=new De,Et=Mc(T,{...ct},()=>++N<4?(C*.381+N*.13+.07)%1:$e(C*29+5,N),_);for(let St of Et[1]?[Et[1],-Et[1]]:[0])Pt.box(ct,Et[0],Et[0]+.03,Et[2],Et[2]+.14,St-.12,St+.12,[1,1,1]);let Wt=en(T.geo());Wt.computeBoundingBox();let X=(St,se)=>{let Jt=new Hs(St,se,Jh);return Jt.frustumCulled=!1,Jt.visible=!1,O.add(Jt),Ei.push(Jt),Jt},mt=X(Wt,b);mt.castShadow=!e.saver,tr.push({ty:_,m:mt,l:X(en(Pt.geo()),at),a:Wt.boundingBox.min.x,e:Wt.boundingBox.max.x})})}function P0(b){$h=b,bo=[],jh=Kh=0;let _=0,C=/acx|nh8/.test(_e(Oe).ty),N=tr.map(()=>0),T=Zr+Jr,Pt=()=>$e(b*7+13,++_);for(let Et=0;Et<(e.saver?4:8);Et++){let Wt=Et%2===0,X=Et>>1,mt=Wt&&X===0;for(let St of mt?[1,-1]:[0]){let se=mt?Je/2+3.2:0,Jt=mt?St>0?Zr:Jr:T;for(let $t=0;$t<60;$t++){let jt=-1;for(let ye=0;ye<12;ye++){let Ne=Pt()*tr.length|0,an=tr[Ne];if(!(N[Ne]>=(/bus|truck/.test(an.ty)?Jh*.3:Jh)||C&&/auto|scoot/.test(an.ty)||mt&&St<0&&$t===0&&/bus|truck/.test(an.ty))){jt=Ne;break}}if(jt<0)break;let le=tr[jt],ge=le.e-le.a;if(se+ge>Jt)break;N[jt]++,bo.push({v:jt,fw:Wt,j:X,own:mt?St:0,p:se+ge/2,sh:(Pt()-.5)*.35,c:(le.a+le.e)/2}),se+=ge+1.3+Pt()*1.9}}}}function L0(b){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(bo){bo=null,$h=null;for(let mt of tr)mt.m.visible=mt.l.visible=!1}return}$h!==_.id&&P0(_.id);let N=_.x*ht,T=_.y*ht,Pt=_.a*ht,Et=_.b*ht,Wt=Zr+Jr,X=tr.map(()=>0);jh+=Math.sin(Ki*.17)*1.1*b,Kh+=($i+2.2+Math.sin(Ki*.4))*b;for(let mt of bo){let St;if(mt.own)St=mt.own*(mt.p+.45*(1+Math.sin(Ki*.5-mt.p*.09)))+(mt.own>0?N:-T);else if(mt.fw){let an=((mt.p+jh*(mt.j&1?1:-1))%Wt+Wt)%Wt-Jr;St=an>=0?an+N:an-T}else if(St=((mt.p-Kh)%Wt+Wt)%Wt-Jr,Oe+St<Pt-25||Oe+St>Et+Zr*.8)continue;if(St>Zr+25||St<-Jr-25)continue;let se=_e(Oe+St);if(mt.j>=se.A.n||se.t>.5)continue;let Jt=(mt.own?0:mt.fw?se.L+se.w*(mt.j+.5):se.OL+se.w*(se.A.n-1-mt.j+.5))+mt.sh,$t=mt.fw?1:-1,jt=on(Oe+St,Jt,0),le=on(Oe+St+4,Jt,0),ge=tr[mt.v],ye=X[mt.v]++,Ne=Math.atan2(-(le.z-jt.z),le.x-jt.x)+(mt.fw?0:Math.PI);Se.makeRotationY(Ne).setPosition(jt.x-Math.cos(Ne)*mt.c,jt.y,jt.z+Math.sin(Ne)*mt.c),ge.m.setMatrixAt(ye,Se),ge.l.setMatrixAt(ye,Se)}tr.forEach((mt,St)=>{mt.m.count=mt.l.count=X[St],mt.m.visible=mt.l.visible=X[St]>0,mt.m.instanceMatrix.needsUpdate=mt.l.instanceMatrix.needsUpdate=!0})}let Sr=new ri,Ma=null,Hu=!1,Qh=["#ff3b30","#2ee36a"].map(b=>en(new oi({color:b})));if(c){let b=new De,_=M("#39414b");for(let C of[-2.9])b.box(ct,C-.07,C+.07,-.3,5.6,-.07,.07,_),b.box(ct,C,.9,5.4,5.52,-.05,.05,_);for(let[C,N]of[[-2.9,3.1],[.6,5]])b.box(ct,C-.2,C+.2,N-.5,N+.55,-.14,.1,M("#15181c"));Sr.add(new mn(en(b.geo()),k));for(let[C,N]of[[0,.28],[1,-.28]])for(let[T,Pt]of[[-2.9,3.1],[.6,5]]){let Et=new De;Gn(Et,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Wt=en(Et.geo());Wt.rotateX(Math.PI/2);let X=new mn(Wt,Qh[C]);X.position.set(T,Pt+N,.11),X.userData.i=C,Sr.add(X)}Sr.visible=!1,O.add(Sr)}function D0(){let b=!!t.red;if(b&&!Hu&&(Ma=mo(Oe,Je/2+je($i*1.9,5,34))),Hu=b,Sr.visible=Ma!=null&&Ma>Oe-120,!Sr.visible)return;let _=on(Ma,0,0),C=on(Ma+2,0,0);Sr.position.copy(_),Sr.rotation.y=Math.atan2(_.x-C.x,_.z-C.z),Qh[0].color.set(b?"#ff3b30":"#3a1210"),Qh[1].color.set(b?"#0d3318":"#2ee36a")}function N0(b){for(let _ of Ic){_.q+=_.v*b;let C=((_.q-Oe)%640+640)%640-260,N=on(Oe+C,_.x,-.8-h),T=on(Oe+C+4,_.x,0);_.m.position.copy(N),_.m.rotation.y=Math.atan2(-(T.z-N.z),T.x-N.x)+(_.v<0?Math.PI:0)}}let Ds=new mn(en(new ns(c?4.5:9,c?4.5:9)),en(new oi({map:L,color:"#fff1cf",transparent:!0,opacity:0,blending:dr,depthWrite:!1})));O.add(Ds);let Oe=0,$i=0,So=0,pn=0,ji=1,ba=null,Si="auto",Sn=null,er=0,Pc=0,tf=0,Lc=!1,Wu=0,Ki=0,Sa=0,wa=0,Xu=0,$r=!0,qu=-1,Yu=0,wo=0,Zu=0,Dc=0,nr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];nr.push({yaw:0,pit:0,d:0}),c||(nr[3].d=Math.max(170,Je*.5)),c&&(nr[0].d=Je*1.15+6,nr[3].d=95,nr[4].d=Je*1.1+5);let ir=nr.map(b=>({...b})),on=(b,_,C)=>{let N=da(b),T=Math.hypot(1,N);return new Gt(po(b)-po(Oe)+_/T,C,-(b-Oe)+_*N/T)},jr=()=>{let b=1e9;for(let _ of bt)(!c||de(_)!=="toll")&&(b=Math.min(b,Math.abs(_.s-Oe)));return c?1-xn(45,130,b):1-xn(120,340,b)},U0=b=>{let _=1e9;for(let C of bt)(!c||de(C)==="bus")&&(_=Math.min(_,Math.abs(C.s-b)));return _<x-4?1:0},Aa=b=>{let _=Kt(b,12);return _?xn(-12,6,Math.min(b-_[0],_[1]-b)):0},ef=0,Ju=c?c.K.H+.3:Ps?6.45:4.35,wr=c||Ge&&Ge.goods?Kn[0]:Kn[Math.min(2,Kn.length-1)],nf=c?c.K.W:Ge&&Ge.goods?1.5:1.6,sf=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:vo+1.28,Nc=c?c.K.truck?-wr.off*0-(c.K.tr?6.1:Je)/2+1.15:-Je*.12:Ge&&Ge.goods?-5:2.2,Ns=0,$u=0,rf=new oi({vertexColors:!0,side:2,fog:!1}),Uc=new oi({vertexColors:!0,side:2,transparent:!0,opacity:.1,blending:dr,depthWrite:!1,fog:!1}),of=Uc.clone(),ls=new ri,ju=[];Ei.push(rf,Uc,of);let Ku=1;{let b=c?c.K.bars:Ge&&!Ge.goods&&Ge.cars.some(Et=>/sl|gs|mail|icf/i.test(Et.id||"")),_=c?c.truck?"cab":b?"bus":/city/.test(c.kind)?"cbus":"coach":Ge?Ge.goods?"cab":b?"slp":"ac":i.unit?i.unit.kind==="metro"?"metro":"emu":"vb",C=cy(_,nf,sf,c&&!c.K.truck?c.K.wy:null),N=en(C.b.geo()),T=C.g.empty?null:en(C.g.geo()),Pt=C.d.empty?null:en(C.d.geo());Ku=C.H;for(let Et of[1,-1]){let Wt=new ri;if(Wt.add(new mn(N,rf)),T){Wt.add(new mn(T,Uc));let X=new mn(Pt,of);ju.push(X),Wt.add(X)}Wt.scale.x=Et,ls.add(Wt)}ls.visible=!1,O.add(ls)}let Ar=null;function F0(b){return(Ar===null||b-Ar>Je+30+$i*1.2||Ar-b>320)&&(Ar=b+je($i*4.5,12,150)),Ar}function O0(b){let _=B0(b);if(b===0||b===4){let C=_.p,N=Oe-C.z,T=C.x-on(N,0,0).x,Pt=(1-xn(1.5,2.6,Math.abs(T)))*(1-xn(Je/2+.5,Je/2+4,Math.abs(N-Oe)));Pt>0&&C.y<Ju+.9&&(Aa(N)>.5?C.x+=(T<0?-1:1)*Math.max(0,2.4-Math.abs(T))*Pt:C.y=Bt(C.y,Ju+.9,Pt))}return _}function B0(b){let _=k0(b===3&&ef?0:b),C=Oe-_.p.z,N=b===1||b===5||b===7||b===8?0:Aa(C);if(h&&(b===0||b===4&&ir[4].d<60)){let Wt=bt.reduce((St,se)=>Math.min(St,Math.abs(se.s-C)),1e9),X=1-xn(x+16,x+50,Wt),mt=on(C,0,0);X&&(_.p.x=Bt(_.p.x,mt.x+je(_.p.x-mt.x,-7.6,12.2),X),_.p.y=Bt(_.p.y,je(_.p.y,2,4.3),X))}if(!N)return _;let T=_.p,Pt=on(C,0,0),Et=T.x-Pt.x;if(c&&b!==2){let Wt=_e(C),X=Wt.OL-Wt.OR>2?Wt.OR+.2:Wt.XR-.2;return T.x=Bt(T.x,Pt.x+je(Et,Wt.XL+.2,X),N),T.y=Bt(T.y,je(T.y,.9,4.4),N),_}if(b===2){let Wt=on(C-6,-2.55,2.7),X=on(C+30,-1.7,2.2);return T.lerp(Wt,N),_.t.lerp(X,N),_.f=Bt(_.f,62,N),_}return T.x=Bt(T.x,Pt.x+je(Et,-2.5,6.8),N),T.y=Bt(T.y,je(T.y,.9,5.6),N),_}function k0(b){let _=mo(Oe,Je/2),C=Sa<wa,N=jr(),T=ir[b];if(b===0&&N>0&&T.yaw===nr[0].yaw&&T.pit===nr[0].pit&&(T={yaw:Bt(T.yaw,c?2.72:2.86,N),pit:Bt(T.pit,c?.13:.05,N),d:Bt(T.d,c?Je*1.1+6:27,N)}),b===5){let Jt=wr.g,$t=Jt.rotation.y,jt=Math.cos($t),le=Math.sin($t),ge=(an,_n,Zn)=>new Gt(Jt.position.x+jt*an+le*Zn,_n,Jt.position.z-le*an+jt*Zn),ye=(C?.2:.38)+T.yaw*Ns*-1,Ne=Ns*(nf-Math.min(C?.68:.95,nf-.3));return{p:ge(Ne,sf,Nc+.12),t:ge(Ne+Ns*Math.cos(ye)*20,sf-1.1-T.pit*26,Nc+.12-Math.sin(ye)*20),f:C?74:60}}if(b===6){let Jt=F0(_),$t=U0(Jt),jt=c?$t>.5?-2.75:_e(Jt).XL-2.4:h?-6:$t>.5?-3.6:-6.4,le=on(Jt,jt,0);le.y=c?$t>.5?1.75:Math.max(1.5,oe(Jt,jt)+1.6):h||$t>.5?2.6:Math.max(1.5,oe(Jt,jt)+1.7);let ge=_-Jt,ye=Bt(_,_-Je,xn(-30,Je+30,ge)),Ne=on(ye+T.yaw*-Math.max(8,Math.abs(ye-Jt)),0,(c?1.3:1.9)-T.pit*14),an=Math.hypot(ye-Jt,6);return{p:le,t:Ne,f:je(2*Math.atan((c?5:7)*T.d/an)*57.3,20,C?80:66)}}if(b===7){if(c){let $t=c.K;return{p:on(Oe-Je*.1,-$t.W-1.25,.62),t:on(_-$t.ax[0]+6+T.yaw*-9,-$t.W+.5,.62-T.pit*9),f:C?74:60}}let Jt=Oe+wr.off-(Ge&&!Ge.goods||d?11:8);return{p:on(Jt,2.75,.72),t:on(Jt+9+T.yaw*9,1.15,.55-T.pit*9),f:C?72:56}}if(b===8){let Jt=mo(Oe,-Je/2),$t=on(Jt+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),jt=on(Jt-70,0,(c?c.K.ey-2.4:2.2)-T.pit*40),le=Math.atan2(jt.x-$t.x,$t.z-jt.z)+T.yaw;return{p:$t,t:new Gt($t.x+Math.sin(le)*70,jt.y,$t.z-Math.cos(le)*70),f:C?74:60}}if(c&&b===1){let Jt=on(_-.45,.36,c.K.ey),$t=on(_+70,0,c.K.ey-2.4-T.pit*40),jt=Math.atan2($t.x-Jt.x,Jt.z-$t.z)+T.yaw;return{p:Jt,t:new Gt(Jt.x+Math.sin(jt)*70,$t.y,Jt.z-Math.cos(jt)*70),f:C?74:60}}if(c&&b===2){let Jt=Math.max(2.5,(Je*.55+4.5)*T.d),$t=Bt(1.2,2.3,je(T.d)),jt=on(Oe,-Jt,$t),le=on(Oe+T.yaw*40,0,1.55-T.pit*14),ge=on(_+3.4,-3.05,1.85),ye=on(_-5.5+T.yaw*12,-1.5,1.5-T.pit*8);return{p:jt.lerp(ge,N),t:le.lerp(ye,N),f:Bt(C?72:56,C?76:64,N)}}if(b===1){let Jt=on(_-.2,0,3.05),$t=on(_+70,0,2.2-T.pit*40),jt=Math.atan2($t.x-Jt.x,Jt.z-$t.z)+T.yaw;return{p:Jt,t:new Gt(Jt.x+Math.sin(jt)*70,$t.y,Jt.z-Math.cos(jt)*70),f:C?72:58}}if(b===2){let Jt=1-N,$t=je(T.d),jt=Oe+Bt(d?Je/2-Is-qi-3.4:Ge?Je/2-cs-Qs-Yr-Qs-(Ge.goods?2.9:1.12*ms)-1.5:Je/2-53,Bt(d?Je/2-Is*1.5-qi-(d.me?2:0):Ge?Je/2-cs-Qs*1.5-Yr-1:Je/2-2*Js-1.5*yo-1,Je*(C?.36:.28),Jt),xn(.25,.9,T.d));return{p:on(jt+Bt(2,Bt(-2.5,4,Jt),$t),-Math.max(3.4,Bt(6.3,17,Jt)*T.d),Bt(1.5,Bt(2.75,3.3,Jt),$t)),t:on(jt+Bt(2,Bt(1.2,C?1:8,Jt),$t)+T.yaw*40,0,Bt(1.2,1.9,$t)-T.pit*14),f:C?Bt(74,66,Jt):Bt(66,52,Jt)}}let Pt=b===4&&Aa(_-10);Pt>.01&&(T={...T,d:Bt(T.d,Math.min(T.d,26),Pt)});let Et=b===3?on(Oe+Je*.18,0,0):c?on(b===4?Oe:_-Math.min(13,Je*.5),0,b===4?1.7:1.3):b===4?on(Bt(_-10,Oe,xn(60,230,T.d)),0,1.9):on(_-13,0,2.4),Wt=Math.atan2(da(_-13),1)+T.yaw+Math.PI,X=T.d*(C?b===3?1.25:1.12:1),mt=Math.cos(T.pit),St=new Gt(Et.x+Math.sin(Wt)*mt*X,Et.y+Math.sin(T.pit)*X,Et.z-Math.cos(Wt)*mt*X),se=Oe-St.z;if(St.y=Math.max(St.y,(b!==3&&Kt(se,0)?-9:oe(se,St.x+po(Oe)-po(se)))+1.6,N>.5&&b===4?2.6:.75),b===0){Et.y+=1.2;let Jt=c?4:7;Et.x-=Math.sin(Wt)*Jt*mt,Et.z+=Math.cos(Wt)*Jt*mt}return Et.y-=X*(C?.12:.05),{p:St,t:Et,f:C?60:48}}let Ao=new Gt,Yn=new Ze,af=new Ze;function z0(b){let _=t.T||{dl:1,gw:0,fr:.5},C=Si==="day"?1:Si==="night"?0:_.dl,N=Si==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(Sn===null)Sn=C,er=N;else{let Wt=e.reduced?1:1-Math.exp(-b*2.2);Sn+=(C-Sn)*Wt,er+=(N-er)*Wt}let T=1-Sn,Pt=(Si==="auto"?je(_.fr,.04,.96):.36)*Math.PI;D.top.value.set("#050a1f").lerp(Yn.set("#2f7fd0"),Sn).lerp(Yn.set("#4a5f9c"),er*.6),D.hor.value.set("#1b2a4a").lerp(Yn.set("#c6dff0"),Sn).lerp(Yn.set("#f3b184"),er*.75),D.sunC.value.set("#fff0d0").lerp(Yn.set("#ff9a4a"),er).multiplyScalar(Sn),D.nt.value=T,D.tm.value=Ki,D.sd.value.set(-Math.cos(Pt)*.9,Math.max(.06,Math.sin(Pt)*.95),.42).normalize(),O.fog.color.copy(D.hor.value),y.material.color.copy(D.hor.value).lerp(Yn.set("#050a1f").lerp(af.set("#5f86a0"),Sn),.42);let Et=Sn>.5;Q.color.set(Et?"#fff1da":"#9fb6ff").lerp(Yn.set("#ffb070"),er*.7*Sn),Q.intensity=Et?2.7*xn(.5,.9,Sn)+.05:.75*xn(.5,.1,Sn)+.05,Q.target.position.copy(Ao),Q.position.copy(Ao).addScaledVector(Et?D.sd.value:D.md.value,320),A.intensity=Bt(.55,1.55,Sn),A.color.set("#7f97d8").lerp(Yn.set("#dcecff"),Sn),A.groundColor.set("#1d2238").lerp(Yn.set("#8f8a68"),Sn);{let Wt=jr();A.intensity+=Wt*(.35+.75*T),A.color.lerp(Yn.set("#ffe2b4"),Wt*T*.6),A.groundColor.lerp(Yn.set("#a89a80"),Wt*.5)}E.color.setRGB(Bt(1,.13,Sn),Bt(1,.2,Sn),Bt(1,.36,Sn)),gt.color.setRGB(Bt(1,.03,Sn),Bt(1,.035,Sn),Bt(1,.045,Sn)),nt.envMapIntensity=Bt(.04,.42,Sn)*(1-er*.35),et.envMapIntensity=Bt(.05,.95,Sn)*(1-er*.3),yt.color.setScalar(Bt(1,.8,Sn)),Nt.opacity=.13*T;for(let Wt of _t)Wt.emissiveIntensity=.55*T;W.color.set("#59627a").lerp(Yn.set("#3a4048"),Sn),Ct.opacity=.5*T,z.material.opacity=xn(.55,1,T),z.visible=T>.5,Z.intensity=T*300,Ds.material.opacity=(.15+.75*T)*(pi?.5:1)}let si=0;function G0(b){let _=Aa(Oe-S.position.z);si=$r?_:si+(_-si)*Math.min(1,b*5),R.material.color.copy(D.hor.value).lerp(Yn.set("#1d2740").lerp(af.set("#ffffff"),Sn),.7),!(si<.01)&&(Q.intensity*=1-si,A.intensity=Bt(A.intensity,.85,si),A.color.lerp(Yn.set("#ffe6bf"),si),A.groundColor.lerp(Yn.set("#6a5c48"),si),O.fog.color.lerp(Yn.set("#1c1915"),si),gt.color.lerp(Yn.setRGB(1,1,1),si),nt.envMapIntensity*=1-si*.8,et.envMapIntensity*=1-si*.85,Nt.opacity=Math.max(Nt.opacity,.13*si),Z.intensity=Math.max(Z.intensity,240*si),Ds.material.opacity=Math.max(Ds.material.opacity,.7*si))}function Qu(){Zu=Fc?0:s(".r3-b").offsetHeight;let b=t,_=(X,mt)=>{let St=s(X);St.textContent!==mt&&(St.textContent=mt)},C=X=>String(X).padStart(2,"0"),N,T;if(b.done)N="Arrived",T=b.st[b.st.length-1][0];else if(b.halt>=0){let X=Math.max(0,Math.round(b.left*3600));N="Stopped, leaves in "+(X>=3600?Math.floor(X/3600)+" h "+Math.floor(X%3600/60)+" min":Math.floor(X/60)+":"+C(X%60)),T=b.st[b.halt][0]}else{let X=Math.max(0,b.nx[2]-b.km);N=`Next stop in ${X<10?X.toFixed(1):Math.round(X)} km`,T=b.nx[0]}{let X=Kt(Oe+Je/2-20),mt=Oe+Je/2-20,St=Mt.find(Jt=>Jt[4]&&mt>Jt[0]&&mt<Jt[1]),se=Jt=>Jt>=1?Jt.toFixed(1)+" km":Math.round(Jt*100)*10+" m";_("[data-rt]",X?(X[2]||"Tunnel")+", "+se(X[3]):St?St[4]:Ot),_("[data-ld]",b.land||"")}_("[data-v]",String(Math.round(b.kmh))),_("[data-nl]",N),_("[data-nx]",T),_("[data-q]",(b.pct*100).toFixed(1)+"%");let Pt=b.info||{},Et=Pt.max||160,Wt=je(b.kmh/Et);_("[data-a]",(Pt.done||Math.round(b.km))+" km done"),_("[data-b]",(Pt.left||Math.round(Math.max(0,b.tot-b.km)))+" km left"),cf(),_("[data-mx]","up to "+Et),s("[data-g]").setAttribute("stroke-dasharray",(Wt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Wt-90).toFixed(1)}deg)`,_("[data-st]",Pt.status||""),_("[data-tr]",Pt.trip||""),_("[data-al]",Pt.all||""),s("[data-f]").style.width=(b.km/b.tot*100).toFixed(3)+"%"}let Ta=i.details!=null?i.details:n.clientWidth>900,Fc=!1,td=0,ed=b=>{Fc=b,n.classList.toggle("z",b);let _=s(".r3-h");clearTimeout(td),_.classList.toggle("y",b),b&&(r.focus({preventScroll:!0}),td=setTimeout(()=>_.classList.remove("y"),2200))},nd=()=>{s("[data-dt]").hidden=!Ta,s("[data-i]").setAttribute("aria-pressed",Ta)},py=()=>Si==="auto"?(t.T?t.T.dl:1)<.5:Si==="night",Tr="auto",Vi=0,xs=0,my=!1,V0=()=>Tr==="auto"?t.wx||"clear":Tr;function id(){let b=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Tr],C={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Tr];b.innerHTML=ly[Tr]+`<span>${_}</span>`,b.title=Tr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),b.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${C}`)}let H0=e.saver?450:e.phone?800:1500,Er={cp:{value:new Gt},of:{value:new Gt},vl:{value:new Gt},op:{value:0},sd:{value:0},c:{value:new Ze}},sd=new is({uniforms:Er,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),rd=(()=>{let b=new Xn,_=[],C=[];for(let T=0;T<H0;T++){let Pt=$e(T,1),Et=$e(T,2),Wt=$e(T,3);_.push(Pt,Et,Wt,Pt,Et,Wt),C.push(0,1)}b.setAttribute("position",new ln(_,3)),b.setAttribute("e",new ln(C,1));let N=new jo(b,sd);return N.frustumCulled=!1,N.visible=!1,O.add(N),Ei.push(b,sd),N})();function W0(b){let _=$r||e.reduced?1:Math.min(1,b*.9),C=V0();Vi+=((C==="rain"?1:0)-Vi)*_,xs+=((C==="fog"?1:0)-xs)*_;let N=Math.max(Vi*.8,xs*.9);if(O.fog.near=Bt(220,xs>Vi?14:70,Math.max(Vi,xs)),O.fog.far=Bt(e.saver?680:1080,xs>Vi?230:560,Math.max(Vi,xs)),k.color.setScalar(1-.2*Vi),N<.01)return;Yn.set("#1a2233").lerp(af.set(xs>Vi?"#cfd6da":"#9aa7b0"),Sn),D.hor.value.lerp(Yn,N),D.top.value.lerp(Yn.multiplyScalar(xs>Vi?.97:.8),N),D.sunC.value.multiplyScalar(1-N),O.fog.color.copy(D.hor.value),y.material.color.lerp(D.hor.value,xs>Vi?.96*N:.75*N),Q.intensity*=1-.85*N,A.intensity*=1-.08*N,A.color.lerp(Yn.set("#c4ccd4").multiplyScalar(Bt(.6,1,Sn)),N*.6),z.material.opacity*=1-N,et.envMapIntensity*=1-.5*N;let T=.35*N*Sn;gt.color.lerp(Yn.setRGB(1,1,1),T),Ds.material.opacity=Math.max(Ds.material.opacity,.55*N)}function X0(){let b=Vi*(1-si)*(1-Aa(Oe-S.position.z));if(rd.visible=b>.02,!rd.visible)return;let _=Er.vl.value.set(1.2,-11,je($i,0,16)),C=Math.min(.1,od);Er.of.value.addScaledVector(_,C);let N=Er.of.value;N.set(N.x%34,N.y%20,N.z%34),Er.cp.value.copy(S.position),Er.op.value=.62*b,Er.sd.value=pn===5?Ns:0,Er.c.value.set("#7f8ca0").lerp(Yn.set("#e6eef4"),Sn)}let od=0;function cf(){let b=s("[data-dn]"),_=new Date,C=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),N=Si+C;b.dataset.k!==N&&(b.dataset.k=N,b.innerHTML=(Si==="auto"?hy:Si==="day"?fy:uy)+`<span>${Si==="auto"?"Live "+C:Si==="day"?"Day":"Night"}</span>`,b.title=Si==="auto"?"Light follows the real time of day":Si==="day"?"Always day":"Always night",b.setAttribute("aria-label",Si==="auto"?`Light: live time, ${C}. Switch to day`:Si==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let ad=null,cd=()=>ad||(ad=Kn.reduce((b,_)=>_.off<b.off?_:b,Kn[0]));function ld(b){if(wo=3,I=b===8?F+60:w+(Je>300?120:0),H=b===8?w+(Je>300?120:0):F,b===5&&(pn===5||!Ns)&&(Ns=Ns?-Ns:Ce(ne(Oe),"sea")>.4&&!(h&&!c)?1:-1),b===6&&(Ar=null),b===pn){Object.assign(ir[b],nr[b]);return}ba={p:S.position.clone(),t:Ao.clone(),f:S.fov},ji=e.reduced?1:0,pn=b,b>4&&ji<1&&b!==6&&(ji=1),b===4&&jr()>.5&&(ir[4].yaw=2.86,ir[4].pit=.06),n.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===b))}function q0(){let b=n.clientWidth,_=n.clientHeight,C=e.dpr();!b||!_||b===Sa&&_===wa&&C===Xu||(Sa=b,wa=_,Xu=C,o.setPixelRatio(C),o.setSize(b,_,!1),S.aspect=b/_)}function hd(b){if(Lc)return;tf=requestAnimationFrame(hd);let _=e.fps();if(!_||b-Pc<1e3/_-3)return;let C=Pc?Math.min(.5,(b-Pc)/1e3):0,N=Math.min(.1,C);Pc=b,Ki+=N;let T=i.get();if(!T){i.close();return}t=T,t.key!==kt&&(me(),$r=!0);let Pt=t.km*ht;if($i+=(t.kmh/3.6*(ht/1e3)-$i)*Math.min(1,N*4),$r||Math.abs(Pt-Oe)>400){if($r)for(let $t of[...Qt.values()])Tn($t);Oe=Pt,ni(Oe,99),s(".r3-l").classList.add("x"),$r=!1}else t.halt>=0||t.done?Oe+=(Pt-Oe)*Math.min(1,N*3):(Oe+=$i*N,Oe+=(Pt-Oe)*Math.min(1,N*1.5));ni(Oe,1),q0();for(let $t of Qt.values())$t.g.position.set($t.cx-po(Oe),0,Oe-$t.s0);So+=((t.halt>=0?t.doors:t.done&&En.in&&En.ti>2&&En.ti<60?1:0)-So)*Math.min(1,N*6);for(let $t of Kn){let jt=mo(Oe,$t.off),le=$t.h||8,ge=on(jt+le,0,0),ye=on(jt-le,0,0);if($t.g.position.set((ge.x+ye.x)/2,$i>1?Math.sin(Ki*6+$t.off)*.012:0,(ge.z+ye.z)/2),$t.g.rotation.y=Math.atan2(ye.x-ge.x,ye.z-ge.z),$t.sl)$t.sl[0].position.z=-So*d.DH*.94,$t.sl[1].position.z=So*d.DH*.94;else if($t.d)$t.d.position.z=So*1.24;else if($t.leaf)for(let Ne of $t.leaf)Ne.rotation.y=So*1.45*(Ne.userData.k||1)}In(Oe-Yu),Yu=Oe;for(let $t of Qt.values())for(let jt of $t.T)jt.rotation.z=jt.userData.a+Ki*.2094;if(E0(C),i.metro&&N0(C),c&&(R0(),L0(C),I0(C),D0(),Ln()),pn===4&&(wo+=C,!e.reduced&&!Rr.size&&wo>(jr()>.5?15:3))){let $t=ir[4],jt=jr(),le=Math.min(1,C*1.2)*jt;$t.yaw+=C*.16*xn(3,5,wo)*(1-jt)+(Math.round(($t.yaw-2.86)/6.2832)*6.2832+2.86-$t.yaw)*le,$t.pit+=(.06-$t.pit)*le}{let $t=Kt(Oe+Je/2,0),jt=pn===3&&$t&&Oe-Je/2>$t[0]+10&&Oe+Je/2<$t[1]-70?1:0;jt!==ef&&(ef=jt,ji=1)}let Et=O0(pn);if(ji<1&&ba){ji=Math.min(1,ji+C/1.3);let $t=ji*ji*(3-2*ji);S.position.lerpVectors(ba.p,Et.p,$t),Ao.lerpVectors(ba.t,Et.t,$t),S.fov=Bt(ba.f,Et.f,$t)}else S.position.copy(Et.p),Ao.copy(Et.t),S.fov=Et.f;Dc+=((pn===2?jr()*xn(.25,.9,ir[2].d)*Zu:0)-Dc)*($r||e.reduced?1:Math.min(1,C*3)),S.lookAt(Ao),Dc>1?S.setViewOffset(Sa,wa,0,Dc,Sa,wa):(S.clearViewOffset(),S.updateProjectionMatrix()),U.position.set(S.position.x,0,S.position.z),z.position.copy(U.position),y.position.copy(U.position);let Wt=ne(Oe),X=(Wt[0].sn?1-Wt[2]:0)+(Wt[1].sn?Wt[2]:0);R.visible=X>.4,R.position.copy(S.position).setY(0);let mt=30+Ce(Wt,"far")*1.5;if(y.scale.y=y.scale.y<5?mt:y.scale.y+(mt-y.scale.y)*Math.min(1,N*.4),R.scale.y=y.scale.y,z0(C),od=C,W0(C),G0(C),Q.castShadow&&qu!==pn){qu=pn;let $t=Q.shadow.camera,jt=pn===3?210:75;$t.left=$t.bottom=-jt,$t.right=$t.top=jt,$t.updateProjectionMatrix()}let St=mo(Oe,Je/2),se=on(St+.1,0,Ac),Jt=on(St+60,0,-1);Z.position.copy(se),Z.target.position.copy(Jt),Ds.position.copy(se),Ds.lookAt(S.position),Ds.visible=pn!==1&&S.position.clone().sub(se).dot(Jt.sub(se))>0,Kn[0].g.visible=pn!==1||ji<.85;{let $t=cd();$t!==Kn[0]?$t.g.visible=pn!==8||ji<.85:pn===8&&($t.g.visible=ji<.85)}if(pn===8){let $t=mo(Oe,-Je/2);Z.position.copy(on($t-.2,0,3)),Z.target.position.copy(on($t-60,0,-.5)),Z.intensity*=.45}if((wr!==Kn[0]&&wr!==cd()||pn===5)&&(wr.g.visible=pn!==5),ls.visible=pn===5,pn===5){ls.position.copy(wr.g.position),ls.rotation.y=wr.g.rotation.y,ls.position.x+=Math.sin(ls.rotation.y)*Nc,ls.position.z+=Math.cos(ls.rotation.y)*Nc,ls.children[0].visible=Ns>0,ls.children[1].visible=Ns<0;let $t=Bt(.42,.86,Sn)*(1-.3*si);rf.color.setRGB($t,$t*Bt(.92,.98,Sn),$t*Bt(.78,.94,Sn)),Uc.opacity=.025+.04*Sn*(1-si);let jt=Vi*(1-si);for(let le of ju)le.visible=jt>.02,le.position.y=-(($u=($u+.0016*(1+$i*.04))%1)*Ku);of.opacity=.5*jt}(pn===5||pn===1||pn===8)&&(Ds.visible=!1),X0(),o.render(O,S),b-Wu>120&&(Wu=b,Qu(),i.cam&&i.cam({mode:pn,deep:si,rain:Vi*(1-si),fog:xs,away:pn===6&&Ar!=null?Math.max(0,Math.abs(Oe-Ar)-Je/2):0}))}let Rr=new Map,Ea=0,To=null,Y0=()=>pn===0||pn===3||pn===4,fd=(b,_)=>{let C=ir[pn];wo=0,Y0()?(C.yaw+=b,C.pit=je(C.pit+_,pn===3?.2:pn===4?-.04:.03,1.5)):pn===5?(C.yaw=je(C.yaw-b*.5,-1.1,1.1),C.pit=je(C.pit-_*.4,-.3,.3)):(C.yaw=je(C.yaw-b*.5,-.9,.9),C.pit=je(C.pit-_*.4,-.16,.14))},lf=b=>{let _=ir[pn];wo=0,pn===0?_.d=je(_.d*b,9,90):pn===4?_.d=je(_.d*b,6.5,260):pn===6?_.d=je(_.d*b,.5,2):pn===2?_.d=je(_.d*b,.24,1.8):pn===3&&(_.d=je(_.d*b,c?35:70,Math.max(330,Je*1.1)))};r.addEventListener("pointerdown",b=>{try{r.setPointerCapture(b.pointerId)}catch{}Rr.set(b.pointerId,[b.clientX,b.clientY]),Ea=0,To=Rr.size===1&&b.button===0?[b.clientX,b.clientY,b.timeStamp]:null}),r.addEventListener("pointermove",b=>{let _=Rr.get(b.pointerId);if(!_)return;let C=b.clientX-_[0],N=b.clientY-_[1];if(Rr.set(b.pointerId,[b.clientX,b.clientY]),Rr.size===2){let[T,Pt]=[...Rr.values()],Et=Math.hypot(T[0]-Pt[0],T[1]-Pt[1]);Ea&&lf(Ea/Et),Ea=Et}else fd(C*.006,N*.005)});let ud=b=>{Rr.delete(b.pointerId),Ea=0};r.addEventListener("pointerup",b=>{ud(b),To&&b.timeStamp-To[2]<350&&Math.hypot(b.clientX-To[0],b.clientY-To[1])<8&&ed(!Fc),To=null}),r.addEventListener("pointercancel",ud),r.addEventListener("wheel",b=>{b.preventDefault(),lf(Math.exp(b.deltaY*.001))},{passive:!1}),n.addEventListener("click",b=>{let _=b.target.closest("button");_&&(_.dataset.c!=null?ld(+_.dataset.c):_.hasAttribute("data-tt")?i.timetable():_.hasAttribute("data-i")?(Ta=!Ta,nd(),i.onDetails&&i.onDetails(Ta)):_.hasAttribute("data-x")?i.close():_.hasAttribute("data-wx")?(Tr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Tr],id()):_.hasAttribute("data-dn")&&(Si={auto:"day",day:"night",night:"auto"}[Si],cf()))});function dd(b){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,C={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[b.key];if(Fc&&(b.key==="Escape"||b.key==="Tab"))b.preventDefault(),ed(!1);else if(b.key==="Escape")b.preventDefault(),i.close();else if(/^[1-9]$/.test(b.key))ld(M0[+b.key-1][0]);else if(C&&_===r)b.preventDefault(),fd(...C);else if(_===r&&/^[+=-]$/.test(b.key))lf(b.key==="-"?1.1:.9);else if(b.key==="Tab"){let N=[...n.querySelectorAll("button,canvas")],T=N.indexOf(_);b.preventDefault(),N[(T+(b.shiftKey?N.length-1:1)+N.length)%N.length].focus()}b.stopImmediatePropagation()}addEventListener("keydown",dd,!0),r.addEventListener("webglcontextlost",b=>{b.preventDefault(),Lc||i.close("lost")}),nd(),cf(),me(),id(),Qu(),s("[data-x]").focus({preventScroll:!0});let Z0=setTimeout(()=>{tf=requestAnimationFrame(hd)},60);return{el:n,close(){if(!Lc){Lc=!0,clearTimeout(Z0),cancelAnimationFrame(tf),removeEventListener("keydown",dd,!0);for(let b of[...Qt.values()])Tn(b);for(let b of Ei)b.dispose();for(let b of[U,z,y,R])b.geometry.dispose(),b.material.dispose();for(let b of[Lt,k,E,B,W,nt,gt,Ct,Nt,at,q,V,L])b.dispose();Q.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:Qt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{Xb as open};
