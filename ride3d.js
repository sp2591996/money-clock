/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 4d609d551326. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var kd=0,Bf=1,zd=2;var ao=1,Gd=2,na=3,kr=0,wi=1,Gi=2,co=0,ia=1,zr=2,kf=3,zf=4,Vd=5;var lo=100,Hd=101,Wd=102,Xd=103,qd=104,Yd=200,Zd=201,Jd=202,$d=203,Gf=204,Vf=205,jd=206,Kd=207,Qd=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,hl=0,fl=1,ul=2,Vo=3,dl=4,pl=5,ml=6,gl=7,Gl=0,op=1,ap=2,Ws=0,Hf=1,Wf=2,Xf=3,qf=4,Yf=5,Zf=6,Jf=7;var $f=300,ho=301,sa=302,ra=303,Vl=304,Ho=1e3,Os=1001,xl=1002,xi=1003,cp=1004;var cc=1005;var Oi=1006,Hl=1007;var ur=1008;var Vi=1009,jf=1010,Kf=1011,oa=1012,Wl=1013,ws=1014,ms=1015,As=1016,Xl=1017,ql=1018,fo=1020,Qf=35902,tu=35899,eu=1021,nu=1022,Ts=1023,lr=1026,dr=1027,Yl=1028,Zl=1029,Gr=1030,Jl=1031;var $l=1033,lc=33776,hc=33777,fc=33778,uc=33779,jl=35840,Kl=35841,Ql=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37488,rh=37489,dc=37490,oh=37491,ah=37808,ch=37809,lh=37810,hh=37811,fh=37812,uh=37813,dh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,yh=37820,vh=37821,Mh=36492,bh=36494,Sh=36495,wh=36283,Ah=36284,pc=36285,Th=36286;var Ba=2300,_l=2301,cl=2302,Cf=2303,If=2400,Pf=2401,Lf=2402;var lp=3200;var mc=0,hp=1,pr="",Si="srgb",ka="srgb-linear",za="linear",Cn="srgb";var ll=7680;var fp=519,up=512,dp=513,pp=514,iu=515,mp=516,gp=517,su=518,ru=519,xp=35044;var ou="300 es",ps=2e3,Wo=2001;function H0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function W0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=Ga("canvas");return i.style.display="block",i}var cd={},Xo=null;function au(...i){let t="THREE."+i.shift();Xo?Xo("log",t,...i):console.log(t,...i)}function yp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=yp(i);let t="THREE."+i.shift();if(Xo)Xo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function sn(...i){i=yp(i);let t="THREE."+i.shift();if(Xo)Xo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oa(...i){let t=i.join(" ");t in cd||(cd[t]=!0,$e(...i))}function vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mp={[hl]:hl,[ul]:ml,[dl]:dl,[Vo]:pl,[fl]:fl,[ml]:ul,[gl]:gl,[pl]:Vo},Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var of=Math.PI/180,Va=180/Math.PI;function gc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[n&255]+Ti[n>>8&255]+Ti[n>>16&255]+Ti[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function X0(i,t){return(i%t+t)%t}function af(i,t,e){return(1-e)*i+e*t}function bp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function q0(i,t){if(t.constructor===Float32Array)return i;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Y0(i,t){if(t.constructor===Float32Array)return i;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var du=class du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=bn(this.x,t.x,e.x),this.y=bn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=bn(this.x,t,e),this.y=bn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var Mn=du,ks=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,c){let l=n[s+0],a=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==f||a!==u||h!==p){let m=l*f+a*u+h*p+d*x;m<0&&(f=-f,u=-u,p=-p,x=-x,m=-m);let g=1-c;if(m<.9995){let S=Math.acos(m),O=Math.sin(S);g=Math.sin(g*S)/O,c=Math.sin(c*S)/O,l=l*g+f*c,a=a*g+u*c,h=h*g+p*c,d=d*g+x*c}else{l=l*g+f*c,a=a*g+u*c,h=h*g+p*c,d=d*g+x*c;let S=1/Math.sqrt(l*l+a*a+h*h+d*d);l*=S,a*=S,h*=S,d*=S}}t[e]=l,t[e+1]=a,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let c=n[s],l=n[s+1],a=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=c*p+h*d+l*u-a*f,t[e+1]=l*p+h*f+a*d-c*u,t[e+2]=a*p+h*u+c*f-l*d,t[e+3]=h*p-c*d-l*f-a*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,l=Math.sin,a=c(n/2),h=c(s/2),d=c(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+a*u*p,this._y=a*u*d-f*h*p,this._z=a*h*p+f*u*d,this._w=a*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+a*u*p,this._y=a*u*d-f*h*p,this._z=a*h*p-f*u*d,this._w=a*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-a*u*p,this._y=a*u*d+f*h*p,this._z=a*h*p+f*u*d,this._w=a*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-a*u*p,this._y=a*u*d+f*h*p,this._z=a*h*p-f*u*d,this._w=a*h*d+f*u*p;break;case"YZX":this._x=f*h*d+a*u*p,this._y=a*u*d+f*h*p,this._z=a*h*p-f*u*d,this._w=a*h*d-f*u*p;break;case"XZY":this._x=f*h*d-a*u*p,this._y=a*u*d-f*h*p,this._z=a*h*p+f*u*d,this._w=a*h*d+f*u*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],c=e[5],l=e[9],a=e[2],h=e[6],d=e[10],f=n+c+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-a)*u,this._z=(o-s)*u}else if(n>c&&n>d){let u=2*Math.sqrt(1+n-c-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+a)/u}else if(c>d){let u=2*Math.sqrt(1+c-n-d);this._w=(r-a)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-c);this._w=(o-s)/u,this._x=(r+a)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=e._x,l=e._y,a=e._z,h=e._w;return this._x=n*h+o*c+s*a-r*l,this._y=s*h+o*l+r*c-n*a,this._z=r*h+o*a+n*l-s*c,this._w=o*h-n*c-s*l-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let l=1-e;if(c<.9995){let a=Math.acos(c),h=Math.sin(a);l=Math.sin(l*a)/h,e=Math.sin(e*a)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,c=t.z,l=t.w,a=2*(o*s-c*n),h=2*(c*e-r*s),d=2*(r*n-o*e);return this.x=e+l*a+o*d-c*h,this.y=n+l*h+c*a-r*d,this.z=s+l*d+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=bn(this.x,t.x,e.x),this.y=bn(this.y,t.y,e.y),this.z=bn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=bn(this.x,t,e),this.y=bn(this.y,t,e),this.z=bn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,c=e.y,l=e.z;return this.x=s*l-r*c,this.y=r*o-n*l,this.z=n*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cf.copy(this).projectOnVector(t),this.sub(cf)}reflect(t){return this.sub(cf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var Bt=pu,cf=new Bt,ld=new ks,mu=class mu{constructor(t,e,n,s,r,o,c,l,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,l,a)}set(t,e,n,s,r,o,c,l,a){let h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[3],l=n[6],a=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],S=s[1],O=s[4],I=s[7],G=s[2],D=s[5],b=s[8];return r[0]=o*x+c*S+l*G,r[3]=o*m+c*O+l*D,r[6]=o*g+c*I+l*b,r[1]=a*x+h*S+d*G,r[4]=a*m+h*O+d*D,r[7]=a*g+h*I+d*b,r[2]=f*x+u*S+p*G,r[5]=f*m+u*O+p*D,r[8]=f*g+u*I+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],a=t[7],h=t[8];return e*o*h-e*c*a-n*r*h+n*c*l+s*r*a-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],a=t[7],h=t[8],d=h*o-c*a,f=c*l-h*r,u=a*r-o*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*a-h*n)*x,t[2]=(c*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-c*e)*x,t[6]=u*x,t[7]=(n*l-a*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,c){let l=Math.cos(r),a=Math.sin(r);return this.set(n*l,n*a,-n*(l*o+a*c)+o+t,-s*a,s*l,-s*(-a*o+l*c)+c+e,0,0,1),this}scale(t,e){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(t,e)),this}rotate(t){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-t)),this}translate(t,e){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var on=mu,lf=new on,hd=new on().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new on().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pr?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:t,whitePoint:n,transfer:za,toXYZ:hd,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:t,whitePoint:n,transfer:Cn,toXYZ:hd,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),i}var vn=Z0();function cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Eo,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Eo===void 0&&(Eo=Ga("canvas")),Eo.width=t.width,Eo.height=t.height;let s=Eo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Eo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cr(e[n]/255)*255):e[n]=cr(e[n]);return{data:e,width:t.width,height:t.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,qo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=gc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(hf(s[o].image)):r.push(hf(s[o]))}else r=hf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var $0=0,ff=new Bt,Bi=class i extends Bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Os,s=Os,r=Oi,o=ur,c=Ts,l=Vi,a=i.DEFAULT_ANISOTROPY,h=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=gc(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Mn(0,0),this.repeat=new Mn(1,1),this.center=new Mn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new on,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ff).x}get height(){return this.source.getSize(ff).y}get depth(){return this.source.getSize(ff).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bi.DEFAULT_IMAGE=null;Bi.DEFAULT_MAPPING=$f;Bi.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,a=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(a+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(a+1)/2,I=(u+1)/2,G=(g+1)/2,D=(h+f)/4,b=(d+x)/4,C=(p+m)/4;return O>I&&O>G?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=D/n,r=b/n):I>G?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=D/s,r=C/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=b/r,s=C/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(d-x)/S,this.z=(f-h)/S,this.w=Math.acos((a+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=bn(this.x,t.x,e.x),this.y=bn(this.y,t.y,e.y),this.z=bn(this.z,t.z,e.z),this.w=bn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=bn(this.x,t,e),this.y=bn(this.y,t,e),this.z=bn(this.z,t,e),this.w=bn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var Xn=gu,vl=class extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xn(0,0,t,e),this.scissorTest=!1,this.viewport=new Xn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},es=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends Bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,n,s,r,o,c,l,a,h,d,f,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,l,a,h,d,f,u,p,x,m)}set(t,e,n,s,r,o,c,l,a,h,d,f,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=c,g[13]=l,g[2]=a,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ro.setFromMatrixColumn(t,0).length(),r=1/Ro.setFromMatrixColumn(t,1).length(),o=1/Ro.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(s),a=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=c*h,x=c*d;e[0]=l*h,e[4]=-l*d,e[8]=a,e[1]=u+p*a,e[5]=f-x*a,e[9]=-c*l,e[2]=x-f*a,e[6]=p+u*a,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=a*h,x=a*d;e[0]=f+x*c,e[4]=p*c-u,e[8]=o*a,e[1]=o*d,e[5]=o*h,e[9]=-c,e[2]=u*c-p,e[6]=x+f*c,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=a*h,x=a*d;e[0]=f-x*c,e[4]=-o*d,e[8]=p+u*c,e[1]=u+p*c,e[5]=o*h,e[9]=x-f*c,e[2]=-o*a,e[6]=c,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=c*h,x=c*d;e[0]=l*h,e[4]=p*a-u,e[8]=f*a+x,e[1]=l*d,e[5]=x*a+f,e[9]=u*a-p,e[2]=-a,e[6]=c*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*a,p=c*l,x=c*a;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-c*h,e[2]=-a*h,e[6]=u*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*a,p=c*l,x=c*a;e[0]=l*h,e[4]=-d,e[8]=a*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=c*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,K0)}lookAt(t,e,n){let s=this.elements;return Qi.subVectors(t,e),Qi.lengthSq()===0&&(Qi.z=1),Qi.normalize(),Cr.crossVectors(n,Qi),Cr.lengthSq()===0&&(Math.abs(n.z)===1?Qi.x+=1e-4:Qi.z+=1e-4,Qi.normalize(),Cr.crossVectors(n,Qi)),Cr.normalize(),Oc.crossVectors(Qi,Cr),s[0]=Cr.x,s[4]=Oc.x,s[8]=Qi.x,s[1]=Cr.y,s[5]=Oc.y,s[9]=Qi.y,s[2]=Cr.z,s[6]=Oc.z,s[10]=Qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[4],l=n[8],a=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],S=n[3],O=n[7],I=n[11],G=n[15],D=s[0],b=s[4],C=s[8],tt=s[12],j=s[1],W=s[5],V=s[9],X=s[13],y=s[2],P=s[6],J=s[10],N=s[14],k=s[3],T=s[7],F=s[11],z=s[15];return r[0]=o*D+c*j+l*y+a*k,r[4]=o*b+c*W+l*P+a*T,r[8]=o*C+c*V+l*J+a*F,r[12]=o*tt+c*X+l*N+a*z,r[1]=h*D+d*j+f*y+u*k,r[5]=h*b+d*W+f*P+u*T,r[9]=h*C+d*V+f*J+u*F,r[13]=h*tt+d*X+f*N+u*z,r[2]=p*D+x*j+m*y+g*k,r[6]=p*b+x*W+m*P+g*T,r[10]=p*C+x*V+m*J+g*F,r[14]=p*tt+x*X+m*N+g*z,r[3]=S*D+O*j+I*y+G*k,r[7]=S*b+O*W+I*P+G*T,r[11]=S*C+O*V+I*J+G*F,r[15]=S*tt+O*X+I*N+G*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],c=t[5],l=t[9],a=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],S=l*u-a*f,O=c*u-a*d,I=c*f-l*d,G=o*u-a*h,D=o*f-l*h,b=o*d-c*h;return e*(x*S-m*O+g*I)-n*(p*S-m*G+g*D)+s*(p*O-x*G+g*b)-r*(p*I-x*D+m*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],a=t[6],h=t[10];return e*(o*h-c*a)-n*(r*h-c*l)+s*(r*a-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],a=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],S=e*c-n*o,O=e*l-s*o,I=e*a-r*o,G=n*l-s*c,D=n*a-r*c,b=s*a-r*l,C=h*x-d*p,tt=h*m-f*p,j=h*g-u*p,W=d*m-f*x,V=d*g-u*x,X=f*g-u*m,y=S*X-O*V+I*W+G*j-D*tt+b*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/y;return t[0]=(c*X-l*V+a*W)*P,t[1]=(s*V-n*X-r*W)*P,t[2]=(x*b-m*D+g*G)*P,t[3]=(f*D-d*b-u*G)*P,t[4]=(l*j-o*X-a*tt)*P,t[5]=(e*X-s*j+r*tt)*P,t[6]=(m*I-p*b-g*O)*P,t[7]=(h*b-f*I+u*O)*P,t[8]=(o*V-c*j+a*C)*P,t[9]=(n*j-e*V-r*C)*P,t[10]=(p*D-x*I+g*S)*P,t[11]=(d*I-h*D-u*S)*P,t[12]=(c*tt-o*W-l*C)*P,t[13]=(e*W-n*tt+s*C)*P,t[14]=(x*O-p*G-m*S)*P,t[15]=(h*G-d*O+f*S)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,c=t.y,l=t.z,a=r*o,h=r*c;return this.set(a*o+n,a*c-s*l,a*l+s*c,0,a*c+s*l,h*c+n,h*l-s*o,0,a*l-s*c,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,c=e._z,l=e._w,a=r+r,h=o+o,d=c+c,f=r*a,u=r*h,p=r*d,x=o*h,m=o*d,g=c*d,S=l*a,O=l*h,I=l*d,G=n.x,D=n.y,b=n.z;return s[0]=(1-(x+g))*G,s[1]=(u+I)*G,s[2]=(p-O)*G,s[3]=0,s[4]=(u-I)*D,s[5]=(1-(f+g))*D,s[6]=(m+S)*D,s[7]=0,s[8]=(p+O)*b,s[9]=(m-S)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ro.set(s[0],s[1],s[2]).length(),c=Ro.set(s[4],s[5],s[6]).length(),l=Ro.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_s.copy(this);let a=1/o,h=1/c,d=1/l;return _s.elements[0]*=a,_s.elements[1]*=a,_s.elements[2]*=a,_s.elements[4]*=h,_s.elements[5]*=h,_s.elements[6]*=h,_s.elements[8]*=d,_s.elements[9]*=d,_s.elements[10]*=d,e.setFromRotationMatrix(_s),n.x=o,n.y=c,n.z=l,this}makePerspective(t,e,n,s,r,o,c=ps,l=!1){let a=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(c===ps)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(c===Wo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return a[0]=h,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=d,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=x,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,o,c=ps,l=!1){let a=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(c===ps)p=-2/(o-r),x=-(o+r)/(o-r);else if(c===Wo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return a[0]=h,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=d,a[9]=0,a[13]=u,a[2]=0,a[6]=0,a[10]=p,a[14]=x,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zl.prototype.isMatrix4=!0;var Sn=zl,Ro=new Bt,_s=new Sn,j0=new Bt(0,0,0),K0=new Bt(1,1,1),Cr=new Bt,Oc=new Bt,Qi=new Bt,ud=new Sn,dd=new ks,zs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],l=s[1],a=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,u),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,u));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dd.setFromEuler(this),this.setFromQuaternion(dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q0=0,pd=new Bt,Co=new ks,ir=new Sn,Bc=new Bt,Ia=new Bt,tm=new Bt,em=new ks,md=new Bt(1,0,0),gd=new Bt(0,1,0),xd=new Bt(0,0,1),_d={type:"added"},nm={type:"removed"},Io={type:"childadded",child:null},uf={type:"childremoved",child:null},ai=class i extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=gc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Bt,e=new zs,n=new ks,s=new Bt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Sn},normalMatrix:{value:new on}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.multiply(Co),this}rotateOnWorldAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.premultiply(Co),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(gd,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(gd,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bc.copy(t):Bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(Ia,Bc,this.up):ir.lookAt(Bc,Ia,this.up),this.quaternion.setFromRotationMatrix(ir),s&&(ir.extractRotation(s.matrixWorld),Co.setFromRotationMatrix(ir),this.quaternion.premultiply(Co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(sn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_d),Io.child=t,this.dispatchEvent(Io),Io.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),uf.child=t,this.dispatchEvent(uf),uf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ir.multiply(t.parent.matrixWorld)),t.applyMatrix4(ir),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_d),Io.child=t,this.dispatchEvent(Io),Io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let a=0,h=l.length;a<h;a++){let d=l[a];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,a=this.material.length;l<a;l++)c.push(r(t.materials,this.material[l]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(t.animations,l))}}if(e){let c=o(t.geometries),l=o(t.materials),a=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(c){let l=[];for(let a in c){let h=c[a];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ai.DEFAULT_UP=new Bt(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Bt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Bt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Bt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Bt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,c=this._targetRay,l=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(a,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;a.inputState.pinching&&f>u+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=u-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(im)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},kc={h:0,s:0,l:0};function df(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=vn.workingColorSpace){if(t=X0(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=df(o,r,t+1/3),this.g=df(o,r,t),this.b=df(o,r,t-1/3)}return vn.colorSpaceToWorking(this,s),this}setStyle(t,e=Si){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Si){let n=Sp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Si){return vn.workingToColorSpace(Ei.copy(this),t),Math.round(bn(Ei.r*255,0,255))*65536+Math.round(bn(Ei.g*255,0,255))*256+Math.round(bn(Ei.b*255,0,255))}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vn.workingColorSpace){vn.workingToColorSpace(Ei.copy(this),e);let n=Ei.r,s=Ei.g,r=Ei.b,o=Math.max(n,s,r),c=Math.min(n,s,r),l,a,h=(c+o)/2;if(c===o)l=0,a=0;else{let d=o-c;switch(a=h<=.5?d/(o+c):d/(2-o-c),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=a,t.l=h,t}getRGB(t,e=vn.workingColorSpace){return vn.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=Si){vn.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,n=Ei.g,s=Ei.b;return t!==Si?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ir),this.setHSL(Ir.h+t,Ir.s+e,Ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ir),t.getHSL(kc);let n=af(Ir.h,kc.h,e),s=af(Ir.s,kc.s,e),r=af(Ir.l,kc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new qe;qe.NAMES=Sp;var Xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qa=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zs,this.environmentIntensity=1,this.environmentRotation=new zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ys=new Bt,sr=new Bt,pf=new Bt,rr=new Bt,Po=new Bt,Lo=new Bt,yd=new Bt,mf=new Bt,gf=new Bt,xf=new Bt,_f=new Xn,yf=new Xn,vf=new Xn,Nr=class i{constructor(t=new Bt,e=new Bt,n=new Bt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ys.subVectors(t,e),s.cross(ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ys.subVectors(s,e),sr.subVectors(n,e),pf.subVectors(t,e);let o=ys.dot(ys),c=ys.dot(sr),l=ys.dot(pf),a=sr.dot(sr),h=sr.dot(pf),d=o*a-c*c;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(a*l-c*h)*f,p=(o*h-c*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(t,e,n,s,r,o,c,l){return this.getBarycoord(t,e,n,s,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(c,rr.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _f.setScalar(0),yf.setScalar(0),vf.setScalar(0),_f.fromBufferAttribute(t,e),yf.fromBufferAttribute(t,n),vf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_f,r.x),o.addScaledVector(yf,r.y),o.addScaledVector(vf,r.z),o}static isFrontFacing(t,e,n,s){return ys.subVectors(n,e),sr.subVectors(t,e),ys.cross(sr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ys.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),ys.cross(sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,c;Po.subVectors(s,n),Lo.subVectors(r,n),mf.subVectors(t,n);let l=Po.dot(mf),a=Lo.dot(mf);if(l<=0&&a<=0)return e.copy(n);gf.subVectors(t,s);let h=Po.dot(gf),d=Lo.dot(gf);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*a;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Po,o);xf.subVectors(t,r);let u=Po.dot(xf),p=Lo.dot(xf);if(p>=0&&u<=p)return e.copy(r);let x=u*a-l*p;if(x<=0&&a>=0&&p<=0)return c=a/(a-p),e.copy(n).addScaledVector(Lo,c);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return yd.subVectors(r,s),c=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(yd,c);let g=1/(m+x+f);return o=x*g,c=f*g,e.copy(n).addScaledVector(Po,o).addScaledVector(Lo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gs=class{constructor(t=new Bt(1/0,1/0,1/0),e=new Bt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,vs):vs.fromBufferAttribute(r,o),vs.applyMatrix4(t.matrixWorld),this.expandByPoint(vs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zc.copy(n.boundingBox)),zc.applyMatrix4(t.matrixWorld),this.union(zc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vs),vs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pa),Gc.subVectors(this.max,Pa),Do.subVectors(t.a,Pa),No.subVectors(t.b,Pa),Uo.subVectors(t.c,Pa),Pr.subVectors(No,Do),Lr.subVectors(Uo,No),no.subVectors(Do,Uo);let e=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-no.z,no.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,no.z,0,-no.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-no.y,no.x,0];return!Mf(e,Do,No,Uo,Gc)||(e=[1,0,0,0,1,0,0,0,1],!Mf(e,Do,No,Uo,Gc))?!1:(Vc.crossVectors(Pr,Lr),e=[Vc.x,Vc.y,Vc.z],Mf(e,Do,No,Uo,Gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(or),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},or=[new Bt,new Bt,new Bt,new Bt,new Bt,new Bt,new Bt,new Bt],vs=new Bt,zc=new Gs,Do=new Bt,No=new Bt,Uo=new Bt,Pr=new Bt,Lr=new Bt,no=new Bt,Pa=new Bt,Gc=new Bt,Vc=new Bt,io=new Bt;function Mf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){io.fromArray(i,r);let c=s.x*Math.abs(io.x)+s.y*Math.abs(io.y)+s.z*Math.abs(io.z),l=t.dot(io),a=e.dot(io),h=n.dot(io);if(Math.max(-Math.max(l,a,h),Math.min(l,a,h))>c)return!1}return!0}var ri=new Bt,Hc=new Mn,sm=0,bs=class extends Bs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xp,this.updateRanges=[],this.gpuType=ms,this.version=0,this._normalizationScale=t!==void 0?cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hc.fromBufferAttribute(this,e),Hc.applyMatrix3(t),this.setXY(e,Hc.x,Hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):q0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Y0(t,this.array)}};var Ya=class extends bs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Za=class extends bs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends bs{constructor(t,e,n){super(new Float32Array(t),e,n)}},rm=new Gs,La=new Bt,bf=new Bt,Vs=class{constructor(t=new Bt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(bf)),this.expandByPoint(La.copy(t.center).sub(bf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},om=0,ds=new Sn,Sf=new ai,Fo=new Bt,ts=new Gs,Da=new Gs,gi=new Bt,qn=class i extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=gc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H0(t)?Za:Ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new on().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ds.makeRotationFromQuaternion(t),this.applyMatrix4(ds),this}rotateX(t){return ds.makeRotationX(t),this.applyMatrix4(ds),this}rotateY(t){return ds.makeRotationY(t),this.applyMatrix4(ds),this}rotateZ(t){return ds.makeRotationZ(t),this.applyMatrix4(ds),this}translate(t,e,n){return ds.makeTranslation(t,e,n),this.applyMatrix4(ds),this}scale(t,e,n){return ds.makeScale(t,e,n),this.applyMatrix4(ds),this}lookAt(t){return Sf.lookAt(t),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Bt(-1/0,-1/0,-1/0),new Bt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(gi.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(gi),gi.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(gi)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Bt,1/0);return}if(t){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];Da.setFromBufferAttribute(c),this.morphTargetsRelative?(gi.addVectors(ts.min,Da.min),ts.expandByPoint(gi),gi.addVectors(ts.max,Da.max),ts.expandByPoint(gi)):(ts.expandByPoint(Da.min),ts.expandByPoint(Da.max))}ts.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],l=this.morphTargetsRelative;for(let a=0,h=c.count;a<h;a++)gi.fromBufferAttribute(c,a),l&&(Fo.fromBufferAttribute(t,a),gi.add(Fo)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],a=new Uint8Array(n.count);for(let tt=0;tt<n.count;tt++)c[tt]=new Bt,l[tt]=new Bt;let h=new Bt,d=new Bt,f=new Bt,u=new Mn,p=new Mn,x=new Mn,m=new Bt,g=new Bt;function S(tt,j,W){a[tt]=a[j]=a[W]=1,h.fromBufferAttribute(n,tt),d.fromBufferAttribute(n,j),f.fromBufferAttribute(n,W),u.fromBufferAttribute(r,tt),p.fromBufferAttribute(r,j),x.fromBufferAttribute(r,W),d.sub(h),f.sub(h),p.sub(u),x.sub(u);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(V),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(V),c[tt].add(m),c[j].add(m),c[W].add(m),l[tt].add(g),l[j].add(g),l[W].add(g))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let tt=0,j=O.length;tt<j;++tt){let W=O[tt],V=W.start,X=W.count;for(let y=V,P=V+X;y<P;y+=3)S(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let I=new Bt,G=new Bt,D=new Bt,b=new Bt;function C(tt){D.fromBufferAttribute(s,tt),b.copy(D);let j=c[tt];I.copy(j),I.sub(D.multiplyScalar(D.dot(j))).normalize(),G.crossVectors(b,j);let V=G.dot(l[tt])<0?-1:1;o.setXYZW(tt,I.x,I.y,I.z,V)}for(let tt=0,j=n.count;tt<j;++tt)a[tt]&&C(tt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new Bt,r=new Bt,o=new Bt,c=new Bt,l=new Bt,a=new Bt,h=new Bt,d=new Bt;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),c.add(h),l.add(h),a.add(h),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(c,l){let a=c.array,h=c.itemSize,d=c.normalized,f=new a.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){c.isInterleavedBufferAttribute?u=l[x]*c.data.stride+c.offset:u=l[x]*h;for(let g=0;g<h;g++)f[p++]=a[u++]}return new bs(f,h,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],a=t(l,n);e.setAttribute(c,a)}let r=this.morphAttributes;for(let c in r){let l=[],a=r[c];for(let h=0,d=a.length;h<d;h++){let f=a[h],u=t(f,n);l.push(u)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let a=o[c];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(t[a]=l[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let a=n[l];t.data.attributes[l]=a.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],h=[];for(let d=0,f=a.length;d<f;d++){let u=a[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],d=r[a];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let d=o[a];this.addGroup(d.start,d.count,d.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wf=new Bt,am=new Bt,cm=new on,Ms=class{constructor(t=new Bt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wf.subVectors(n,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(wf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lm=0,Ss=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=gc(),this.name="",this.type="Material",this.blending=ia,this.side=kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gf,this.blendDst=Vf,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let l=r[c];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ms().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ar=new Bt,Af=new Bt,Wc=new Bt,Xc=new Bt,Zo=class{constructor(t=new Bt,e=new Bt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ar.copy(this.origin).addScaledVector(this.direction,e),ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Af.copy(t).add(e).multiplyScalar(.5),Wc.copy(e).sub(t).normalize(),Xc.copy(this.origin).sub(Af);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wc),c=Xc.dot(this.direction),l=-Xc.dot(Wc),a=Xc.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-c,f=o*c-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*c)+f*(o*d+f+2*l)+a}else f=r,d=Math.max(0,-(o*f+c)),u=-d*d+f*(f+2*l)+a;else f=-r,d=Math.max(0,-(o*f+c)),u=-d*d+f*(f+2*l)+a;else f<=-p?(d=Math.max(0,-(-o*r+c)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+a):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+a):(d=Math.max(0,-(o*r+c)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+a);else f=o>0?-r:r,d=Math.max(0,-(o*f+c)),u=-d*d+f*(f+2*l)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Af).addScaledVector(Wc,f),u}intersectSphere(t,e){if(t.radius<0)return null;ar.subVectors(t.center,this.origin);let n=ar.dot(this.direction),s=ar.dot(ar)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,l=n+o;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,c,l,a=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return a>=0?(n=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(n=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(c=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(c=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ar)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,c=this.direction,l=c.x,a=c.y,h=c.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,S=n.y-o.y,O=n.z-o.z,I=Math.abs(l),G=Math.abs(a),D=Math.abs(h),b,C,tt,j,W,V,X,y,P,J,N,k;if(I>=G&&I>=D?(tt=l,V=d,P=p,k=g,l>=0?(b=a,C=h,j=f,W=u,X=x,y=m,J=S,N=O):(b=h,C=a,j=u,W=f,X=m,y=x,J=O,N=S)):G>=D?(tt=a,V=f,P=x,k=S,a>=0?(b=h,C=l,j=u,W=d,X=m,y=p,J=O,N=g):(b=l,C=h,j=d,W=u,X=p,y=m,J=g,N=O)):(tt=h,V=u,P=m,k=O,h>=0?(b=l,C=a,j=d,W=f,X=p,y=x,J=g,N=S):(b=a,C=l,j=f,W=d,X=x,y=p,J=S,N=g)),tt===0)return null;let T=b/tt,F=C/tt,z=1/tt,it=j-T*V,At=W-F*V,st=X-T*P,Ct=y-F*P,Et=J-T*k,Nt=N-F*k,Ht=Et*Ct-Nt*st,at=it*Nt-At*Et,kt=st*At-Ct*it;if(s){if(Ht<0||at<0||kt<0)return null}else if((Ht<0||at<0||kt<0)&&(Ht>0||at>0||kt>0))return null;let q=Ht+at+kt;if(q===0)return null;let H=z*(Ht*V+at*P+kt*k);return(q>0?H<0:H>0)?null:this.at(H/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vd=new Sn,so=new Zo,qc=new Vs,Md=new Bt,Yc=new Bt,Zc=new Bt,Jc=new Bt,Tf=new Bt,$c=new Bt,bd=new Bt,jc=new Bt,gn=class extends ai{constructor(t=new qn,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){$c.set(0,0,0);for(let l=0,a=r.length;l<a;l++){let h=c[l],d=r[l];h!==0&&(Tf.fromBufferAttribute(d,t),o?$c.addScaledVector(Tf,h):$c.addScaledVector(Tf.sub(e),h))}e.add($c)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),so.copy(t.ray).recast(t.near),!(qc.containsPoint(so.origin)===!1&&(so.intersectSphere(qc,Md)===null||so.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(vd.copy(r).invert(),so.copy(t.ray).applyMatrix4(vd),!(n.boundingBox!==null&&so.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(c!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],S=Math.max(m.start,u.start),O=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let I=S,G=O;I<G;I+=3){let D=c.getX(I),b=c.getX(I+1),C=c.getX(I+2);s=Kc(this,g,t,n,a,h,d,D,b,C),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let S=c.getX(m),O=c.getX(m+1),I=c.getX(m+2);s=Kc(this,o,t,n,a,h,d,S,O,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],S=Math.max(m.start,u.start),O=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let I=S,G=O;I<G;I+=3){let D=I,b=I+1,C=I+2;s=Kc(this,g,t,n,a,h,d,D,b,C),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let S=m,O=m+1,I=m+2;s=Kc(this,o,t,n,a,h,d,S,O,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hm(i,t,e,n,s,r,o,c){let l;if(t.side===wi?l=n.intersectTriangle(o,r,s,!0,c):l=n.intersectTriangle(s,r,o,t.side===kr,c),l===null)return null;jc.copy(c),jc.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(jc);return a<e.near||a>e.far?null:{distance:a,point:jc.clone(),object:i}}function Kc(i,t,e,n,s,r,o,c,l,a){i.getVertexPosition(c,Yc),i.getVertexPosition(l,Zc),i.getVertexPosition(a,Jc);let h=hm(i,t,e,n,Yc,Zc,Jc,bd);if(h){let d=new Bt;Nr.getBarycoord(bd,Yc,Zc,Jc,d),s&&(h.uv=Nr.getInterpolatedAttribute(s,c,l,a,d,new Mn)),r&&(h.uv1=Nr.getInterpolatedAttribute(r,c,l,a,d,new Mn)),o&&(h.normal=Nr.getInterpolatedAttribute(o,c,l,a,d,new Bt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:c,b:l,c:a,normal:new Bt,materialIndex:0};Nr.getNormal(Yc,Zc,Jc,f.normal),h.face=f,h.barycoord=d}return h}var Ja=class extends Bi{constructor(t=null,e=1,n=1,s,r,o,c,l,a=xi,h=xi,d,f){super(null,o,c,l,a,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $a=class extends bs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oo=new Sn,Sd=new Sn,Qc=[],wd=new Gs,fm=new Sn,Na=new gn,Ua=new Vs,Hs=class extends gn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $a(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),wd.copy(t.boundingBox).applyMatrix4(Oo),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),Ua.copy(t.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oo),Sd.multiplyMatrices(n,Oo),Na.matrixWorld=Sd,Na.raycast(t,Qc);for(let o=0,c=Qc.length;o<c;o++){let l=Qc[o];l.instanceId=r,l.object=this,e.push(l)}Qc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(s*this.count),s,this.count,Yl,ms));let r=this.morphTexture.source.data.data,o=0;for(let a=0;a<n.length;a++)o+=n[a];let c=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=c,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ro=new Vs,um=new Mn(.5,.5),tl=new Bt,Ur=class{constructor(t=new Ms,e=new Ms,n=new Ms,s=new Ms,r=new Ms,o=new Ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ps,n=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],l=r[2],a=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],S=r[12],O=r[13],I=r[14],G=r[15];if(s[0].setComponents(a-o,u-h,g-p,G-S).normalize(),s[1].setComponents(a+o,u+h,g+p,G+S).normalize(),s[2].setComponents(a+c,u+d,g+x,G+O).normalize(),s[3].setComponents(a-c,u-d,g-x,G-O).normalize(),n)s[4].setComponents(l,f,m,I).normalize(),s[5].setComponents(a-l,u-f,g-m,G-I).normalize();else if(s[4].setComponents(a-l,u-f,g-m,G-I).normalize(),e===ps)s[5].setComponents(a+l,u+f,g+m,G+I).normalize();else if(e===Wo)s[5].setComponents(l,f,m,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(t){ro.center.set(0,0,0);let e=um.distanceTo(t.center);return ro.radius=.7071067811865476+e,ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new Sn,bl=class i{constructor(){this.coordinateSystem=ps,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ur),n[s].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ur),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jo=class extends Ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new Bt,wl=new Bt,Td=new Sn,Fa=new Zo,el=new Vs,Ef=new Bt,Ed=new Bt,Al=class extends ai{constructor(t=new qn,e=new Jo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sl.fromBufferAttribute(e,s-1),wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(wl);t.setAttribute("lineDistance",new ln(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Td.copy(s).invert(),Fa.copy(t.ray).applyMatrix4(Td);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,a=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=a){let g=h.getX(x),S=h.getX(x+1),O=nl(this,t,Fa,l,g,S,x);O&&e.push(O)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=nl(this,t,Fa,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=a){let g=nl(this,t,Fa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=nl(this,t,Fa,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function nl(i,t,e,n,s,r,o){let c=i.geometry.attributes.position;if(Sl.fromBufferAttribute(c,s),wl.fromBufferAttribute(c,r),e.distanceSqToSegment(Sl,wl,Ef,Ed)>n)return;Ef.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(Ef);if(!(a<t.near||a>t.far))return{distance:a,point:Ed.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Rd=new Bt,Cd=new Bt,$o=class extends Al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Rd.fromBufferAttribute(e,s),Cd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Cd);t.setAttribute("lineDistance",new ln(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends Ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Id=new Sn,Df=new Zo,il=new Vs,sl=new Bt,jo=class extends ai{constructor(t=new qn,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;Id.copy(s).invert(),Df.copy(t.ray).applyMatrix4(Id);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,a=n.index,d=n.attributes.position;if(a!==null){let f=Math.max(0,o.start),u=Math.min(a.count,o.start+o.count);for(let p=f,x=u;p<x;p++){let m=a.getX(p);sl.fromBufferAttribute(d,m),Pd(sl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,x=u;p<x;p++)sl.fromBufferAttribute(d,p),Pd(sl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Pd(i,t,e,n,s,r,o){let c=Df.distanceSqToPoint(i);if(c<e){let l=new Bt;Df.closestPointToPoint(i,l),l.applyMatrix4(n);let a=s.ray.origin.distanceTo(l);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ja=class extends Bi{constructor(t=[],e=ho,n,s,r,o,c,l,a,h){super(t,e,n,s,r,o,c,l,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ko=class extends Bi{constructor(t,e,n,s,r,o,c,l,a){super(t,e,n,s,r,o,c,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hr=class extends Bi{constructor(t,e,n=ws,s,r,o,c=xi,l=xi,a,h=lr,d=1){if(h!==lr&&h!==dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,c,l,h,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends hr{constructor(t,e=ws,n=ho,s,r,o=xi,c=xi,l,a=lr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,c,l,a),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qo=class i extends qn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],a=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ln(a,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(d,2));function p(x,m,g,S,O,I,G,D,b,C,tt){let j=I/b,W=G/C,V=I/2,X=G/2,y=D/2,P=b+1,J=C+1,N=0,k=0,T=new Bt;for(let F=0;F<J;F++){let z=F*W-X;for(let it=0;it<P;it++){let At=it*j-V;T[x]=At*S,T[m]=z*O,T[g]=y,a.push(T.x,T.y,T.z),T[x]=0,T[m]=0,T[g]=D>0?1:-1,h.push(T.x,T.y,T.z),d.push(it/b),d.push(1-F/C),N+=1}}for(let F=0;F<C;F++)for(let z=0;z<b;z++){let it=f+z+P*F,At=f+z+P*(F+1),st=f+(z+1)+P*(F+1),Ct=f+(z+1)+P*F;l.push(it,At,Ct),l.push(At,st,Ct),k+=6}c.addGroup(u,k,tt),u+=k,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class i extends qn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(n),l=Math.floor(s),a=c+1,h=l+1,d=t/c,f=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*f-o;for(let O=0;O<a;O++){let I=O*d-r;p.push(I,-S,0),x.push(0,0,1),m.push(O/c),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<c;S++){let O=S+a*g,I=S+a*(g+1),G=S+1+a*(g+1),D=S+1+a*g;u.push(O,I,D),u.push(I,G,D)}this.setIndex(u),this.setAttribute("position",new ln(p,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var tc=class i extends qn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+c,Math.PI),a=0,h=[],d=new Bt,f=new Bt,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],O=g/n,I=o+O*c,G=t*Math.cos(I),D=Math.sqrt(t*t-G*G),b=0;g===0&&o===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let tt=C/e,j=s+tt*r;d.x=-D*Math.cos(j),d.y=G,d.z=D*Math.sin(j),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(tt+b,1-O),S.push(a++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let O=h[g][S+1],I=h[g][S],G=h[g+1][S],D=h[g+1][S+1];(g!==0||o>0)&&u.push(O,I,D),(g!==n-1||l<Math.PI)&&u.push(I,G,D)}this.setIndex(u),this.setAttribute("position",new ln(p,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function uo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ld(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ci(i){let t={};for(let e=0;e<i.length;e++){let n=uo(i[e]);for(let s in n)t[s]=n[s]}return t}function Ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var wp={clone:uo,merge:Ci},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new on().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Sn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fr=class extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new Mn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new Mn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],l=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Pf:r=t,c=2*e-n;break;case Lf:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pf:o=t,l=2*n-e;break;case Lf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let a=(n-e)*.5,h=this.valueSize;this._weightPrev=a/(e-c),this._weightNext=a/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,O=(-1-u)*m+(1.5+u)*x+.5*p,I=u*m-u*x;for(let G=0;G!==c;++G)r[G]=g*o[h+G]+S*o[a+G]+O*o[l+G]+I*o[d+G];return r}},Il=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==c;++f)r[f]=o[a+f]*d+o[l+f]*h;return r}},Pl=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends Fr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==c;++m)r[m]=o[a+m]*x+o[l+m]*p;return r}let f=c*2,u=t-1;for(let p=0;p!==c;++p){let x=o[a+p],m=o[l+p],g=u*f+p*2,S=d[g],O=d[g+1],I=t*f+p*2,G=h[I],D=h[I+1],b=xm(n,e,S,G,s);r[p]=Ap(b,x,O,D,m)}return r}};function Ap(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let c=Ap(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let l=gm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var rs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:Bo(t.settings.inTangents,Array),outTangents:Bo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Cf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Cf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(sn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(sn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){sn("KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(o!==null&&o>l){sn("KeyframeTrack: Out of order keys.",this,c,l,o),t=!1;break}o=l}if(s!==void 0&&W0(s))for(let c=0,l=s.length;c!==l;++c){let a=s[c];if(isNaN(a)){sn("KeyframeTrack: Value is not a valid number.",this,c,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let c=1;c<r;++c){let l=!1,a=t[c],h=t[c+1];if(a!==h&&(c!==1||a!==t[0]))if(s)l=!0;else{let d=c*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[u+p]){l=!0;break}}}if(l){if(c!==o){t[o]=t[c];let d=c*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,l=o*n,a=0;a!==n;++a)e[l+a]=e[c+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rs.prototype.ValueTypeName="";rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=_l;var Or=class extends rs{constructor(t,e,n){super(t,e,n)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Ba;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="number";var Ul=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-e)/(s-e),a=t*c;for(let h=a+c;a!==h;a+=4)ks.slerpFlat(r,0,o,a-c,o,a,l);return r}},ec=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends rs{constructor(t,e,n){super(t,e,n)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Ba;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,n){let s=this,r=!1,o=0,c=0,l,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return a.push(h,d),this},this.removeHandler=function(h){let d=a.indexOf(h);return d!==-1&&a.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=a.length;d<f;d+=2){let u=a[d],p=a[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Ol,Bl=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends ai{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nc=class extends ta{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rf=new Sn,Ud=new Bt,Fd=new Bt,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mn(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Mn(1,1),this._viewportCount=1,this._viewports=[new Xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,l=s?s.x/r.x:0,a=s?s.y/r.y:0;t.coordinateSystem===Wo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*c,0,.5*c+a,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*c,0,.5*c+a,0,0,.5,.5,0,0,0,1),e.multiply(Rf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new Bt,al=new ks,Fs=new Bt,sc=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=ps,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,al,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dr=new Bt,Od=new Mn,Bd=new Mn,Ri=class extends sc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(of*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z)}getViewSize(t,e){return this.getViewBounds(t,Od,Bd),e.subVectors(Bd,Od)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(of*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/a,s*=o.width/l,n*=o.height/a}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nf=class extends ic{constructor(){super(new Ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Va*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},rc=class extends ta{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var oc=class extends sc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,c=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uf=class extends ic{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ac=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new Uf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ko=-90,zo=1,ea=class extends ai{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ri(ko,zo,t,e);s.layers=this.layers,this.add(s);let r=new Ri(ko,zo,t,e);r.layers=this.layers,this.add(r);let o=new Ri(ko,zo,t,e);o.layers=this.layers,this.add(o);let c=new Ri(ko,zo,t,e);c.layers=this.layers,this.add(c);let l=new Ri(ko,zo,t,e);l.layers=this.layers,this.add(l);let a=new Ri(ko,zo,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,c,l]=e;for(let a of e)this.remove(a);if(t===ps)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,l,a,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},kl=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",_m=new RegExp("["+hu+"]","g"),fu="[^"+hu+"]",ym="[^"+hu.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",fu),Mm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),wm=new RegExp("^"+vm+Mm+bm+Sm+"$"),Am=["material","materials","bones","map"],Ff=class{constructor(t,e,n){let s=n||zn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},zn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(t){let e=wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let l=n(c.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){sn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){sn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){sn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){sn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){sn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;sn("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zn.Composite=Ff;zn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zn.prototype.GetterByBindingType=[zn.prototype._getValue_direct,zn.prototype._getValue_array,zn.prototype._getValue_arrayElement,zn.prototype._getValue_toArray];zn.prototype.SetterByBindingTypeAndVersioning=[[zn.prototype._setValue_direct,zn.prototype._setValue_direct_setNeedsUpdate,zn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_array,zn.prototype._setValue_array_setNeedsUpdate,zn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_arrayElement,zn.prototype._setValue_arrayElement_setNeedsUpdate,zn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_fromArray,zn.prototype._setValue_fromArray_setNeedsUpdate,zn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var xu=class xu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};xu.prototype.isMatrix2=!0;var Of=xu;function uu(i,t,e,n){let s=Tm(n);switch(e){case eu:return i*t;case Yl:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case Gr:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case Ts:return i*t*4/s.components*s.byteLength;case $l:return i*t*4/s.components*s.byteLength;case lc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:case th:return Math.max(i,16)*Math.max(t,8)/4;case jl:case Ql:return Math.max(i,8)*Math.max(t,8)/2;case eh:case nh:case sh:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ih:case dc:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mh:case bh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pc:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(i){switch(i){case Vi:case jf:return{byteLength:1,components:1};case oa:case Kf:case As:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case ws:case Wl:case ms:return{byteLength:4,components:1};case Qf:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(c,l){let a=c.array,h=c.usage,d=a.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,a,h),c.onUploadCallback();let u;if(a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)c.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,a){let h=l.array,d=l.updateRanges;if(i.bindBuffer(a,c),d.length===0)i.bufferSubData(a,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];i.bufferSubData(a,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let a=t.get(c);if(a===void 0)t.set(c,e(c,l));else if(a.version<c.version){if(a.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,c,l),a.version=c.version}}return{get:s,remove:r,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",r1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m1=`#ifdef USE_GRADIENTMAP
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
}`,g1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,T1=`uniform sampler2D dfgLUT;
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
}`,E1=`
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,k1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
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
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,K1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform float backgroundBlurriness;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,t2=`#define TOON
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
}`,e2=`#define TOON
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
}`,n2=`uniform float size;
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
}`,i2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,r2=`uniform vec3 color;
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
}`,o2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,pn={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:zm,bsdfs:Gm,iridescence_fragment:Vm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:jm,common:Km,defaultnormal_vertex:Qm,displacementmap_pars_vertex:t1,displacementmap_vertex:e1,emissivemap_fragment:n1,emissivemap_pars_fragment:i1,colorspace_fragment:s1,colorspace_pars_fragment:r1,envmap_fragment:o1,envmap_common_pars_fragment:a1,envmap_pars_fragment:c1,envmap_pars_vertex:l1,envmap_physical_pars_fragment:v1,envmap_vertex:h1,fog_vertex:f1,fog_pars_vertex:u1,fog_fragment:d1,fog_pars_fragment:p1,gradientmap_pars_fragment:m1,lightmap_pars_fragment:g1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:_1,lights_pars_begin:y1,lights_toon_fragment:M1,lights_toon_pars_fragment:b1,lights_phong_fragment:S1,lights_phong_pars_fragment:w1,lights_physical_fragment:A1,lights_physical_pars_fragment:T1,lights_fragment_begin:E1,lights_fragment_maps:R1,lights_fragment_end:C1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:N1,map_fragment:U1,map_pars_fragment:F1,map_particle_fragment:O1,map_particle_pars_fragment:B1,metalnessmap_fragment:k1,metalnessmap_pars_fragment:z1,morphinstance_vertex:G1,morphcolor_vertex:V1,morphnormal_vertex:H1,morphtarget_pars_vertex:W1,morphtarget_vertex:X1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:Z1,normal_pars_vertex:J1,normal_vertex:$1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:K1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:cg,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:fg,shadowmap_vertex:ug,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:_g,specularmap_pars_fragment:yg,tonemapping_fragment:vg,tonemapping_pars_fragment:Mg,transmission_fragment:bg,transmission_pars_fragment:Sg,uv_pars_fragment:wg,uv_pars_vertex:Ag,uv_vertex:Tg,worldpos_vertex:Eg,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Pg,cube_vert:Lg,cube_frag:Dg,depth_vert:Ng,depth_frag:Ug,distance_vert:Fg,distance_frag:Og,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:zg,linedashed_frag:Gg,meshbasic_vert:Vg,meshbasic_frag:Hg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:$g,meshphong_frag:jg,meshphysical_vert:Kg,meshphysical_frag:Qg,meshtoon_vert:t2,meshtoon_frag:e2,points_vert:n2,points_frag:i2,shadow_vert:s2,shadow_frag:r2,sprite_vert:o2,sprite_frag:a2},Pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new on},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new on}},envmap:{envMap:{value:null},envMapRotation:{value:new on},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new on}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new on}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new on},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new on},normalScale:{value:new Mn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new on},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new on}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new on}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new on}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0},uvTransform:{value:new on}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Mn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new on},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0}}},qs={basic:{uniforms:Ci([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:pn.meshbasic_vert,fragmentShader:pn.meshbasic_frag},lambert:{uniforms:Ci([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:pn.meshlambert_vert,fragmentShader:pn.meshlambert_frag},phong:{uniforms:Ci([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pn.meshphong_vert,fragmentShader:pn.meshphong_frag},standard:{uniforms:Ci([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag},toon:{uniforms:Ci([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:pn.meshtoon_vert,fragmentShader:pn.meshtoon_frag},matcap:{uniforms:Ci([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:pn.meshmatcap_vert,fragmentShader:pn.meshmatcap_frag},points:{uniforms:Ci([Pe.points,Pe.fog]),vertexShader:pn.points_vert,fragmentShader:pn.points_frag},dashed:{uniforms:Ci([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pn.linedashed_vert,fragmentShader:pn.linedashed_frag},depth:{uniforms:Ci([Pe.common,Pe.displacementmap]),vertexShader:pn.depth_vert,fragmentShader:pn.depth_frag},normal:{uniforms:Ci([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:pn.meshnormal_vert,fragmentShader:pn.meshnormal_frag},sprite:{uniforms:Ci([Pe.sprite,Pe.fog]),vertexShader:pn.sprite_vert,fragmentShader:pn.sprite_frag},background:{uniforms:{uvTransform:{value:new on},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pn.background_vert,fragmentShader:pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new on}},vertexShader:pn.backgroundCube_vert,fragmentShader:pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pn.cube_vert,fragmentShader:pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pn.equirect_vert,fragmentShader:pn.equirect_frag},distance:{uniforms:Ci([Pe.common,Pe.displacementmap,{referencePosition:{value:new Bt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pn.distance_vert,fragmentShader:pn.distance_frag},shadow:{uniforms:Ci([Pe.lights,Pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:pn.shadow_vert,fragmentShader:pn.shadow_frag}};qs.physical={uniforms:Ci([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new on},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new on},clearcoatNormalScale:{value:new Mn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new on},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new on},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new on},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new on},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new on},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new on},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new on},transmissionSamplerSize:{value:new Mn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new on},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new on},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new on},anisotropyVector:{value:new Mn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new on}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag};var Eh={r:0,b:0,g:0},c2=new Sn,Jp=new on;Jp.set(-1,0,0,0,1,0,0,0,1);function l2(i,t,e,n,s,r){let o=new qe(0),c=s===!0?0:1,l,a,h=null,d=0,f=null;function u(S){let O=S.isScene===!0?S.background:null;if(O&&O.isTexture){let I=S.backgroundBlurriness>0;O=t.get(O,I)}return O}function p(S){let O=!1,I=u(S);I===null?m(o,c):I&&I.isColor&&(m(I,1),O=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?e.buffers.color.setClear(0,0,0,1,r):G==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,O){let I=u(O);I&&I.isCubeTexture?(a===void 0&&(a=new gn(new Qo(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:uo(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(G,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=I,a.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(c2.makeRotationFromEuler(O.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(Jp),a.material.toneMapped=vn.getTransfer(I.colorSpace)!==Cn,(h!==I||d!==I.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=I,d=I.version,f=i.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new gn(new ns(2,2),new is({name:"BackgroundMaterial",uniforms:uo(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,l.material.toneMapped=vn.getTransfer(I.colorSpace)!==Cn,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||d!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=I,d=I.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,O){S.getRGB(Eh,lu(i)),e.buffers.color.setClear(Eh.r,Eh.g,Eh.b,O,r)}function g(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,O=1){o.set(S),c=O,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(o,c)},render:p,addToRenderList:x,dispose:g}}function h2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function c(W,V,X,y,P){let J=!1,N=d(W,y,X,V);r!==N&&(r=N,a(r.object)),J=u(W,y,X,P),J&&p(W,y,X,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,I(W,V,X,y),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function a(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,V,X,y){let P=y.wireframe===!0,J=n[V.id];J===void 0&&(J={},n[V.id]=J);let N=W.isInstancedMesh===!0?W.id:0,k=J[N];k===void 0&&(k={},J[N]=k);let T=k[X.id];T===void 0&&(T={},k[X.id]=T);let F=T[P];return F===void 0&&(F=f(l()),T[P]=F),F}function f(W){let V=[],X=[],y=[];for(let P=0;P<e;P++)V[P]=0,X[P]=0,y[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:X,attributeDivisors:y,object:W,attributes:{},index:null}}function u(W,V,X,y){let P=r.attributes,J=V.attributes,N=0,k=X.getAttributes();for(let T in k)if(k[T].location>=0){let z=P[T],it=J[T];if(it===void 0&&(T==="instanceMatrix"&&W.instanceMatrix&&(it=W.instanceMatrix),T==="instanceColor"&&W.instanceColor&&(it=W.instanceColor)),z===void 0||z.attribute!==it||it&&z.data!==it.data)return!0;N++}return r.attributesNum!==N||r.index!==y}function p(W,V,X,y){let P={},J=V.attributes,N=0,k=X.getAttributes();for(let T in k)if(k[T].location>=0){let z=J[T];z===void 0&&(T==="instanceMatrix"&&W.instanceMatrix&&(z=W.instanceMatrix),T==="instanceColor"&&W.instanceColor&&(z=W.instanceColor));let it={};it.attribute=z,z&&z.data&&(it.data=z.data),P[T]=it,N++}r.attributes=P,r.attributesNum=N,r.index=y}function x(){let W=r.newAttributes;for(let V=0,X=W.length;V<X;V++)W[V]=0}function m(W){g(W,0)}function g(W,V){let X=r.newAttributes,y=r.enabledAttributes,P=r.attributeDivisors;X[W]=1,y[W]===0&&(i.enableVertexAttribArray(W),y[W]=1),P[W]!==V&&(i.vertexAttribDivisor(W,V),P[W]=V)}function S(){let W=r.newAttributes,V=r.enabledAttributes;for(let X=0,y=V.length;X<y;X++)V[X]!==W[X]&&(i.disableVertexAttribArray(X),V[X]=0)}function O(W,V,X,y,P,J,N){N===!0?i.vertexAttribIPointer(W,V,X,P,J):i.vertexAttribPointer(W,V,X,y,P,J)}function I(W,V,X,y){x();let P=y.attributes,J=X.getAttributes(),N=V.defaultAttributeValues;for(let k in J){let T=J[k];if(T.location>=0){let F=P[k];if(F===void 0&&(k==="instanceMatrix"&&W.instanceMatrix&&(F=W.instanceMatrix),k==="instanceColor"&&W.instanceColor&&(F=W.instanceColor)),F!==void 0){let z=F.normalized,it=F.itemSize,At=t.get(F);if(At===void 0)continue;let st=At.buffer,Ct=At.type,Et=At.bytesPerElement,Nt=Ct===i.INT||Ct===i.UNSIGNED_INT||F.gpuType===Wl;if(F.isInterleavedBufferAttribute){let Ht=F.data,at=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,kt=F.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let q=0;q<T.locationSize;q++)g(T.location+q,Ht.meshPerAttribute);W.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let q=0;q<T.locationSize;q++)m(T.location+q);i.bindBuffer(i.ARRAY_BUFFER,st);for(let q=0;q<T.locationSize;q++)O(T.location+q,it/T.locationSize,Ct,z,at*Et,(kt+it/T.locationSize*q)*Et,Nt)}else{if(F.isInstancedBufferAttribute){for(let Ht=0;Ht<T.locationSize;Ht++)g(T.location+Ht,F.meshPerAttribute);W.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Ht=0;Ht<T.locationSize;Ht++)m(T.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Ht=0;Ht<T.locationSize;Ht++)O(T.location+Ht,it/T.locationSize,Ct,z,it*Et,it/T.locationSize*Ht*Et,Nt)}}else if(N!==void 0){let z=N[k];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(T.location,z);break;case 3:i.vertexAttrib3fv(T.location,z);break;case 4:i.vertexAttrib4fv(T.location,z);break;default:i.vertexAttrib1fv(T.location,z)}}}}S()}function G(){tt();for(let W in n){let V=n[W];for(let X in V){let y=V[X];for(let P in y){let J=y[P];for(let N in J)h(J[N].object),delete J[N];delete y[P]}}delete n[W]}}function D(W){if(n[W.id]===void 0)return;let V=n[W.id];for(let X in V){let y=V[X];for(let P in y){let J=y[P];for(let N in J)h(J[N].object),delete J[N];delete y[P]}}delete n[W.id]}function b(W){for(let V in n){let X=n[V];for(let y in X){let P=X[y];if(P[W.id]===void 0)continue;let J=P[W.id];for(let N in J)h(J[N].object),delete J[N];delete P[W.id]}}}function C(W){for(let V in n){let X=n[V],y=W.isInstancedMesh===!0?W.id:0,P=X[y];if(P!==void 0){for(let J in P){let N=P[J];for(let k in N)h(N[k].object),delete N[k];delete P[J]}delete X[y],Object.keys(X).length===0&&delete n[V]}}}function tt(){j(),o=!0,r!==s&&(r=s,a(r.object))}function j(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:tt,resetDefaultState:j,dispose:G,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function f2(i,t,e){let n;function s(l){n=l}function r(l,a){i.drawArrays(n,l,a),e.update(a,n,1)}function o(l,a,h){h!==0&&(i.drawArraysInstanced(n,l,a,h),e.update(a,n,h))}function c(l,a,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,a,0,h);let f=0;for(let u=0;u<h;u++)f+=a[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function u2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Ts&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let C=b===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Vi&&b!==ms&&!C&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",h=l(a);h!==a&&($e("WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:O,maxFragmentUniforms:I,maxSamples:G,samples:D}}function d2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ms,c=new on,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):a();else{let S=r?0:n,O=S*4,I=g.clippingState||null;l.value=I,I=h(p,f,O,u);for(let G=0;G!==O;++G)I[G]=e[G];g.clippingState=I,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function a(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,S=f.matrixWorldInverse;c.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let O=0,I=u;O!==x;++O,I+=4)o.copy(d[O]).applyMatrix4(S,c),o.normal.toArray(m,I),m[I+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var yc=class extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qo(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wi,blending:co});r.uniforms.tEquirect.value=e;let o=new gn(s,r),c=e.minFilter;return e.minFilter===ur&&(e.minFilter=Oi),new ea(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ep=256,p2=3,m2=20,$p=256,jp=16,g2=3,x2=new Bt,_2=new qe,Ch=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ea(1,10,null),this._boxMesh=new gn(new Qo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:c=x2}=r,l=this._renderer;this._setSize(o);let a=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_2));let m=new ea(n,s,h);return m.position.copy(c),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ep,bp(t))}_fromTexture(t,e){t.mapping===ho||t.mapping===sa?this._setSize(t.image.length===0?Ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rp(t,!1,!1),n=Math.log2(t)-p2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ho||t.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y2(),this._integrationMaterial=v2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jp);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-g2)r.roughness.value=c,this._renderCube(t,o,this._integrationMaterial);else{let l=c>0?Math.log2(e)+.5*Math.log2(6/($p*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Rp(i,t,e){return new yc(i,{minFilter:ur,generateMipmaps:t,type:As,colorSpace:ka,depthBuffer:e})}function vc(i,t,e){return new is({name:i,uniforms:t,vertexShader:pn.cube_vert,fragmentShader:e,side:wi,blending:co,depthTest:!1,depthWrite:!1})}function y2(){return vc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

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
	`)}function v2(){return vc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jp}},`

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
	`)}function M2(){return vc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m2}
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
	`)}function Cp(){return vc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(){return vc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===ra||u===Vl)if(t.has(f)){let p=t.get(f).texture;return c(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new yc(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",a),c(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===ra||u===Vl,x=u===ho||u===sa;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ch(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let S=f.image;return p&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new Ch(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function c(f,u){return u===ra?f.mapping=ho:u===Vl&&(f.mapping=sa),f}function l(f){let u=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function a(f){let u=f.target;u.removeEventListener("dispose",a);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function S2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oa("WebGLRenderer: "+n+" extension not supported."),s}}}function w2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function c(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",c),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",c),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.array.length:m.array.length/3-1,O=m.count>=65535?Za:Ya,I=new O(Math.ceil(S/3)*6,1),G=I.array;if(x!==null){let b=x.array;g=x.version;for(let C=0,tt=0;C<S;C+=3){let j=b[C+0],W=b[C+1],V=b[C+2];G[tt++]=j,G[tt++]=W,G[tt++]=W,G[tt++]=V,G[tt++]=V,G[tt++]=j}}else{g=m.version;for(let b=0,C=0;b<S;b+=3){let tt=b+0,j=b+1,W=b+2;G[C++]=tt,G[C++]=j,G[C++]=j,G[C++]=W,G[C++]=W,G[C++]=tt}}I.version=g;let D=r.get(p);D&&t.remove(D),r.set(p,I)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:a,update:h,getWireframeAttribute:f,dispose:u}}function A2(i,t,e){let n;function s(d){n=d}let r,o;function c(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function a(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=a,this.renderMultiDraw=h}function T2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:sn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E2(i,t,e){let n=new WeakMap,s=new Xn;function r(o,c,l){let a=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(c);if(f===void 0||f.count!==d){let tt=function(){b.dispose(),n.delete(c),c.removeEventListener("dispose",tt)};f!==void 0&&f.texture.dispose();let u=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],O=0;u===!0&&(O=1),p===!0&&(O=2),x===!0&&(O=3);let I=c.attributes.position.count*O,G=1;I>t.maxTextureSize&&(G=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let D=new Float32Array(I*G*4*d),b=new Ha(D,I,G,d);b.type=ms,b.needsUpdate=!0;let C=O*4;for(let j=0;j<d;j++){let W=m[j],V=g[j],X=S[j],y=I*G*4*j;for(let P=0;P<W.count;P++){let J=P*C;u===!0&&(s.fromBufferAttribute(W,P),D[y+J+0]=s.x,D[y+J+1]=s.y,D[y+J+2]=s.z,D[y+J+3]=0),p===!0&&(s.fromBufferAttribute(V,P),D[y+J+4]=s.x,D[y+J+5]=s.y,D[y+J+6]=s.z,D[y+J+7]=0),x===!0&&(s.fromBufferAttribute(X,P),D[y+J+8]=s.x,D[y+J+9]=s.y,D[y+J+10]=s.z,D[y+J+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new Mn(I,G)},n.set(c,f),c.addEventListener("dispose",tt)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<a.length;x++)u+=a[x];let p=c.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",a)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R2(i,t,e,n,s){let r=new WeakMap;function o(a){let h=s.render.frame,d=a.geometry,f=t.get(a,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),r.get(a)!==h&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,h))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function c(){r=new WeakMap}function l(a){let h=a.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:c}}var C2={[Hf]:"LINEAR_TONE_MAPPING",[Wf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[qf]:"ACES_FILMIC_TONE_MAPPING",[Zf]:"AGX_TONE_MAPPING",[Jf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function I2(i,t,e,n,s,r){let o=new es(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,a=null,h=new qn;h.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ln([0,2,0,0,2,0],2));let d=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gn(h,d),u=new oc(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,S=null,O=[],I=!1;this.setSize=function(G,D){o.setSize(G,D),c!==null&&c.setSize(G,D),l!==null&&l.setSize(G,D);for(let b=0;b<O.length;b++){let C=O[b];C.setSize&&C.setSize(G,D)}},this.setEffects=function(G){O=G,I=O.length>0&&O[0].isRenderPass===!0;let D=o.width,b=o.height;O.length>0&&c===null&&(c=new es(D,b,{type:As,depthBuffer:!1,stencilBuffer:!1}),l=new es(D,b,{type:As,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&O.some(tt=>tt.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&a===null&&(a=new hr(D,b),r===!0&&(a.format=dr,a.type=fo)),o.dispose(),o.depthTexture=C?a:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let tt=0;tt<O.length;tt++){let j=O[tt];j.setSize&&j.setSize(D,b),C&&j.needsDepthTexture===!0&&j.setDepthTexture&&j.setDepthTexture(a)}},this.begin=function(G,D){if(m||G.toneMapping===Ws&&O.length===0)return!1;if(S=D,D!==null){let b=D.width,C=D.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return I===!1&&G.setRenderTarget(o),g=G.toneMapping,G.toneMapping=Ws,!0},this.hasRenderPass=function(){return I},this.end=function(G,D){G.toneMapping=g,m=!0;let b=o,C=c;for(let tt=0;tt<O.length;tt++){let j=O[tt];j.enabled!==!1&&(j.render(G,C,b,D),j.needsSwap!==!1&&(b=C,C=C===c?l:c))}if(p!==G.outputColorSpace||x!==G.toneMapping){p=G.outputColorSpace,x=G.toneMapping,d.defines={},vn.getTransfer(p)===Cn&&(d.defines.SRGB_TRANSFER="");let tt=C2[x];tt&&(d.defines[tt]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,G.setRenderTarget(S),G.render(f,u),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Kp=new Bi,Qp=new hr(1,1),t0=new Ka(1),e0=new Ha,n0=new Ml,i0=new ja,Pp=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function ca(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,i[o].toArray(r,c)}return r}function fi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ui(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ph(i,t){let e=Lp[t];e===void 0&&(e=new Int32Array(t),Lp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2fv(this.addr,t),ui(e,t)}}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;i.uniform3fv(this.addr,t),ui(e,t)}}function N2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4fv(this.addr,t),ui(e,t)}}function U2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),ui(e,n)}}function F2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),ui(e,n)}}function O2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,n))return;Dp.set(n),i.uniformMatrix4fv(this.addr,!1,Dp),ui(e,n)}}function B2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2iv(this.addr,t),ui(e,t)}}function z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3iv(this.addr,t),ui(e,t)}}function G2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4iv(this.addr,t),ui(e,t)}}function V2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2uiv(this.addr,t),ui(e,t)}}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3uiv(this.addr,t),ui(e,t)}}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4uiv(this.addr,t),ui(e,t)}}function Lh(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function q2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lh(Qp):r=Kp,e.setTexture2D(t||r,s)}function Y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||n0,s)}function Z2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lh(t0):r=i0,e.setTextureCube(t||r,s)}function J2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||e0,s)}function $2(i){switch(i){case 5126:return P2;case 35664:return L2;case 35665:return D2;case 35666:return N2;case 35674:return U2;case 35675:return F2;case 35676:return O2;case 5124:case 35670:return B2;case 35667:case 35671:return k2;case 35668:case 35672:return z2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return H2;case 36295:return W2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return J2}}function j2(i,t){i.uniform1fv(this.addr,t)}function K2(i,t){let e=ca(t,this.size,2);i.uniform2fv(this.addr,e)}function Q2(i,t){let e=ca(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){let e=ca(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){let e=ca(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){let e=ca(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){let e=ca(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sx(i,t){i.uniform1iv(this.addr,t)}function rx(i,t){i.uniform2iv(this.addr,t)}function ox(i,t){i.uniform3iv(this.addr,t)}function ax(i,t){i.uniform4iv(this.addr,t)}function cx(i,t){i.uniform1uiv(this.addr,t)}function lx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function fx(i,t){i.uniform4uiv(this.addr,t)}function ux(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lh(Qp):o=Kp;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||o,r[c])}function dx(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||n0,r[o])}function px(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lh(t0):o=i0;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||o,r[c])}function mx(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||e0,r[o])}function gx(i){switch(i){case 5126:return j2;case 35664:return K2;case 35665:return Q2;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$2(e.type)}},Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},_u=/(\w+)(\])?(\[|\.)?/g;function Fp(i,t){i.seq.push(t),i.map[t.id]=t}function xx(i,t,e){let n=i.name,s=n.length;for(_u.lastIndex=0;;){let r=_u.exec(n),o=_u.lastIndex,c=r[1],l=r[2]==="]",a=r[3];if(l&&(c=c|0),a===void 0||a==="["&&o+2===s){Fp(e,a===void 0?new vu(c,i,t):new Mu(c,i,t));break}else{let d=e.map[c];d===void 0&&(d=new bu(c),Fp(e,d)),e=d}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=t.getActiveUniform(e,o),l=t.getUniformLocation(e,c.name);xx(c,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _x=37297,yx=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var Bp=new on;function Mx(i){vn._getMatrix(Bp,vn.workingColorSpace,i);let t=`mat3( ${Bp.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case Cn:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(t),c)}else return r}function bx(i,t){let e=Mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sx={[Hf]:"Linear",[Wf]:"Reinhard",[Xf]:"Cineon",[qf]:"ACESFilmic",[Zf]:"AgX",[Jf]:"Neutral",[Yf]:"Custom"};function wx(i,t){let e=Sx[t];return e===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rh=new Bt;function Ax(){vn.getLuminanceCoefficients(Rh);let i=Rh.x.toFixed(4),t=Rh.y.toFixed(4),e=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_c).join(`
`)}function Ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:c}}return e}function _c(i){return i!==""}function zp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(Cx,Ix)}function Ix(i,t){let e=pn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(Px,Lx)}function Lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Dx={[ao]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function Nx(i){return Dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ux={[sa]:"ENVMAP_MODE_REFRACTION"};function Fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ox={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function Bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[i.combine]||"ENVMAP_BLENDING_NONE"}function kx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,l=Nx(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fx(e),d=Bx(e),f=Tx(e),u=Ex(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(_c).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(_c).join(`
`),m.length>0&&(m+=`
`)):(x=[Hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_c).join(`
`),m=[Hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ws?"#define TONE_MAPPING":"",e.toneMapping!==Ws?pn.tonemapping_pars_fragment:"",e.toneMapping!==Ws?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pn.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_c).join(`
`)),o=Su(o),o=zp(o,e),o=Gp(o,e),c=Su(c),c=zp(c,e),c=Gp(c,e),o=Vp(o),c=Vp(c),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+o,O=g+m+c,I=Op(s,s.VERTEX_SHADER,S),G=Op(s,s.FRAGMENT_SHADER,O);s.attachShader(p,I),s.attachShader(p,G),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(j){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(I)||"",X=s.getShaderInfoLog(G)||"",y=W.trim(),P=V.trim(),J=X.trim(),N=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,I,G);else{let T=kp(s,I,"vertex"),F=kp(s,G,"fragment");sn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+y+`
`+T+`
`+F)}else y!==""?$e("WebGLProgram: Program Info Log:",y):(P===""||J==="")&&(k=!1);k&&(j.diagnostics={runnable:N,programLog:y,vertexShader:{log:P,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(I),s.deleteShader(G),b=new aa(s,p),C=Rx(s,p)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let tt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=s.getProgramParameter(p,_x)),tt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=I,this.fragmentShader=G,this}var zx=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Gx(i){return i===Gr||i===dc||i===pc}function Vx(i,t,e,n,s,r){let o=new Wa,c=new wu,l=new Set,a=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,C,tt,j,W,V){let X=j.fog,y=W.geometry,P=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?j.environment:null,J=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,N=t.get(b.envMap||P,J),k=f[b.type],T=n.precision;b.precision!==null&&(T=n.getMaxPrecision(b.precision),T!==b.precision&&$e("WebGLProgram.getParameters:",b.precision,"not supported, using",T,"instead."));let F=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,z=F!==void 0?F.length:0,it=0;y.morphAttributes.position!==void 0&&(it=1),y.morphAttributes.normal!==void 0&&(it=2),y.morphAttributes.color!==void 0&&(it=3);let At,st,Ct,Et;if(k){let Ce=qs[k];At=Ce.vertexShader,st=Ce.fragmentShader}else{At=b.vertexShader,st=b.fragmentShader;let Ce=c.getVertexShaderStage(b),wn=c.getFragmentShaderStage(b);c.update(b,Ce,wn),Ct=Ce.id,Et=wn.id}let Nt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),at=W.isInstancedMesh===!0,kt=W.isBatchedMesh===!0,q=!!b.map,H=!!b.matcap,rt=!!N,mt=rt&&N.isPMREMTexture===!0,zt=!!b.aoMap,It=!!b.lightMap,Dt=!!b.bumpMap&&b.wireframe===!1,Ut=!!b.normalMap,lt=!!b.displacementMap,yt=!!b.emissiveMap,ee=!!b.metalnessMap,_t=!!b.roughnessMap,Lt=b.anisotropy>0,Z=b.clearcoat>0,fe=b.diffuseRoughness>0,Ee=b.dispersion>0,de=b.retroreflectivity>0,ie=b.iridescence>0,Re=b.sheen>0,ve=b.transmission>0,De=Lt&&!!b.anisotropyMap,Y=Z&&!!b.clearcoatMap,R=Z&&!!b.clearcoatNormalMap,Tt=Z&&!!b.clearcoatRoughnessMap,re=fe&&!!b.diffuseRoughnessMap,jt=ie&&!!b.iridescenceMap,Me=ie&&!!b.iridescenceThicknessMap,oe=Re&&!!b.sheenColorMap,Qt=Re&&!!b.sheenRoughnessMap,se=!!b.specularMap,ft=!!b.specularColorMap,K=!!b.specularIntensityMap,Rt=ve&&!!b.transmissionMap,te=ve&&!!b.thicknessMap,we=!!b.gradientMap,xe=!!b.alphaMap,be=b.alphaTest>0,ye=!!b.alphaHash,hn=!!b.extensions,ue=Ws;b.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ue=i.toneMapping);let He=mt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,cn={shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:At,fragmentShader:st,defines:b.defines,customVertexShaderID:Ct,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:T,batching:kt,batchingColor:kt&&W._colorsTexture!==null,instancing:at,instancingColor:at&&W.instanceColor!==null,instancingMorph:at&&W.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:q,matcap:H,envMap:rt,envMapMode:rt&&N.mapping,envMapPMREM:mt,envMapMaxLod:mt?He.length-1:null,envMapSize:mt?He[0].width:null,aoMap:zt,lightMap:It,bumpMap:Dt,normalMap:Ut,displacementMap:lt,emissiveMap:yt,normalMapObjectSpace:Ut&&b.normalMapType===hp,normalMapTangentSpace:Ut&&b.normalMapType===mc,packedNormalMap:Ut&&b.normalMapType===mc&&Gx(b.normalMap.format),metalnessMap:ee,roughnessMap:_t,anisotropy:Lt,anisotropyMap:De,clearcoat:Z,clearcoatMap:Y,clearcoatNormalMap:R,clearcoatRoughnessMap:Tt,diffuseRoughness:fe,diffuseRoughnessMap:re,dispersion:Ee,retroreflection:de,iridescence:ie,iridescenceMap:jt,iridescenceThicknessMap:Me,sheen:Re,sheenColorMap:oe,sheenRoughnessMap:Qt,specularMap:se,specularColorMap:ft,specularIntensityMap:K,transmission:ve,transmissionMap:Rt,thicknessMap:te,gradientMap:we,opaque:b.transparent===!1&&b.blending===ia&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:be,alphaHash:ye,combine:b.combine,mapUv:q&&u(b.map.channel),aoMapUv:zt&&u(b.aoMap.channel),lightMapUv:It&&u(b.lightMap.channel),bumpMapUv:Dt&&u(b.bumpMap.channel),normalMapUv:Ut&&u(b.normalMap.channel),displacementMapUv:lt&&u(b.displacementMap.channel),emissiveMapUv:yt&&u(b.emissiveMap.channel),metalnessMapUv:ee&&u(b.metalnessMap.channel),roughnessMapUv:_t&&u(b.roughnessMap.channel),anisotropyMapUv:De&&u(b.anisotropyMap.channel),clearcoatMapUv:Y&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:jt&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&u(b.sheenRoughnessMap.channel),specularMapUv:se&&u(b.specularMap.channel),specularColorMapUv:ft&&u(b.specularColorMap.channel),specularIntensityMapUv:K&&u(b.specularIntensityMap.channel),transmissionMapUv:Rt&&u(b.transmissionMap.channel),thicknessMapUv:te&&u(b.thicknessMap.channel),alphaMapUv:xe&&u(b.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(Ut||Lt),vertexNormals:!!y.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!y.attributes.uv&&(q||xe),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||y.attributes.normal===void 0&&Ut===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ht,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:it,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:V.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&tt.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:q&&b.map.isVideoTexture===!0&&vn.getTransfer(b.map.colorSpace)===Cn,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&vn.getTransfer(b.emissiveMap.colorSpace)===Cn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gi,flipSided:b.side===wi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:hn&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(hn&&b.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function x(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let tt in b.defines)C.push(tt),C.push(b.defines[tt]);return b.isRawShaderMaterial===!1&&(m(C,b),g(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function m(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function g(b,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function S(b){let C=f[b.type],tt;if(C){let j=qs[C];tt=wp.clone(j.uniforms)}else tt=b.uniforms;return tt}function O(b,C){let tt=h.get(C);return tt!==void 0?++tt.usedTimes:(tt=new kx(i,C,b,s),a.push(tt),h.set(C,tt)),tt}function I(b){if(--b.usedTimes===0){let C=a.indexOf(b);a[C]=a[a.length-1],a.pop(),h.delete(b.cacheKey),b.destroy()}}function G(b){c.remove(b)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:O,releaseProgram:I,releaseShaderCache:G,programs:a,dispose:D}}function Hx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,l){i.get(o)[c]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function c(f,u,p,x,m,g){let S=i[t];return S===void 0?(S={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=S):(S.id=f.id,S.object=f,S.geometry=u,S.material=p,S.materialVariant=o(f),S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=m,S.group=g),t++,S}function l(f,u,p,x,m,g,S){S.reversedDepth===!0&&(m=-m);let O=c(f,u,p,x,m,g);p.transmission>0?n.push(O):p.transparent===!0?s.push(O):e.push(O)}function a(f,u,p,x,m,g){let S=c(f,u,p,x,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,u){e.length>1&&e.sort(f||Wx),n.length>1&&n.sort(u||Wp),s.length>1&&s.sort(u||Wp)}function d(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:a,finish:d,sort:h}}function Xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xp,i.set(n,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Bt,color:new qe};break;case"SpotLight":e={position:new Bt,direction:new Bt,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Bt,color:new qe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Bt,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":e={color:new qe,position:new Bt,halfWidth:new Bt,halfHeight:new Bt};break}return i[t.id]=e,e}}}function Yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zx=0;function Jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $x(i){let t=new qx,e=Yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new Bt);let s=new Bt,r=new Sn,o=new Sn;function c(a){let h=0,d=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,S=0,O=0,I=0,G=0,D=0,b=0,C=0,tt=0,j=0;a.sort(Jx);for(let V=0,X=a.length;V<X;V++){let y=a[V],P=y.color,J=y.intensity,N=y.distance,k=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Gr?k=y.shadow.map.texture:k=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=P.r*J,d+=P.g*J,f+=P.b*J;else if(y.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(y.sh.coefficients[T],J);j++}else if(y.isSunLight){let T=t.get(y);if(T.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let F=y.shadow,z=e.get(y);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=k;let it=F.getViewportCount();for(let At=0;At<it;At++)n.sunShadowMatrix[x+At]=F.getMatrix(At),n.sunShadowCascade[x+At]=F._cascadeData[At];x+=it,p++}n.sun[u]=T,u++}else if(y.isDirectionalLight){let T=t.get(y);if(T.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let F=y.shadow,z=e.get(y);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=y.shadow.matrix,G++}n.directional[m]=T,m++}else if(y.isSpotLight){let T=t.get(y);T.position.setFromMatrixPosition(y.matrixWorld),T.color.copy(P).multiplyScalar(J),T.distance=N,T.coneCos=Math.cos(y.angle),T.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),T.decay=y.decay,n.spot[S]=T;let F=y.shadow;if(y.map&&(n.spotLightMap[C]=y.map,C++,F.updateMatrices(y),y.castShadow&&tt++),n.spotLightMatrix[S]=F.matrix,y.castShadow){let z=e.get(y);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[S]=z,n.spotShadowMap[S]=k,b++}S++}else if(y.isRectAreaLight){let T=t.get(y);T.color.copy(P).multiplyScalar(J),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),n.rectArea[O]=T,O++}else if(y.isPointLight){let T=t.get(y);if(T.color.copy(y.color).multiplyScalar(y.intensity),T.distance=y.distance,T.decay=y.decay,y.castShadow){let F=y.shadow,z=e.get(y);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=y.shadow.matrix,D++}n.point[g]=T,g++}else if(y.isHemisphereLight){let T=t.get(y);T.skyColor.copy(y.color).multiplyScalar(J),T.groundColor.copy(y.groundColor).multiplyScalar(J),n.hemi[I]=T,I++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let W=n.hash;(W.sunLength!==u||W.directionalLength!==m||W.pointLength!==g||W.spotLength!==S||W.rectAreaLength!==O||W.hemiLength!==I||W.numSunShadows!==p||W.numDirectionalShadows!==G||W.numPointShadows!==D||W.numSpotShadows!==b||W.numSpotMaps!==C||W.numLightProbes!==j)&&(n.sun.length=u,n.directional.length=m,n.spot.length=S,n.rectArea.length=O,n.point.length=g,n.hemi.length=I,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+C-tt,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=tt,n.numLightProbes=j,W.sunLength=u,W.directionalLength=m,W.pointLength=g,W.spotLength=S,W.rectAreaLength=O,W.hemiLength=I,W.numSunShadows=p,W.numDirectionalShadows=G,W.numPointShadows=D,W.numSpotShadows=b,W.numSpotMaps=C,W.numLightProbes=j,n.version=Zx++)}function l(a,h){let d=0,f=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let S=0,O=a.length;S<O;S++){let I=a[S];if(I.isSunLight){let G=n.sun[d];G.direction.setFromMatrixPosition(I.matrixWorld),G.direction.transformDirection(g),d++}else if(I.isDirectionalLight){let G=n.directional[f];G.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(g),f++}else if(I.isSpotLight){let G=n.spot[p];G.position.setFromMatrixPosition(I.matrixWorld),G.position.applyMatrix4(g),G.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(g),p++}else if(I.isRectAreaLight){let G=n.rectArea[x];G.position.setFromMatrixPosition(I.matrixWorld),G.position.applyMatrix4(g),o.identity(),r.copy(I.matrixWorld),r.premultiply(g),o.extractRotation(r),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),G.halfWidth.applyMatrix4(o),G.halfHeight.applyMatrix4(o),x++}else if(I.isPointLight){let G=n.point[u];G.position.setFromMatrixPosition(I.matrixWorld),G.position.applyMatrix4(g),u++}else if(I.isHemisphereLight){let G=n.hemi[m];G.direction.setFromMatrixPosition(I.matrixWorld),G.direction.transformDirection(g),m++}}}return{setup:c,setupView:l,state:n}}function qp(i){let t=new $x(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function c(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function a(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:a,pushLight:o,pushShadow:c}}function jx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new qp(i),t.set(s,[c])):r>=o.length?(c=new qp(i),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,t_=[new Bt(1,0,0),new Bt(-1,0,0),new Bt(0,1,0),new Bt(0,-1,0),new Bt(0,0,1),new Bt(0,0,-1)],e_=[new Bt(0,-1,0),new Bt(0,-1,0),new Bt(0,0,1),new Bt(0,0,-1),new Bt(0,-1,0),new Bt(0,-1,0)],Yp=new Sn,xc=new Bt,yu=new Bt;function n_(i,t,e){let n=new Ur,s=new Mn,r=new Mn,o=new Xn,c=new El,l=new Rl,a={},h=e.maxTextureSize,d={[kr]:wi,[wi]:kr,[Gi]:Gi},f=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mn},radius:{value:4}},vertexShader:Kx,fragmentShader:Qx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new qn;p.setAttribute("position",new bs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let g=this.type;this.render=function(D,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===Gd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let tt=i.getRenderTarget(),j=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),V=i.state;V.setBlending(co),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let X=g!==this.type;X&&b.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(P=>P.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,P=D.length;y<P;y++){let J=D[y],N=J.shadow;if(N===void 0){$e("WebGLShadowMap:",J,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=T,N.map===null||X===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===na){if(J.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new es(s.x,s.y,{format:Gr,type:As,minFilter:Oi,magFilter:Oi,generateMipmaps:!1}),N.map.texture.name=J.name+".shadowMap",N.map.depthTexture=new hr(s.x,s.y,ms),N.map.depthTexture.name=J.name+".shadowMapDepth",N.map.depthTexture.format=lr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=xi,N.map.depthTexture.magFilter=xi}else J.isPointLight?(N.map=new yc(s.x),N.map.depthTexture=new Ka(s.x,ws)):(N.map=new es(s.x,s.y),N.map.depthTexture=new hr(s.x,s.y,ws)),N.map.depthTexture.name=J.name+".shadowMap",N.map.depthTexture.format=lr,this.type===ao?(N.map.depthTexture.compareFunction=T?su:iu,N.map.depthTexture.minFilter=Oi,N.map.depthTexture.magFilter=Oi):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=xi,N.map.depthTexture.magFilter=xi);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let F=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();J.isPointLight!==!0&&N.updateMatrices(J,C);let z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:C.layers;for(let it=0;it<F;it++){let At=N.getCamera(it);if(J.isPointLight){let st=N.camera,Ct=N.matrix,Et=J.distance||st.far;Et!==st.far&&(st.far=Et,st.updateProjectionMatrix()),xc.setFromMatrixPosition(J.matrixWorld),st.position.copy(xc),yu.copy(st.position),yu.add(t_[it]),st.up.copy(e_[it]),st.lookAt(yu),st.updateMatrixWorld(),Ct.makeTranslation(-xc.x,-xc.y,-xc.z),Yp.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Yp,st.coordinateSystem,st.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,it),i.clear();else{it===0&&(i.setRenderTarget(N.map),i.clear());let st=N.getViewport(it);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),V.viewport(o)}n=N.getFrustum(it),I(b,C,At,J,z,this.type)}N.isPointLightShadow!==!0&&this.type===na&&S(N,C),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(tt,j,W)};function S(D,b){let C=t.update(x);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,u.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),D.mapPass===null?D.mapPass=new es(s.x,s.y,{format:Gr,type:As}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),f.uniforms.shadow_pass.value=D.map.depthTexture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(b,null,C,f,x,null),u.uniforms.shadow_pass.value=D.mapPass.texture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(b,null,C,u,x,null)}function O(D,b,C,tt){let j=null,W=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(W!==void 0)j=W;else if(j=C.isPointLight===!0?l:c,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let V=j.uuid,X=b.uuid,y=a[V];y===void 0&&(y={},a[V]=y);let P=y[X];P===void 0&&(P=j.clone(),y[X]=P,b.addEventListener("dispose",G)),j=P}if(j.visible=b.visible,j.wireframe=b.wireframe,tt===na?j.side=b.shadowSide!==null?b.shadowSide:b.side:j.side=b.shadowSide!==null?b.shadowSide:d[b.side],j.alphaMap=b.alphaMap,j.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,j.map=b.map,j.clipShadows=b.clipShadows,j.clippingPlanes=b.clippingPlanes,j.clipIntersection=b.clipIntersection,j.displacementMap=b.displacementMap,j.displacementScale=b.displacementScale,j.displacementBias=b.displacementBias,j.wireframeLinewidth=b.wireframeLinewidth,j.linewidth=b.linewidth,C.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let V=i.properties.get(j);V.light=C}return j}function I(D,b,C,tt,j,W){if(D.visible===!1)return;if(D.layers.test(j)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&W===na)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let y=t.update(D),P=D.material;if(Array.isArray(P)){let J=y.groups;for(let N=0,k=J.length;N<k;N++){let T=J[N],F=P[T.materialIndex];if(F&&F.visible){let z=O(D,F,tt,W);D.onBeforeShadow(i,D,b,C,y,z,T),i.renderBufferDirect(C,null,y,z,D,T),D.onAfterShadow(i,D,b,C,y,z,T)}}}else if(P.visible){let J=O(D,P,tt,W);D.onBeforeShadow(i,D,b,C,y,J,null),i.renderBufferDirect(C,null,y,J,D,null),D.onAfterShadow(i,D,b,C,y,J,null)}}let X=D.children;for(let y=0,P=X.length;y<P;y++)I(X[y],b,C,tt,j,W)}function G(D){D.target.removeEventListener("dispose",G);for(let C in a){let tt=a[C],j=D.target.uuid;j in tt&&(tt[j].dispose(),delete tt[j])}}}function i_(i,t){function e(){let K=!1,Rt=new Xn,te=null,we=new Xn(0,0,0,0);return{setMask:function(xe){te!==xe&&!K&&(i.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){K=xe},setClear:function(xe,be,ye,hn,ue){ue===!0&&(xe*=hn,be*=hn,ye*=hn),Rt.set(xe,be,ye,hn),we.equals(Rt)===!1&&(i.clearColor(xe,be,ye,hn),we.copy(Rt))},reset:function(){K=!1,te=null,we.set(-1,0,0,0)}}}function n(){let K=!1,Rt=!1,te=null,we=null,xe=null;return{setReversed:function(be){if(Rt!==be){let ye=t.get("EXT_clip_control");be?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),Rt=be;let hn=xe;xe=null,this.setClear(hn)}},getReversed:function(){return Rt},setTest:function(be){be?Ht(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(be){te!==be&&!K&&(i.depthMask(be),te=be)},setFunc:function(be){if(Rt&&(be=Mp[be]),we!==be){switch(be){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Vo:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=be}},setLocked:function(be){K=be},setClear:function(be){xe!==be&&(xe=be,Rt&&(be=1-be),i.clearDepth(be))},reset:function(){K=!1,te=null,we=null,xe=null,Rt=!1}}}function s(){let K=!1,Rt=null,te=null,we=null,xe=null,be=null,ye=null,hn=null,ue=null;return{setTest:function(He){K||(He?Ht(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(He){Rt!==He&&!K&&(i.stencilMask(He),Rt=He)},setFunc:function(He,cn,Ce){(te!==He||we!==cn||xe!==Ce)&&(i.stencilFunc(He,cn,Ce),te=He,we=cn,xe=Ce)},setOp:function(He,cn,Ce){(be!==He||ye!==cn||hn!==Ce)&&(i.stencilOp(He,cn,Ce),be=He,ye=cn,hn=Ce)},setLocked:function(He){K=He},setClear:function(He){ue!==He&&(i.clearStencil(He),ue=He)},reset:function(){K=!1,Rt=null,te=null,we=null,xe=null,be=null,ye=null,hn=null,ue=null}}}let r=new e,o=new n,c=new s,l={},a=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],x=null,m=!1,g=null,S=null,O=null,I=null,G=null,D=null,b=null,C=new qe(0,0,0),tt=0,j=!1,W=null,V=null,X=null,y=null,P=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(T)[1]),N=k>=1):T.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),N=k>=2);let F=null,z={},it=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),st=new Xn().fromArray(it),Ct=new Xn().fromArray(At);function Et(K,Rt,te,we){let xe=new Uint8Array(4),be=i.createTexture();i.bindTexture(K,be),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<te;ye++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Rt+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return be}let Nt={};Nt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Ht(i.DEPTH_TEST),o.setFunc(Vo),Dt(!1),Ut(Bf),Ht(i.CULL_FACE),zt(co);function Ht(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function at(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function kt(K,Rt){return f[K]!==Rt?(i.bindFramebuffer(K,Rt),f[K]=Rt,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function q(K,Rt){let te=p,we=!1;if(K){te=u.get(Rt),te===void 0&&(te=[],u.set(Rt,te));let xe=K.textures;if(te.length!==xe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let be=0,ye=xe.length;be<ye;be++)te[be]=i.COLOR_ATTACHMENT0+be;te.length=xe.length,we=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,we=!0);we&&i.drawBuffers(te)}function H(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let rt={[lo]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};rt[Xd]=i.MIN,rt[qd]=i.MAX;let mt={[Yd]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[Gf]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[$d]:i.ONE_MINUS_SRC_COLOR,[Vf]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(K,Rt,te,we,xe,be,ye,hn,ue,He){if(K===co){m===!0&&(at(i.BLEND),m=!1);return}if(m===!1&&(Ht(i.BLEND),m=!0),K!==Vd){if(K!==g||He!==j){if((S!==lo||G!==lo)&&(i.blendEquation(i.FUNC_ADD),S=lo,G=lo),He)switch(K){case ia:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:sn("WebGLState: Invalid blending: ",K);break}else switch(K){case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kf:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",K);break}O=null,I=null,D=null,b=null,C.set(0,0,0),tt=0,g=K,j=He}return}xe=xe||Rt,be=be||te,ye=ye||we,(Rt!==S||xe!==G)&&(i.blendEquationSeparate(rt[Rt],rt[xe]),S=Rt,G=xe),(te!==O||we!==I||be!==D||ye!==b)&&(i.blendFuncSeparate(mt[te],mt[we],mt[be],mt[ye]),O=te,I=we,D=be,b=ye),(hn.equals(C)===!1||ue!==tt)&&(i.blendColor(hn.r,hn.g,hn.b,ue),C.copy(hn),tt=ue),g=K,j=!1}function It(K,Rt){K.side===Gi?at(i.CULL_FACE):Ht(i.CULL_FACE);let te=K.side===wi;Rt&&(te=!te),Dt(te),K.blending===ia&&K.transparent===!1?zt(co):zt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let we=K.stencilWrite;c.setTest(we),we&&(c.setMask(K.stencilWriteMask),c.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),c.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),yt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(K){W!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),W=K)}function Ut(K){K!==kd?(Ht(i.CULL_FACE),K!==V&&(K===Bf?i.cullFace(i.BACK):K===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),V=K}function lt(K){K!==X&&(N&&i.lineWidth(K),X=K)}function yt(K,Rt,te){K?(Ht(i.POLYGON_OFFSET_FILL),(y!==Rt||P!==te)&&(y=Rt,P=te,o.getReversed()&&(Rt=-Rt,te=-te),i.polygonOffset(Rt,te))):at(i.POLYGON_OFFSET_FILL)}function ee(K){K?Ht(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function _t(K){K===void 0&&(K=i.TEXTURE0+J-1),F!==K&&(i.activeTexture(K),F=K)}function Lt(K,Rt,te){te===void 0&&(F===null?te=i.TEXTURE0+J-1:te=F);let we=z[te];we===void 0&&(we={type:void 0,texture:void 0},z[te]=we),(we.type!==K||we.texture!==Rt)&&(F!==te&&(i.activeTexture(te),F=te),i.bindTexture(K,Rt||Nt[K]),we.type=K,we.texture=Rt)}function Z(){let K=z[F];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function de(){try{i.texSubImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function ie(){try{i.texSubImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function De(){try{i.texStorage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Y(){try{i.texStorage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function R(){try{i.texImage2D(...arguments)}catch(K){sn("WebGLState:",K)}}function Tt(){try{i.texImage3D(...arguments)}catch(K){sn("WebGLState:",K)}}function re(K){return d[K]!==void 0?d[K]:i.getParameter(K)}function jt(K,Rt){d[K]!==Rt&&(i.pixelStorei(K,Rt),d[K]=Rt)}function Me(K){st.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),st.copy(K))}function oe(K){Ct.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Ct.copy(K))}function Qt(K,Rt){let te=a.get(Rt);te===void 0&&(te=new WeakMap,a.set(Rt,te));let we=te.get(K);we===void 0&&(we=i.getUniformBlockIndex(Rt,K.name),i.uniformBlockBinding(Rt,we,we),te.set(K,we))}function se(K,Rt,te){let xe=a.get(Rt).get(K);l[xe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,te),l[xe]=te)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,z={},f={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,S=null,O=null,I=null,G=null,D=null,b=null,C=new qe(0,0,0),tt=0,j=!1,W=null,V=null,X=null,y=null,P=null,st.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Ht,disable:at,bindFramebuffer:kt,drawBuffers:q,useProgram:H,setBlending:zt,setMaterial:It,setFlipSided:Dt,setCullFace:Ut,setLineWidth:lt,setPolygonOffset:yt,setScissorTest:ee,activeTexture:_t,bindTexture:Lt,unbindTexture:Z,compressedTexImage2D:fe,compressedTexImage3D:Ee,texImage2D:R,texImage3D:Tt,pixelStorei:jt,getParameter:re,updateUBOMapping:Qt,uniformBlockBinding:se,texStorage2D:De,texStorage3D:Y,texSubImage2D:de,texSubImage3D:ie,compressedTexSubImage2D:Re,compressedTexSubImage3D:ve,scissor:Me,viewport:oe,reset:ft}}function s_(i,t,e,n,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Mn,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,x=new FinalizationRegistry(Y=>p.delete(Y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,R){return m?new OffscreenCanvas(Y,R):Ga("canvas")}function S(Y,R,Tt){let re=1,jt=De(Y);if((jt.width>Tt||jt.height>Tt)&&(re=Tt/Math.max(jt.width,jt.height)),re<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Me=Math.floor(re*jt.width),oe=Math.floor(re*jt.height);f===void 0&&(f=g(Me,oe));let Qt=R?g(Me,oe):f;return Qt.width=Me,Qt.height=oe,Qt.getContext("2d").drawImage(Y,0,0,Me,oe),$e("WebGLRenderer: Texture has been resized from ("+jt.width+"x"+jt.height+") to ("+Me+"x"+oe+")."),Qt}else return"data"in Y&&$e("WebGLRenderer: Image in DataTexture is too big ("+jt.width+"x"+jt.height+")."),Y;return Y}function O(Y){return Y.generateMipmaps}function I(Y){i.generateMipmap(Y)}function G(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(Y,R,Tt,re,jt,Me=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let oe;re&&(oe=t.get("EXT_texture_norm16"),oe||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Qt=R;if(R===i.RED&&(Tt===i.FLOAT&&(Qt=i.R32F),Tt===i.HALF_FLOAT&&(Qt=i.R16F),Tt===i.UNSIGNED_BYTE&&(Qt=i.R8),Tt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.R16_EXT),Tt===i.SHORT&&oe&&(Qt=oe.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.R8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.R16UI),Tt===i.UNSIGNED_INT&&(Qt=i.R32UI),Tt===i.BYTE&&(Qt=i.R8I),Tt===i.SHORT&&(Qt=i.R16I),Tt===i.INT&&(Qt=i.R32I)),R===i.RG&&(Tt===i.FLOAT&&(Qt=i.RG32F),Tt===i.HALF_FLOAT&&(Qt=i.RG16F),Tt===i.UNSIGNED_BYTE&&(Qt=i.RG8),Tt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RG16_EXT),Tt===i.SHORT&&oe&&(Qt=oe.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.RG8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.RG16UI),Tt===i.UNSIGNED_INT&&(Qt=i.RG32UI),Tt===i.BYTE&&(Qt=i.RG8I),Tt===i.SHORT&&(Qt=i.RG16I),Tt===i.INT&&(Qt=i.RG32I)),R===i.RGB_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.RGB8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.RGB16UI),Tt===i.UNSIGNED_INT&&(Qt=i.RGB32UI),Tt===i.BYTE&&(Qt=i.RGB8I),Tt===i.SHORT&&(Qt=i.RGB16I),Tt===i.INT&&(Qt=i.RGB32I)),R===i.RGBA_INTEGER&&(Tt===i.UNSIGNED_BYTE&&(Qt=i.RGBA8UI),Tt===i.UNSIGNED_SHORT&&(Qt=i.RGBA16UI),Tt===i.UNSIGNED_INT&&(Qt=i.RGBA32UI),Tt===i.BYTE&&(Qt=i.RGBA8I),Tt===i.SHORT&&(Qt=i.RGBA16I),Tt===i.INT&&(Qt=i.RGBA32I)),R===i.RGB&&(Tt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RGB16_EXT),Tt===i.SHORT&&oe&&(Qt=oe.RGB16_SNORM_EXT),Tt===i.UNSIGNED_INT_5_9_9_9_REV&&(Qt=i.RGB9_E5),Tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Qt=i.R11F_G11F_B10F)),R===i.RGBA){let se=Me?za:vn.getTransfer(jt);Tt===i.FLOAT&&(Qt=i.RGBA32F),Tt===i.HALF_FLOAT&&(Qt=i.RGBA16F),Tt===i.UNSIGNED_BYTE&&(Qt=se===Cn?i.SRGB8_ALPHA8:i.RGBA8),Tt===i.UNSIGNED_SHORT&&oe&&(Qt=oe.RGBA16_EXT),Tt===i.SHORT&&oe&&(Qt=oe.RGBA16_SNORM_EXT),Tt===i.UNSIGNED_SHORT_4_4_4_4&&(Qt=i.RGBA4),Tt===i.UNSIGNED_SHORT_5_5_5_1&&(Qt=i.RGB5_A1)}return(Qt===i.R16F||Qt===i.R32F||Qt===i.RG16F||Qt===i.RG32F||Qt===i.RGBA16F||Qt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Qt}function b(Y,R){let Tt;return Y?R===null||R===ws||R===fo?Tt=i.DEPTH24_STENCIL8:R===ms?Tt=i.DEPTH32F_STENCIL8:R===oa&&(Tt=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ws||R===fo?Tt=i.DEPTH_COMPONENT24:R===ms?Tt=i.DEPTH_COMPONENT32F:R===oa&&(Tt=i.DEPTH_COMPONENT16),Tt}function C(Y,R){return O(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==xi&&Y.minFilter!==Oi?Math.log2(Math.max(R.width,R.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?R.mipmaps.length:1}function tt(Y){let R=new WeakRef(Y);n.get(Y).__ref=R,p.add(R),x.register(Y,R,R)}function j(Y){let R=n.get(Y).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function W(Y){X(Y.target)}function V(Y){y(Y.target)}function X(Y){Y.removeEventListener("dispose",W),j(Y),J(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&d.delete(Y)}function y(Y){Y.removeEventListener("dispose",V),j(Y),k(Y)}function P(){for(let Y of p){let R=Y.deref();R!==void 0&&(R.isRenderTarget===!0?y(R):X(R))}p.clear(),d.clear()}function J(Y){let R=n.get(Y);if(R.__webglInit===void 0)return;let Tt=Y.source,re=u.get(Tt);if(re){let jt=re[R.__cacheKey];jt.usedTimes--,jt.usedTimes===0&&N(Y),Object.keys(re).length===0&&u.delete(Tt)}n.remove(Y)}function N(Y){let R=n.get(Y);i.deleteTexture(R.__webglTexture);let Tt=Y.source,re=u.get(Tt);delete re[R.__cacheKey],o.memory.textures--}function k(Y){let R=n.get(Y);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Tt=Y.depthTexture;if(Tt&&Tt.renderTarget===Y&&X(Tt),Y.isWebGLCubeRenderTarget)for(let jt=0;jt<6;jt++){if(Array.isArray(R.__webglFramebuffer[jt]))for(let Me=0;Me<R.__webglFramebuffer[jt].length;Me++)i.deleteFramebuffer(R.__webglFramebuffer[jt][Me]);else i.deleteFramebuffer(R.__webglFramebuffer[jt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[jt])}else{if(Array.isArray(R.__webglFramebuffer))for(let jt=0;jt<R.__webglFramebuffer.length;jt++)i.deleteFramebuffer(R.__webglFramebuffer[jt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let jt=0;jt<R.__webglColorRenderbuffer.length;jt++)R.__webglColorRenderbuffer[jt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[jt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let re=Y.textures;for(let jt=0,Me=re.length;jt<Me;jt++){let oe=n.get(re[jt]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(re[jt])}n.remove(Y)}let T=0;function F(){T=0}function z(){return T}function it(Y){T=Y}function At(){let Y=T;return Y>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,Y}function st(Y){let R=[];return R.push(Y.wrapS),R.push(Y.wrapT),R.push(Y.wrapR||0),R.push(Y.magFilter),R.push(Y.minFilter),R.push(Y.anisotropy),R.push(Y.internalFormat),R.push(Y.format),R.push(Y.type),R.push(Y.generateMipmaps),R.push(Y.mipmapsAutoUpdate),R.push(Y.premultiplyAlpha),R.push(Y.flipY),R.push(Y.unpackAlignment),R.push(Y.colorSpace),R.join()}function Ct(Y,R){let Tt=n.get(Y);if(Y.isVideoTexture&&Re(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&Tt.__version!==Y.version){let re=Y.image;if(re===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{It(Tt,Y,R);return}}else Y.isExternalTexture&&(Tt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture,i.TEXTURE0+R)}function Et(Y,R){let Tt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&Tt.__version!==Y.version){It(Tt,Y,R);return}else Y.isExternalTexture&&(Tt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Tt.__webglTexture,i.TEXTURE0+R)}function Nt(Y,R){let Tt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&Tt.__version!==Y.version){It(Tt,Y,R);return}e.bindTexture(i.TEXTURE_3D,Tt.__webglTexture,i.TEXTURE0+R)}function Ht(Y,R){let Tt=n.get(Y);if(Y.version>0&&Tt.__version!==Y.version){Dt(Tt,Y,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture,i.TEXTURE0+R)}let at={[Ho]:i.REPEAT,[Os]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},kt={[xi]:i.NEAREST,[cp]:i.NEAREST_MIPMAP_NEAREST,[cc]:i.NEAREST_MIPMAP_LINEAR,[Oi]:i.LINEAR,[Hl]:i.LINEAR_MIPMAP_NEAREST,[ur]:i.LINEAR_MIPMAP_LINEAR},q={[up]:i.NEVER,[ru]:i.ALWAYS,[dp]:i.LESS,[iu]:i.LEQUAL,[pp]:i.EQUAL,[su]:i.GEQUAL,[mp]:i.GREATER,[gp]:i.NOTEQUAL};function H(Y,R){if(R.type===ms&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Oi||R.magFilter===Hl||R.magFilter===cc||R.magFilter===ur||R.minFilter===Oi||R.minFilter===Hl||R.minFilter===cc||R.minFilter===ur)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,at[R.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,at[R.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,at[R.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,kt[R.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,kt[R.minFilter]),R.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,q[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xi||R.minFilter!==cc&&R.minFilter!==ur||R.type===ms&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,Tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function rt(Y,R){let Tt=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,R.addEventListener("dispose",W),tt(R));let re=R.source,jt=u.get(re);jt===void 0&&(jt={},u.set(re,jt));let Me=st(R);if(Me!==Y.__cacheKey){jt[Me]===void 0&&(jt[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Tt=!0),jt[Me].usedTimes++;let oe=jt[Y.__cacheKey];oe!==void 0&&(jt[Y.__cacheKey].usedTimes--,oe.usedTimes===0&&N(R)),Y.__cacheKey=Me,Y.__webglTexture=jt[Me].texture}return Tt}function mt(Y,R,Tt){return Math.floor(Math.floor(Y/Tt)/R)}function zt(Y,R,Tt,re){let Me=Y.updateRanges;if(Me.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Tt,re,R.data);else{Me.sort((K,Rt)=>K.start-Rt.start);let oe=0;for(let K=1;K<Me.length;K++){let Rt=Me[oe],te=Me[K],we=Rt.start+Rt.count,xe=mt(te.start,R.width,4),be=mt(Rt.start,R.width,4);te.start<=we+1&&xe===be&&mt(te.start+te.count-1,R.width,4)===xe?Rt.count=Math.max(Rt.count,te.start+te.count-Rt.start):(++oe,Me[oe]=te)}Me.length=oe+1;let Qt=e.getParameter(i.UNPACK_ROW_LENGTH),se=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let K=0,Rt=Me.length;K<Rt;K++){let te=Me[K],we=Math.floor(te.start/4),xe=Math.ceil(te.count/4),be=we%R.width,ye=Math.floor(we/R.width),hn=xe,ue=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,be),e.pixelStorei(i.UNPACK_SKIP_ROWS,ye),e.texSubImage2D(i.TEXTURE_2D,0,be,ye,hn,ue,Tt,re,R.data)}Y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Qt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function It(Y,R,Tt){let re=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=i.TEXTURE_3D);let jt=rt(Y,R),Me=R.source;e.bindTexture(re,Y.__webglTexture,i.TEXTURE0+Tt);let oe=n.get(Me);if(Me.version!==oe.__version||jt===!0){if(e.activeTexture(i.TEXTURE0+Tt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ue=vn.getPrimaries(vn.workingColorSpace),He=R.colorSpace===pr?null:vn.getPrimaries(R.colorSpace),cn=R.colorSpace===pr||ue===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,cn)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let se=S(R.image,!1,s.maxTextureSize);se=ve(R,se);let ft=r.convert(R.format,R.colorSpace),K=r.convert(R.type),Rt=D(R.internalFormat,ft,K,R.normalized,R.colorSpace,R.isVideoTexture);H(re,R);let te,we=R.mipmaps,xe=R.isVideoTexture!==!0,be=oe.__version===void 0||jt===!0,ye=Me.dataReady,hn=C(R,se);if(R.isDepthTexture)Rt=b(R.format===dr,R.type),be&&(xe?e.texStorage2D(i.TEXTURE_2D,1,Rt,se.width,se.height):e.texImage2D(i.TEXTURE_2D,0,Rt,se.width,se.height,0,ft,K,null));else if(R.isDataTexture)if(we.length>0){xe&&be&&e.texStorage2D(i.TEXTURE_2D,hn,Rt,we[0].width,we[0].height);for(let ue=0,He=we.length;ue<He;ue++)te=we[ue],xe?ye&&e.texSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,ft,K,te.data):e.texImage2D(i.TEXTURE_2D,ue,Rt,te.width,te.height,0,ft,K,te.data);R.generateMipmaps=!1}else xe?(be&&e.texStorage2D(i.TEXTURE_2D,hn,Rt,se.width,se.height),ye&&zt(R,se,ft,K)):e.texImage2D(i.TEXTURE_2D,0,Rt,se.width,se.height,0,ft,K,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xe&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,hn,Rt,we[0].width,we[0].height,se.depth);for(let ue=0,He=we.length;ue<He;ue++)if(te=we[ue],R.format!==Ts)if(ft!==null)if(xe){if(ye)if(R.layerUpdates.size>0){let cn=uu(te.width,te.height,R.format,R.type);for(let Ce of R.layerUpdates){let wn=te.data.subarray(Ce*cn/te.data.BYTES_PER_ELEMENT,(Ce+1)*cn/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ce,te.width,te.height,1,ft,wn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,se.depth,ft,te.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Rt,te.width,te.height,se.depth,0,te.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ye&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,se.depth,ft,K,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ue,Rt,te.width,te.height,se.depth,0,ft,K,te.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{xe&&be&&e.texStorage2D(i.TEXTURE_2D,hn,Rt,we[0].width,we[0].height);for(let ue=0,He=we.length;ue<He;ue++)te=we[ue],R.format!==Ts?ft!==null?xe?ye&&e.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,ft,te.data):e.compressedTexImage2D(i.TEXTURE_2D,ue,Rt,te.width,te.height,0,te.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ye&&e.texSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,ft,K,te.data):e.texImage2D(i.TEXTURE_2D,ue,Rt,te.width,te.height,0,ft,K,te.data)}else if(R.isDataArrayTexture)if(xe){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,hn,Rt,se.width,se.height,se.depth),ye)if(R.layerUpdates.size>0){let ue=uu(se.width,se.height,R.format,R.type);for(let He of R.layerUpdates){let cn=se.data.subarray(He*ue/se.data.BYTES_PER_ELEMENT,(He+1)*ue/se.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,se.width,se.height,1,ft,K,cn)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ft,K,se.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,se.width,se.height,se.depth,0,ft,K,se.data);else if(R.isData3DTexture)xe?(be&&e.texStorage3D(i.TEXTURE_3D,hn,Rt,se.width,se.height,se.depth),ye&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ft,K,se.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,se.width,se.height,se.depth,0,ft,K,se.data);else if(R.isFramebufferTexture){if(be)if(xe)e.texStorage2D(i.TEXTURE_2D,hn,Rt,se.width,se.height);else{let ue=se.width,He=se.height;for(let cn=0;cn<hn;cn++)e.texImage2D(i.TEXTURE_2D,cn,Rt,ue,He,0,ft,K,null),ue>>=1,He>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),se.parentNode!==ue){ue.appendChild(se),d.add(R),ue.onpaint=He=>{let cn=He.changedElements;for(let Ce of d)cn.includes(Ce.image)&&(Ce.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let cn=i.RGBA,Ce=i.RGBA,wn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,cn,Ce,wn,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&be){let ue=De(we[0]);e.texStorage2D(i.TEXTURE_2D,hn,Rt,ue.width,ue.height)}for(let ue=0,He=we.length;ue<He;ue++)te=we[ue],xe?ye&&e.texSubImage2D(i.TEXTURE_2D,ue,0,0,ft,K,te):e.texImage2D(i.TEXTURE_2D,ue,Rt,ft,K,te);R.generateMipmaps=!1}else if(xe){if(be){let ue=De(se);e.texStorage2D(i.TEXTURE_2D,hn,Rt,ue.width,ue.height)}ye&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,K,se)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ft,K,se);O(R)&&R.mipmapsAutoUpdate===!0&&I(re),oe.__version=Me.version,R.onUpdate&&R.onUpdate(R)}Y.__version=R.version}function Dt(Y,R,Tt){if(R.image.length!==6)return;let re=rt(Y,R),jt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+Tt);let Me=n.get(jt);if(jt.version!==Me.__version||re===!0){e.activeTexture(i.TEXTURE0+Tt);let oe=vn.getPrimaries(vn.workingColorSpace),Qt=R.colorSpace===pr?null:vn.getPrimaries(R.colorSpace),se=R.colorSpace===pr||oe===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ft=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,Rt=[];for(let Ce=0;Ce<6;Ce++)!ft&&!K?Rt[Ce]=S(R.image[Ce],!0,s.maxCubemapSize):Rt[Ce]=K?R.image[Ce].image:R.image[Ce],Rt[Ce]=ve(R,Rt[Ce]);let te=Rt[0],we=r.convert(R.format,R.colorSpace),xe=r.convert(R.type),be=D(R.internalFormat,we,xe,R.normalized,R.colorSpace),ye=R.isVideoTexture!==!0,hn=Me.__version===void 0||re===!0,ue=jt.dataReady,He=C(R,te);H(i.TEXTURE_CUBE_MAP,R);let cn;if(R.isDepthTexture){if(be=b(R.format===dr,R.type),hn)if(ye)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,te.width,te.height);else for(let Ce=0;Ce<6;Ce++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,te.width,te.height,0,we,xe,null)}else if(ft){ye&&hn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,He,be,te.width,te.height);for(let Ce=0;Ce<6;Ce++){cn=Rt[Ce].mipmaps;for(let wn=0;wn<cn.length;wn++){let Qn=cn[wn];R.format!==Ts?we!==null?ye?ue&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn,0,0,Qn.width,Qn.height,we,Qn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn,be,Qn.width,Qn.height,0,Qn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn,0,0,Qn.width,Qn.height,we,xe,Qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn,be,Qn.width,Qn.height,0,we,xe,Qn.data)}}}else{if(cn=R.mipmaps,ye&&hn){cn.length>0&&He++;let Ce=De(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,He,be,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(K){ye?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Rt[Ce].width,Rt[Ce].height,we,xe,Rt[Ce].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,Rt[Ce].width,Rt[Ce].height,0,we,xe,Rt[Ce].data);for(let wn=0;wn<cn.length;wn++){let ke=cn[wn].image[Ce].image;ye?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn+1,0,0,ke.width,ke.height,we,xe,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn+1,be,ke.width,ke.height,0,we,xe,ke.data)}}else{ye?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,we,xe,Rt[Ce]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,be,we,xe,Rt[Ce]);for(let wn=0;wn<cn.length;wn++){let Qn=cn[wn];ye?ue&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn+1,0,0,we,xe,Qn.image[Ce]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wn+1,be,we,xe,Qn.image[Ce])}}}O(R)&&R.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Me.__version=jt.version,R.onUpdate&&R.onUpdate(R)}Y.__version=R.version}function Ut(Y,R,Tt,re,jt,Me){let oe=r.convert(Tt.format,Tt.colorSpace),Qt=r.convert(Tt.type),se=D(Tt.internalFormat,oe,Qt,Tt.normalized,Tt.colorSpace),ft=n.get(R),K=n.get(Tt);if(K.__renderTarget=R,!ft.__hasExternalTextures){let Rt=Math.max(1,R.width>>Me),te=Math.max(1,R.height>>Me);jt===i.TEXTURE_3D||jt===i.TEXTURE_2D_ARRAY?e.texImage3D(jt,Me,se,Rt,te,R.depth,0,oe,Qt,null):e.texImage2D(jt,Me,se,Rt,te,0,oe,Qt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),ie(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,jt,K.__webglTexture,0,de(R)):(jt===i.TEXTURE_2D||jt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&jt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,jt,K.__webglTexture,Me),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(Y,R,Tt){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),R.depthBuffer){let re=R.depthTexture,jt=re&&re.isDepthTexture?re.type:null,Me=b(R.stencilBuffer,jt),oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(R),Me,R.width,R.height):Tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(R),Me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Y)}else{let re=R.textures;for(let jt=0;jt<re.length;jt++){let Me=re[jt],oe=r.convert(Me.format,Me.colorSpace),Qt=r.convert(Me.type),se=D(Me.internalFormat,oe,Qt,Me.normalized,Me.colorSpace);ie(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(R),se,R.width,R.height):Tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(R),se,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,se,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(Y,R,Tt){let re=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let jt=n.get(R.depthTexture);jt.__renderTarget=R;let Me=re?R.depthTexture.image[0]:R.depthTexture.image;(!jt.__webglTexture||Me.width!==R.width||Me.height!==R.height)&&(Me.width=R.width,Me.height=R.height,R.depthTexture.needsUpdate=!0),re?Ht(R.depthTexture,0):Ct(R.depthTexture,0);let oe=jt.__webglTexture,Qt=de(R),se=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt:i.TEXTURE_2D,ft=R.depthTexture.format===dr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===lr)ie(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,se,oe,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,ft,se,oe,0);else if(R.depthTexture.format===dr)ie(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,se,oe,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,ft,se,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(Y){let R=n.get(Y),Tt=Y.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==Y.depthTexture){let re=Y.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let jt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",jt)};re.addEventListener("dispose",jt),R.__depthDisposeCallback=jt}R.__boundDepthTexture=re}if(Y.depthTexture&&!R.__autoAllocateDepthBuffer)if(Tt)for(let re=0;re<6;re++)yt(R.__webglFramebuffer[re],Y,re);else Y.texture.mipmaps.length>0?yt(R.__webglFramebuffer[0],Y,0):yt(R.__webglFramebuffer,Y,0);else if(Tt){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=i.createRenderbuffer(),lt(R.__webglDepthbuffer[re],Y,!1);else{let jt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,Me)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),lt(R.__webglDepthbuffer,Y,!1);else{let jt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,Me)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(Y,R,Tt){let re=n.get(Y);R!==void 0&&Ut(re.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Tt!==void 0&&ee(Y)}function Lt(Y){let R=Y.texture,Tt=n.get(Y),re=n.get(R);Y.addEventListener("dispose",V),tt(Y);let jt=Y.textures,Me=Y.isWebGLCubeRenderTarget===!0,oe=jt.length>1;if(oe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=R.version,o.memory.textures++),Me){Tt.__webglFramebuffer=[];for(let Qt=0;Qt<6;Qt++)if(R.mipmaps.length>0){Tt.__webglFramebuffer[Qt]=[];for(let se=0;se<R.mipmaps.length;se++)Tt.__webglFramebuffer[Qt][se]=i.createFramebuffer()}else Tt.__webglFramebuffer[Qt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Tt.__webglFramebuffer=[];for(let Qt=0;Qt<R.mipmaps.length;Qt++)Tt.__webglFramebuffer[Qt]=i.createFramebuffer()}else Tt.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Qt=0,se=jt.length;Qt<se;Qt++){let ft=n.get(jt[Qt]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(Y.samples>0&&ie(Y)===!1){Tt.__webglMultisampledFramebuffer=i.createFramebuffer(),Tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);for(let Qt=0;Qt<jt.length;Qt++){let se=jt[Qt];Tt.__webglColorRenderbuffer[Qt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Qt]);let ft=r.convert(se.format,se.colorSpace),K=r.convert(se.type),Rt=D(se.internalFormat,ft,K,se.normalized,se.colorSpace,Y.isXRRenderTarget===!0),te=de(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Rt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Qt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(Tt.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(Tt.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){e.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),H(i.TEXTURE_CUBE_MAP,R);for(let Qt=0;Qt<6;Qt++)if(R.mipmaps.length>0)for(let se=0;se<R.mipmaps.length;se++)Ut(Tt.__webglFramebuffer[Qt][se],Y,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,se);else Ut(Tt.__webglFramebuffer[Qt],Y,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0);O(R)?I(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(oe){for(let Qt=0,se=jt.length;Qt<se;Qt++){let ft=jt[Qt],K=n.get(ft),Rt=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Rt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,K.__webglTexture),H(Rt,ft),Ut(Tt.__webglFramebuffer,Y,ft,i.COLOR_ATTACHMENT0+Qt,Rt,0),O(ft)&&I(Rt)}e.unbindTexture()}else{let Qt=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Qt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Qt,re.__webglTexture),H(Qt,R),R.mipmaps.length>0)for(let se=0;se<R.mipmaps.length;se++)Ut(Tt.__webglFramebuffer[se],Y,R,i.COLOR_ATTACHMENT0,Qt,se);else Ut(Tt.__webglFramebuffer,Y,R,i.COLOR_ATTACHMENT0,Qt,0);O(R)?I(Qt):R.mipmaps.length>0&&i.texParameteri(Qt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&ee(Y)}function Z(Y){let R=Y.textures;for(let Tt=0,re=R.length;Tt<re;Tt++){let jt=R[Tt];if(O(jt)&&jt.mipmapsAutoUpdate===!0){let Me=G(Y),oe=n.get(jt).__webglTexture;e.bindTexture(Me,oe),I(Me),e.unbindTexture()}}}let fe=[];function Ee(Y){if(Y.samples>0){if(ie(Y)===!1){let R=Y.textures,Tt=Y.width,re=Y.height,jt=i.COLOR_BUFFER_BIT,Me=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(Y),Qt=R.length>1;if(Qt)for(let ft=0;ft<R.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ft=0;ft<R.length;ft++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(jt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(jt|=i.STENCIL_BUFFER_BIT)),Qt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ft]);let K=n.get(R[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,Tt,re,0,0,Tt,re,jt,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+ft),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&fe.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Qt)for(let ft=0;ft<R.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ft]);let K=n.get(R[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let R=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function de(Y){return Math.min(s.maxSamples,Y.samples)}function ie(Y){let R=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Re(Y){let R=o.render.frame;h.get(Y)!==R&&(h.set(Y,R),Y.update())}function ve(Y,R){let Tt=Y.colorSpace,re=Y.format,jt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||Tt!==ka&&Tt!==pr&&(vn.getTransfer(Tt)===Cn?(re!==Ts||jt!==Vi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",Tt)),R}function De(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(a.width=Y.naturalWidth||Y.width,a.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(a.width=Y.displayWidth,a.height=Y.displayHeight):(a.width=Y.width,a.height=Y.height),a}this.allocateTextureUnit=At,this.resetTextureUnits=F,this.getTextureUnits=z,this.setTextureUnits=it,this.setTexture2D=Ct,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=Ht,this.rebindTextures=_t,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=ie,this.dispose=P}function r_(i,t){function e(n,s=pr){let r,o=vn.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jf)return i.BYTE;if(n===Kf)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===ms)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===Ts)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Gr)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===lc||n===hc||n===fc||n===uc)if(o===Cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Kl||n===Ql||n===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===dc||n===oh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===nh)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sh)return r.COMPRESSED_R11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dc)return r.COMPRESSED_RG11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ah||n===ch||n===lh||n===hh||n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mh||n===bh||n===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mh)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Ah||n===pc||n===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new is({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Bs{constructor(t,e){super();let n=this,s=null,r=1,o=null,c="local-floor",l=1,a=null,h=null,d=null,f=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Tu,g={},S=e.getContextAttributes(),O=null,I=null,G=[],D=[],b=new Mn,C=null,tt=null,j=new Ri;j.viewport=new Xn;let W=new Ri;W.viewport=new Xn;let V=[j,W],X=new kl,y=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Ct=G[st];return Ct===void 0&&(Ct=new Yo,G[st]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(st){let Ct=G[st];return Ct===void 0&&(Ct=new Yo,G[st]=Ct),Ct.getGripSpace()},this.getHand=function(st){let Ct=G[st];return Ct===void 0&&(Ct=new Yo,G[st]=Ct),Ct.getHandSpace()};function J(st){let Ct=D.indexOf(st.inputSource);if(Ct===-1)return;let Et=G[Ct];Et!==void 0&&(Et.update(st.inputSource,st.frame,a||o),Et.dispatchEvent({type:st.type,data:st.inputSource}))}function N(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let st=0;st<G.length;st++){let Ct=D[st];Ct!==null&&(D[st]=null,G[st].disconnect(Ct))}y=null,P=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(O),u=null,f=null,d=null,s=null,I=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),tt!==null){let st=tt.camera;st.fov=tt.fov,st.zoom=tt.zoom,st.updateProjectionMatrix(),tt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){c=st,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(st){a=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,Ht=null;S.depth&&(Ht=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=S.stencil?dr:lr,Nt=S.stencil?fo:ws);let at={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new es(f.textureWidth,f.textureHeight,{format:Ts,type:Vi,depthTexture:new hr(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),I=new es(u.framebufferWidth,u.framebufferHeight,{format:Ts,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),a=null,o=await s.requestReferenceSpace(c),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(st){for(let Ct=0;Ct<st.removed.length;Ct++){let Et=st.removed[Ct],Nt=D.indexOf(Et);Nt>=0&&(D[Nt]=null,G[Nt].disconnect(Et))}for(let Ct=0;Ct<st.added.length;Ct++){let Et=st.added[Ct],Nt=D.indexOf(Et);if(Nt===-1){for(let at=0;at<G.length;at++)if(at>=D.length){D.push(Et),Nt=at;break}else if(D[at]===null){D[at]=Et,Nt=at;break}if(Nt===-1)break}let Ht=G[Nt];Ht&&Ht.connect(Et)}}function T(st,Ct){Ct===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Ct.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Ct=st.near,Et=st.far;m.texture!==null&&(m.depthNear>0&&(Ct=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),X.near=W.near=j.near=Ct,X.far=W.far=j.far=Et,(y!==X.near||P!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),y=X.near,P=X.far),X.layers.mask=st.layers.mask|6,j.layers.mask=X.layers.mask&-5,W.layers.mask=X.layers.mask&-3;let Nt=st.parent,Ht=X.cameras;T(X,Nt);for(let at=0;at<Ht.length;at++)T(Ht[at],Nt);X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),tt===null&&st.isPerspectiveCamera&&(tt={camera:st,fov:st.fov,zoom:st.zoom}),F(st,X,Nt)};function F(st,Ct,Et){Et===null?st.matrix.copy(Ct.matrixWorld):(st.matrix.copy(Et.matrixWorld),st.matrix.invert(),st.matrix.multiply(Ct.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Ct.projectionMatrix),st.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Va*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(st){return g[st]};let z=null;function it(st,Ct){if(h=Ct.getViewerPose(a||o),p=Ct,h!==null){let Et=h.views;u!==null&&(t.setRenderTargetFramebuffer(I,u.framebuffer),t.setRenderTarget(I));let Nt=!1;Et.length!==X.cameras.length&&(X.cameras.length=0,Nt=!0);for(let q=0;q<Et.length;q++){let H=Et[q],rt=null;if(u!==null)rt=u.getViewport(H);else{let zt=d.getViewSubImage(f,H);rt=zt.viewport,q===0&&(t.setRenderTargetTextures(I,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(I))}let mt=V[q];mt===void 0&&(mt=new Ri,mt.layers.enable(q),mt.viewport=new Xn,V[q]=mt),mt.matrix.fromArray(H.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(H.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(rt.x,rt.y,rt.width,rt.height),q===0&&(X.matrix.copy(mt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Nt===!0&&X.cameras.push(mt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let q=d.getDepthInformation(Et[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(Ht&&Ht.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let q=0;q<Et.length;q++){let H=Et[q].camera;if(H){let rt=g[H];rt||(rt=new Qa,g[H]=rt);let mt=d.getCameraImage(H);rt.sourceTexture=mt}}}}for(let Et=0;Et<G.length;Et++){let Nt=D[Et],Ht=G[Et];Nt!==null&&Ht!==void 0&&Ht.update(Nt,Ct,a||o)}z&&z(st,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),p=null}let At=new Zp;At.setAnimationLoop(it),this.setAnimationLoop=function(st){z=st},this.dispose=function(){}}},c_=new Sn,s0=new on;s0.set(-1,0,0,0,1,0,0,0,1);function l_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,O,I){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,I)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&c(m,g)):g.isPointsMaterial?l(m,g,S,O):g.isSpriteMaterial?a(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),O=S.envMap,I=S.envMapRotation;O&&(m.envMap.value=O,m.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(I)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(s0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function c(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,O){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=O*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,t,e,n){let s={},r={};function o(S,O){let I=O.program;n.uniformBlockBinding(S,I,s[S.id])}function c(S,O){let I=s[S.id];I===void 0&&(p(S),I=l(S),s[S.id]=I,S.addEventListener("dispose",m));let G=O.program;n.updateUBOMapping(S,G);let D=t.render.frame;r[S.id]!==D&&(a(S),r[S.id]=D)}function l(S){let O=i.createBuffer(),I=S.__size,G=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,I,G),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function a(S){let O=s[S.id],I=S.uniforms,G=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let D=0,b=I.length;D<b;D++){let C=I[D];if(Array.isArray(C))for(let tt=0,j=C.length;tt<j;tt++)h(C[tt],D,tt,G);else h(C,D,0,G)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,O,I,G){if(f(S,O,I,G)===!0){let D=S.__offset,b=S.value;if(Array.isArray(b)){let C=0;for(let tt=0;tt<b.length;tt++){let j=b[tt],W=x(j,!0);d(j,S.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,S.__data)}}function d(S,O,I){typeof S=="number"||typeof S=="boolean"?O[I]=S:S.isMatrix3?(O[I]=S.elements[0],O[I+1]=S.elements[1],O[I+2]=S.elements[2],O[I+3]=0,O[I+4]=S.elements[3],O[I+5]=S.elements[4],O[I+6]=S.elements[5],O[I+7]=0,O[I+8]=S.elements[6],O[I+9]=S.elements[7],O[I+10]=S.elements[8],O[I+11]=0):ArrayBuffer.isView(S)?O.set(S.subarray(0,O.length-I),I):S.toArray(O,I)}function f(S,O,I,G){let D=S.value,b=O+"_"+I;if(Array.isArray(D)){G[b]===void 0&&(G[b]=[]);let C=G[b],tt=!1;for(let j=0;j<D.length;j++)u(D[j],C,j)===!0&&(tt=!0);return tt}return u(D,G,b)}function u(S,O,I){if(O[I]===void 0)return typeof S=="number"||typeof S=="boolean"?O[I]=S:ArrayBuffer.isView(S)?O[I]=S.slice():O[I]=S.clone(),!0;{let G=O[I];if(typeof S=="number"||typeof S=="boolean"){if(G!==S)return O[I]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(G.equals(S)===!1)return G.copy(S),!0}}return!1}function p(S){let O=S.uniforms,I=0,G=16;for(let b=0,C=O.length;b<C;b++){let tt=Array.isArray(O[b])?O[b]:[O[b]];for(let j=0,W=tt.length;j<W;j++){let V=tt[j],X=Array.isArray(V.value)?V.value:[V.value],y=Array.isArray(O[b])||Array.isArray(V.value),P=I;for(let N=0,k=X.length;N<k;N++){let T=X[N],F=x(T,y),z=I%G,it=z%F.boundary,At=z+it;I+=it,At!==0&&G-At<F.storage&&(I+=G-At),N===0&&(P=I),I+=F.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((I-P)/Float32Array.BYTES_PER_ELEMENT),V.__offset=P}}let D=I%G;return D>0&&(I+=G-D),S.__size=I,S.__cache={},this}function x(S,O){let I={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(I.boundary=4,I.storage=4):S.isVector2?(I.boundary=8,I.storage=8):S.isVector3||S.isColor?(I.boundary=16,I.storage=12):S.isVector4?(I.boundary=16,I.storage=16):S.isMatrix3?(I.boundary=16,I.storage=48):S.isMatrix4?(I.boundary=16,I.storage=64):S.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(I.boundary=16,I.storage=S.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",S),O===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function m(S){let O=S.target;O.removeEventListener("dispose",m),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:c,dispose:g}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xs=null;function u_(){return Xs===null&&(Xs=new Ja(f_,16,16,Gr,As),Xs.name="DFG_LUT",Xs.minFilter=Oi,Xs.magFilter=Oi,Xs.wrapS=Os,Xs.wrapT=Os,Xs.generateMipmaps=!1,Xs.needsUpdate=!0),Xs}var Ih=class{constructor(t={}){let{canvas:e=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Vi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([$l,Jl,Zl]),g=new Set([Vi,ws,oa,fo,Xl,ql]),S=new Uint32Array(4),O=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},G=null,D=null,b=[],C=[],tt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,W=!1,V=null,X=null,y=null,P=null;this._outputColorSpace=Si;let J=0,N=0,k=null,T=-1,F=null,z=new Xn,it=new Xn,At=null,st=new qe(0),Ct=0,Et=e.width,Nt=e.height,Ht=1,at=null,kt=null,q=new Xn(0,0,Et,Nt),H=new Xn(0,0,Et,Nt),rt=!1,mt=new Ur,zt=new bl,It=!1,Dt=!1,Ut=new Sn,lt=new Bt,yt=new Xn,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Lt(){return k===null?Ht:1}let Z=n;function fe(U,dt){return e.getContext(U,dt)}let Ee,de,ie,Re,ve,De,Y,R,Tt,re,jt,Me,oe,Qt,se,ft,K,Rt,te,we,xe,be,ye;try{let U={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",He,!1),e.addEventListener("webglcontextrestored",cn,!1),e.addEventListener("webglcontextcreationerror",Ce,!1),Z===null){let dt="webgl2";if(Z=fe(dt,U),Z===null)throw fe(dt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}hn()}catch(U){throw e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",cn,!1),e.removeEventListener("webglcontextcreationerror",Ce,!1),sn("WebGLRenderer: "+U.message),U}function hn(){Ee=new S2(Z),Ee.init(),xe=new r_(Z,Ee),de=new u2(Z,Ee,t,xe),ie=new i_(Z,Ee),de.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),X=Z.createFramebuffer(),y=Z.createFramebuffer(),P=Z.createFramebuffer(),Re=new T2(Z),ve=new Hx,De=new s_(Z,Ee,ie,ve,de,xe,Re),Y=new b2(j),R=new Rm(Z),be=new h2(Z,R),Tt=new w2(Z,R,Re,be),re=new R2(Z,Tt,R,be,Re),Rt=new E2(Z,de,De),se=new d2(ve),jt=new Vx(j,Y,Ee,de,be,se),Me=new l_(j,ve),oe=new Xx,Qt=new jx(Ee),K=new l2(j,Y,ie,re,p,l),ft=new n_(j,re,de),ye=new h_(Z,Re,de,ie),te=new f2(Z,Ee,Re),we=new A2(Z,Ee,Re),Re.programs=jt.programs,j.capabilities=de,j.extensions=Ee,j.properties=ve,j.renderLists=oe,j.shadowMap=ft,j.state=ie,j.info=Re}x!==Vi&&(tt=new I2(x,e.width,e.height,c,s,r));let ue=new Eu(j,Z);this.xr=ue,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let U=Ee.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ee.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(U){U!==void 0&&(Ht=U,this.setSize(Et,Nt,!1))},this.getSize=function(U){return U.set(Et,Nt)},this.setSize=function(U,dt,Zt=!0){if(ue.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=U,Nt=dt,e.width=Math.floor(U*Ht),e.height=Math.floor(dt*Ht),Zt===!0&&(e.style.width=U+"px",e.style.height=dt+"px"),tt!==null&&tt.setSize(e.width,e.height),this.setViewport(0,0,U,dt)},this.getDrawingBufferSize=function(U){return U.set(Et*Ht,Nt*Ht).floor()},this.setDrawingBufferSize=function(U,dt,Zt){Et=U,Nt=dt,Ht=Zt,e.width=Math.floor(U*Zt),e.height=Math.floor(dt*Zt),this.setViewport(0,0,U,dt)},this.setEffects=function(U){if(x===Vi){sn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let dt=0;dt<U.length;dt++)if(U[dt].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(z)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,dt,Zt,Ft){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,dt,Zt,Ft),ie.viewport(z.copy(q).multiplyScalar(Lt()).round())},this.getScissor=function(U){return U.copy(H)},this.setScissor=function(U,dt,Zt,Ft){U.isVector4?H.set(U.x,U.y,U.z,U.w):H.set(U,dt,Zt,Ft),ie.scissor(it.copy(H).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(U){ie.setScissorTest(rt=U)},this.setOpaqueSort=function(U){at=U},this.setTransparentSort=function(U){kt=U},this.getClearColor=function(U){return U.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(U=!0,dt=!0,Zt=!0){let Ft=0;if(U){let Wt=!1;if(k!==null){let Ae=k.texture.format;Wt=m.has(Ae)}if(Wt){let Ae=k.texture.type,Ne=g.has(Ae),Te=K.getClearColor(),Ie=K.getClearAlpha(),Be=Te.r,Qe=Te.g,fn=Te.b;Ne?(S[0]=Be,S[1]=Qe,S[2]=fn,S[3]=Ie,Z.clearBufferuiv(Z.COLOR,0,S)):(O[0]=Be,O[1]=Qe,O[2]=fn,O[3]=Ie,Z.clearBufferiv(Z.COLOR,0,O))}else Ft|=Z.COLOR_BUFFER_BIT}dt&&(Ft|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Zt&&(Ft|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ft!==0&&Z.clear(Ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),V=U},this.dispose=function(){e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",cn,!1),e.removeEventListener("webglcontextcreationerror",Ce,!1),K.dispose(),oe.dispose(),Qt.dispose(),De.dispose(),ve.dispose(),Y.dispose(),re.dispose(),Tt.dispose(),be.dispose(),ye.dispose(),jt.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ks),ue.removeEventListener("sessionend",ga),cs.stop()};function He(U){U.preventDefault(),au("WebGLRenderer: Context Lost."),W=!0}function cn(){au("WebGLRenderer: Context Restored."),W=!1;let U=Re.autoReset,dt=ft.enabled,Zt=ft.autoUpdate,Ft=ft.needsUpdate,Wt=ft.type;hn(),Re.autoReset=U,ft.enabled=dt,ft.autoUpdate=Zt,ft.needsUpdate=Ft,ft.type=Wt}function Ce(U){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function wn(U){let dt=U.target;dt.removeEventListener("dispose",wn),Qn(dt)}function Qn(U){ke(U),ve.remove(U)}function ke(U){let dt=ve.get(U).programs;dt!==void 0&&(dt.forEach(function(Zt){jt.releaseProgram(Zt)}),U.isShaderMaterial&&jt.releaseShaderCache(U))}this.renderBufferDirect=function(U,dt,Zt,Ft,Wt,Ae){dt===null&&(dt=ee);let Ne=Wt.isMesh&&Wt.matrixWorld.determinantAffine()<0,Te=Ls(U,dt,Zt,Ft,Wt);ie.setMaterial(Ft,Ne);let Ie=Zt.index,Be=1;if(Ft.wireframe===!0){if(Ie=Tt.getWireframeAttribute(Zt),Ie===void 0)return;Be=2}let Qe=Zt.drawRange,fn=Zt.attributes.position,Se=Qe.start*Be,We=(Qe.start+Qe.count)*Be;Ae!==null&&(Se=Math.max(Se,Ae.start*Be),We=Math.min(We,(Ae.start+Ae.count)*Be)),Ie!==null?(Se=Math.max(Se,0),We=Math.min(We,Ie.count)):fn!=null&&(Se=Math.max(Se,0),We=Math.min(We,fn.count));let Vn=We-Se;if(Vn<0||Vn===1/0)return;be.setup(Wt,Ft,Te,Zt,Ie);let Pn,In=te;if(Ie!==null&&(Pn=R.get(Ie),In=we,In.setIndex(Pn)),Wt.isMesh)Ft.wireframe===!0?(ie.setLineWidth(Ft.wireframeLinewidth*Lt()),In.setMode(Z.LINES)):In.setMode(Z.TRIANGLES);else if(Wt.isLine){let si=Ft.linewidth;si===void 0&&(si=1),ie.setLineWidth(si*Lt()),Wt.isLineSegments?In.setMode(Z.LINES):Wt.isLineLoop?In.setMode(Z.LINE_LOOP):In.setMode(Z.LINE_STRIP)}else Wt.isPoints?In.setMode(Z.POINTS):Wt.isSprite&&In.setMode(Z.TRIANGLES);if(Wt.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))In.renderMultiDraw(Wt._multiDrawStarts,Wt._multiDrawCounts,Wt._multiDrawCount);else{let si=Wt._multiDrawStarts,Fe=Wt._multiDrawCounts,ti=Wt._multiDrawCount,_n=Ie?R.get(Ie).bytesPerElement:1,Yi=ve.get(Ft).currentProgram.getUniforms();for(let ci=0;ci<ti;ci++)Yi.setValue(Z,"_gl_DrawID",ci),In.render(si[ci]/_n,Fe[ci])}else if(Wt.isInstancedMesh)In.renderInstances(Se,Vn,Wt.count);else if(Zt.isInstancedBufferGeometry){let si=Zt._maxInstanceCount!==void 0?Zt._maxInstanceCount:1/0,Fe=Math.min(Zt.instanceCount,si);In.renderInstances(Se,Vn,Fe)}else In.render(Se,Vn)};function Is(U,dt,Zt,Ft){V!==null&&U.isNodeMaterial&&V.setObject(Ft,U),It===!0&&se.setState(U,Zt,!1),U.transparent===!0&&U.side===Gi&&U.forceSinglePass===!1?(U.side=wi,U.needsUpdate=!0,jn(U,dt,Ft),U.side=kr,U.needsUpdate=!0,jn(U,dt,Ft),U.side=Gi):jn(U,dt,Ft)}this.compile=function(U,dt,Zt=null){Zt===null&&(Zt=U),V!==null&&V.renderStart(U,dt,Zt),D=Qt.get(Zt),D.init(dt),C.push(D),Zt.traverseVisible(function(Wt){Wt.isLight&&Wt.layers.test(dt.layers)&&(D.pushLight(Wt),Wt.castShadow&&D.pushShadow(Wt))}),U!==Zt&&U.traverseVisible(function(Wt){Wt.isLight&&Wt.layers.test(dt.layers)&&(D.pushLight(Wt),Wt.castShadow&&D.pushShadow(Wt))}),D.setupLights(),V!==null&&V.updateLights(D.state.lightsArray),Dt=this.localClippingEnabled,It=se.init(this.clippingPlanes,Dt),It===!0&&se.setGlobalState(this.clippingPlanes,dt),V!==null&&ft.render(D.state.shadowsArray,Zt,dt);let Ft=new Set;return U.traverse(function(Wt){if(!(Wt.isMesh||Wt.isPoints||Wt.isLine||Wt.isSprite))return;let Ae=Wt.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let Te=Ae[Ne];Is(Te,Zt,dt,Wt),Ft.add(Te)}else Is(Ae,Zt,dt,Wt),Ft.add(Ae)}),D=C.pop(),V!==null&&V.renderEnd(),Ft},this.compileAsync=function(U,dt,Zt=null){let Ft=this.compile(U,dt,Zt);return new Promise(Wt=>{function Ae(){if(Ft.forEach(function(Ne){let Ie=ve.get(Ne).currentProgram;(Ie===void 0||Ie.isReady())&&Ft.delete(Ne)}),Ft.size===0){Wt(U);return}setTimeout(Ae,10)}Ee.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Di=null;function Zr(U){Di&&Di(U)}function Ks(){cs.stop()}function ga(){cs.start()}let cs=new Zp;cs.setAnimationLoop(Zr),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(U){Di=U,ue.setAnimationLoop(U),U===null?cs.stop():cs.start()},ue.addEventListener("sessionstart",Ks),ue.addEventListener("sessionend",ga),this.render=function(U,dt){if(dt!==void 0&&dt.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;V!==null&&V.renderStart(U,dt);let Zt=ue.enabled===!0&&ue.isPresenting===!0,Ft=tt!==null&&(k===null||Zt)&&tt.begin(j,k);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(dt),dt=ue.getCamera()),U.isScene===!0&&U.onBeforeRender(j,U,dt,k),D=Qt.get(U,C.length),D.init(dt),D.state.textureUnits=De.getTextureUnits(),C.push(D),Ut.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),dt.isArrayCamera?zt.setFromArrayCamera(dt):mt.setFromProjectionMatrix(Ut,ps,dt.reversedDepth),Dt=this.localClippingEnabled,It=se.init(this.clippingPlanes,Dt),G=oe.get(U,b.length),G.init(),b.push(G),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=j.xr.getDepthSensingMesh();Ne!==null&&Ps(Ne,dt,-1/0,j.sortObjects)}Ps(U,dt,0,j.sortObjects),G.finish(),V!==null&&V.updateLights(D.state.lightsArray),j.sortObjects===!0&&G.sort(at,kt),_t=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,_t&&K.addToRenderList(G,U),this.info.autoReset===!0&&this.info.reset(),It===!0&&se.beginShadows();let Wt=D.state.shadowsArray;if(ft.render(Wt,U,dt),It===!0&&se.endShadows(),(Ft&&tt.hasRenderPass())===!1){let Ne=G.opaque,Te=G.transmissive;if(D.setupLights(),dt.isArrayCamera){let Ie=dt.cameras;if(Te.length>0)for(let Be=0,Qe=Ie.length;Be<Qe;Be++){let fn=Ie[Be];vr(Ne,Te,U,fn)}_t&&K.render(U);for(let Be=0,Qe=Ie.length;Be<Qe;Be++){let fn=Ie[Be];yr(G,U,fn,fn.viewport)}}else Te.length>0&&vr(Ne,Te,U,dt),_t&&K.render(U),yr(G,U,dt)}k!==null&&N===0&&(De.updateMultisampleRenderTarget(k),De.updateRenderTargetMipmap(k)),Ft&&tt.end(j),U.isScene===!0&&U.onAfterRender(j,U,dt),be.resetDefaultState(),T=-1,F=null,C.pop(),C.length>0?(D=C[C.length-1],De.setTextureUnits(D.state.textureUnits),It===!0&&se.setGlobalState(j.clippingPlanes,D.state.camera)):D=null,b.pop(),b.length>0?G=b[b.length-1]:G=null,V!==null&&V.renderEnd()};function Ps(U,dt,Zt,Ft){if(U.visible===!1)return;if(U.layers.test(dt.layers)){if(U.isGroup)Zt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(dt);else if(U.isLight)D.pushLight(U),U.castShadow&&D.pushShadow(U);else if(U.isSprite){let Ne=dt.isArrayCamera?zt:mt;if(!U.frustumCulled||U.intersectsFrustum(Ne)){Ft&&yt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ut);let Te=re.update(U),Ie=U.material;Ie.visible&&G.push(U,Te,Ie,Zt,yt.z,null,dt)}}else if(U.isMesh||U.isLine||U.isPoints){let Ne=dt.isArrayCamera?zt:mt;if(!U.frustumCulled||U.intersectsFrustum(Ne)){let Te=re.update(U),Ie=U.material;if(Ft&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),yt.copy(U.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),yt.copy(Te.boundingSphere.center)),yt.applyMatrix4(U.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ie)){let Be=Te.groups;for(let Qe=0,fn=Be.length;Qe<fn;Qe++){let Se=Be[Qe],We=Ie[Se.materialIndex];We&&We.visible&&G.push(U,Te,We,Zt,yt.z,Se,dt)}}else Ie.visible&&G.push(U,Te,Ie,Zt,yt.z,null,dt)}}}let Ae=U.children;for(let Ne=0,Te=Ae.length;Ne<Te;Ne++)Ps(Ae[Ne],dt,Zt,Ft)}function yr(U,dt,Zt,Ft){let{opaque:Wt,transmissive:Ae,transparent:Ne}=U;D.setupLightsView(Zt),It===!0&&se.setGlobalState(j.clippingPlanes,Zt),Ft&&ie.viewport(z.copy(Ft)),Wt.length>0&&Ye(Wt,dt,Zt),Ae.length>0&&Ye(Ae,dt,Zt),Ne.length>0&&Ye(Ne,dt,Zt),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function vr(U,dt,Zt,Ft){if((Zt.isScene===!0?Zt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[Ft.id]===void 0){let Se=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[Ft.id]=new es(1,1,{generateMipmaps:!0,type:Se?As:Vi,minFilter:ur,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let Ae=D.state.transmissionRenderTarget[Ft.id],Ne=Ft.viewport||z;Ae.setSize(Ne.z*j.transmissionResolutionScale,Ne.w*j.transmissionResolutionScale);let Te=j.getRenderTarget(),Ie=j.getActiveCubeFace(),Be=j.getActiveMipmapLevel();j.setRenderTarget(Ae),j.getClearColor(st),Ct=j.getClearAlpha(),Ct<1&&j.setClearColor(16777215,.5),j.clear(),_t&&K.render(Zt);let Qe=j.toneMapping;j.toneMapping=Ws;let fn=Ft.viewport;if(Ft.viewport!==void 0&&(Ft.viewport=void 0),D.setupLightsView(Ft),It===!0&&se.setGlobalState(j.clippingPlanes,Ft),Ye(U,Zt,Ft),De.updateMultisampleRenderTarget(Ae),De.updateRenderTargetMipmap(Ae),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let We=0,Vn=dt.length;We<Vn;We++){let Pn=dt[We],{object:In,geometry:si,material:Fe,group:ti}=Pn;if(Fe.side===Gi&&In.layers.test(Ft.layers)){let _n=Fe.side;Fe.side=wi,Fe.needsUpdate=!0,yo(In,Zt,Ft,si,Fe,ti),Fe.side=_n,Fe.needsUpdate=!0,Se=!0}}Se===!0&&(De.updateMultisampleRenderTarget(Ae),De.updateRenderTargetMipmap(Ae))}j.setRenderTarget(Te,Ie,Be),j.setClearColor(st,Ct),fn!==void 0&&(Ft.viewport=fn),j.toneMapping=Qe}function Ye(U,dt,Zt){let Ft=dt.isScene===!0?dt.overrideMaterial:null;for(let Wt=0,Ae=U.length;Wt<Ae;Wt++){let Ne=U[Wt],{object:Te,geometry:Ie,group:Be}=Ne,Qe=Ne.material;Qe.allowOverride===!0&&Ft!==null&&(Qe=Ft),Te.layers.test(Zt.layers)&&yo(Te,dt,Zt,Ie,Qe,Be)}}function yo(U,dt,Zt,Ft,Wt,Ae){V!==null&&Wt.isNodeMaterial&&V.setObject(U,Wt),U.onBeforeRender(j,dt,Zt,Ft,Wt,Ae),U.modelViewMatrix.multiplyMatrices(Zt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Wt.onBeforeRender(j,dt,Zt,Ft,U,Ae),Wt.transparent===!0&&Wt.side===Gi&&Wt.forceSinglePass===!1?(Wt.side=wi,Wt.needsUpdate=!0,j.renderBufferDirect(Zt,dt,Ft,Wt,U,Ae),Wt.side=kr,Wt.needsUpdate=!0,j.renderBufferDirect(Zt,dt,Ft,Wt,U,Ae),Wt.side=Gi):j.renderBufferDirect(Zt,dt,Ft,Wt,U,Ae),U.onAfterRender(j,dt,Zt,Ft,Wt,Ae)}function Tc(U){let dt=0;for(let Zt of U)Zt.texture!==null&&dt++;return dt}function jn(U,dt,Zt){dt.isScene!==!0&&(dt=ee);let Ft=ve.get(U),Wt=D.state.lights,Ae=D.state.shadowsArray,Ne=Wt.state.version,Te=jt.getParameters(U,Wt.state,Ae,dt,Zt,D.state.lightProbeGridArray),Ie=jt.getProgramCacheKey(Te),Be=Ft.programs;Ft.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?dt.environment:null,Ft.fog=dt.fog;let Qe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Ft.envMap=Y.get(U.envMap||Ft.environment,Qe),Ft.envMapRotation=Ft.environment!==null&&U.envMap===null?dt.environmentRotation:U.envMapRotation,Be===void 0&&(U.addEventListener("dispose",wn),Be=new Map,Ft.programs=Be,Ft.programVariants=new Map);let fn=Be.get(Ie);if(fn!==void 0){if(Ft.currentProgram===fn&&Ft.lightsStateVersion===Ne)return xa(U,Te),fn}else Te.uniforms=jt.getUniforms(U),V!==null&&U.isNodeMaterial&&V.build(U,Zt,Te),U.onBeforeCompile(Te,j),fn=jt.acquireProgram(Te,Ie),Be.set(Ie,fn),Ft.uniforms=Te.uniforms;let Se=Ft.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Se.clippingPlanes=se.uniform),xa(U,Te),Ft.needsLights=Ec(U),Ft.lightsStateVersion=Ne,Ft.needsLights&&(Se.ambientLightColor.value=Wt.state.ambient,Se.lightProbe.value=Wt.state.probe,Se.sunLights.value=Wt.state.sun,Se.sunLightShadows.value=Wt.state.sunShadow,Se.directionalLights.value=Wt.state.directional,Se.directionalLightShadows.value=Wt.state.directionalShadow,Se.spotLights.value=Wt.state.spot,Se.spotLightShadows.value=Wt.state.spotShadow,Se.rectAreaLights.value=Wt.state.rectArea,Se.ltc_1.value=Wt.state.rectAreaLTC1,Se.ltc_2.value=Wt.state.rectAreaLTC2,Se.pointLights.value=Wt.state.point,Se.pointLightShadows.value=Wt.state.pointShadow,Se.hemisphereLights.value=Wt.state.hemi,Se.sunShadowMatrix.value=Wt.state.sunShadowMatrix,Se.sunShadowCascade.value=Wt.state.sunShadowCascade,Se.directionalShadowMatrix.value=Wt.state.directionalShadowMatrix,Se.spotLightMatrix.value=Wt.state.spotLightMatrix,Se.spotLightMap.value=Wt.state.spotLightMap,Se.pointShadowMatrix.value=Wt.state.pointShadowMatrix),Ft.numLightProbeGrids=Tc(D.state.lightProbeGridArray),Ft.currentProgram=fn,Ft.uniformsList=null,fn}function Ai(U,dt,Zt,Ft,Wt){let Ae=ve.get(U),Ne=Ae.currentProgram.id+","+Ft+","+Wt,Te=Ae.programVariants.get(Ne);return Te===void 0?(Te=jn(U,dt,Zt),Ae.programVariants.set(Ne,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Ft,Ae.toneMapping=Wt),Te}function tn(U){if(U.uniformsList===null){let dt=U.currentProgram.getUniforms();U.uniformsList=aa.seqWithValue(dt.seq,U.uniforms)}return U.uniformsList}function xa(U,dt){let Zt=ve.get(U);Zt.outputColorSpace=dt.outputColorSpace,Zt.batching=dt.batching,Zt.batchingColor=dt.batchingColor,Zt.instancing=dt.instancing,Zt.instancingColor=dt.instancingColor,Zt.instancingMorph=dt.instancingMorph,Zt.skinning=dt.skinning,Zt.morphTargets=dt.morphTargets,Zt.morphNormals=dt.morphNormals,Zt.morphColors=dt.morphColors,Zt.morphTargetsCount=dt.morphTargetsCount,Zt.numClippingPlanes=dt.numClippingPlanes,Zt.numIntersection=dt.numClipIntersection,Zt.vertexAlphas=dt.vertexAlphas,Zt.vertexTangents=dt.vertexTangents,Zt.toneMapping=dt.toneMapping}function Ls(U,dt,Zt,Ft,Wt){dt.isScene!==!0&&(dt=ee),De.resetTextureUnits();let Ae=dt.fog,Ne=Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial||Ft.isMeshPhongMaterial?dt.environment:null,Te=k===null?j.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:vn.workingColorSpace,Ie=Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial&&!Ft.envMap||Ft.isMeshPhongMaterial&&!Ft.envMap,Be=Y.get(Ft.envMap||Ne,Ie),Qe=Ft.vertexColors===!0&&!!Zt.attributes.color&&Zt.attributes.color.itemSize===4,fn=!!Zt.attributes.tangent&&(!!Ft.normalMap||Ft.anisotropy>0),Se=!!Zt.morphAttributes.position,We=!!Zt.morphAttributes.normal,Vn=!!Zt.morphAttributes.color,Pn=Ws;Ft.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pn=j.toneMapping);let In=Zt.morphAttributes.position||Zt.morphAttributes.normal||Zt.morphAttributes.color,si=In!==void 0?In.length:0,Fe=ve.get(Ft),ti=D.state.lights;if(It===!0&&(Dt===!0||U!==F)){let Fn=U===F&&Ft.id===T;se.setState(Ft,U,Fn)}let _n=!1,Yi=!1;Ft.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==ti.state.version||Wt.isBatchedMesh&&Fe.batching===!1||!Wt.isBatchedMesh&&Fe.batching===!0||Wt.isBatchedMesh&&Fe.batchingColor===!0&&Wt._colorsTexture===null||Wt.isBatchedMesh&&Fe.batchingColor===!1&&Wt._colorsTexture!==null||Wt.isInstancedMesh&&Fe.instancing===!1||!Wt.isInstancedMesh&&Fe.instancing===!0||Wt.isSkinnedMesh&&Fe.skinning===!1||!Wt.isSkinnedMesh&&Fe.skinning===!0||Wt.isInstancedMesh&&Fe.instancingColor===!0&&Wt.instanceColor===null||Wt.isInstancedMesh&&Fe.instancingColor===!1&&Wt.instanceColor!==null||Wt.isInstancedMesh&&Fe.instancingMorph===!0&&Wt.morphTexture===null||Wt.isInstancedMesh&&Fe.instancingMorph===!1&&Wt.morphTexture!==null||Fe.envMap!==Be||Ft.fog===!0&&Fe.fog!==Ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==Qe||Fe.vertexTangents!==fn||Fe.morphTargets!==Se||Fe.morphNormals!==We||Fe.morphColors!==Vn||Fe.morphTargetsCount!==si||Fe.numLightProbeGrids!==Tc(D.state.lightProbeGridArray)?_n=!0:(Fe.outputColorSpace!==Te||Fe.toneMapping!==Pn)&&(Yi=!0):(_n=!0,Fe.__version=Ft.version);let ci=Fe.currentProgram;(_n===!0||Yi===!0)&&(ci=Yi===!0?Ai(Ft,dt,Wt,Te,Pn):jn(Ft,dt,Wt),V&&Ft.isNodeMaterial&&V.onUpdateProgram(Ft,ci,Fe));let Ni=!1,zi=!1,Zi=!1,un=ci.getUniforms(),Hn=Fe.uniforms;if(ie.useProgram(ci.program)&&(Ni=!0,zi=!0,Zi=!0),Ft.id!==T&&(T=Ft.id,zi=!0),Ni||F!==U){ie.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),un.setValue(Z,"projectionMatrix",U.projectionMatrix),un.setValue(Z,"viewMatrix",U.matrixWorldInverse);let Nn=un.map.cameraPosition;Nn!==void 0&&Nn.setValue(Z,lt.setFromMatrixPosition(U.matrixWorld)),de.logarithmicDepthBuffer&&un.setValue(Z,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Ft.isMeshPhongMaterial||Ft.isMeshToonMaterial||Ft.isMeshLambertMaterial||Ft.isMeshBasicMaterial||Ft.isMeshStandardMaterial||Ft.isShaderMaterial)&&un.setValue(Z,"isOrthographic",U.isOrthographicCamera===!0),F!==U&&(F=U,zi=!0,Zi=!0)}if(Fe.needsLights&&(ti.state.sunShadowMap.length>0&&un.setValue(Z,"sunShadowMap",ti.state.sunShadowMap,De),ti.state.directionalShadowMap.length>0&&un.setValue(Z,"directionalShadowMap",ti.state.directionalShadowMap,De),ti.state.spotShadowMap.length>0&&un.setValue(Z,"spotShadowMap",ti.state.spotShadowMap,De),ti.state.pointShadowMap.length>0&&un.setValue(Z,"pointShadowMap",ti.state.pointShadowMap,De)),Wt.isSkinnedMesh){un.setOptional(Z,Wt,"bindMatrix"),un.setOptional(Z,Wt,"bindMatrixInverse");let Fn=Wt.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),un.setValue(Z,"boneTexture",Fn.boneTexture,De))}Wt.isBatchedMesh&&(un.setOptional(Z,Wt,"batchingTexture"),un.setValue(Z,"batchingTexture",Wt._matricesTexture,De),un.setOptional(Z,Wt,"batchingIdTexture"),un.setValue(Z,"batchingIdTexture",Wt._indirectTexture,De),un.setOptional(Z,Wt,"batchingColorTexture"),Wt._colorsTexture!==null&&un.setValue(Z,"batchingColorTexture",Wt._colorsTexture,De));let yi=Zt.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Rt.update(Wt,Zt,ci),(zi||Fe.receiveShadow!==Wt.receiveShadow)&&(Fe.receiveShadow=Wt.receiveShadow,un.setValue(Z,"receiveShadow",Wt.receiveShadow)),(Ft.isMeshStandardMaterial||Ft.isMeshLambertMaterial||Ft.isMeshPhongMaterial)&&Ft.envMap===null&&dt.environment!==null&&(Hn.envMapIntensity.value=dt.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=u_()),zi){if(un.setValue(Z,"toneMappingExposure",j.toneMappingExposure),Fe.needsLights&&_a(Hn,Zi),Ae&&Ft.fog===!0&&Me.refreshFogUniforms(Hn,Ae),Me.refreshMaterialUniforms(Hn,Ft,Ht,Nt,D.state.transmissionRenderTarget[U.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Fn=I,Nn=0;for(let En of D.state.lightProbeGridArray)En.texture!==null&&(Fn.textures[Nn]=En.texture,Fn.min[Nn]=En.boundingBox.min,Fn.max[Nn]=En.boundingBox.max,Fn.resolution[Nn]=En.resolution,Nn++);for(let En in Fn)Fn[En].length=Nn;Hn.probesSH.value=Fn.textures,Hn.probesMin.value=Fn.min,Hn.probesMax.value=Fn.max,Hn.probesResolution.value=Fn.resolution}aa.upload(Z,tn(Fe),Hn,De)}if(Ft.isShaderMaterial&&Ft.uniformsNeedUpdate===!0&&(aa.upload(Z,tn(Fe),Hn,De),Ft.uniformsNeedUpdate=!1),Ft.isSpriteMaterial&&un.setValue(Z,"center",Wt.center),un.setValue(Z,"modelViewMatrix",Wt.modelViewMatrix),un.setValue(Z,"normalMatrix",Wt.normalMatrix),un.setValue(Z,"modelMatrix",Wt.matrixWorld),Ft.uniformsGroups!==void 0){let Fn=Ft.uniformsGroups;for(let Nn=0,En=Fn.length;Nn<En;Nn++){let vi=Fn[Nn];ye.update(vi,ci),ye.bind(vi,ci)}}return ci}function _a(U,dt){U.ambientLightColor.needsUpdate=dt,U.lightProbe.needsUpdate=dt,U.sunLights.needsUpdate=dt,U.sunLightShadows.needsUpdate=dt,U.directionalLights.needsUpdate=dt,U.directionalLightShadows.needsUpdate=dt,U.pointLights.needsUpdate=dt,U.pointLightShadows.needsUpdate=dt,U.spotLights.needsUpdate=dt,U.spotLightShadows.needsUpdate=dt,U.rectAreaLights.needsUpdate=dt,U.hemisphereLights.needsUpdate=dt}function Ec(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(U,dt,Zt){let Ft=ve.get(U);Ft.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Ft.__autoAllocateDepthBuffer===!1&&(Ft.__useRenderToTexture=!1),ve.get(U.texture).__webglTexture=dt,ve.get(U.depthTexture).__webglTexture=Ft.__autoAllocateDepthBuffer?void 0:Zt,Ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,dt){let Zt=ve.get(U);Zt.__webglFramebuffer=dt,Zt.__useDefaultFramebuffer=dt===void 0},this.setRenderTarget=function(U,dt=0,Zt=0){k=U,J=dt,N=Zt;let Ft=null,Wt=!1,Ae=!1;if(U){let Te=ve.get(U);if(Te.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(Z.FRAMEBUFFER,Te.__webglFramebuffer),z.copy(U.viewport),it.copy(U.scissor),At=U.scissorTest,ie.viewport(z),ie.scissor(it),ie.setScissorTest(At),T=-1;return}else if(Te.__webglFramebuffer===void 0)De.setupRenderTarget(U);else if(Te.__hasExternalTextures)De.rebindTextures(U,ve.get(U.texture).__webglTexture,ve.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Qe=U.depthTexture;if(Te.__boundDepthTexture!==Qe){if(Qe!==null&&ve.has(Qe)&&(U.width!==Qe.image.width||U.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(U)}}let Ie=U.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let Be=ve.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Be[dt])?Ft=Be[dt][Zt]:Ft=Be[dt],Wt=!0):U.samples>0&&De.useMultisampledRTT(U)===!1?Ft=ve.get(U).__webglMultisampledFramebuffer:Array.isArray(Be)?Ft=Be[Zt]:Ft=Be,z.copy(U.viewport),it.copy(U.scissor),At=U.scissorTest}else z.copy(q).multiplyScalar(Ht).floor(),it.copy(H).multiplyScalar(Ht).floor(),At=rt;if(Zt!==0&&(Ft=X),ie.bindFramebuffer(Z.FRAMEBUFFER,Ft)&&ie.drawBuffers(U,Ft),ie.viewport(z),ie.scissor(it),ie.setScissorTest(At),Wt){let Te=ve.get(U.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Te.__webglTexture,Zt)}else if(Ae){let Te=dt;for(let Ie=0;Ie<U.textures.length;Ie++){let Be=ve.get(U.textures[Ie]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ie,Be.__webglTexture,Zt,Te)}}else if(U!==null&&Zt!==0){let Te=ve.get(U.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Te.__webglTexture,Zt)}T=-1};function mi(U){let dt=ve.get(U);return(dt.__readFormat!==U.format||dt.__readType!==U.type)&&(dt.__readFormat=U.format,dt.__readType=U.type,dt.__formatReadable=de.textureFormatReadable(U.format),dt.__typeReadable=de.textureTypeReadable(U.type)),dt}this.readRenderTargetPixels=function(U,dt,Zt,Ft,Wt,Ae,Ne,Te=0){if(!(U&&U.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ve.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){ie.bindFramebuffer(Z.FRAMEBUFFER,Ie);try{let Be=U.textures[Te],Qe=Be.format,fn=Be.type;U.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Te);let Se=mi(Be);if(Se.__formatReadable===!1){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=U.width-Ft&&Zt>=0&&Zt<=U.height-Wt&&Z.readPixels(dt,Zt,Ft,Wt,xe.convert(Qe),xe.convert(fn),Ae)}finally{let Be=k!==null?ve.get(k).__webglFramebuffer:null;ie.bindFramebuffer(Z.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(U,dt,Zt,Ft,Wt,Ae,Ne,Te=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ve.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(dt>=0&&dt<=U.width-Ft&&Zt>=0&&Zt<=U.height-Wt){ie.bindFramebuffer(Z.FRAMEBUFFER,Ie);let Be=U.textures[Te],Qe=Be.format,fn=Be.type;U.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Te);let Se=mi(Be);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,We),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ae.byteLength,Z.STREAM_READ),Z.readPixels(dt,Zt,Ft,Wt,xe.convert(Qe),xe.convert(fn),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Vn=k!==null?ve.get(k).__webglFramebuffer:null;ie.bindFramebuffer(Z.FRAMEBUFFER,Vn);let Pn=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await vp(Z,Pn,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,We),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ae),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(We),Z.deleteSync(Pn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,dt=null,Zt=0){let Ft=Math.pow(2,-Zt),Wt=Math.floor(U.image.width*Ft),Ae=Math.floor(U.image.height*Ft),Ne=dt!==null?dt.x:0,Te=dt!==null?dt.y:0;De.setTexture2D(U,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,Zt,0,0,Ne,Te,Wt,Ae),ie.unbindTexture()},this.copyTextureToTexture=function(U,dt,Zt=null,Ft=null,Wt=0,Ae=0){let Ne,Te,Ie,Be,Qe,fn,Se,We,Vn,Pn=U.isCompressedTexture?U.mipmaps[Ae]:U.image;if(Zt!==null)Ne=Zt.max.x-Zt.min.x,Te=Zt.max.y-Zt.min.y,Ie=Zt.isBox3?Zt.max.z-Zt.min.z:1,Be=Zt.min.x,Qe=Zt.min.y,fn=Zt.isBox3?Zt.min.z:0;else{let un=Math.pow(2,-Wt);Ne=Math.floor(Pn.width*un),Te=Math.floor(Pn.height*un),U.isDataArrayTexture?Ie=Pn.depth:U.isData3DTexture?Ie=Math.floor(Pn.depth*un):Ie=1,Be=0,Qe=0,fn=0}Ft!==null?(Se=Ft.x,We=Ft.y,Vn=Ft.z):(Se=0,We=0,Vn=0);let In=xe.convert(dt.format),si=xe.convert(dt.type),Fe;dt.isData3DTexture?(De.setTexture3D(dt,0),Fe=Z.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(De.setTexture2DArray(dt,0),Fe=Z.TEXTURE_2D_ARRAY):(De.setTexture2D(dt,0),Fe=Z.TEXTURE_2D),ie.activeTexture(Z.TEXTURE0),ie.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,dt.flipY),ie.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),ie.pixelStorei(Z.UNPACK_ALIGNMENT,dt.unpackAlignment);let ti=ie.getParameter(Z.UNPACK_ROW_LENGTH),_n=ie.getParameter(Z.UNPACK_IMAGE_HEIGHT),Yi=ie.getParameter(Z.UNPACK_SKIP_PIXELS),ci=ie.getParameter(Z.UNPACK_SKIP_ROWS),Ni=ie.getParameter(Z.UNPACK_SKIP_IMAGES);ie.pixelStorei(Z.UNPACK_ROW_LENGTH,Pn.width),ie.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pn.height),ie.pixelStorei(Z.UNPACK_SKIP_PIXELS,Be),ie.pixelStorei(Z.UNPACK_SKIP_ROWS,Qe),ie.pixelStorei(Z.UNPACK_SKIP_IMAGES,fn);let zi=U.isDataArrayTexture||U.isData3DTexture,Zi=dt.isDataArrayTexture||dt.isData3DTexture;if(U.isDepthTexture){let un=ve.get(U),Hn=ve.get(dt),yi=ve.get(un.__renderTarget),Fn=ve.get(Hn.__renderTarget);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,yi.__webglFramebuffer),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Nn=0;Nn<Ie;Nn++)zi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ve.get(U).__webglTexture,Wt,fn+Nn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ve.get(dt).__webglTexture,Ae,Vn+Nn)),Z.blitFramebuffer(Be,Qe,Be+Ne,Qe+Te,Se,We,Se+Ne,We+Te,Z.DEPTH_BUFFER_BIT,Z.NEAREST);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(Wt!==0||U.isRenderTargetTexture||ve.has(U)){let un=ve.get(U),Hn=ve.get(dt);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,y),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,P);for(let yi=0;yi<Ie;yi++)zi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,un.__webglTexture,Wt,fn+yi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,un.__webglTexture,Wt),Zi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Hn.__webglTexture,Ae,Vn+yi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Hn.__webglTexture,Ae),Wt!==0?Z.blitFramebuffer(Be,Qe,Be+Ne,Qe+Te,Se,We,Se+Ne,We+Te,Z.COLOR_BUFFER_BIT,Z.NEAREST):Zi?Z.copyTexSubImage3D(Fe,Ae,Se,We,Vn+yi,Be,Qe,Ne,Te):Z.copyTexSubImage2D(Fe,Ae,Se,We,Be,Qe,Ne,Te);ie.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Zi?U.isDataTexture||U.isData3DTexture?Z.texSubImage3D(Fe,Ae,Se,We,Vn,Ne,Te,Ie,In,si,Pn.data):dt.isCompressedArrayTexture?Z.compressedTexSubImage3D(Fe,Ae,Se,We,Vn,Ne,Te,Ie,In,Pn.data):Z.texSubImage3D(Fe,Ae,Se,We,Vn,Ne,Te,Ie,In,si,Pn):U.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ae,Se,We,Ne,Te,In,si,Pn.data):U.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ae,Se,We,Pn.width,Pn.height,In,Pn.data):Z.texSubImage2D(Z.TEXTURE_2D,Ae,Se,We,Ne,Te,In,si,Pn);ie.pixelStorei(Z.UNPACK_ROW_LENGTH,ti),ie.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,_n),ie.pixelStorei(Z.UNPACK_SKIP_PIXELS,Yi),ie.pixelStorei(Z.UNPACK_SKIP_ROWS,ci),ie.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ni),Ae===0&&dt.generateMipmaps===!0&&dt.mipmapsAutoUpdate===!0&&Z.generateMipmap(Fe),ie.unbindTexture()},this.initRenderTarget=function(U){ve.get(U).__webglFramebuffer===void 0&&De.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?De.setTextureCube(U,0):U.isData3DTexture?De.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?De.setTexture2DArray(U,0):De.setTexture2D(U,0),ie.unbindTexture()},this.resetState=function(){J=0,N=0,k=null,ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=vn._getUnpackColorSpace()}};var Je=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ot=(i,t,e)=>i+(t-i)*e,yn=(i,t,e)=>{let n=Je((e-i)/(t-i));return n*n*(3-2*n)},Ke=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},zh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},_r=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),c=r*r*(3-2*r);return Ot(Ot(Ke(e,n),Ke(e+1,n),o),Ot(Ke(e,n+1),Ke(e+1,n+1),o),c)},la=(i,t)=>_r(i,t)*.6+_r(i*2.3+7,t*2.3+3)*.28+_r(i*5.1,t*5.1+9)*.12,po=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),da=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),mo=(i,t)=>{let e=r=>Math.hypot(1,da(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},r0=new Map,A=i=>{let t=r0.get(i);if(!t){let e=new qe(i);t=[e.r,e.g,e.b],r0.set(i,t)}return t},ut=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ni=(i,t,e)=>[Ot(i[0],t[0],e),Ot(i[1],t[1],e),Ot(i[2],t[2],e)],me=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],ot={x:0,y:0,z:0,rx:1,rz:0},Le=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],a=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],f=c*d-l*h,u=l*a-o*d,p=o*h-c*a,x=Math.hypot(f,u,p)||1;r=[f/x,u/x,p/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,c,l,a){let h=[t,e,n,t,n,s],d=[r,o,c,r,c,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...d[f]),this.c.push(...a)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,c,l,a){let h=(O,I,G)=>me(t,O,I,G),d=h(e,s,c),f=h(n,s,c),u=h(n,r,c),p=h(e,r,c),x=h(e,s,o),m=h(n,s,o),g=h(n,r,o),S=h(e,r,o);this.quad(d,f,u,p,l),this.quad(m,x,S,g,l),this.quad(f,m,g,u,l),this.quad(x,d,p,S,l),this.quad(p,u,g,S,a||l)}gable(t,e,n,s,r,o,c,l,a){let h=(S,O,I)=>me(t,S,O,I),d=(e+n)/2,f=h(e,s,c),u=h(n,s,c),p=h(d,s+r,c),x=h(e,s,o),m=h(n,s,o),g=h(d,s+r,o);this.quad(u,m,g,p,l),this.quad(x,f,p,g,l),this.tri(f,u,p,a),this.tri(m,x,g,a)}geo(){let t=new qn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("color",new ln(this.c,3)),t}get empty(){return!this.p.length}},os={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},d_={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves"},p_=(i,t)=>({...os[i],ex:[],...t}),ii=(i,t,...e)=>{for(let n of e)os[n]=p_(i,t)};ii("city",{},"wcity","mumbai");ii("coast",{hs:1.2},"ocean","subsea");os.ocean.oc=1;ii("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");ii("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");ii("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");ii("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");ii("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");ii("desert",{ex:[["camel",1.4]]},"jodhpur");ii("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");ii("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");ii("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");ii("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");ii("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");ii("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");ii("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");ii("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");ii("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");ii("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");ii("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");ii("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");ii("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in os)for(let t of["est","oc","mt","tc","lag","pine","pop","wf"])os[i][t]=os[i][t]||0;var m_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],Bn=120,Yn=8,Js=23,as=3.5,Sc=6.4,di=null,_o=.7,Ru=1.6,_i=.5,Ac=i=>i<.1?Ot(1.4,Ru,i/.1):i<.76?Ru:Ru*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),o0=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let c=Je((r-i[o][0])/e[o]),l=c*c,a=l*c;return i[o][1]*(2*a-3*l+1)+e[o]*s[o]*(a-2*l+c)+i[o+1][1]*(3*l-2*a)+e[o]*s[o+1]*(a-l)}},Ys=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Vr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],g_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Vr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Vr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Ys},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Vr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Vr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Ys},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Vr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Vr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Ys},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Ys},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Ys},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Ys},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Ys},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Vr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Vr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Ys},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Ys},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Ys}};function x_(i,t,e){let n=g_[i];if(Js=t?25:23,as=e?4.2:3.5,Sc=n?n.L:6.4,di=null,!n)return;let s=o0(n.top),r=o0(n.wid),o=c=>{for(let l=0;l<1;l+=.005)if(s(l)<c)return Math.asin(l)*2/Math.PI;return .8};di={top:s,wid:r,ls:Je(Sc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(Sc<4.5?.78:.7))]}}var Ii=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=di?Math.sin(t*Math.PI/2):0,o=as*(di?di.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),c=.16*s*s;return[n*Ac(e)*(di?di.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),_i+c+e*(o-c)]};function Wh(i){let t=i.g.map(([n,s])=>[n,A(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,A(r)]);return n=>{for(let c of e)if(n>=c[0]&&n<c[1])return c[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return ni(r[1],o[1],o[0]>r[0]?Je((n-r[0])/(o[0]-r[0])):0)}}function Dh(i,t){let e=[0,.05,.1,Nu,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function Dn(i,t,e,n,s,r,o,c,l=c){for(let a=0;a<o;a++){let h=a/o*6.2832,d=(a+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),p=Math.sin(d),x=Math.cos(d),m=n+f*r,g=s+u*r,S=n+p*r,O=s+x*r;i.squad([t,m,g],[e,m,g],[e,S,O],[t,S,O],[0,f,u],[0,f,u],[0,p,x],[0,p,x],c),l&&(i.tri([e,n,s],[e,S,O],[e,m,g],l),i.tri([t,n,s],[t,m,g],[t,S,O],l))}}function Gn(i,t,e,n,s,r,o,c,l=c){for(let a=0;a<o;a++){let h=a/o*6.2832,d=(a+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),p=Math.sin(d),x=Math.cos(d),m=t+u*r,g=e+f*r,S=t+x*r,O=e+p*r;i.squad([m,n,g],[m,s,g],[S,s,O],[S,n,O],[u,0,f],[u,0,f],[x,0,p],[x,0,p],c),i.tri([t,s,e],[S,s,O],[m,s,g],l)}}function $s(i,t,e,n,s){let r=(c,l)=>[c,l[1],l[0]],o=0;for(let c=0;c<4;c++){let l=n[c],a=n[(c+1)%4];o+=l[0]*a[1]-a[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(c=>r(e,c)),s),i.quad(...[...n].reverse().map(c=>r(t,c)),s);for(let c=0;c<4;c++){let l=n[c],a=n[(c+1)%4];i.quad(r(t,l),r(t,a),r(e,a),r(e,l),s)}}var js=.46,Rs=1.3,Nu=.16;function __(i){let t=new Le,e=A("#a9b1bb"),n=A("#5d6672"),s=A("#14181d"),r=A("#8b949f");if(Dn(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])Dn(t,o,o+.12,0,0,.3,i,r,A("#777f8a"));for(let o of[1,-1]){let c=(l,a)=>o>0?[l,a]:[-a,-l];Dn(t,...c(.765,.8),0,0,js+.032,i,e),Dn(t,...c(.8,.93),0,0,js,i,e,e),Dn(t,...c(.93,.938),0,0,js*.83,i,n);for(let l=0;l<6;l++){let a=l/6*6.2832;Dn(t,...c(.938,.946),Math.sin(a)*.255,Math.cos(a)*.255,.062,i>20?8:5,s)}Dn(t,...c(.938,.975),0,0,.15,i>20?12:6,r)}return t}function y_(i){let t=new Le,e=A("#4b5461"),n=A("#7a8491"),s=A("#1b2026"),r=A("#c9962e"),o=i?14:6;for(let c of[1,-1]){let l=(h,d)=>c>0?[h,d]:[-d,-h],a=(h,d,f,u)=>$s(t,...l(h,d),f,u);a(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);a(1.04,1.17,d([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),a(1.04,1.17,d([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),a(1.06,1.15,d([[.5,.46],[.5,.56],[Rs,.53],[Rs,.4]]),n),Dn(t,...l(.99,1.17),js,h*Rs,.145,o,e,n),Dn(t,...l(1.17,1.2),js,h*Rs,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Gn(t,c*1.1,h*Rs,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(ot,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(ot,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Gn(t,c*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Dn(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(ot,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(ot,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(ot,-1.04,1.04,.46,.7,-.28,.28,e);for(let c of[1,-1])t.box(ot,-.62,.28,.28,.66,c*.72-.24,c*.72+.24,s),t.box(ot,.3,.66,.4,.66,c*.86-.12,c*.86+.12,n);return t}function a0(i,t,e){let n=new Le,s=new Le,r=new Le,o=new Le,c=new Le,l=new Le,a=new Le,h=new Le,d=[],f=[],u=Wh(i),p=-Js/2,x=Js/2,m=t?p+Sc:p,g=Dh(i,!1),S=.2,O=A("#b9bfc8"),I=A("#12181f"),G=A("#0b1016"),D=A("#59616b"),b=H=>H>.93&&!i.rf?ni(u(1-H),O,.55):u(1-H),C=g.reduce((H,rt)=>Math.abs(rt-Nu)<Math.abs(H-Nu)?rt:H,9),tt=_i+C*as,j=[t?m+2.45:p+4,x-4],W=j.map(H=>[H-2.02,H+2.02]),V=H=>m-Sc*Math.sin(H*Math.PI/2),X=H=>[...H,...H.slice(0,-1).reverse().map(rt=>2-rt)],y=(H,rt)=>{let mt=Ii(Je(H-.004,0,2),rt),zt=Ii(Je(H+.004,0,2),rt),It=zt[1]-mt[1],Dt=mt[0]-zt[0],Ut=0,lt=Math.hypot(It,Dt)||1;if(It/=lt,Dt/=lt,rt>0){let ee=Math.min(1,rt+.02),_t=Math.max(0,rt-.02),Lt=Ii(H,ee),Z=Ii(H,_t),fe=V(ee)-V(_t)||-.01;Ut=-(It*(Lt[0]-Z[0])+Dt*(Lt[1]-Z[1]))/fe}let yt=Math.hypot(It,Dt,Ut)||1;return[It/yt,Dt/yt,Ut/yt]};{let H=X(g),rt=t?m:p+S,mt=x-S;for(let Dt=0;Dt<H.length-1;Dt++){let Ut=Ii(H[Dt],0),lt=Ii(H[Dt+1],0),yt=(H[Dt]+H[Dt+1])/2,ee=yt<=1?yt:2-yt,_t=y(H[Dt],0),Lt=y(H[Dt+1],0);for(let[Z,fe]of ee<C?[[rt,W[0][0]],[W[0][1],W[1][0]],[W[1][1],mt]]:[[rt,mt]])fe>Z&&n.squad([Ut[0],Ut[1],Z],[lt[0],lt[1],Z],[lt[0],lt[1],fe],[Ut[0],Ut[1],fe],_t,Lt,Lt,_t,b(ee))}let zt=(Dt,Ut,lt,yt,ee)=>{let _t=e?5:3,Lt=de=>{let ie=de/_t*Math.PI/2,Re=1-Math.cos(ie),ve=Math.sin(ie);return Z.map(De=>{let Y=Ii(De,lt),R=y(De,lt),Tt=Math.hypot(R[0],R[1])||1,re=R[0]/Tt,jt=R[1]/Tt;return{p:[Y[0]-re*yt*Re,Math.max(_i,Y[1]-jt*yt*Re),Dt+Ut*yt*ve],n:[re*Math.cos(ie),jt*Math.cos(ie),Ut*ve]}})},Z=lt?X(Dh(i,!0)):H,fe=Lt(0);for(let de=1;de<=_t;de++){let ie=Lt(de);for(let Re=0;Re<Z.length-1;Re++){let ve=(Z[Re]+Z[Re+1])/2,De=ee(ve<=1?ve:2-ve),Y=fe[Re],R=fe[Re+1],Tt=ie[Re+1],re=ie[Re];Ut>0?n.squad(Y.p,R.p,Tt.p,re.p,Y.n,R.n,Tt.n,re.n,De):n.squad(re.p,Tt.p,R.p,Y.p,re.n,Tt.n,R.n,Y.n,De)}fe=ie}let Ee=Z.length-1;for(let de=0;de<Ee/2;de++){let ie=fe[de].p,Re=fe[de+1].p,ve=fe[Ee-de-1].p,De=fe[Ee-de].p,Y=(Z[de]+Z[de+1])/2,R=ee(Y);Ut>0?n.quad(De,ie,Re,ve,R,[0,0,1]):n.quad(ie,De,ve,Re,R,[0,0,-1])}},It=Dt=>ut(b(Dt),.8);if(zt(x-S,1,0,S,It),!t)zt(p+S,-1,0,S,It);else{let Dt=X(Dh(i,e)),Ut=Dt.length-1,lt=Dt.map(yt=>{let ee=Ii(yt,1);return{p:[ee[0],ee[1],V(1)],n:y(yt,1)}});for(let yt=0;yt<Ut/2;yt++){let ee=lt[yt],_t=lt[yt+1],Lt=lt[Ut-yt-1],Z=lt[Ut-yt];n.squad(ee.p,Z.p,Lt.p,_t.p,ee.n,Z.n,Lt.n,_t.n,u(1-(Dt[yt]+Dt[yt+1])/2))}}}let P=(H,rt,mt,zt,It)=>n.quad([-H,rt,mt],[H,rt,mt],[H,rt,zt],[-H,rt,zt],It,[0,-1,0]);for(let[H,rt]of W)P(1.58,tt,H,rt,I),n.quad([-1.56,_i,H],[1.56,_i,H],[1.56,tt,H],[-1.56,tt,H],I,[0,0,1]),n.quad([1.56,_i,rt],[-1.56,_i,rt],[-1.56,tt,rt],[1.56,tt,rt],I,[0,0,-1]);P(1.4,_i,W[0][1],W[1][0],I);let J=(H,rt)=>Ac(Je((H-_i)/as,0,1))+rt,N=(H,rt,mt,zt,It)=>{let Dt=0,Ut=0;for(let lt of mt)Dt+=lt[0]/mt.length,Ut+=lt[1]/mt.length;for(let lt=0;lt<mt.length;lt++){let yt=mt[lt],ee=mt[(lt+1)%mt.length],_t=Lt=>[rt*J(Lt[1],zt),Lt[1],Lt[0]];rt>0?H.tri(_t([Dt,Ut]),_t(ee),_t(yt),It,[1,0,0]):H.tri(_t([Dt,Ut]),_t(yt),_t(ee),It,[-1,0,0])}},k=(H,rt,mt,zt,It,Dt=e?4:2)=>{let Ut=[];for(let[lt,yt,ee]of[[rt-It,zt-It,0],[H+It,zt-It,1],[H+It,mt+It,2],[rt-It,mt+It,3]])for(let _t=0;_t<=Dt;_t++){let Lt=(ee+_t/Dt)*Math.PI/2;Ut.push([lt+Math.cos(Lt)*It,yt+Math.sin(Lt)*It])}return Ut},T=(H,rt,mt,zt,It,Dt,Ut,lt)=>{let yt=[It,...g.filter(ee=>ee>It+.002&&ee<Dt-.002),Dt];for(let ee=0;ee<yt.length-1;ee++){let _t=Ii(yt[ee],0),Lt=Ii(yt[ee+1],0),Z=rt*(_t[0]+Ut),fe=rt*(Lt[0]+Ut);rt>0?H.quad([Z,_t[1],zt],[Z,_t[1],mt],[fe,Lt[1],mt],[fe,Lt[1],zt],lt):H.quad([Z,_t[1],mt],[Z,_t[1],zt],[fe,Lt[1],zt],[fe,Lt[1],mt],lt)}},F=H=>_i+H*as;if(t){let H=Dh(i,e),rt=X(H),mt=[];{let Ut=e?44:20;for(let lt=0;lt<=Ut;lt++)mt.push(1-Math.pow(1-lt/Ut,1.25))}for(let Ut=0;Ut<mt.length-1;Ut++){let lt=mt[Ut],yt=mt[Ut+1],ee=(lt+yt)/2;for(let _t=0;_t<rt.length-1;_t++){let Lt=Ii(rt[_t],lt),Z=Ii(rt[_t+1],lt),fe=Ii(rt[_t+1],yt),Ee=Ii(rt[_t],yt),de=(rt[_t]+rt[_t+1])/2,ie=de<=1?de:2-de;n.squad([Ee[0],Ee[1],V(yt)],[fe[0],fe[1],V(yt)],[Z[0],Z[1],V(lt)],[Lt[0],Lt[1],V(lt)],y(rt[_t],yt),y(rt[_t+1],yt),y(rt[_t+1],lt),y(rt[_t],lt),ni(b(ie),u(1-ie),yn(.02,.2,lt)))}}let zt=(Ut,lt,yt,ee,_t,Lt)=>It(Ut,(Z,fe)=>[Ot(Ot(lt[0][0],lt[1][0],Z),Ot(lt[3][0],lt[2][0],Z),fe),Ot(Ot(lt[0][1],lt[1][1],Z),Ot(lt[3][1],lt[2][1],Z),fe)],yt,ee,_t,Lt),It=(Ut,lt,yt,ee,_t=6,Lt=3)=>{let Z=(fe,Ee)=>{let[de,ie]=lt(fe,Ee),Re=Ii(de,ie),ve=y(de,ie);return[[Re[0]+ve[0]*yt,Re[1]+ve[1]*yt,V(ie)+ve[2]*yt],ve]};for(let fe=0;fe<_t;fe++)for(let Ee=0;Ee<Lt;Ee++){let de=Z(fe/_t,Ee/Lt),ie=Z((fe+1)/_t,Ee/Lt),Re=Z((fe+1)/_t,(Ee+1)/Lt),ve=Z(fe/_t,(Ee+1)/Lt),De=[0,1,2].map(Tt=>ie[0][Tt]-de[0][Tt]),Y=[0,1,2].map(Tt=>Re[0][Tt]-de[0][Tt]);(De[1]*Y[2]-De[2]*Y[1])*de[1][0]+(De[2]*Y[0]-De[0]*Y[2])*de[1][1]+(De[0]*Y[1]-De[1]*Y[0])*de[1][2]>0?Ut.squad(de[0],ie[0],Re[0],ve[0],de[1],ie[1],Re[1],ve[1],ee):Ut.squad(ve[0],Re[0],ie[0],de[0],ve[1],Re[1],ie[1],de[1],ee)}},Dt=Ut=>(lt,yt)=>{let ee=(yt-.5)*2,_t=Ot(di?di.w[0]:.27,di?di.w[1]:.78,yt)+ee*Ut*.5,Lt=Math.pow(Math.max(0,1-Math.pow(Math.abs(ee),3.2)),.5)*(.245-.07*Math.abs(ee))+Ut;return[1+(lt*2-1)*Lt,_t]};It(s,Dt(.012),.012,D,e?28:12,e?48:20),It(r,Dt(0),.022,G,e?28:12,e?48:20);for(let Ut of[0,1]){let lt=Lt=>Ut?2-Lt:Lt,yt=Lt=>Lt.map(Z=>[lt(Z[0]),Z[1]]),ee=Lt=>yt(di?Lt.map(Z=>[Z[0],1-(1-Z[1])*di.ls]):Lt),_t=Lt=>di?Ot(di.w[0],di.w[1],(Lt-.27)/.51):Lt;zt(r,ee([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,G,8,3),zt(a,ee([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),zt(a,ee([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),zt(h,ee([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),zt(r,yt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,G,4,3),zt(s,yt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,D,14,1),zt(s,yt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,D,1,8);for(let[Lt,Z]of[[[.955,.735],[.86,.56]]])zt(s,yt([[Lt[0],_t(Lt[1])],[Z[0],_t(Z[1])],[Z[0]+.012,_t(Z[1])+.008],[Lt[0]+.012,_t(Lt[1])+.008]]),.035,A("#2b3138"),6,1)}di||zt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,D,6,1);{let Ut=V(1)-.005,lt=.78,yt=1.18;for(let[ee,_t,Lt,Z]of[[-.36,.36,lt,lt+.02],[-.36,.36,yt,yt+.02],[-.38,-.36,lt,yt+.02],[.36,.38,lt,yt+.02]])s.box(ot,ee,_t,Lt,Z,Ut-.02,Ut+.1,D)}{let Ut=[];for(let ee=0;ee<=10;ee++){let _t=.42+ee*.058,Lt=Ii(0,_t);Ut.push([Lt[0]*.97,V(_t)])}let lt=[...Ut,...Ut.map(ee=>[-ee[0],ee[1]]).reverse()],yt=A("#2a3038");lt.splice(11,0,[.4,V(1)-.17],[-.4,V(1)-.17]);for(let ee=0;ee<lt.length-1;ee++){let _t=lt[ee],Lt=lt[ee+1];s.quad([Lt[0],.14,Lt[1]+.12],[_t[0],.14,_t[1]+.12],[_t[0],.6,_t[1]],[Lt[0],.6,Lt[1]],yt),s.quad([Lt[0],.2,Lt[1]+.09],[_t[0],.2,_t[1]+.09],[_t[0],.25,_t[1]+.06],[Lt[0],.25,Lt[1]+.06],A("#c9962e"))}}f.push([m+4.75,m+10.4])}let z=i.win!=="box",it=1-i.wy,At=1-i.wy-i.wh,st=[t?m+1.5:p+1.8,x-1.8],Ct=st[0]+1.1,Et=st[1]-1.1,Nt=[1,.83,.55],Ht=[.98,.9,.72];for(let H of[1,-1]){let rt=H>0?c:l;(i.wy2!=null?[[At,it],[1-i.wy2-i.wh,1-i.wy2]]:[[At,it]]).forEach(([lt,yt],ee)=>{let _t=F(lt),Lt=F(yt);z&&(N(s,H,k(Ct-.2,Et+.2,_t-.1,Lt+.1,.16),.008,D),N(r,H,k(Ct-.17,Et+.17,_t-.07,Lt+.07,.14),.014,G));let Z=Math.max(4,Math.round((Et-Ct)/1.75)),fe=(Et-Ct)/Z;for(let Ee=0;Ee<Z;Ee++){let de=Ct+Ee*fe+.09,ie=Ct+(Ee+1)*fe-.09;if(z?Ee&&T(s,H,de-.12,de-.06,lt-.01,yt+.01,.02,A("#262d35")):(N(s,H,k(de-.07,ie+.07,_t-.07,Lt+.07,.14),.01,D),N(r,H,k(de,ie,_t,Lt,.1),.016,G)),!ee&&Ee===(H>0?0:Z-1)&&z){d.push([H,de+.04,ie-.04,_t+.3*(Lt-_t),_t+.78*(Lt-_t)]);continue}let Re=Ee%5===3?Ht:Nt,ve=Ot(_t,Lt,.4),De=.022;if(N(o,H,k(de+.05,ie-.05,ve,Lt-.05,.07,2),De,Re),e&&!ee)for(let R of[1,3]){let Tt=Ke(Ee*7+R,H*3+(t?9:2));if(Tt>.68)continue;let re=Ot(de+.05,ie-.05,(R+.5)/5),jt=ve+.02,Me=A(Kn[(Tt*97|0)%Kn.length]);N(s,H,k(re-.15,re+.15,jt-.05,jt+.13,.05,2),.026,ut(Me,.5)),N(s,H,k(re-.085,re+.085,jt+.12,jt+.32,.08,3),.026,ut(A(Li[(Tt*61|0)%Li.length]),.6))}let Y=e?5:1;for(let R=0;R<Y;R++){let Tt=Ot(de+.05,ie-.05,R/Y),re=Ot(de+.05,ie-.05,(R+1)/Y);N(o,H,[[Tt,_t+.05],[Tt,ve+.07*(R%2?1:0)],[re,ve+.07*(R%2?1:0)],[re,_t+.05]].reverse(),De,ut(Re,R%2?.26:.9))}}});let mt=C+.012,zt=as>4?.62:.74;for(let lt of st){T(s,H,lt-.72,lt+.72,mt-.012,zt+.018,.006,D),T(s,H,lt-.64,lt+.64,mt,zt,.012,I),T(o,H,lt-.6,lt+.6,mt,zt,.016,[.9,.74,.5]);for(let Lt of[-.36,.36])T(s,H,lt+Lt-.02,lt+Lt+.02,mt,zt,.02,A("#e0b13a"));let yt=[mt,...g.filter(Lt=>Lt>mt+.003&&Lt<zt-.003),zt];for(let Lt=0;Lt<yt.length-1;Lt++)T(rt,H,lt-.62,lt+.62,yt[Lt],yt[Lt+1],.034,ut(u(1-(yt[Lt]+yt[Lt+1])/2),.95));let ee=zt-.29,_t=zt-.05;N(rt,H,k(lt-.31,lt+.31,F(ee),F(_t),.13),.04,I),N(rt,H,k(lt-.27,lt+.27,F(ee+.01),F(_t-.01),.1),.046,A("#1d2a38")),N(rt,H,k(lt+.4,lt+.47,F(.36),F(.5),.03,1),.05,A("#aeb6bf")),N(s,H,k(lt-.12,lt+.12,F(zt+.025),F(zt+.042),.02,1),.03,A("#d98a2b")),T(s,H,lt-.6,lt+.6,mt-.03,mt-.012,.07,A("#c7ccd2"))}T(s,H,t?m:p+S,x-S,.806,.811,.008,D);let It=W[0][1]+.35,Dt=W[1][0]-.35,Ut=5;for(let lt=0;lt<=Ut;lt++){let yt=Ot(It,Dt,lt/Ut);T(s,H,yt-.012,yt+.012,.02,C+.03,.006,D)}if(T(s,H,It,Dt,C+.028,C+.033,.006,D),e)for(let lt of[0,2,3]){let yt=Ot(It,Dt,lt/Ut)+.3,ee=Ot(It,Dt,(lt+1)/Ut)-.3;T(s,H,yt,ee,.045,C-.012,.008,A("#2a3139"));for(let _t=0;_t<5;_t++)T(s,H,yt+.06,ee-.06,.052+_t*.018,.058+_t*.018,.016,A("#79828d"))}for(let[lt,yt]of W)for(let[ee,_t]of[[lt,1],[yt,-1]]){let Lt=ut(b(C-.02),.97),Z=.2,fe=tt;N(n,H,_t>0?[[ee,fe],[ee,fe-Z],[ee+Z*.3,fe-Z*.3],[ee+Z,fe]]:[[ee,fe],[ee-Z,fe],[ee-Z*.3,fe-Z*.3],[ee,fe-Z]],0,Lt)}}let at=A("#a7aeb8"),kt=_i+as,q=A("#2c333c");for(let H of t?[1,7.5]:[-7.5,0,7.5]){let rt=H-1.6,mt=H+1.6,zt=kt-.3,It=kt+.14,Dt=(_t,Lt,Z)=>[_t,Lt,Z],Ut=1.12,lt=.94,yt=.18,ee=ut(at,1.1);if(n.quad(Dt(-lt,It,mt-yt),Dt(lt,It,mt-yt),Dt(lt,It,rt+yt),Dt(-lt,It,rt+yt),ee),n.quad(Dt(Ut,zt,mt),Dt(Ut,zt,rt),Dt(lt,It,rt+yt),Dt(lt,It,mt-yt),at),n.quad(Dt(-Ut,zt,rt),Dt(-Ut,zt,mt),Dt(-lt,It,mt-yt),Dt(-lt,It,rt+yt),at),n.quad(Dt(-Ut,zt,mt),Dt(Ut,zt,mt),Dt(lt,It,mt-yt),Dt(-lt,It,mt-yt),at),n.quad(Dt(Ut,zt,rt),Dt(-Ut,zt,rt),Dt(-lt,It,rt+yt),Dt(lt,It,rt+yt),at),e)for(let _t of[-.72,.72]){Gn(s,0,H+_t,It-.02,It+.035,.5,18,ut(at,.8),ut(at,.8)),Gn(s,0,H+_t,It,It+.04,.43,18,q);for(let Lt=0;Lt<3;Lt++){let Z=Lt*1.047,fe=Math.sin(Z)*.43,Ee=Math.cos(Z)*.43,de=.022;s.up([-Ee-fe*de,It+.05,H+_t-fe+Ee*de],[-Ee+fe*de,It+.05,H+_t-fe-Ee*de],[Ee+fe*de,It+.05,H+_t+fe-Ee*de],[Ee-fe*de,It+.05,H+_t+fe+Ee*de],A("#8d96a1"))}Gn(s,0,H+_t,It,It+.06,.1,10,at)}}for(let H of[-1.22,1.22])s.box(ot,H-.05,H+.05,F(Ac(.94)>1.2?.955:.93)-.02,F(.965),t?m+.6:p+.6,x-.6,ut(at,.82));if(t){s.box(ot,-.05,.05,kt-.05,kt+.3,m+.5,m+.75,q);for(let H of[-.16,.16])Dn(s,H-.05,H+.05,kt+.03,m-.1,.06,8,A("#c7ccd2"))}{let H=W[0][1]+.4,rt=W[1][0]-.4,mt=(H+rt)/2;for(let[zt,It,Dt,Ut]of[[H,mt-1.4,1.22,.2],[mt-1.1,mt+.9,1.1,.28],[mt+1.2,rt,1.22,.18]])s.box(ot,-Dt,Dt,Ut,_i+.04,zt,It,q);if(e)for(let zt of[1,-1])Dn(s,zt>0?.5:-1.16,zt>0?1.16:-.5,.3,mt+1.05,.12,10,A("#6c7682"))}for(let H of t?[x-1.1]:[p+1.1,x-1.1])s.box(ot,-.35,.35,.62,.95,H-.6,H+.6,q);return{body:n,det:s,gls:r,glow:o,doorR:c,doorL:l,lamp:a,tail:h,led:d,name:f,bg:j,dz:st}}function v_(i){let t=new Le,e=A("#2b3138"),n=A("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-_o/2-.04,c=_o/2+.04,l=(h,d)=>[Ac(h)*d,1+(h*as+_i-1)*d],a=h=>{let d=r.map(f=>l(f,h));return[...d,...d.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let d=Ot(o,c,h/s),f=Ot(o,c,(h+1)/s),u=a(h%2?.93:.87),p=a(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],d],[u[x+1][0],u[x+1][1],d],[p[x+1][0],p[x+1][1],f],[p[x][0],p[x][1],f],h%2?e:n)}t.box(ot,-.2,.2,.62,.86,o-.5,c+.5,e),t.box(ot,-.3,.3,.56,.92,-.1,.1,A("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let d=0;d<4;d++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=d/4,p=(d+1)/4,x=Ot(o,c,u),m=Ot(o,c,p);$s(t,h-.03,h+.03,[[x,f(u)],[m,f(p)],[m,f(p)-.06],[x,f(u)-.06]],A("#1b2026"))}return t}function Cu(i,t,e){let n=[],s=[],r=[];for(let[c,l,a,h,d]of i){let f=m=>c*(e||Ac((m-_i)/as)+t),[u,p]=c>0?[a,l]:[l,a],x=[[f(h),h,u,0,0],[f(h),h,p,1,0],[f(d),d,p,1,1],[f(d),d,u,0,1]];for(let m of[0,1,2,0,2,3])n.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(c,0,0)}let o=new qn;return o.setAttribute("position",new ln(n,3)),o.setAttribute("normal",new ln(r,3)),o.setAttribute("uv",new ln(s,2)),o}function Iu(i="#39424e",t=5.53){let e=new Le,n=A(i),s=_i+as,r=s+Math.max(.85,(t-s-.2)*.52),o=(c,l,a,h,d,f)=>{let u=[c-f,l,a],p=[c+f,l,a],x=[c+f,h,d],m=[c-f,h,d];e.quad(u,p,x,m,n,[0,1,0]),e.quad(p,u,m,x,n,[0,1,0])};e.box(ot,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let c of[-.45,.45])o(c,s+.2,.7,r,-.8,.05),o(c*.8,r,-.8,t-.03,.15,.035);return e.box(ot,-.9,.9,t-.07,t,.02,.12,n),e.box(ot,-.9,.9,t-.07,t,.3,.4,n),e}var Pi=23,Wi=.64,Pu=.45,Es=20.6,Gh=1.62,Hi=1.05,Xr=2.95,gs=Pi/5.4,Hr=.52*gs,mr=.46,qr=1.25;function Ge(i,t,e,n,s){let[r,o,c]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],a=[c[0]-r[0],c[1]-r[1],c[2]-r[2]],h=(l[1]*a[2]-l[2]*a[1])*e[0]+(l[2]*a[0]-l[0]*a[2])*e[1]+(l[0]*a[1]-l[1]*a[0])*e[2],d=s||[e,e,e,e];h>=0?i.squad(...t,...d,n):i.squad(t[3],t[2],t[1],t[0],d[3],d[2],d[1],d[0],n)}var kn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let c=n[0],l=n[o],a=n[o+1];((l[1]-c[1])*(a[0]-c[0])-(l[0]-c[0])*(a[1]-c[1]))*t>0?i.tri(r(c),r(l),r(a),s,[t,0,0]):i.tri(r(c),r(a),r(l),s,[t,0,0])}},ze=(i,t,e,n,s,r,o,c)=>kn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],c),pi=(i,t,e,n,s,r=2)=>{let o=[];for(let[c,l,a]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let d=(a+h/r)*Math.PI/2;o.push([c+Math.cos(d)*s,l+Math.sin(d)*s])}return o},g0=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function Lu(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function ma(i,t,e,n,s=1){let r=A("#6A6561"),o=A("#1C1D21"),c=n?12:7,l=(h,d)=>e>0?[t+h*s,t+d*s]:[t-d*s,t-h*s],a=(h,d,f,u,p,x)=>{let[m,g]=l(f,u);for(let S=0;S<c;S++){let O=S/c*6.2832,I=(S+1)/c*6.2832,G=[Math.cos(O),Math.sin(O)],D=[Math.cos(I),Math.sin(I)];Ge(i,[[h+G[0]*p,d+G[1]*p,m],[h+G[0]*p,d+G[1]*p,g],[h+D[0]*p,d+D[1]*p,g],[h+D[0]*p,d+D[1]*p,m]],[G[0],G[1],0],x);let b=e>0?g:m;i.tri(...e>0?[[h,d,b],[h+G[0]*p,d+G[1]*p,b],[h+D[0]*p,d+D[1]*p,b]]:[[h,d,b],[h+D[0]*p,d+D[1]*p,b],[h+G[0]*p,d+G[1]*p,b]],x)}};for(let h of[-.87,.87])a(h,1.08,0,.36,.12,r),a(h,1.08,.36,.5,.085,A("#A8ACB2")),a(h,1.08,.49,.55,.23,o);i.box(ot,-.16,.16,.94,1.16,...l(0,.42),o),i.box(ot,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(ot,h-.035,h+.035,.55,1,...l(.08,.16),o)}function M_(i,t,e,n){let s=new Le,r=new Le,o=new Le,c=new Le,l=new Le,a=new Le,h=[],d=i.k==="dd",f=i.k||"g",u=d?.95:Hi,p=d?3.35:Xr,x=q=>u+(1-q)*p,m=-Pi/2,g=Pi/2,S=Gh,O=(q,H=0)=>Ke(q*7+n*31,H+3),I=q=>A(q),G=I("#B9BCC1"),D=I("#15181d"),b=I("#2c3037"),C=I("#6a7078"),tt=I("#0d131a"),j=I("#aab1b9"),W=I(i.rail||"#D8DCE2"),V=i.g?Wh(i):null,X=I(i.door||i.g[Math.min(1,i.g.length-1)][1]),y=q=>q<.15?V?ni(V(.02),G,.7):G:V?V(q):I(f==="icf"?q<.33?i.body:q<.64?i.band:i.body2:f==="lhb"?q<.71?i.body:i.low:f==="vis"&&q>.78&&q<.85?i.teal:i.body),P=i.four?[Hr,Hr+(Pi-2*Hr)/3,Pi-Hr-(Pi-2*Hr)/3,Pi-Hr].map(q=>m+q):[m+Hr,g-Hr],J=qr-.06,N=x(d?.24:.2);{let q=new Set([.15,1,(u+p-J)/p,(u+p-N)/p]);if(i.g){for(let[It]of i.g)q.add(It);for(let[It,Dt]of i.bands||[])q.add(It),q.add(It+Dt)}else for(let It of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])q.add(It);let H=[...q].filter(It=>It>=.15&&It<=1).sort((It,Dt)=>It-Dt),rt=[m,...P.flatMap(It=>[It-mr,It+mr]),g];for(let It of[1,-1])for(let Dt=0;Dt<H.length-1;Dt++){let Ut=x(H[Dt+1]),lt=x(H[Dt]),yt=(H[Dt]+H[Dt+1])/2,ee=y(yt);if(!(H[Dt+1]-H[Dt]<.001))for(let _t=0;_t<rt.length-1;_t++)_t%2&&(Ut+lt)/2>J&&(Ut+lt)/2<N||ze(s,It,S,rt[_t],rt[_t+1],Ut,lt,ee)}let mt=t?9:5,zt=[];for(let It=0;It<=mt*2;It++){let Dt=It/(mt*2)*Math.PI,Ut=Math.sin(Dt),lt=Math.cos(Dt);zt.push([[Math.sign(lt)*Math.pow(Math.abs(lt),.72)*S,x(.15)+Math.pow(Ut,.86)*p*.15],[lt*.9,Ut+.12]])}for(let It=0;It<zt.length-1;It++){let[Dt,Ut]=zt[It],[lt,yt]=zt[It+1],ee=y(.15-Math.sin((It+.5)/(mt*2)*Math.PI)*.15);Ge(s,[[Dt[0],Dt[1],m],[Dt[0],Dt[1],g],[lt[0],lt[1],g],[lt[0],lt[1],m]],[(Ut[0]+yt[0])/2,(Ut[1]+yt[1])/2,0],ee,[[...Ut,0],[...Ut,0],[...yt,0],[...yt,0]]);for(let[_t,Lt]of[[m,-1],[g,1]])Ge(s,[[Dt[0],Dt[1],_t],[lt[0],lt[1],_t],[lt[0],u,_t],[Dt[0],u,_t]],[0,0,Lt],ut(y(.9),.85))}for(let It of[m+.02,g-.02])for(let Dt of[-S,S])r.box(ot,Dt-.03,Dt+.03,u,x(.15),It-.05,It+.05,ut(y(.3),.8));for(let It of[1,-1])r.box(ot,...It>0?[S-.02,S+.035]:[-S-.035,-S+.02],x(.15)-.03,x(.15)+.02,m,g,ut(G,.75)),ze(r,It,S+.006,m,g,u,u+.05,b);Ge(s,[[-S,u,m],[S,u,m],[S,u,g],[-S,u,g]],[0,-1,0],D)}let k=(q,H,rt=.004)=>{for(let mt of[1,-1])for(let zt of[1,-1])kn(r,mt,S+rt,q.map(([It,Dt])=>[zt*(Pi/2-It*gs),x(Dt)]),I(H))};if(f==="lhb"&&(k([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let q of[0,.1])for(let H of[1,-1])kn(r,H,S+.005,[[.82+q,.88],[.87+q,.88],[1.02+q,.7],[.97+q,.7]].map(([rt,mt])=>[g-rt*gs,x(mt)]),I(i.body));if(f==="vis"&&(k([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),k([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),k([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),d)for(let q of[1,-1])kn(r,q,S+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([H,rt])=>[g-H*gs,x(rt)]),I(i.mid));if(d){let q=1.66*gs;r.box(ot,-S,S,.42,u,m+q,g-q,I(i.mid))}let T=0,F=[.98,.92,.76],z=[1,.82,.52],it=(q,H,rt,mt,zt)=>{let It=T++,Dt=x(mt),Ut=x(rt),lt=q+H;for(let yt of[1,-1]){let ee=It*2+(yt>0?1:0);if(kn(r,yt,S+.008,pi(q-.06,lt+.06,Dt-.06,Ut+.06,zt?.03:.12),zt?j:C),zt&&O(ee,9)<.1){for(let Lt=0;Lt<6;Lt++)ze(r,yt,S+.014,q,lt,Ot(Dt,Ut,Lt/6)+.012,Ot(Dt,Ut,(Lt+1)/6),I(Lt%2?"#86a9b5":"#A4CFDD"));continue}kn(o,yt,S+.014,pi(q,lt,Dt,Ut,zt?.02:.09),tt);let _t=zt?z:F;if(O(ee,5)<.9&&kn(c,yt,S+.018,pi(q+.03,lt-.03,Dt+.03,Ut-.03,.04),ut(_t,.8)),t){let Lt=H>1.2?2:1;for(let Z=0;Z<Lt;Z++)if(O(ee,Z)<.72){let fe=Ot(q,lt,(Z+.5)/Lt)+(O(ee,Z+20)-.5)*.2,Ee=Dt+.02,de=ut(A(Kn[O(ee,Z+40)*Kn.length|0]),.55);kn(r,yt,S+.021,pi(fe-.19,fe+.19,Ee,Ee+.24,.07),de),kn(r,yt,S+.021,pi(fe-.095,fe+.095,Ee+.23,Ee+.45,.09,3),ut(A(Li[O(ee,Z+60)*Li.length|0]),.65))}}if(zt)for(let Lt=1;Lt<(t?6:3);Lt++){let Z=Ot(Dt,Ut,Lt/(t?6:3));ze(r,yt,S+.028,q,lt,Z-.011,Z+.011,I("#c3cad1"))}else ze(o,yt,S+.02,q+.05,q+.05,Dt,Ut,tt)}},At=(q,H,rt,mt,zt,It,Dt)=>g0(q,H,rt,mt).forEach(Ut=>it(Ut,mt,zt,It,Dt)),st=mr+.28,Ct=P[0]+st,Et=P[P.length-1]-st,Nt=q=>g-q*gs,Ht=q=>{for(let rt of[1,-1]){let mt=x(.95),zt=x(.2);ze(r,rt,S+.006,q-1.12-.08,q+1.12+.08,mt-.04,zt+.08,ut(X,.5)),ze(r,rt,S+.012,q-1.12,q+1.12,mt,zt,ni(X,[1,1,1],.12));for(let It=1;It<(t?11:5);It++){let Dt=Ot(mt,zt,It/(t?11:5));ze(r,rt,S+.018,q-1.12,q+1.12,Dt-.014,Dt+.014,ut(X,.6))}ze(r,rt,S+.02,q-.02,q+.02,mt,zt,D);for(let It of[-.2,.2])r.box(ot,...rt>0?[S+.01,S+.06]:[-S-.06,-S-.01],1.95,2.3,q+It-.025,q+It+.025,I("#E4E6EA"));r.box(ot,...rt>0?[S,S+.05]:[-S-.05,-S],zt+.07,zt+.12,q-1.12-1,q+1.12+1,C)}};if(i.van){let q=f==="icf"||f==="g",H=q?1:1.45;i.van===1?(Ht(Nt(1.95)),At(Ct,Nt(2.42),q?6:4,H,.34,.6,q&&f==="icf"),it(Nt(1.42),.8,.34,.6,0)):(Ht(Nt(1.5)),Ht(Nt(3.9)),At(Nt(3.35),Nt(2.05),2,H,.34,.6,q))}else if(f==="icf")i.tin?At(Ct,Et,9,1.28,.36,.61,0):P.slice(1).forEach((q,H)=>At(P[H]+st,q-st,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")At(Ct,Et,i.n,i.w*gs,.31,.59,0);else if(f==="vis"){At(Ct+.6,Et-.6,6,2.25,.2,.68,0);let q=Ct+.6,H=Et-.6,rt=6;for(let mt=0;mt<rt;mt++){let zt=Ot(q,H,mt/rt)+.12,It=Ot(q,H,(mt+1)/rt)-.12;for(let Dt of[1,-1]){let Ut=(yt,ee,_t)=>[Dt*yt,ee,_t],lt=x(0);Ge(o,[Ut(1.42,lt-.16,zt),Ut(1.42,lt-.16,It),Ut(.18,lt+.035,It),Ut(.18,lt+.035,zt)],[Dt*.3,1,0],I("#2a5a68")),Ge(c,[Ut(1.4,lt-.13,zt+.05),Ut(1.4,lt-.13,It-.05),Ut(.2,lt+.055,It-.05),Ut(.2,lt+.055,zt+.05)],[Dt*.3,1,0],[.6,.5,.34])}}}else d?(At(Ct+.4,Et-.4,7,1.35,.2,.42,0),At(m+1.75*gs,g-1.75*gs,6,1.3,.7,.93,0)):At(Ct,Et,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let at=I("#b9b3a4"),kt=(q,H,rt,mt,zt)=>{let It=A(Kn[O(mt,71)*Kn.length|0]),Dt=A(Li[O(mt,72)*Li.length|0]),Ut=qr;q.box(ot,H-.11,H+.11,Ut,Ut+.8,rt-.15,rt+.15,I("#2b3240")),q.box(ot,H-.13,H+.13,Ut+.78,Ut+1.38,rt-.2,rt+.2,It),q.box(ot,H-.1,H+.1,Ut+1.42,Ut+1.66,rt-.095,rt+.095,Dt),q.box(ot,H-.11,H+.11,Ut+1.6,Ut+1.72,rt-.105,rt+.105,D),q.box(ot,...zt>0?[H,H+.42]:[H-.42,H],Ut+1.1,Ut+1.2,rt+.17,rt+.26,Dt)};if(P.forEach((q,H)=>{for(let rt of[1,-1]){let mt=q-mr,zt=q+mr,It=rt*.55,Dt=rt*S,Ut=[rt,0,0];Ge(r,[[It,J,mt],[It,J,zt],[It,N,zt],[It,N,mt]],Ut,at),Ge(c,[[It+rt*.02,J,mt],[It+rt*.02,J,zt],[It+rt*.02,N,zt],[It+rt*.02,N,mt]],Ut,[.62,.5,.32]),Ge(r,[[It,J,mt],[Dt,J,mt],[Dt,N,mt],[It,N,mt]],[0,0,1],ut(at,.8)),Ge(r,[[It,J,zt],[Dt,J,zt],[Dt,N,zt],[It,N,zt]],[0,0,-1],ut(at,.8)),Ge(r,[[It,J,mt],[Dt,J,mt],[Dt,J,zt],[It,J,zt]],[0,1,0],I("#6b655b")),Ge(r,[[It,N,mt],[Dt,N,mt],[Dt,N,zt],[It,N,zt]],[0,-1,0],ut(at,.6));for(let lt of[-1,1])Gn(r,rt*(S+.055),q+lt*(mr+.09),1.35,2.75,.02,t?6:4,W);for(let[lt,yt]of[[.98,0],[.68,-.06]])r.box(ot,...rt>0?[S-.28+yt,S+.02+yt]:[-S-.02-yt,-S+.28-yt],lt-.03,lt,q-.42,q+.42,I("#9aa0a8"));for(let lt of[-.42,.42])r.box(ot,...rt>0?[S-.1,S-.06]:[-S+.06,-S+.1],.66,u,q+lt-.02,q+lt+.02,b);i.four&&O(H*3+(rt>0?1:0),77)<.5&&kt(r,rt*(S-.32),q+.2,H*3+(rt>0?1:0),rt)}}),!i.four){let q=(H,rt,mt,zt)=>{H.box({x:rt,y:0,z:mt,rx:1,rz:0},-.025,.025,J,N,0,mr*2,X);for(let It of[1,-1])ze(H,It,zt*0+It*rt+.03,mt+.22,mt+.7,2.3,2.95,C),ze(H,It,It*rt+.034,mt+.26,mt+.66,2.34,2.91,tt),ze(H,It,It*rt+.034,mt+.78,mt+.85,1.95,2.2,I("#d8dce2"))};q(l,0,0,1);for(let H of P)q(r,S-.06,H-mr,1)}{let q=x(0);if(i.ac||f==="lhb"||f==="g")for(let H of[-Pi*.3,Pi*.3]){let rt=H<0?1:-1;if(r.box(ot,-1,1,q-.1,q+.2,H-1.7,H+1.7,I("#a5aab1")),r.box(ot,-.8,.8,q+.2,q+.25,H-1.5,H+1.5,I("#8b9098")),t)for(let mt of[-.8,.8])Gn(r,0,H+mt,q+.25,q+.28,.48,14,b)}else if(f==="icf")for(let H=0;H<6;H++)for(let rt of[-.62,.62]){let mt=Ot(m+2.4,g-2.4,H/5);r.box(ot,rt-.16,rt+.16,q-.14,q+.06,mt-.22,mt+.22,I("#8f949b"))}if(t&&f!=="vis")for(let H=1;H<9;H++){let rt=Ot(m,g,H/9);r.box(ot,-.9,.9,q-.06,q+.012,rt-.02,rt+.02,ut(G,.8))}}if(!d){let q=I("#4b4f57");if(r.box(ot,-1.2,1.2,.46,u,-4.2,-2.5,I("#5A5E66")),r.box(ot,-1.25,1.25,.38,u,-1.9,.5,q),t)for(let H=0;H<5;H++)for(let rt of[1,-1])ze(r,rt,1.255,-1.75+H*.46,-1.45+H*.46,.46,.95,I("#343840"));r.box(ot,-1.2,1.2,.5,u,1.3,2.7,I("#61656D")),Dn(r,-1.1,1.1,.72,3.7,.26,10,I("#6B7078"))}for(let q of[-.95,.95])r.box(ot,q-.06,q+.06,.9,u,m+.1,g-.1,b);ma(r,m,-1,t,.58),ma(r,g,1,t,.58);for(let[q,H]of[[m,-1],[g,1]]){let rt=H>0?[q,q+.06]:[q-.06,q];r.box(ot,-.62,.62,qr-.1,3.3,...rt,D)}if(e){r.box(ot,-.45,.45,qr,3.2,g+.05,g+.1,ut(y(.9),.8));for(let q of[-1.2,1.2])r.box(ot,q-.14,q+.14,1.6,1.92,g,g+.09,D),a.box(ot,q-.09,q+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(ot,-1.42,-.82,2.35,2.85,g+.01,g+.05,I("#F2C230"));for(let[q,H,rt,mt]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(ot,q,H,rt,mt,g+.05,g+.06,D);{let q=(H,rt)=>[H,rt,g+.06];Ge(r,[q(-1.1,2.78),q(-1.04,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],D),Ge(r,[q(-.92,2.78),q(-.86,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],D)}}return!i.van&&!d&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:c,name:h,leaf:l.empty?null:l,tail:a,DD:P,bg:[m+1.12*gs,g-1.12*gs],ny:[x(.268),x(.172)],dcol:X}}var x0=16.2,b_=1.28,Nh=5.2,je=1.2,Vh=1.02;function Du(i,t,e,n,s){let r=e.map((o,c)=>{let l=e[Math.max(0,c-1)],a=e[Math.min(e.length-1,c+1)],h=a[0]-l[0],d=a[1]-l[1],f=Math.hypot(h,d)||1;return[h/f,-d/f]});for(let o=0;o<n.length-1;o++){let c=Math.sin(n[o]),l=Math.cos(n[o]),a=Math.sin(n[o+1]),h=Math.cos(n[o+1]),d=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,p]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],g=[(x[0]+m[0])/2,(x[1]+m[1])/2];Ge(i,[[l*u[1],t+c*u[1],u[0]],[l*p[1],t+c*p[1],p[0]],[h*p[1],t+a*p[1],p[0]],[h*u[1],t+a*u[1],u[0]]],[Math.cos(d)*g[0],Math.sin(d)*g[0],g[1]],s(Math.sin(d),(u[0]+p[0])/2),[[l*x[0],c*x[0],x[1]],[l*m[0],c*m[0],m[1]],[h*m[0],a*m[0],m[1]],[h*x[0],a*x[0],x[1]]])}}}function ha(i,t,e,n,s,r,o,c,l=c,a=.8){let h=[];for(let d=0;d<=o;d++){let f=d/o*Math.PI,u=Math.sin(f),p=Math.cos(f);h.push([Math.sign(p)*Math.pow(Math.abs(p),a)*t,e+Math.pow(u,.9)*n,p*.7,u+.15])}for(let d=0;d<o;d++){let f=h[d],u=h[d+1],p=[f[2],f[3],0],x=[u[2],u[3],0];Ge(i,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(p[0]+x[0])/2,(p[1]+x[1])/2,0],c,[p,p,x,x]);for(let[m,g]of[[s,-1],[r,1]])Ge(i,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var Uh=(i,t,e,n,s,r,o,c,l,a)=>{let h=Math.hypot(r-n,o-s)||1,d=-(o-s)/h*c,f=(r-n)/h*c;$s(i,...t>0?[e,e+l]:[-e-l,-e],[[n+d,s+f],[r+d,o+f],[r-d,o-f],[n-d,s-f]],a)};function S_(i){let t=new Le,e=A("#54463f"),n=A("#8a7a70"),s=A("#1d1b1a"),r=A("#8d6a3c"),o=i?12:6;for(let c of[1,-1]){let l=(h,d)=>c>0?[h,d]:[-d,-h],a=(h,d,f,u)=>$s(t,...l(h,d),f,u);a(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),a(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);a(1.02,1.2,d([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),a(1.02,1.2,d([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),a(1.02,1.18,d([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Dn(t,...l(1,1.24),js,h*Vh,.15,o,e,n),Dn(t,...l(1.24,1.27),js,h*Vh,.09,o,n,s)}for(let h of[-.26,0,.26])for(let d=0;d<(i?4:2);d++)Gn(t,c*1.12,h,.35+d*.08,.39+d*.08,.11,o,d%2?n:r)}t.box(ot,-1.1,1.1,.5,.8,-.24,.24,e);for(let c of[1,-1])t.box(ot,-.85,.85,.36,.46,c*.5-.06,c*.5+.06,s);return t.box(ot,-.2,.2,.8,.95,-.2,.2,s),t}function w_(i,t,e){let n=new Le,s=new Le,r=new Le,o=new Le,c=new Le,l=[],a=y=>A(y),h=i.t,d=x0/2,f=.85,u=-d+f,p=d-f,x=1.52,m=p-u,g=h==="ds",S=a("#E9B622"),O=a("#33353B"),I=a(g?"#8E3A30":"#33353B"),G=a("#15181d"),D=t?14:8,b=[1,-1],C=y=>b.forEach(y),tt=(y,P,J,N=[-1.36,-.5,.5,1.36])=>{for(let k of N)s.box(ot,k-.025,k+.025,je,J,y-.025,y+.025,S);for(let k of[Ot(je,J,.5),J])s.box(ot,N[0],N[N.length-1],k-.025,k+.025,y-.025,y+.025,S);C(k=>{for(let T of[Ot(je,J,.5),J])s.box(ot,k*1.36-.025,k*1.36+.025,T-.025,T+.025,Math.min(y,P),Math.max(y,P),S)})},j=y=>{for(let P of[-1,1])tt(P*(d-.12),P*(p+.06),y)};s.box(ot,-.34,.34,.86,je,-d+.05,d-.05,O),C(y=>s.box(ot,...y>0?[1.28,1.46]:[-1.46,-1.28],.95,je,-d+.08,d-.08,I));for(let y of[-1,1])s.box(ot,-1.46,1.46,.88,je,...y>0?[d-.28,d-.02]:[-d+.02,-d+.28],I);s.box(ot,-1.4,1.4,je-.05,je,-d+.1,d-.1,ut(I,.8));for(let y of[-Nh,Nh])s.box(ot,-1.3,1.3,.92,1.16,y-.22,y+.22,O);ma(s,-d,-1,t,1.15),ma(s,d,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(Du(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:D+1},(y,P)=>P/D*6.2832),()=>a("#54504E")),s.box(ot,-.9,.9,.6,.95,1.1,1.35,O));{let y=h==="boxn"||h==="bcfc"?u+.5:m*.14,P=h==="boxn"||h==="bcfc"?1.45:.82,J=.3,N=a(g?"#E0A820":"#B5382E");C(k=>{for(let T=0;T<10;T++){let F=T/10*6.2832,z=(T+1)/10*6.2832;Uh(s,k,1.56,y+Math.cos(F)*J,P+Math.sin(F)*J,y+Math.cos(z)*J,P+Math.sin(z)*J,.022,.04,N)}Uh(s,k,1.56,y-J,P,y+J,P,.018,.03,N),Uh(s,k,1.56,y,P-J,y,P+J,.018,.03,N),Dn(s,...k>0?[1.4,1.6]:[-1.6,-1.4],P,y,.04,6,O)})}let W=(y,P,J=x)=>{C(N=>ze(n,N,J,u,p,je,y,P));for(let[N,k]of[[u,-1],[p,1]])Ge(n,[[-J,je,N],[J,je,N],[J,y,N],[-J,y,N]],[0,0,k],ut(P,.92))},V=(y,P,J,N,k=.06,T=.055)=>C(F=>s.box(ot,...F>0?[x,x+T]:[-x-T,-x],P,J,y-k,y+k,N)),X=(y,P,J=.62)=>{l.push([0,y,y+J*3.1,P,P+J,"a"+i.i])};if(h==="bcn"){let y=a("#A63A32"),P=ut(y,.66),J=3.42,N=-1.3,k=1.3;W(J,y),ha(n,x+.04,J,.56,u-.05,p+.05,t?14:8,a("#A9ACB0"),ut(y,.9),.6);for(let T=1;T<12;T++){let F=u+T*m/12;ha(s,x+.05,J+.012,.565,F-.025,F+.025,t?10:6,a("#85888d"),a("#85888d"),.6)}t&&C(T=>{for(let F=1;F<11;F++)ze(s,T,x+.004,u,p,je+F*(J-je)/11-.008,je+F*(J-je)/11+.008,ut(y,.82))});for(let T=0;T<=5;T++)for(let F of[u+T*(N-u)/5,k+T*(p-k)/5])V(Je(F,u+.06,p-.06),je,J,P);C(T=>{let F=(z,it)=>T>0?[x+z,x+it]:[-x-it,-x-z];s.box(ot,...F(0,.06),je+.06,J-.08,N+.1,k-.1,ni(y,[1,1,1],.05)),s.box(ot,...F(.02,.09),J-.1,J-.02,N-.5,k+.5,P),s.box(ot,...F(.02,.09),je,je+.07,N-.5,k+.5,P);for(let z of[-.012,0])ze(s,T,x+.064,z-.012,z+.014,je+.07,J-.1,P);ze(s,T,x+.064,N+.1,k-.1,2.28,2.32,P);for(let z of[-.22,.18])s.box(ot,...F(.06,.1),2,2.75,z-.02,z+.02,a("#D8C6B8")),s.box(ot,...F(.06,.1),2.3,2.36,z-.16,z+.16,a("#D8C6B8"));for(let z of[u+.2,p-1.05])ze(s,T,x+.065,z,z+.85,1.48,1.64,S)});for(let[T,F]of[[u,-1],[p,1]])for(let z of[-.75,0,.75])s.box(ot,z-.05,z+.05,je,J,...F>0?[T,T+.05]:[T-.05,T],P);j(2.95),X(u+1.35,2.42)}else if(h==="tank"){let J=Math.asin(.15),N=[];{let Et=t?14:8;for(let Nt=0;Nt<=Et;Nt++)N.push(J+Nt/Et*(Math.PI-2*J));N.push(Math.PI+J);for(let Nt=1;Nt<=Et;Nt++)N.push(Math.PI+J+Nt/Et*(Math.PI-2*J));N.push(2*Math.PI+J)}let k=a("#F3F1EC"),T=a("#E5641E"),F=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],z=Et=>u-.05+Et,it=Et=>p+.05-Et;Du(n,2.72,[...F.map(Et=>[z(Et[0]),Et[1]*1.3/1.3]),...[...F].reverse().map(Et=>[it(Et[0]),Et[1]*1.3/1.3])],N,(Et,Nt)=>Math.abs(Et)<.14&&Math.abs(Nt)<p-.5?T:k);let At=Array.from({length:(t?24:14)+1},(Et,Nt)=>Nt/(t?24:14)*6.2832);for(let Et of[.16,.36,.64,.84]){let Nt=u+m*Et;Du(s,2.72,[[Nt-.07,1.3],[Nt-.065,1.3+.022],[Nt+.065,1.3+.022],[Nt+.07,1.3]],At,()=>a("#B9BCC1"))}for(let Et of[.16,.84]){let Nt=u+m*Et;C(Ht=>$s(s,...Ht>0?[.55,1.2]:[-1.2,-.55],[[Nt-.38,je],[Nt+.38,je],[Nt+.2,1.95],[Nt-.2,1.95]],a("#4A4D53")))}let st=2.72+1.3,Ct=a("#A6AAB0");Gn(s,0,0,st-.1,st+.28,.42,D,a("#C3C6CB"),a("#8E9298")),Gn(s,0,0,st+.2,st+.25,.5,D,a("#8E9298")),s.box(ot,-.5,.5,st-.02,st+.03,-3.6,3.6,a("#8f939a"));for(let Et of[-.5,.5])for(let[Nt,Ht]of[[-3.6,-.7],[.7,3.6]]){for(let at of[.24,.45])s.box(ot,Et-.018,Et+.018,st+at-.018,st+at+.018,Nt,Ht,Ct);for(let at of[Nt,(Nt+Ht)/2,Ht])s.box(ot,Et-.018,Et+.018,st-.1,st+.45,at-.018,at+.018,Ct)}C(Et=>{let Nt=Ht=>Et>0?[1.4000000000000001+Ht,1.44+Ht]:[-1.44-Ht,-1.4000000000000001-Ht];for(let Ht of[-.22,.22])s.box(ot,...Nt(0),je,2.72+.75,Ht-.02,Ht+.02,Ct);for(let Ht=0;Ht<9;Ht++)s.box(ot,...Nt(0),je+.15+Ht*.26,je+.18+Ht*.26,-.22,.22,Ct);for(let Ht of[-.22,.22]){let at=[[Et*1.42,3.47],[Et*.9359999999999999,3.838],[Et*.5,st+.02]];for(let kt=0;kt<2;kt++){let[q,H]=[at[kt],at[kt+1]];Ge(s,[[q[0],q[1],Ht-.02],[q[0],q[1],Ht+.02],[H[0],H[1],Ht+.02],[H[0],H[1],Ht-.02]],[Et*.5,.8,0],Ct)}}}),j(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let P=je+.02,J=m/2-.04,N=1.22,k=t?24:10;for(let T=0;T<2;T++)for(let F=0;F<2;F++){let z=a(i.cs[T][F]),it=ut(z,.62),At=T?u:u+J+.08,st=At+J,Ct=P+F*2.6,Et=Ct+2.6-.02,Nt=.05,Ht=[];for(let at=0;at<k;at++){let kt=(st-At-.24)/k,q=At+.12+at*kt;Ht.push([q,N],[q+kt*.3,N],[q+kt*.5,N-Nt],[q+kt*.8,N-Nt])}if(Ht.push([st-.12,N]),C(at=>{for(let kt=0;kt<Ht.length-1;kt++){let q=Ht[kt],H=Ht[kt+1],rt=(q[1]-H[1])/Math.max(.001,H[0]-q[0]);Ge(n,[[at*q[1],Ct+.12,q[0]],[at*H[1],Ct+.12,H[0]],[at*H[1],Et-.1,H[0]],[at*q[1],Et-.1,q[0]]],[at,0,rt],q[1]<N&&H[1]<N?ut(z,.9):z)}for(let[kt,q]of[[Ct,Ct+.13],[Et-.11,Et]])s.box(ot,...at>0?[N-.08,N+.012]:[-N-.012,-N+.08],kt,q,At,st,it);for(let kt of[At,st-.13])s.box(ot,...at>0?[N-.1,N+.014]:[-N-.014,-N+.1],Ct,Et,kt,kt+.13,it);for(let kt of[At-.005,st-.165])for(let q of[Ct-.005,Et-.1])s.box(ot,...at>0?[N-.12,N+.022]:[-N-.022,-N+.12],q,q+.11,kt,kt+.17,G)}),n.box(ot,-N+.05,N-.05,Et-.05,Et-.015,At+.02,st-.02,z),t)for(let at=1;at<14;at++){let kt=Ot(At,st,at/14);s.box(ot,-N+.12,N-.12,Et-.02,Et+.006,kt-.07,kt+.07,ut(z,.86))}for(let[at,kt]of[[At,-1],[st,1]]){Ge(n,[[-N+.05,Ct,at+kt*-.03],[N-.05,Ct,at+kt*-.03],[N-.05,Et,at+kt*-.03],[-N+.05,Et,at+kt*-.03]],[0,0,kt],ut(z,.92));for(let q of[[Ct,Ct+.13],[Et-.11,Et]])s.box(ot,-N,N,...q,...kt>0?[at-.04,at]:[at,at+.04],it);if(kt>0){s.box(ot,-.02,.02,Ct+.13,Et-.1,at-.03,at-.01,G);for(let q of[-.85,-.35,.35,.85])s.box(ot,q-.025,q+.025,Ct+.1,Et-.08,at-.02,at+.035,a("#b9bec6"))}}i.nm[T][F]&&l.push([0,At+.5,At+.5+J*.62,Ct+1,Ct+1.75,"n"+i.nm[T][F]+(i.dk[T][F]?1:0),N+.02])}for(let T=0;T<7;T++){let F=Ot(u+.1,p-.1,T/6);C(z=>s.box(ot,...z>0?[1.2,1.5]:[-1.5,-1.2],je-.14,je+.06,F-.1,F+.1,S))}for(let T of[-1,1])tt(T*(d-.12),T*(p+.1),2.3)}else if(h==="boxn"){let y=a("#4A7296"),P=ni(y,[1,1,1],.12),J=ut(y,.66),N=3.62,k=2.12,T=1.5,F=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(a);C(Nt=>ze(n,Nt,T,u,p,k,N,y));for(let[Nt,Ht]of[[u,-1],[p,1]])Ge(n,[[-T,k,Nt],[T,k,Nt],[T,N,Nt],[-T,N,Nt]],[0,0,Ht],ut(y,.94));C(Nt=>{ze(s,Nt,T+.004,u,p,k-.02,k+.1,J);for(let Ht=0;Ht<6;Ht++){let at=u+Ht*m/6,kt=at+m/6;Uh(s,Nt,T,...Ht%2?[at,N-.1,kt,k+.12]:[at,k+.12,kt,N-.1],.085,.055,P)}for(let Ht=0;Ht<=6;Ht++){let at=Je(u+Ht*m/6,u+.09,p-.09);s.box(ot,...Nt>0?[T,T+.1]:[-T-.1,-T],k-.05,N,at-.09,at+.09,J)}s.box(ot,...Nt>0?[T-.08,T+.12]:[-T-.12,-T+.08],N-.05,N+.07,u-.08,p+.08,P);for(let Ht of[u+.15,p-.95])ze(s,Nt,T+.06,Ht,Ht+.8,2.52,2.66,S)});for(let[Nt,Ht]of[[u,-1],[p,1]]){s.box(ot,-T-.1,T+.1,N-.05,N+.07,Nt-.08,Nt+.08,P);for(let at of[-.9,0,.9])s.box(ot,at-.06,at+.06,k,N,...Ht>0?[Nt,Nt+.07]:[Nt-.07,Nt],J)}let z=.62,it=.5,At=.95,st=ut(y,.72),Ct=[-3.08,0,3.08],Et=[u+.2,-1.54,1.54,p-.2];Ct.forEach((Nt,Ht)=>{let at=Et[Ht],kt=Et[Ht+1];C(q=>Ge(n,[[q*T,k,at],[q*T,k,kt],[q*At,z,Nt+it],[q*At,z,Nt-it]],[q,-.3,0],st)),Ge(n,[[-T,k,at],[T,k,at],[At,z,Nt-it],[-At,z,Nt-it]],[0,-.3,-1],ut(st,.85)),Ge(n,[[-T,k,kt],[T,k,kt],[At,z,Nt+it],[-At,z,Nt+it]],[0,-.3,1],ut(st,.85)),s.box(ot,-At-.1,At+.1,z-.2,z+.08,Nt-it-.06,Nt+it+.06,a("#6A5B52")),C(q=>Dn(s,...q>0?[At+.08,At+.22]:[-At-.22,-At-.08],z-.06,Nt,.13,D,a("#A89A8E")))});for(let[Nt,Ht]of[[u,-1],[p,1]])for(let at of[-1.3,1.3])$s(s,at-.05,at+.05,[[Nt-.04,je],[Nt+.04,je],[Nt+.04,k],[Nt-.04,k]],J);{let Nt=t?54:24,Ht=t?10:6,at=(q,H)=>{let rt=q/Nt,mt=H/Ht*2-1,zt=Math.min(1,Math.min(rt,1-rt)*14);return N-.1+(.1+.34*Math.abs(Math.sin(rt*Math.PI*3))*(1-mt*mt*.75)+.16*Ke(q*31+H,i.i*7+3)*(1-mt*mt*.4))*zt},kt=(q,H)=>[(H/Ht*2-1)*(T-.06),at(q,H),Ot(u+.06,p-.06,q/Nt)];for(let q=0;q<Nt;q++)for(let H=0;H<Ht;H++){let rt=F[Math.floor(Ke(q*7+H,i.i)*3)],mt=kt(q,H),zt=kt(q,H+1),It=kt(q+1,H+1),Dt=kt(q+1,H);n.up(mt,zt,It,Dt,rt)}}j(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+i.i,T+.012])}else if(h==="acr"){let y=a("#2E5A8A"),P=a("#1E3E66"),J=a("#244A74"),N=3.95;W(N,y),ha(n,x+.02,N,.3,u,p,t?10:6,ut(y,1.1),y,.6);for(let k=0;k<=14;k++)V(Je(u+k*m/14,u+.06,p-.06),je,N,J,.05);C(k=>{let T=k>0?[x,x+.075]:[-x-.075,-x];s.box(ot,...T,2.5,2.66,u,p,P),s.box(ot,...T,N-.12,N,u,p,P);for(let F=0;F<14;F++)for(let[z,it]of[[1.72,2.36],[2.95,3.62]]){if(F>0&&F<3&&z>2)continue;let At=u+F*m/14+.12,st=u+(F+1)*m/14-.12,Ct=t?4:2;for(let Et=0;Et<Ct;Et++)ze(s,k,x+.006,At,st,Ot(z,it,Et/Ct),Ot(z,it,(Et+.55)/Ct),G)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+i.i]);for(let[k,T]of[[u,-1],[p,1]]){s.box(ot,-.02,.02,je,N,...T>0?[k,k+.03]:[k-.03,k],G);for(let F of[-.7,.7])s.box(ot,F-.03,F+.03,je+.1,N-.1,...T>0?[k,k+.07]:[k-.07,k],a("#9fb3c8"))}j(2.3)}else if(h==="bcfc"){let y=a("#8E9298"),P=a("#74787E"),J=3.3,N=2.05;C(z=>ze(n,z,x,u,p,N,J,y));for(let[z,it]of[[u,-1],[p,1]])Ge(n,[[-x,N,z],[x,N,z],[x,J,z],[-x,J,z]],[0,0,it],ut(y,.92));ha(n,x,J,.6,u,p,t?14:8,ni(y,[1,1,1],.12),ut(y,.92),.75);for(let z=0;z<=8;z++)V(Je(u+z*m/8,u+.06,p-.06),N,J,P);let k=[-3.3,0,3.3],T=[u+.2,-1.65,1.65,p-.2],F=.66;k.forEach((z,it)=>{let At=T[it],st=T[it+1],Ct=ut(y,.8);C(Et=>Ge(n,[[Et*x,N,At],[Et*x,N,st],[Et*.8,F,z+.35],[Et*.8,F,z-.35]],[Et,-.3,0],Ct)),Ge(n,[[-x,N,At],[x,N,At],[.8,F,z-.35],[-.8,F,z-.35]],[0,-.3,-1],ut(Ct,.85)),Ge(n,[[-x,N,st],[x,N,st],[.8,F,z+.35],[-.8,F,z+.35]],[0,-.3,1],ut(Ct,.85)),Dn(s,-1.1,1.1,F-.04,z,.14,D,a("#55585F")),Gn(s,0,z,J+.52,J+.72,.34,D,a("#6f737a"),a("#5b5f66"))}),s.box(ot,-.75,-.45,J+.58,J+.62,u+.2,p-.2,a("#5b5f66")),s.box(ot,.45,.75,J+.58,J+.62,u+.2,p-.2,a("#5b5f66"));for(let[z,it]of[[u,-1],[p,1]])for(let At of[-1.3,1.3])$s(s,At-.05,At+.05,[[z-.04,je],[z+.04,je],[z+.04,N],[z-.04,N]],P);j(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let y=a("#8E3A26"),P=a("#6E2A1A"),J=3.5;W(J,y),ha(n,x+.02,J,.48,u-.03,p+.03,t?14:8,a("#8d9096"),ut(y,.9),.65),C(N=>{let k=(T,F)=>N>0?[x+T,x+F]:[-x-F,-x-T];ze(s,N,x+.004,u,p,3.16,3.3,a("#F2C230"));for(let T of[.3,.7]){let F=u+m*T;s.box(ot,...k(0,.05),je+.05,3.02,F-1.2,F+1.2,P),s.box(ot,...k(.02,.08),3.02,3.1,F-1.9,F+1.9,ut(P,.8)),ze(s,N,x+.055,F-.015,F+.015,je+.08,3,G);for(let z of[-.15,.15])s.box(ot,...k(.05,.09),1.95,2.5,F+z-.02,F+z+.02,a("#D8C6B8"));if(t)for(let z=1;z<8;z++)for(let it of[-1.15,.05])ze(s,N,x+.054,F+it,F+it+1.1,je+.05+z*.23,je+.066+z*.23,ut(P,.8))}for(let T of[.06,.5,.94]){let F=u+m*T;for(let z=0;z<4;z++)ze(s,N,x+.006,F-.35,F+.35,2.75+z*.09,2.8+z*.09,G)}});for(let[N,k]of[[u,-1],[p,1]])for(let T of[-.75,0,.75])s.box(ot,T-.05,T+.05,je,J,...k>0?[N,N+.05]:[N-.05,N],P);j(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let y=a("#A63A32"),P=d-3.05,J=3.5,N=[[-P+.75,-P+2],[P-2,P-.75]];C(k=>ze(n,k,x,-P,P,je,J,y));for(let k of[-1,1])Ge(n,[[-x,je,k*P],[x,je,k*P],[x,J,k*P],[-x,J,k*P]],[0,0,k],ut(y,.92));ha(n,x+.12,J,.42,-d+.05,d-.05,t?14:8,a("#A9ACB1"),a("#8f9297"),.6),Ge(n,[[-x-.1,J,-d+.06],[x+.1,J,-d+.06],[x+.1,J,d-.06],[-x-.1,J,d-.06]],[0,-1,0],a("#d9d5c8")),Gn(s,.5,P-1,J+.3,J+.8,.1,8,a("#3E4046"));for(let k=0;k<=9;k++)V(Je(-P+k*2*P/9,-P+.05,P-.05),je,J,ut(y,.8),.03,.02);C(k=>{ze(s,k,x+.03,-P,P,1.62,1.74,S);for(let[T,F]of N)kn(s,k,x+.032,pi(T-.07,F+.07,2.18,3.17,.06),a("#E8E4D8")),kn(r,k,x+.038,pi(T,F,2.25,3.1,.05),a("#0d131a")),kn(o,k,x+.044,pi(T+.03,F-.03,2.28,3.07,.05),ut([1,.83,.52],.75));s.box(ot,...k>0?[x+.02,x+.05]:[-x-.05,-x-.02],je+.04,3.22,-.6,.6,ut(y,.76)),kn(r,k,x+.056,pi(-.34,.34,2.45,3.05,.05),a("#0d131a")),kn(o,k,x+.062,pi(-.31,.31,2.48,3.02,.05),ut([1,.83,.52],.75));for(let T of[-.72,.72])Gn(s,k*(x+.07),T,1.4,2.9,.02,5,S);for(let T of[.5,.82])s.box(ot,...k>0?[1.2,1.58]:[-1.58,-1.2],T-.03,T,-.6,.6,a("#7C7F85"))});for(let k of[-1,1]){s.box(ot,-.42,.42,je,3.2,...k>0?[P,P+.03]:[-P-.03,-P],ut(y,.76));{let F=k*(P+.035);Ge(r,[[-.25,2.4,F],[.25,2.4,F],[.25,3,F],[-.25,3,F]],[0,0,k],a("#0d131a")),Ge(o,[[-.23,2.42,F+k*.006],[.23,2.42,F+k*.006],[.23,2.98,F+k*.006],[-.23,2.98,F+k*.006]],[0,0,k],[.8,.66,.42])}let T=k*(d-.14);for(let F of[-1.42,1.42])s.box(ot,F-.035,F+.035,je,J+.02,T-.035,T+.035,S);for(let F of[-.95,-.48,0,.48,.95])s.box(ot,F-.02,F+.02,je,2.25,T-.02,T+.02,S);for(let F of[1.75,2.25])s.box(ot,-1.42,1.42,F-.025,F+.025,T-.025,T+.025,S);C(F=>{for(let z of[1.75,2.25])s.box(ot,F*1.42-.025,F*1.42+.025,z-.025,z+.025,Math.min(T,k*(P+.9)),Math.max(T,k*(P+.9)),S);for(let z=0;z<3;z++){let it=Ot(T,k*(P+.9),(z+1)/3);s.box(ot,F*1.42-.02,F*1.42+.02,je,2.25,it-.02,it+.02,S)}})}{let k=0;gr(s,{x:.75,y:je,z:d-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][k++%6])}if(e){let k=d;s.box(ot,-.14,.14,2.36,2.68,k-.12,k-.02,G),c.box(ot,-.1,.1,2.42,2.62,k-.02,k,[1,1,1]);for(let T of[-1.25,1.25])s.box(ot,T-.12,T+.12,1.34,1.6,k-.08,k,G),c.box(ot,T-.08,T+.08,1.39,1.55,k,k+.02,[1,1,1]);s.box(ot,.5,1.1,2.42,2.92,k-.1,k-.06,a("#F2C230"));for(let[T,F,z,it]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(ot,T,F,z,it,k-.06,k-.05,G);{let T=(F,z)=>[F,z,k-.05];Ge(s,[T(.8,2.84),T(.86,2.84),T(.94,2.5),T(.9,2.5)],[0,0,1],G),Ge(s,[T(.98,2.84),T(1.04,2.84),T(.94,2.5),T(.9,2.5)],[0,0,1],G)}}l.push([0,-P+2.15,-P+3.6,2,2.4,"g"]),l.push([0,P-3.35,P-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:c,bg:[-Nh,Nh],mk:l.map(y=>[y[1],y[2],y[3],y[4],y[5],y[6]||x+.06])}}function A_(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",c="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,c]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,a)=>l.forEach((h,d)=>{h&&t.set("n"+h+(r.dk[a][d]?1:0),[h,null,r.dk[a][d]?c:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?c:o])}let e=Math.ceil(t.size/4),n=new Map,s=Cs(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[c,[l,a,h,d]]of t){let f=o%4*256,u=Math.floor(o/4)*96;n.set(c,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,d&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=d,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=a?"left":"center";let p=(x,m,g,S)=>{r.font=`${S} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(x,a?f+4:f+128,m,246)};a?(p(l,u+32,54,700),p(a,u+76,32,600)):p(l,u+50,d?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function T_(i,t){let e=[],n=[],s=[];for(let[o,c,l,a,h,d]of i){let f=t.get(h);if(f)for(let u of[1,-1]){let[p,x]=u>0?[c,o]:[o,c],m=[[l,p,f[0],f[1]],[l,x,f[2],f[1]],[a,x,f[2],f[3]],[a,p,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*d,m[g][0],m[g][1]),n.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new qn;return r.setAttribute("position",new ln(e,3)),r.setAttribute("normal",new ln(n,3)),r.setAttribute("uv",new ln(s,2)),r}function E_(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,c=(u,p,x)=>[u,p,u,p,x],l=t?{band:[c(.66,.77,r),c(.79,.825,o)],twin:[c(.62,.68,r),c(.71,.77,o)],skirt:[c(.7,.93,r),c(.64,.675,o)],roof:[c(.15,.17,r),c(.74,.79,o),c(.81,.84,r)],split:[c(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[c(.605,.68,e.line),c(.82,.85,e.line)]:[c(.65,.672,e.line)];if(i.kind==="mu"){let u=Wh(e),p=A("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,g])=>c(x,x+m,g)),base:x=>x<.15?ni(p,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:A(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let a=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(A),h=t?null:[e.top,e.top2,e.low,e.low2].map(A),d=t?A(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?d:ni(a[0],A("#c3c9d1"),.5):s==="split"&&u<.6?d:u<.6?ni(a[0],a[1],u/.6):ni(a[1],a[2],(u-.6)/.4):u=>u<.15?ni(A(e.roof),h[0],u<.1?0:.35):u<.62?ni(h[0],h[1],u/.62):ni(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function R_(i,t,e,n,s){let r=new Le,o=new Le,c=new Le,l=new Le,a=new Le,h=new Le,d=new Le,f=new Le,u=i.L,p=Gh,x=Xr,m=Hi,g=at=>m+(1-at)*x,S=-u/2,O=u/2,I=t<0?S+i.NZ:S,G=t>0?O-i.NZ:O,D=i.d.map(at=>S+u*at),b=i.DH,C=(at,kt=0)=>Ke(at*7+s*31,kt+3),tt=A("#15181d"),j=A("#2c3037"),W=A("#5d646e"),V=A("#0d131a"),X=qr-.06,y=g(i.me?.13:.19),P=at=>1-(at-m)/x,J=(at,kt)=>Ot(at[0],at[2],(kt-S)/u),N=(at,kt)=>Ot(at[1],at[3],(kt-S)/u),k=(at,kt,q,H,rt)=>{for(let mt of i.st)kn(at,kt,q,[[H,g(N(mt,H))],[rt,g(N(mt,rt))],[rt,g(J(mt,rt))],[H,g(J(mt,H))]],A(mt[4]))},T=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((at,kt)=>at-kt);{let at=[...T,P(X),P(y)].filter(q=>q>=.15).sort((q,H)=>q-H),kt=[I,...D.flatMap(q=>[q-b,q+b]),G];for(let q of[1,-1]){for(let H=0;H<at.length-1;H++){let rt=g(at[H+1]),mt=g(at[H]);if(!(mt-rt<.004))for(let zt=0;zt<kt.length-1;zt++)zt%2&&(rt+mt)/2>X&&(rt+mt)/2<y||ze(r,q,p,kt[zt],kt[zt+1],rt,mt,i.base((at[H]+at[H+1])/2))}for(let H=0;H<kt.length-1;H+=2)k(o,q,p+.004,kt[H],kt[H+1]);ze(o,q,p+.006,I,G,m,m+.07,j),o.box(ot,...q>0?[p-.02,p+.035]:[-p-.035,-p+.02],g(.15)-.025,g(.15)+.02,I,G,ut(i.base(.1),.75))}Ge(r,[[-p,m,S],[p,m,S],[p,m,O],[-p,m,O]],[0,-1,0],tt)}let F=e?9:5,z=[],it=t>0?O:S,At=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(at=>[J(at,it),N(at,it)])])].filter(at=>at>=.15).sort((at,kt)=>kt-at);for(let at of At)z.push([p,g(at),1,0,at]);for(let at=1;at<F*2;at++){let kt=at/(F*2)*Math.PI,q=Math.sin(kt),H=Math.cos(kt);z.push([Math.sign(H)*Math.pow(Math.abs(H),.72)*p,g(.15)+Math.pow(q,.86)*x*.15,H*.9,q+.12,.15-q*.15])}for(let at of[...At].reverse())z.push([-p,g(at),-1,0,at]);for(let at=0;at<z.length-1;at++){let kt=z[at],q=z[at+1],H=(kt[4]+q[4])/2;H<.15&&Ge(r,[[kt[0],kt[1],I],[kt[0],kt[1],G],[q[0],q[1],G],[q[0],q[1],I]],[kt[2]+q[2],kt[3]+q[3],0],i.base(H),[[kt[2],kt[3],0],[kt[2],kt[3],0],[q[2],q[3],0],[q[2],q[3],0]]);for(let[rt,mt]of[[S,-1],[O,1]])mt!==t&&Ge(r,[[kt[0],kt[1],rt],[q[0],q[1],rt],[q[0],m,rt],[kt[0],m,rt]],[0,0,mt],ut(i.base(.9),.8))}if(t){let at=t<0?I:G,kt=t<0?S:O,q=_t=>(_t-m)/x,H=_t=>{for(let Lt of i.st)if(_t>=J(Lt,kt)&&_t<N(Lt,kt))return A(Lt[4]);return i.base(_t)},rt=e?8:4,mt=(_t,Lt)=>{let Z=1-Math.cos(Lt*Math.PI/2),fe=Math.sin(Lt*Math.PI/2);return[_t[0]*(1-i.tp*Z),m+(_t[1]-m)*(1-.035*Z*q(_t[1])),at+t*(i.NZ*fe-i.lean*q(_t[1])*fe*fe)]},zt=(_t,Lt)=>{let Z=Math.sin(Lt*Math.PI/2);return[_t[2]*(1-Z*.8),_t[3]*(1-Z*.8)+Z*.15,t*Z]},It=A(i.face);for(let _t=0;_t<rt;_t++)for(let Lt=0;Lt<z.length-1;Lt++){let Z=z[Lt],fe=z[Lt+1],Ee=_t/rt,de=(_t+1)/rt,ie=(Z[4]+fe[4])/2,Re=i.me&&ie>.06&&ie<.56&&Ee>=.24||i.cf&&ie>.13&&Ee>=.24?It:H(ie);Ge(r,[mt(Z,Ee),mt(Z,de),mt(fe,de),mt(fe,Ee)],[Z[2]+fe[2],Z[3]+fe[3],t*(Ee+de)*.6],Re,[zt(Z,Ee),zt(Z,de),zt(fe,de),zt(fe,Ee)])}let Dt=z.length-1,Ut=[0,.12,t];for(let _t=0;_t<Dt/2-.5;_t++){let Lt=z[_t],Z=z[_t+1],fe=z[Dt-_t-1],Ee=z[Dt-_t],de=(Lt[4]+Z[4])/2;Ge(r,[mt(Lt,1),mt(Z,1),mt(fe,1),mt(Ee,1)],Ut,i.me?de<.56?It:H(de):i.cf&&de>.13?It:H(de))}let lt=(_t,Lt,Z=.012)=>{let fe=mt([_t/(1-i.tp),g(Lt)],1);return[fe[0],fe[1],fe[2]+t*Z]},yt=(_t,Lt,Z,fe,Ee,de,ie)=>{for(let Re of Lt<0&&Z>0?[0]:[1,-1]){let ve=Re||1;Ge(_t,[lt(ve*Lt,Ee,de),lt(ve*Z,Ee,de),lt(ve*Z,fe,de),lt(ve*Lt,fe,de)],Ut,ie)}},ee=(_t,Lt,Z,fe,Ee,de)=>{for(let ie of[1,-1]){let Re=[],ve=e?14:8;for(let Y=0;Y<ve;Y++){let R=Y/ve*6.2832;Re.push(lt(ie*Lt+Math.cos(R)*fe,Z+Math.sin(R)*fe/x,Ee))}let De=lt(ie*Lt,Z,Ee);for(let Y=0;Y<ve;Y++){let R=Re[Y],Tt=Re[(Y+1)%ve];Ge(_t,[De,R,Tt,Tt],Ut,de)}}};if(i.me)yt(c,-1.16,1.16,.2,.53,.014,V),yt(o,-.012,.012,.2,.53,.02,W),yt(o,-1.1,1.1,.905,.915,.012,W),yt(c,.62,1.2,.6,.68,.014,V),yt(d,.7,1.12,.615,.64,.03,[1,1,1]),yt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(ot,-.28,.28,.62,.98,...t<0?[S-.28,S+.4]:[O-.4,O+.28],j),yt(o,.2,.215,.3,.52,.03,j);else{yt(o,.04,1.34,.225,.545,.01,W),yt(c,.08,1.3,.24,.53,.018,V),yt(o,.5,.52,.36,.53,.03,j),yt(o,-.02,.02,.2,.93,.014,ut(i.base(.8),.6)),ee(o,1.02,.735,.2,.014,j),ee(d,1.02,.735,.15,.03,[1,1,1]),ee(f,1.02,.86,.085,.03,[1,1,1]),ee(o,.55,.8,.1,.02,A("#2a2d34")),yt(o,.25,.42,.78,.83,.016,tt);let _t=t<0?S:O;ma(o,_t,t,e,.7);for(let Lt of[1,-1])o.box(ot,Lt*1.1-.5,Lt*1.1+.5,.35,.95,...t<0?[_t-.02,_t+.1]:[_t-.1,_t+.02],j);for(let Lt of[1,-1]){let Z=t<0?I+.12:G-1.3,fe=Z+1.18;ze(o,Lt,p+.006,Z-.05,fe+.05,g(.55),g(.215),W),ze(c,Lt,p+.012,Z,fe,g(.535),g(.23),V),ze(o,Lt,p+.02,Z+.57,Z+.62,g(.535),g(.23),W)}}i.led={e:t,P:[lt(-t*.74,.205,.03),lt(t*.74,.205,.03),lt(t*.74,.145,.03),lt(-t*.74,.145,.03)]},i.me&&(i.led.P=[lt(-t*.7,.185,.03),lt(t*.7,.185,.03),lt(t*.7,.12,.03),lt(-t*.7,.12,.03)]),yt(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,tt)}let st=t?i.led.P:null,Ct=0,Et=(at,kt,q,H,rt)=>{let mt=Ct++,zt=g(H),It=g(q);for(let Dt of[1,-1]){let Ut=mt*2+(Dt>0?1:0);if(kn(o,Dt,p+.008,pi(at-.06,kt+.06,zt-.06,It+.06,rt===2?.03:.13),W),kn(c,Dt,p+.014,pi(at,kt,zt,It,rt===2?.02:.1),V),C(Ut,5)<.94&&kn(l,Dt,p+.018,pi(at+.03,kt-.03,zt+.03,It-.03,.05),ut(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let yt=Math.max(1,Math.round((kt-at)/.62));for(let ee=0;ee<yt;ee++)if(C(Ut,ee)<.8){let _t=Ot(at,kt,(ee+.5)/yt)+(C(Ut,ee+20)-.5)*.16,Lt=C(Ut,ee+30)<(i.me?.55:.35)?.2:0,Z=zt+.02;kn(o,Dt,p+.021,pi(_t-.17,_t+.17,Z,Z+.24+Lt,.07),ut(A(Kn[C(Ut,ee+40)*Kn.length|0]),.55)),kn(o,Dt,p+.021,pi(_t-.09,_t+.09,Z+.23+Lt,Z+.44+Lt,.085,3),ut(A(Li[C(Ut,ee+60)*Li.length|0]),.65))}}let lt=A("#cfd5db");if(rt===2)for(let yt of[.34,.67])ze(o,Dt,p+.028,at,kt,Ot(zt,It,yt)-.018,Ot(zt,It,yt)+.018,lt);if(rt){let yt=(at+kt)/2;ze(o,Dt,p+.028,yt-.02,yt+.02,zt,It,lt)}}};{let at=[S+(t<0?i.me?3:99:.12),...D.flatMap(kt=>[kt-b-.12,kt+b+.12]),O-(t>0?i.me?3:99:.12)];for(let kt=0;kt<at.length;kt+=2){let q=at[kt],H=at[kt+1];if(i.me)H-q>.9&&Et(q+.2,H-.2,.18,.56,0);else if(H>q){let rt=kt===0||kt===at.length-2?2:3,mt=1.6;for(let zt of g0(q,H,rt,mt))Et(zt,zt+mt,.245,.525,i.ac?1:2)}}}let Nt=A(i.me?"#d8dbde":"#c9c4b4"),Ht=(at,kt,q,H)=>{let rt=qr;o.box(ot,at-.11,at+.11,rt,rt+.8,kt-.15,kt+.15,A("#2b3240")),o.box(ot,at-.13,at+.13,rt+.78,rt+1.38,kt-.2,kt+.2,A(Kn[C(q,71)*Kn.length|0])),o.box(ot,at-.1,at+.1,rt+1.42,rt+1.66,kt-.095,kt+.095,A(Li[C(q,72)*Li.length|0])),o.box(ot,at-.11,at+.11,rt+1.6,rt+1.72,kt-.105,kt+.105,tt)};if(D.forEach((at,kt)=>{for(let q of[1,-1]){let H=at-b,rt=at+b,mt=q*.5,zt=q*p,It=[q,0,0];if(Ge(o,[[mt,X,H],[mt,X,rt],[mt,y,rt],[mt,y,H]],It,Nt),Ge(l,[[mt+q*.02,X,H],[mt+q*.02,X,rt],[mt+q*.02,y,rt],[mt+q*.02,y,H]],It,i.ac?[.72,.7,.62]:[.62,.52,.34]),Ge(o,[[mt,X,H],[zt,X,H],[zt,y,H],[mt,y,H]],[0,0,1],ut(Nt,.8)),Ge(o,[[mt,X,rt],[zt,X,rt],[zt,y,rt],[mt,y,rt]],[0,0,-1],ut(Nt,.8)),Ge(o,[[mt,X,H],[zt,X,H],[zt,X,rt],[mt,X,rt]],[0,1,0],A("#6b655b")),Ge(o,[[mt,y,H],[zt,y,H],[zt,y,rt],[mt,y,rt]],[0,-1,0],ut(Nt,.6)),Gn(o,q*1.05,at,qr,y,.022,5,A("#e3b93a")),i.ac)for(let Dt of[-1,1]){let Ut=q>0?o:Dt<0?a:h,lt=Math.min(at,at+Dt*b),yt=Math.max(at,at+Dt*b),ee=p+.03;if(i.me)for(let _t=0;_t<T.length-1;_t++){let Lt=Math.max(g(T[_t+1]),X-.03),Z=Math.min(g(T[_t]),y+.03);Z>Lt&&ze(Ut,q,ee,lt,yt,Lt,Z,i.base((T[_t]+T[_t+1])/2))}else ze(Ut,q,ee,lt,yt,X-.03,y+.03,A(i.door));i.me&&ze(Ut,q,ee,lt,yt,y-.05,y+.03,i.base(.2)),k(Ut,q,ee+.004,lt,yt),ze(Ut,q,ee+.008,Dt<0?yt-.025:lt,Dt<0?yt:lt+.025,X,y,tt);for(let _t of[lt,yt])ze(Ut,q,ee+.006,_t-.012,_t+.012,X-.03,y+.03,W);kn(Ut,q,ee+.008,pi(lt+.13,yt-.13,g(.55),g(.2),.1),W),kn(Ut,q,ee+.012,pi(lt+.17,yt-.17,g(.54),g(.212),.08),V)}else{for(let Dt of[H,rt])ze(o,q,p+.01,Dt-.07,Dt+.07,X-.05,y+.07,A(i.door));ze(o,q,p+.01,H,rt,y,y+.07,A(i.door)),ze(o,q,p+.012,H,rt,X-.06,X,A("#aeb4bb"));for(let[Dt,Ut]of[[-.5,.8],[.5,.8],[0,.45]])C(kt*9+Dt*4,q+5)<Ut&&Ht(q*(p-.3+(Dt?0:-.4)),at+Dt,kt*9+Dt*4+q,q)}}}),i.ac)for(let at of D)for(let kt of[1,-1])o.box(ot,...kt>0?[p,p+.06]:[-p-.06,-p],y+.04,y+.1,at-b*2,at+b*2,W);{let at=g(0),kt=A("#a5aab1");if(i.ac){for(let H of[-u*.28,u*.28])if(o.box(ot,-1,1,at-.12,at+.2,H-1.6,H+1.6,kt),o.box(ot,-.8,.8,at+.2,at+.25,H-1.4,H+1.4,A("#8b9098")),e)for(let rt of[-.75,.75])Gn(o,0,H+rt,at+.25,at+.28,.46,14,j)}else for(let H=0;H<7;H++)if(!(n&&Math.abs(H-3)<2))for(let rt of[-.6,.6])o.box(ot,rt-.16,rt+.16,at-.14,at+.07,Ot(S+2.2,O-2.2,H/6)-.2,Ot(S+2.2,O-2.2,H/6)+.2,kt);for(let H of[-1.05,1.05])o.box(ot,H-.04,H+.04,at-.17,at-.05,I+.4,G-.4,ut(kt,.8));if(i.dz&&t){o.box(ot,-.7,.7,at-.1,at+.22,-1.6,1.6,A("#5b6068"));for(let H of[-.8,.8])Gn(o,0,H,at+.2,at+.42,.2,e?12:7,A("#3a3d43"),tt)}let q=i.me?[S+3.9,O-3.9]:[S+3.3,O-3.3];for(let[H,rt,mt,zt,It]of[[q[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,q[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(ot,-mt,mt,zt,m,H,rt,A(It)),e)for(let Dt of[1,-1])for(let Ut=H+.25;Ut<rt-.4;Ut+=.5)ze(o,Dt,mt+.005,Ut,Ut+.3,zt+.12,.94,ut(A(It),.72));for(let H of[-.95,.95])o.box(ot,H-.06,H+.06,.9,m,I+.1,G-.1,j);for(let H of[-1,1])H!==t&&o.box(ot,-.2,.2,.6,.92,...H<0?[S-.34,S+.6]:[O-.6,O+.34],j);return{body:r,det:o,gls:c,glow:l,lA:a,lB:h,lamp:d,tail:f,bg:q,DC:D,ledP:st}}}function c0(i){let t=new Le,e=A("#2B2D33"),n=A("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Ot(-Wi/2,Wi/2,r/s),c=Ot(-Wi/2,Wi/2,(r+1)/s),l=r%2?1.46:1.37;t.box(ot,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,c,r%2?e:n)}return t}function l0(i,t,e,n,s,r){let o=a=>t*(a<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-a)/.1,2))):1),c=(a,h)=>[a*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(a),r)),1/r)))],l=(a,h)=>{let d=c(Je(a-.01,-1,1),h),f=c(Je(a+.01,-1,1),h),u=c(a,Math.max(0,h-.01)),p=c(a,Math.min(1,h+.01)),x=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],m=[u[0]-p[0],u[1]-p[1],u[2]-p[2]],g=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],S=Math.hypot(...g)||1;return g=g.map(O=>O/S),g[2]>0?g.map(O=>-O):g};return{at:c,N:l,wf:o,shell(a,h,d,f,u){let p=[];for(let x=0;x<=d;x++)p.push(Math.sin((x/d-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],g=h[x+1],S=f((m+g)/2);for(let O=0;O<d;O++)Ge(a,[c(p[O],m),c(p[O+1],m),c(p[O+1],g),c(p[O],g)],[0,.05,-1],S,[l(p[O],m),l(p[O+1],m),l(p[O+1],g),l(p[O],g)]);for(let O of[1,-1]){let I=c(O,m),G=c(O,g),D=m<.1?.6:0;Ge(a,[I,G,[G[0],G[1],u],[I[0],I[1],u]],[O,D,0],S)}}for(let x=0;x<d;x++){let m=c(p[x],0),g=c(p[x+1],0);a.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(a,h,d,f,u=5,p=3){let x=(m,g)=>{let S=Ot(Ot(h[0][0],h[1][0],m),Ot(h[3][0],h[2][0],m),g),O=Ot(Ot(h[0][1],h[1][1],m),Ot(h[3][1],h[2][1],m),g),I=c(S,O),G=l(S,O);return[[I[0]+G[0]*d,I[1]+G[1]*d,I[2]+G[2]*d],G]};for(let m=0;m<u;m++)for(let g=0;g<p;g++){let S=x(m/u,g/p),O=x((m+1)/u,g/p),I=x((m+1)/u,(g+1)/p),G=x(m/u,(g+1)/p);Ge(a,[S[0],O[0],I[0],G[0]],S[1],f,[S[1],O[1],I[1],G[1]])}}}}var h0=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Ot(i[e][1],i[e+1][1],Je((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function C_(i,t){let e=new Le,n=new Le,s=new Le,r=new Le,o=new Le,c=new Le,l=new Le,a=Es/2-.55,h=1.55,d=C=>Hi+(1-C)*Xr,f=C=>A(C),u=f("#15181d"),p=f("#33353b"),x=f("#0d141c"),m=f(i.rail),g=f("#50565f"),S=f("#9aa0a8"),O=i.k==="hood",I=i.k==="dual",G=[1,1,1],D=(C,tt=-1)=>{let j=-a,W=f("#2b2e34");for(let[V,X]of[[-1.4,0],[0,1.4]]){let y=V<0?[V,X]:[V,X];Ge(C,[[y[0],.95,j+(V<0?.1:-.12)],[y[1],.95,j+(V<0?-.12:.1)],[y[1],.28,j+(V<0?-.3:.02)],[y[0],.28,j+(V<0?.02:-.3)]],[0,0,-1],W);for(let P=0;P<4;P++){let J=(P+.5)/4,N=Ot(y[0],y[1],J),k=j+(V<0?Ot(.08,-.16,J):Ot(-.16,.08,J))-.06;C.box(ot,N-.05,N+.05,.34,.9,k-.03,k,m)}}C.box(ot,-1.45,1.45,.94,1.06,j-.02,j+.4,p),ma(C,j,-1,t)},b=(C,tt,j,W,V,X,y,P,J)=>{let N=d(y),k=d(X);ze(C,tt,j+.004,W-.05,V+.05,N-.05,k+.05,ut(g,.8)),ze(C,tt,j+.009,W,V,N,k,J?f("#33363B"):u);for(let T=0;T<P;T++)if(J){let F=Ot(W,V,(T+.5)/P),z=(V-W)/P*.28;ze(C,tt,j+.02,F-z,F+z,N,k,f("#85888C"))}else{let F=Ot(N,k,(T+.5)/P),z=(k-N)/P*.28;ze(C,tt,j+.02,W,V,F-z,F+z,f("#6d7279"))}};if(!O&&!I){let C=i.k==="aero",tt=C?y=>1.77*Math.pow(Je((.7-y)/.7),1.9):h0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),j=l0(a,h,d,tt,C?1.15:.42,C?2.5:4.5),W=i.lou,V=y=>y<.035?f("#A9ADB3"):f(W?y<.6?i.body:y<.69?i.s1:y<.74?i.body:i.low:y<.58?i.body:y<.66?i.s1:y<.72?i.s2:i.low),X=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];j.shell(e,X,t?22:12,V,0);for(let y of[1,-1]){let P=(J,N)=>[y*J,N];j.sheet(n,[P(.05,.1),P(C?.74:.86,.1),P(C?.8:.9,.41),P(.05,.41)],.012,u),j.sheet(s,[P(.075,.12),P(C?.71:.83,.12),P(C?.77:.87,.39),P(.075,.39)],.022,x),j.sheet(n,[P(.3,.4),P(.33,.4),P(.5,.17),P(.48,.17)],.05,f("#20242b"),1,3),j.sheet(n,[P(.52,.6),P(.82,.6),P(.82,.7),P(.52,.7)],.015,u,3,2),j.sheet(r,[P(.69,.615),P(.79,.615),P(.79,.685),P(.69,.685)],.03,G,2,2),j.sheet(o,[P(.55,.615),P(.65,.615),P(.65,.685),P(.55,.685)],.03,G,2,2),j.sheet(n,[P(.3,.8),P(.9,.8),P(.9,.82),P(.3,.82)],.04,m,4,1)}j.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let y of[-.2,.03])j.sheet(r,[[y,.48],[y+.17,.48],[y+.17,.56],[y,.56]],.03,G,2,2);for(let y of[1,-1]){let P=T=>-(a-T*Xr),J=h;kn(n,y,J+.004,(C?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([T,F])=>[P(T),d(F)]),g),kn(s,y,J+.01,(C?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([T,F])=>[P(T),d(F)]),x);let N=P(.92),k=P(.68);for(let T of[[N-.02,N],[k,k+.02]])ze(n,y,J+.005,T[0]+.02-.02,T[1]+.01,d(.95),d(.09),g);ze(n,y,J+.005,k,N,d(.095),d(.085),g),ze(s,y,J+.01,k-.12-.46+0,k-.12,d(.36),d(.14),x);for(let T of[k+.09,N-.09-0])Gn(n,y*(J+.06),T+(T===k+.09,0),1.15,2.85,.02,5,m);for(let T of[.5,.78])n.box(ot,...y>0?[1.2,1.6]:[-1.6,-1.2],T-.03,T,N,k,f("#7C7F85"));if(W)for(let T of[1.6,2.05,2.5])b(n,y,J,P(T)+0,P(T)+1.05,.2,.51,t?7:4,0);else b(n,y,J,-5.4,-2.1,.17,.48,t?16:8,1),C||b(n,y,J,-1.55,-.75,.27,.39,4,0);ze(n,y,J+.003,-a+3.2,0,d(.972),d(.96),g)}{let y=d(0);n.box(ot,-.95,.95,y-.02,y+.1,-6.6,-3.6,f("#8D9197")),n.box(ot,-.9,.9,y-.02,y+.22,-1.9,0,f("#7f848b")),n.box(ot,-.03,.03,y+.42,y+.47,-5.2,0,f("#4C4F55"));for(let P of[-5,-3.2,-1.4])Gn(n,0,P,y+.08,y+.43,.07,7,f("#7A3A2C"));Dn(n,.35,.4,y+.1,-6.9,.07,6,S);for(let P of[-.45,-.2])n.box(ot,P-.05,P+.05,y,y+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(ot,-1.3,1.3,.42,Hi,-2.9,-1.7,f("#57534F")),n.box(ot,-1.35,1.35,.36,Hi,-1.4,0,f("#6A6561")),D(n),Ge(e,[[-h,Hi,-a+.3],[h,Hi,-a+.3],[h,Hi,0],[-h,Hi,0]],[0,-1,0],u);for(let y of[e,n,s])Lu(y)}else{let C=f(i.body),tt=f(i.deck),j=d(.86),W=(X,y,P,J,N=.95)=>{n.box(ot,X-.02,X+.02,j+N-.04,j+N,y,P,m),n.box(ot,X-.015,X+.015,j+N*.5,j+N*.5+.03,y,P,m);for(let k=0;k<=J;k++){let T=Ot(y,P,k/J);n.box(ot,X-.02,X+.02,j,j+N,T-.02,T+.02,m)}},V=(X,y,P,J,N,k=1)=>{let F=[[X,j],[X,Ot(j,y,.22)],[X,d(.6)],[X,d(.51)],[X,d(.36)],[X,d(.34)],[X,y-.28],[X-.084,y-.084],[X-.28,y],[0,y]].filter((z,it,At)=>!it||z[1]>=At[it-1][1]);for(let z of[1,-1])for(let it=0;it<F.length-1;it++){let At=F[it],st=F[it+1],Ct=[(st[1]-At[1])*z,At[0]-st[0],0],Et=Math.hypot(Ct[0],Ct[1])||1;if(!(Et<.001)&&(Ge(e,[[z*At[0],At[1],P],[z*st[0],st[1],P],[z*st[0],st[1],J],[z*At[0],At[1],J]],Ct.map(Nt=>Nt/Et),N(1-((At[1]+st[1])/2-Hi)/Xr)),k))for(let[Nt,Ht]of[[P,-1],[J,1]])Ge(e,[[z*At[0],At[1],Nt],[z*st[0],st[1],Nt],[0,st[1],Nt],[0,At[1],Nt]],[0,0,Ht],N(1-((At[1]+st[1])/2-Hi)/Xr))}};e.box(ot,-1.52,1.52,Hi-.08,j,-a,a,tt);for(let X of[1,-1])ze(n,X,1.525,-a,a,j-.05,j-.02,f("#d9dce0"));Dn(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(ot,-1.2,1.2,.28,Hi-.1,-1.1,1.1,f("#4E4A48")),Dn(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let X of[1,-1])for(let y of[1,-1])for(let P=0;P<3;P++)n.box(ot,...X>0?[1.25,1.56]:[-1.56,-1.25],.42+P*.24,.45+P*.24,y*(a-.45)-.28,y*(a-.45)+.28,m);{let X=new Le;D(X),Lu(X);for(let y of["p","n","c"])for(let P of X[y])n[y].push(P)}if(I){let X=z=>f(z<.34?i.body:z<.51?i.w:z<.64?i.ye:i.body),y=z=>f(z<.54?i.cab:z<.67?i.ye:i.body),P=-a+3.35,J=new Le,N=new Le,k=new Le,T=l0(a-.12,1.5,d,h0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);V(1.18,d(.05),P,-P,X,0),T.shell(J,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,y,P),Ge(J,[[-1.5,j,P],[1.5,j,P],[1.5,d(.03),P],[-1.5,d(.03),P]],[0,0,1],f(i.cab));for(let z of[1,-1]){let it=(st,Ct)=>[z*st,Ct],At=st=>-(a-st*Xr);T.sheet(N,[it(.05,.13),it(.82,.13),it(.86,.43),it(.05,.43)],.012,u),T.sheet(k,[it(.08,.15),it(.79,.15),it(.83,.41),it(.08,.41)],.022,x),T.sheet(N,[it(.3,.42),it(.33,.42),it(.5,.2),it(.48,.2)],.05,u,1,3),T.sheet(N,[it(.5,.69),it(.82,.69),it(.82,.78),it(.5,.78)],.015,u,3,2),T.sheet(r,[it(.68,.7),it(.8,.7),it(.8,.77),it(.68,.77)],.03,G,2,2),T.sheet(o,[it(.53,.7),it(.64,.7),it(.64,.77),it(.53,.77)],.03,G,2,2);for(let[st,Ct]of[[.4,.6],[.68,.92]])ze(N,z,1.505,At(Ct)-.04-0,At(st)+.04-0,d(.44),d(.14),g),ze(k,z,1.512,At(Ct),At(st),d(.42),d(.16),x)}T.sheet(N,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let z of[-.19,.03])T.sheet(r,[[z,.57],[z+.16,.57],[z+.16,.65],[z,.65]],.03,G,2,2);for(let[z,it]of[[J,e],[N,n],[k,s]]){Lu(z);for(let At of["p","n","c"])for(let st of z[At])it[At].push(st)}for(let z of[-1.46,1.46])W(z,P+.1,-P-.1,t?11:7);for(let z of[1,-1]){b(n,z,1.18,-P-3.6,-P-.4,.18,.72,t?16:8,1);for(let it=0;it<=6;it++){let At=Ot(P+.4,-P-4.1,it/6);if(ze(n,z,1.186,At-.012,At+.012,j,d(.14),g),it<6&&t)for(let st=0;st<5;st++)ze(n,z,1.187,At+.25,At+.95,d(.3+st*.04),d(.315+st*.04),ut(C,.55))}}let F=d(.05);for(let z of[-3.4,-1.9,3.6])Gn(n,0,z,F-.02,F+.12,.55,t?14:8,ut(C,.75),u);n.box(ot,-.25,.25,F,F+.34,.3,1.2,f("#3E4046"))}else{let X=T=>f(T>=.36&&T<.6?i.band:i.body),y=-a+1.35,P=y+1.35,J=P+2.1,N=a-1.35;V(1.05,d(.1),y,P+.1,X),V(1.15,d(.07),J-.1,N,X);{let F=d(-.03),z=d(.12);for(let it of[1,-1]){for(let[At,st]of[[.12,.36],[.36,.6],[.6,.86]])ze(e,it,1.5,P,J,d(st),d(At),X((At+st)/2));Ge(e,[[it*1.5,z,P],[it*1.5,z,J],[it*.9,F,J],[it*.9,F,P]],[it*.6,.8,0],ut(C,.75));for(let[At,st]of[[P+.18,P+.95],[P+1.12,P+1.9]])kn(n,it,1.5+.006,pi(At-.06,st+.06,2.6,3.45,.08),f("#E8E4D8")),kn(s,it,1.5+.014,pi(At,st,2.66,3.39,.06),x)}e.up([-.9,F,P],[.9,F,P],[.9,F,J],[-.9,F,J],ut(C,.75));for(let[it,At]of[[P,-1],[J,1]]){for(let[st,Ct]of[[.12,.36],[.36,.6],[.6,.86]])Ge(e,[[-1.5,d(Ct),it],[1.5,d(Ct),it],[1.5,d(st),it],[-1.5,d(st),it]],[0,0,At],X((st+Ct)/2));Ge(e,[[-1.5,z,it],[1.5,z,it],[.9,F,it],[-.9,F,it]],[0,0,At],C);for(let st of[1,-1]){let Ct=(Nt,Ht)=>st>0?[Nt,Ht]:[-Ht,-Nt],Et=At*.012;for(let[Nt,Ht,at,kt]of[[.03,f("#E8E4D8"),n,0],[0,x,s,At*.008]]){let[q,H]=Ct(1.1-Nt,1.42+Nt);Ge(at,[[q,2.66-Nt,it+Et+kt],[H,2.66-Nt,it+Et+kt],[H,3.38+Nt,it+Et+kt],[q,3.38+Nt,it+Et+kt]],[0,0,At],Ht)}}}}for(let[T,F,z]of[[r,y,-1],[c,N,1]]){let it=d(.16);n.box(ot,-.34,.34,it-.16,it+.16,...z<0?[F-.08,F]:[F,F+.08],u);for(let At of[-.16,.16])T.box(ot,At-.11,At+.11,it-.11,it+.11,...z<0?[F-.1,F-.08]:[F+.08,F+.1],G)}for(let T of[-.75,.75])o.box(ot,T-.08,T+.08,2,2.16,y-.04,y-.01,G);for(let T of[-1.46,1.46])W(T,J+.1,a-.1,t?9:6),W(T,-a+.1,P-.1,2);for(let T of[-a+.08,a-.08])for(let F of[[-1.46,-.45],[.45,1.46]]){n.box(ot,F[0],F[1],j+.91,j+.95,T-.02,T+.02,m);for(let z of F)n.box(ot,z-.02,z+.02,j,j+.95,T-.02,T+.02,m)}for(let T of[1,-1]){b(n,T,1.15,N-3,N-.4,.2,.7,t?13:7,1);for(let F=0;F<=7;F++){let z=Ot(J+.3,N-3.4,F/7);if(ze(n,T,1.156,z-.012,z+.012,j,d(.18),g),F<7&&t&&F%2===0)for(let it=0;it<6;it++)ze(n,T,1.157,z+.2,z+.85,d(.26+it*.045),d(.28+it*.045),ut(C,.5))}}let k=d(.07);for(let T of[N-1,N-2.5])Gn(n,0,T,k-.02,k+.1,.6,t?14:8,ut(C,.75),u);n.box(ot,-.2,.2,k,k+.32,.6,1.4,f("#3E4046")),n.box(ot,-.5,.5,k-.02,k+.12,-1.6,-.4,ut(C,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:c,bg:[-a+3.75,a-3.75],elec:!O&&!I}}var pa=1.75,Uu=.54;function I_(i){let t=new Le,e=A("#4A4644"),n=A("#8a847e"),s=A("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let c=(l,a)=>o>0?[l,a]:[-a,-l];$s(t,...c(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),$s(t,...c(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),$s(t,...c(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-pa,0,pa])t.box(ot,...c(1.02,1.22),Uu-.18,.78,l-.24,l+.24,A("#5d5854")),Dn(t,...c(1.22,1.27),Uu,l,.13,r,n,s);for(let l of[-pa/2,pa/2])for(let a=0;a<(i?4:2);a++)Gn(t,o*1.14,l,.36+a*.09,.41+a*.09,.13,r,a%2?n:s);Dn(t,...c(1.16,1.3),.86,-2.15,.12,r,A("#33302E")),Dn(t,...c(1.16,1.3),.86,2.15,.12,r,A("#33302E"))}return t.box(ot,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function P_(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new Ko(t);return n.colorSpace=Si,n.anisotropy=8,n}var Mc=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Xi(i,t,e,n,s,r,o,c){let l=Mc.v.map(a=>{let h=.82+c()*.34;return[t+a[0]*s*h,e+a[1]*r*h,n+a[2]*s*h]});for(let[a,h,d]of Mc.f)i.tri(l[a],l[h],l[d],ut(o,.82+(Mc.v[a][1]+Mc.v[h][1]+Mc.v[d][1])/3*.26))}function ki(i,t,e,n,s,r,o,c,l=0,a=0){for(let d=0;d<5;d++){let f=d/5*6.2832,u=(d+1)/5*6.2832;i.quad([t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,n+a+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,n+a+Math.sin(u)*o],c)}}var xn=(i,t)=>i[t()*i.length|0];function f0(i,t,e,n,s,r,o,c){let l=ut(A(xn(s.lf,o)),.85+o()*.35);if(r){let d=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,p=c?6:8,x=o()*6,m=[t+f,e+d,n+u];ki(i,t,e,n,d,.2,.13,A("#8a7355"),f,u);for(let g=0;g<p;g++){let S=x+g/p*6.2832,O=Math.cos(S),I=Math.sin(S),G=2.6+o()*.9,D=[m[0]+O*G*.55,m[1]+.55,m[2]+I*G*.55],b=[m[0]+O*G,m[1]-.9-o()*.6,m[2]+I*G],C=.42,tt=[D[0]-I*C,D[1]-.16,D[2]+O*C],j=[D[0]+I*C,D[1]-.16,D[2]-O*C],W=ut(l,.6);i.tri(m,tt,D,l),i.tri(m,D,j,l),i.tri(tt,b,D,l),i.tri(D,b,j,l),i.tri(m,D,tt,W),i.tri(m,j,D,W),i.tri(tt,D,b,W),i.tri(D,j,b,W)}return}if(s.pine||s.pop){let d=o();if(d<s.pine){let f=8+o()*9,u=f*.2,p=ut(A(s.lf[o()<.5?0:1]),.8+o()*.35),x=c?5:7;ki(i,t,e,n,f*.25,.25,.2,A("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),S=g+f*.36,O=u*(1-m*.26);for(let I=0;I<x;I++){let G=I/x*6.2832,D=(I+1)/x*6.2832;i.tri([t+Math.cos(D)*O,g,n+Math.sin(D)*O],[t+Math.cos(G)*O,g,n+Math.sin(G)*O],[t,S,n],ut(p,1+m*.1))}}return}if(d<s.pine+s.pop){let f=10+o()*7;ki(i,t,e,n,f*.4,.2,.14,A("#8d8573")),Xi(i,t,e+f*.55,n,f*.1,f*.46,ut(A(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let a=.75+o()*.75,h=2.2*a;ki(i,t,e,n,h+.6,.22*a,.15*a,A("#6b5138")),Xi(i,t,e+h+1.5*a,n,2.3*a,1.9*a,l,o),c||Xi(i,t+(o()-.5)*2.2*a,e+h+2.5*a,n+(o()-.5)*2.2*a,1.5*a,1.3*a,ut(l,1.12),o)}var L_=(i,t,e,n,s,r)=>Xi(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,ut(A(xn(s.lf,r)),.9),r),_0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],D_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],N_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Zs(i,t,e,n,s,r,o,c,l){let a=[l,.8*l,.5*l],h=(d,f)=>me(t,e,d,f);n>0?i.quad(h(s,c),h(s,o),h(r,o),h(r,c),a):i.quad(h(s,o),h(s,c),h(r,c),h(r,o),a)}function U_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,c=n()<.3,l=c?o*1.9:o,a=A(xn(_0,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,a),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,A(xn(D_,n)),a):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,ut(a,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,A("#23272d")));for(let h=0;h<(c?2:1);h++)for(let d of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&Zs(t,e,d*(s/2+.03),d,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function F_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),c=o*3.1,l=A(xn(N_,n));i.box(e,-s/2,s/2,-2,c,-r/2,r/2,l,ut(l,.8)),i.box(e,-s/2-.25,s/2+.25,c,c+.7,-r/2-.25,r/2+.25,ut(l,.88)),i.box(e,-1.8,1.8,c+.7,c+3,-2,2,ut(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,A(xn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let a=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),d=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let p of[1,-1])for(let x=0;x<a;x++)if(n()<.78){let m=-r/2+(x+.22)*r/a;Zs(t,e,p*(s/2+.04),p,u,u+1.35,m,m+r/a*.56,d())}for(let p=0;p<h;p++)if(n()<.75){let x=-s/2+(p+.22)*s/h,m=x+s/h*.56,g=d(),S=[g,.8*g,.5*g],O=r/2+.04;t.quad(me(e,x,u,O),me(e,m,u,O),me(e,m,u+1.35,O),me(e,x,u+1.35,O),S),t.quad(me(e,m,u,-O),me(e,x,u,-O),me(e,x,u+1.35,-O),me(e,m,u+1.35,-O),S)}}}var go=(i,t,e,n,s,r,o,c,l)=>{for(let a=0;a<c;a++){let h=a/c*6.2832,d=(a+1)/c*6.2832;i.tri(me(t,e+Math.cos(d)*s,r,n+Math.sin(d)*s),me(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),me(t,e,o,n),l)}},O_=(i,t,e,n,s,r)=>{let o=(x,m,g)=>[t.x+t.rx*x-t.rz*g,t.y+m,t.z+t.rz*x+t.rx*g],c=o(-e,-1,s),l=o(e,-1,s),a=o(e,n,s),h=o(-e,n,s),d=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,n,-s),p=o(-e,n,-s);i.quad(c,l,a,h,r),i.quad(f,d,p,u,r),i.quad(l,f,u,a,r),i.quad(d,c,h,p,r),i.up(h,a,u,p,ut(r,1.1))},B_=new Set(["mangrove","flamingo","salt"]),Wr={fboat(i,t,e){let n=A(xn(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=A("#f4e9cf"),r=(l,a,h)=>me(t,l,a,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],c=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let a=0;a<3;a++){let h=r(l*o[a][0],c[a],o[a][2]),d=r(l*o[a+1][0],c[a+1],o[a+1][2]),f=r(l*o[a+1][0]*.45,o[a+1][1],o[a+1][2]),u=r(l*o[a][0]*.45,o[a][1],o[a][2]);i.quad(h,d,f,u,n),i.quad(u,f,d,h,n)}i.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),i.box(t,-.5,.5,.2,1.2,3.1,3.5,n),i.box(t,-.06,.06,.6,4.4,-.2,-.08,A("#6a4a2e")),i.box(t,.06,1.2,3.6,4.3,-.17,-.12,A("#ef6c2a"))},trawler(i,t,e){let n=A(xn(["#2f6ea8","#b8433a","#2e8c5a"],e));i.box(t,-2.1,2.1,-1,1.3,-6,6,n),i.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,n,n),i.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,A("#f4c63a")),i.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,A("#f2efe6")),i.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,A("#2b3a48")),i.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,n),i.box(t,-.1,.1,1.6,8.5,-1.2,-1,A("#6a4a2e")),i.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,A("#ef6c2a"))},seafort(i,t,e){let n=A("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,c=(r+1)/s*6.2832,l=Math.cos(o)*62,a=Math.sin(o)*38,h=Math.cos(c)*62,d=Math.sin(c)*38,f=11,u=ut(n,.88+e()*.2);i.quad(me(t,h,-4,d),me(t,l,-4,a),me(t,l,f,a),me(t,h,f,d),u),i.quad(me(t,l,-4,a),me(t,h,-4,d),me(t,h,f,d),me(t,l,f,a),ut(u,.8)),ki(i,...me(t,l,-4,a),17,5.4,4.8,ut(n,.95)),i.up(me(t,0,9,0),me(t,l,9,a),me(t,h,9,d),me(t,0,9,0),A("#8e9a58"))}i.box(t,-9,4,9,15,-6,5,A("#8a8070"));for(let r=0;r<7;r++){let o=me(t,(e()-.5)*70,9,(e()-.5)*38);ki(i,...o,5,.3,.2,A("#6b5138")),Xi(i,o[0],o[1]+6,o[2],2.6,2.2,A("#3f7d3a"),e)}i.box(t,-.2,.2,9,30,-.2,.2,A("#4a4038")),i.box(t,.2,7,24.6,29.6,-.06,.06,A("#ff7a1a"))},mangorow(i,t,e){for(let n=0;n<2;n++)for(let s=0;s<4;s++){let r=me(t,n*8.5-4+e(),-.3,s*8-12+e()),o=ut(A("#34703a"),.85+e()*.3);ki(i,...r,2.4,.34,.24,A("#5f4a36")),Xi(i,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let c=0;c<9;c++){let l=e()*6.28,a=r[1]+2.4+e()*2.2,h=2.75,d=A(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;i.box({x:f,y:a,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,d)}}},crates(i,t,e){for(let n=0;n<9;n++){let s=n%3*1.25-1.8,r=n<6?0:.62,o=(n<6?n/3|0:.5)*1-.5;i.box(t,s,s+1.1,r,r+.55,o,o+.85,A("#b98a52")),i.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,A("#f6b52c"))}},deepmala(i,t,e){let n=A("#57524e");i.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,ut(n,1.2)),ki(i,...me(t,0,1.2,0),12,1.5,.7,n);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,c=1.75-s*.14,l=Math.cos(o)*c,a=Math.sin(o)*c;i.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,a-.16,a+.16,A("#c9a45a"))}i.box(t,-.9,.9,13.2,13.7,-.9,.9,ut(n,1.2))},ghats(i,t,e){let n=A("#b5aca0");for(let s=0;s<8;s++)i.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,ut(n,.8+s*.035));for(let s of[-15,15])i.box(t,-3,1,.4,4.4,s-2,s+2,A("#e9dcc0")),go(i,t,-1,s,2.5,4.4,9.4,8,A("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,c=-2.6+r*.42,l=(e()-.5)*32;i.box(t,o-.18,o+.18,c,c+1.3,l-.22,l+.22,A(xn(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),i.box(t,o-.12,o+.12,c+1.32,c+1.6,l-.12,l+.12,A("#8a5a3a"))}for(let s of[-8,0,8])i.box(t,-9.6,-9.5,-3,3.2,s,s+.1,A("#6a4a2e")),i.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,A("#f26a1b"))},cave(i,t,e){let n=A("#6a6656"),s=A("#1d1a15"),r=A("#a39a7e"),o=46,c=24;i.box(t,-16,10,-12,c,-o,o,n,A("#8e8a56")),i.box(t,-16,11.5,7.5,9,-o-2,o+2,ut(n,.8)),i.box(t,-18,7,c,c+9,-o*.7,o*.8,ut(n,1.1),A("#8e944e"));for(let l=0;l<5;l++){let a=(l-2)*17,h=l===2,d=h?7.4:5.4,f=h?13:6.6;if(i.box(t,10,10.1,0,f,a-d,a+d,s),h)for(let u=0;u<6;u++){let p=d*(1-u*u/30);i.box(t,10,10.14,f+u*.8,f+u*.8+.8,a-p*.8,a+p*.8,s)}for(let u=0;u<5;u++){let p=a-d+.6+u*(d*2-1.2)/4;i.box(t,10.1,11.6,0,f,p-.55,p+.55,r),i.box(t,10.1,11.9,f-.9,f,p-.95,p+.95,ut(r,.9))}i.box(t,10,12.2,f,f+1,a-d-.8,a+d+.8,ut(r,.95)),i.box(t,10,13.4,-1.5,0,a-d-1,a+d+1,ut(r,.8))}},mangrove(i,t,e){let n=ut(A(xn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,c=Math.cos(o),l=Math.sin(o),a=me(t,c*1.1,s-.3,l*1.1),h=me(t,c*.2,1,l*.2);i.tri(a,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],A("#5d4a36")),i.tri(a,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],A("#5d4a36"))}Xi(i,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,n,e)},salt(i,t,e){for(let n=0;n<5;n++)go(i,t,n%2*3.4-1.7,n*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,ut(A("#f2f4f3"),.92+e()*.08));i.box(t,-5,5,-.6,.05,-8,-7.6,A("#8d7d64")),i.box(t,-5,5,-.6,.05,7.6,8,A("#8d7d64"))},flamingo(i,t,e){for(let n=0;n<9;n++){let s=(e()-.5)*11,r=(e()-.5)*11,o=ut(A("#f3a1b0"),.9+e()*.15),c=e()<.5,l=A("#d9657c");i.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),i.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),i.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),i.box(t,s-.04,s+.04,c?.15:.95,c?.95:1.5,r-.42,r-.34,o),i.box(t,s-.05,s+.05,c?.1:1.42,c?.2:1.54,r-.6,r-.34,o)}},pylon(i,t,e){let n=A("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let c=0;c<7;c++){let l=1-c/7*.86;i.box(t,s*l-.11,s*l+.11,c*4.2-1,c*4.2+3.5,r*l-.11,r*l+.11,n)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])i.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,n);for(let o of[-r,r])i.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,n)}for(let s of[20,24,28])i.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,n)},buffalo(i,t,e){Wr.cow(i,t,e,"#33302f")},paddy(i,t,e){for(let n=0;n<4;n++){let s=.05+n*.35,r=n*4.6-9,o=ut(A("#7ccc54"),.9+e()*.2);i.box(t,r,r+4.4,s-2,s,-9,9,o),i.box(t,r-.25,r+.1,s-2,s+.2,-9,9,A("#5c7a3a"));for(let c=0;c<16;c++){let l=r+.5+e()*3.6,a=(e()-.5)*17;i.box(t,l-.1,l+.1,s,s+.45,a-.5,a+.5,ut(o,1.12))}}},fort(i,t,e){let n=A("#5f5a50"),s=26+e()*16,r=44,o=34,c=A("#8f8a58"),l=A("#6b6656"),a=(p,x,m)=>[[-p,m,-x*.5],[-p*.5,m,-x],[p*.5,m,-x],[p,m,-x*.5],[p,m,x*.5],[p*.5,m,x],[-p*.5,m,x],[-p,m,x*.5]].map(g=>me(t,...g)),h=a(r*2.3,o*2.6,-14),d=a(r*1.2,o*1.2,s*.62),f=a(r,o,s);for(let p=0;p<8;p++){let x=(p+1)%8;i.quad(h[x],h[p],d[p],d[x],ut(c,.9+e()*.14)),i.quad(d[x],d[p],f[p],f[x],ut(l,.86+e()*.2))}for(let p=1;p<7;p++)i.up(f[0],f[p],f[p+1],f[0],ut(c,1.06));for(let p=0;p<8;p++){let x=(p+1)%8,m=f[p],g=f[x],S=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let O=0;O<S;O++){let I=(O+.5)/S,G=Ot(m[0],g[0],I),D=Ot(m[2],g[2],I),b={x:G,y:m[1],z:D,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},C=Math.hypot(g[0]-m[0],g[2]-m[2])/S/2;O_(i,b,C,3.4+O%2*.9,.7,ut(n,.9+e()*.2))}ki(i,m[0],m[1]-3,m[2],9,3.4,2.9,ut(n,.95))}i.box(t,-.15,.15,s,s+13,-.15,.15,A("#4a4038"));let u=A("#ff7a1a");for(let p of[0,.05])i.quad(me(t,.1,s+12.8,p),me(t,.1,s+8.4,p),me(t,5.4,s+9,p),me(t,5.4,s+12.2,p),u,[0,1,0]);i.quad(me(t,5.4,s+12.2,0),me(t,5.4,s+9,0),me(t,.1,s+8.4,0),me(t,.1,s+12.8,0),u,[0,1,0]),i.box(t,8,14,s,s+4,-3,3,A("#8a8070")),i.gable(t,7.6,14.4,s+4,2,-3.4,3.4,A("#7a4a34"),A("#8a8070"))},sheep(i,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,c=e()<.2?A("#4a4038"):ut(A("#ece4d4"),.88+e()*.14);i.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,c),i.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,ut(c,.8));for(let l of[-.13,.13])for(let a of[-.32,.28])i.box(t,r+l-.04,r+l+.04,-.1,.32,o+a-.04,o+a+.04,ut(c,.6))}let n=5.6;i.box(t,n-.22,n+.22,0,1.4,-.15,.15,A("#f2ede0")),i.box(t,n-.12,n+.12,1.42,1.66,-.12,.12,A("#8a5a3a")),i.box(t,n-.2,n+.2,1.62,1.84,-.2,.2,A("#c8322e")),i.box(t,n+.36,n+.41,0,1.9,-.02,.03,A("#6a5138"))},cane(i,t,e){let n=5+e()*3,s=8+e()*5,r=2.5+e()*.7;i.box(t,-n,n,-1.2,r*.55,-s,s,ut(A("#5f8f36"),.8));for(let o=-n;o<=n;o+=.95)for(let c=-s;c<=s;c+=1.25){let l=o+(e()-.5)*.5,a=c+(e()-.5)*.6,h=r+e()*.8,d=e()*3.14,f=Math.cos(d)*.55,u=Math.sin(d)*.55,p=ut(A("#7cb046"),.78+e()*.4),x=me(t,l,h,a),m=me(t,l+f,r*.5,a+u),g=me(t,l-f,r*.5,a-u);i.tri(m,x,g,p,[0,1,0]),i.tri(g,x,m,p,[0,1,0]),e()<.22&&i.box(t,l-.07,l+.07,h-.1,h+.7,a-.07,a+.07,A("#e2d8c2"))}},mill(i,t,e){let n=A("#c4c9cc");i.box(t,-10,10,-1,9,-26,10,n);for(let s=0;s<3;s++)i.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,A("#7a8894"),n);i.box(t,-6,6,-1,14,10,20,ut(n,.9)),ki(i,...me(t,0,-1,26),44,2.1,1.3,A("#b0654a")),ki(i,...me(t,0,36,26),3,1.62,1.5,A("#f0ece2"));for(let s=0;s<5;s++)Xi(i,...me(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,A("#e2e4e4"),e);for(let s=0;s<3;s++)i.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,A("#7a9a48")),i.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,A("#3a3f45"))},banana(i,t,e){for(let n=0;n<7;n++){let s=n%3*2.6-2.6+e(),r=(n/3|0)*2.8-2.8+e(),o=1.7+e()*.9,c=me(t,s,o,r);ki(i,...me(t,s,-.2,r),o,.17,.13,A("#86935a"));for(let l=0;l<6;l++){let a=l*1.05+e(),h=Math.cos(a),d=Math.sin(a),f=ut(A("#62a84a"),.85+e()*.3),u=[c[0]+h*1.1,c[1]+.9,c[2]+d*1.1],p=[c[0]+h*2.1,c[1]+.1,c[2]+d*2.1],x=[u[0]-d*.35,u[1],u[2]+h*.35],m=[u[0]+d*.35,u[1],u[2]-h*.35];for(let g of[[c,x,m],[c,m,x],[x,p,m],[m,p,x]])i.tri(...g,f,[0,1,0])}}},bullock(i,t,e){for(let s of[-.75,.75]){let r=me(t,s,0,-2.6);Wr.cow(i,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let n=A("#8a6238");i.box(t,-.9,.9,.95,1.1,-.6,2.2,n),i.box(t,-.95,-.88,1.1,1.7,-.6,2.2,n),i.box(t,.88,.95,1.1,1.7,-.6,2.2,n),i.box(t,-.06,.06,.95,1.06,-3,-.5,n),i.box(t,-.85,.85,1.1,2.2,-.4,2.1,A("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,c=me(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=me(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),a=me(t,s,.8,.8);i.tri(c,l,a,n),i.tri(l,c,a,n)}},vine(i,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let c=-s;c<=s;c+=3.2)i.box(t,o-.06,o+.06,-.4,1.9,c-.06,c+.06,A("#8a7458"));for(let c=-s;c<s;c+=1.5){let l=1.72+e()*.2,a=ut(A("#5d9440"),.82+e()*.36);i.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,c,c+1.56,a,ut(a,1.1)),e()<.6&&i.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,c+.5,c+.75,A("#5d3268"))}}},onionshed(i,t,e){let n=A("#7a5c3c");i.box(t,-1.1,1.1,.5,2.1,-6,6,A("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])i.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,n);i.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,A("#a2a9ae"),n)},onionrow(i,t,e){for(let n=-5;n<=5;n+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=ut(A("#6f9c52"),.85+e()*.35),o=me(t,n,.48+e()*.15,s),c=me(t,n,-.1,s-.3),l=me(t,n,-.1,s+.3);i.tri(o,c,l,r,[0,1,0]),i.tri(o,l,c,r,[0,1,0])}},laterite(i,t,e){let n=A("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)i.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,ut(n,.84+e()*.3))},cotton(i,t,e){for(let n=-6;n<=6;n+=1.7)for(let s=-9;s<=9;s+=1.35){let r=ut(A("#6c8a40"),.8+e()*.4),o=n+(e()-.5)*.3,c=s+(e()-.5)*.3,l=.62,a=.95+e()*.3;for(let h=0;h<4;h++){let d=h*1.571+.5,f=d+1.571;i.tri(me(t,o+Math.cos(f)*l,.1,c+Math.sin(f)*l),me(t,o+Math.cos(d)*l,.1,c+Math.sin(d)*l),me(t,o,a,c),ut(r,.85+h*.08))}for(let h=0;h<3;h++){let d=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),p=.13,x=o+Math.cos(d)*u,m=c+Math.sin(d)*u,g=[1,1,.97];i.tri(me(t,x-p,f,m+p),me(t,x+p,f,m+p),me(t,x,f+.26,m),g,[0,1,0]),i.tri(me(t,x+p,f,m-p),me(t,x-p,f,m-p),me(t,x,f+.26,m),g,[0,1,0]),i.tri(me(t,x+p,f,m+p),me(t,x+p,f,m-p),me(t,x,f+.26,m),g,[0,1,0]),i.tri(me(t,x-p,f,m-p),me(t,x-p,f,m+p),me(t,x,f+.26,m),g,[0,1,0])}}},factory(i,t,e){let n=A(xn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;i.box(t,-r,r,-2,6.4,-s,s,n,ut(n,.85));let o=Math.round(s/4),c=2*s/o;for(let l=0;l<o;l++){let a=-s+l*c,h=me(t,-r,6.4,a),d=me(t,r,6.4,a),f=me(t,r,9.2,a),u=me(t,-r,9.2,a),p=me(t,-r,6.4,a+c),x=me(t,r,6.4,a+c),m=A("#9cc4d8"),g=ut(A("#d5dadd"),.95);i.quad(d,h,u,f,m),i.up(u,f,x,p,g),i.tri(h,p,u,n),i.tri(x,d,f,n)}for(let l of[-r-.04,r+.04])i.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,A("#33506a")),i.box(t,l-.05,l+.05,0,3,-2.2,2.2,A("#4c535b"));e()<.5&&ki(i,...me(t,r-2,6,s-4),11,.6,.5,A("#c9ced2"))},wtank(i,t,e){let n=A("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])i.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,ut(n,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])i.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,ut(n,.85)),i.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,ut(n,.85));ki(i,...me(t,0,16,0),5.5,4.2,4.4,n),go(i,t,0,0,4.6,21.5,23.2,10,ut(n,.92)),ki(i,...me(t,0,18,0),1.3,4.36,4.4,A("#2a6fb0"))},cow(i,t,e,n){n=A(n||xn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=ut(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let c of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,c-.08,c+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=A("#b58a55"),s=ut(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),go(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e,n){let s=.7+e()*2.2;Xi(i,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,ut(A(n||"#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=A("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,c=(r+1)/8*6.2832,l=(a,h,d)=>me(t,Math.cos(a)*h,d,Math.sin(a)*h);i.quad(l(o,2,-2),l(o,1.1,s),l(c,1.1,s),l(c,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n),t.c.T.push([t,e()*2])},rotor(i){let t=A("#eef1f3");for(let e=0;e<3;e++){let n=e*2.0944,s=Math.cos(n),r=Math.sin(n),o=(c,l,a)=>[s*c-r*l,r*c+s*l,a];for(let c of[-3.9,-3.6]){let l=[o(0,-1,c),o(9,-1.6,c),o(29,-.2,c),o(29,.2,c),o(0,1,c)];for(let a=1;a<4;a++)c<-3.7?i.tri(l[0],l[a+1],l[a],t):i.tri(l[0],l[a],l[a+1],t)}}},temple(i,t,e){let n=A(xn(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,ut(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,ut(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,A("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,A("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,A("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,A("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,c=4.5+s*2.3;i.box(t,-r,r,c,c+1.9,-o,o,A(n[s%5])),i.box(t,-r-.25,r+.25,c+1.9,c+2.3,-o-.25,o+.25,A("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,A("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,A("#e0b23a"))},dome(i,t,e){let n=A("#f6f4ee"),s=(r,o,c)=>me(t,r,o,c);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,ut(n,.93));for(let[r,o,c]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+c*.5,o),a=A(c>2?"#e5b73b":"#f6f4ee");Xi(i,l[0],l[1]+c*.35,l[2],c,c*.95,a,()=>.53),go(i,t,r,o,c*.2,6.6+c*1.5,6.6+c*2.4,5,A("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,A("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,A("#e8731f"))},church(i,t,e){let n=A("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,A("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),go(i,t,0,-9,2.7,12,17,4,A("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=A("#f6f1e7"),n=ut(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,c,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let a=l>10&&o?17:6;i.box(t,o-c/2,o+c/2,a,l+6,-s,s,A("#a9a08f")),i.box(t,-s,s,a,l+6,o-c/2,o+c/2,A("#a9a08f"))}let r=(o,c,l,a,h)=>{let d=l*.92,f=a;for(let u=1;u<=8;u++){let p=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((p-.25)/.75,2)))*1.04),m=a+l*2*p;for(let g=0;g<h;g++){let S=g/h*6.2832,O=(g+1)/h*6.2832,I=(D,b,C)=>me(t,o+Math.cos(D)*b,C,c+Math.sin(D)*b),G=D=>[Math.cos(D)*.8,.5,Math.sin(D)*.8];i.squad(I(S,d,f),I(S,x,m),I(O,x,m),I(O,d,f),G(S),G(S),G(O),G(O),e)}d=x,f=m}go(i,t,o,c,l*.06,a+l*1.95,a+l*2.6,5,A("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let c of[-18,18])r(o,c,5,30,10);for(let o of[-45,45])for(let c of[-45,45]){for(let l=0;l<8;l++){let a=l/8*6.2832,h=(l+1)/8*6.2832,d=(f,u,p)=>me(t,o+Math.cos(f)*u,p,c+Math.sin(f)*u);i.quad(d(a,2.6,6),d(a,1.9,44),d(h,1.9,44),d(h,2.6,6),e)}r(o,c,2.4,44,8)}}};function u0(i,t,e){let n=e(),s=A(xn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=A("#15181c"),o=A("#27313d");if(n<.34){let c=A("#e9c21d"),l=A("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,c),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[a,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,a-.24,a+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let c of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,c-.32,c+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,A("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let c of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,c-.48,c+.48,0,.95,l-.14,l+.14,r)}}var Kn=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Li=["#8a5a3a","#a06c48","#6f4730"];function gr(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,A(xn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,A(xn(Kn,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,A(xn(Li,e)),A("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,A(xn(["#2f4a6a","#7a3434","#333333"],e)))}function Cs(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Ko(n);return s.colorSpace=Si,s}var k_=()=>{let i=Cs(256,256,t=>{let e=zh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Ho,i},d0=(i,t)=>Cs(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",Yr(e,i.toUpperCase(),384,50,710,58),Yr(e,t,384,98,600,32)}),z_=(i,t)=>Cs(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),G_=()=>{let i=Cs(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=ra,i},Hh='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',Yr=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Hh}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},V_=(i,t)=>Cs(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(Yr(e,t,224,40,420,52),Yr(e,i.toUpperCase(),224,94,420,46)):Yr(e,i.toUpperCase(),224,66,420,60)}),H_=(i,t)=>Cs(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Hh}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),W_=()=>Cs(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),xo={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},X_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],qi=(i,t,e,n,s,r,o)=>{let c=e[0]-t[0],l=e[1]-t[1],a=e[2]-t[2],h=n[0]-t[0],d=n[1]-t[1],f=n[2]-t[2],u=s[0]-t[0],p=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(c,l,a)<1e-6?[d*x-f*p,f*u-h*x,h*p-d*u]:[l*f-a*d,a*h-c*f,c*d-l*h];m[0]*(t[0]+n[0]-2*o[0])+m[1]*(t[1]+n[1]-2*o[1])+m[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},Fu=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,c,l]){let a=e[0]-t[0],h=e[1]-t[1],d=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],p=s[2]-t[2],x=h*p-d*u,m=d*f-a*p,g=a*u-h*f,S=Math.hypot(x,m,g)||1,O=[t,e,n,s],I=[[r,o],[c,o],[c,l],[r,l]];for(let G of[0,1,2,0,2,3])this.p.push(...O[G]),this.n.push(x/S,m/S,g/S),this.u.push(...I[G])}get empty(){return!this.p.length}geo(){let t=new qn;return t.setAttribute("position",new ln(this.p,3)),t.setAttribute("normal",new ln(this.n,3)),t.setAttribute("uv",new ln(this.u,2)),t}};function q_(i,t=.27){let e=new Le,n=A("#17181b"),s=A("#b8bec6"),r=A("#50565e");Dn(e,-t/2,t/2,0,0,.5,i,n,A("#1d1f23"));for(let o of[1,-1]){let c=(l,a)=>o>0?[l,a]:[-a,-l];Dn(e,...c(t/2,t/2+.012),0,0,.31,i,s,s),Dn(e,...c(t/2+.012,t/2+.02),0,0,.2,i,r,r),Dn(e,...c(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let a=l/8*6.2832;e.box(ot,...c(t/2+.02,t/2+.04),Math.sin(a)*.15-.02,Math.sin(a)*.15+.02,Math.cos(a)*.15-.02,Math.cos(a)*.15+.02,s)}}return e}var fa={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},Y_="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",Fh=i=>{let t=A(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},Z_=(i,t)=>"#"+new qe(i).multiplyScalar(t).getHexString();function J_(i,t,e,n,s,r){let o=e.cl,c=t.L,l=t.H,a=t.y0,h=e.kind,d=l-a,f=g=>l-g*d,u=(g,S,O,I,G)=>{i.fillStyle=G;let D=n(g),b=n(S);i.fillRect(Math.min(D,b),s(I),Math.abs(b-D),s(O)-s(I))},p=(g,S,O,I,G,D,b,C)=>{let tt=W=>n(c*(1-W)),j=W=>s(f(W));i.fillStyle=C,i.beginPath(),i.moveTo(tt(0),j(g)),i.bezierCurveTo(tt(O[0]),j(O[1]),tt(I[0]),j(I[1]),tt(G[0]),j(G[1])),i.bezierCurveTo(tt(D[0]),j(D[1]),tt(b[0]),j(b[1]),tt(0),j(S)),i.closePath(),i.fill()},x=t.wy[0],m=Fh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,c,a,l,o[1]),u(0,c,a,x-.06,o[0]),u(0,c,a+.52,a+.6,o[2]||"#f2c22e"),u(0,c,a,a+.07,"#22262c"),u(0,c,2.46,2.5,o[0]),r(Y_,c*.55,2.66,.24,c*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,c*.6,1.24,.26,c*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,c,a,l,o[0]),p(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),p(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,c*.88,a,a+.09,"#edbe2e"),r(e.lb,c*.42,1.2,.46,c*.34,o[1]),h==="ace"&&r("ELECTRIC",c*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,c,a,l,o[0]),p(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(c*.1,c*.68,a+.22,a+.28,o[2]),p(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,c*.42,1.12,.42,c*.34,m);else if(h==="ecity")u(0,c,a,l,o[0]),u(0,c,l-.16,l,o[1]),p(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),p(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,c*.4,a,a+.22,o[2]),r(e.lb,c*.34,.86,.32,2,"#15304e"),r("ELECTRIC",c*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=Fh(o[0])>.75;u(0,c,a,l,o[0]),g?p(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,c,a,a+.5,Z_(o[0],.72)),u(0,c,a+.62,a+.72,o[1])),u(0,c,a+.46,a+.5,o[2]||"#f2c230"),r(e.lb,c*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",c*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,c,a,l,o[0]),p(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,c*.52,1,.24,2,m);else{u(0,c,a,l,o[0]);let g=a+(x-a)*.62,S=o[2]||o[1];u(0,c,a,g,S),u(0,c,g,g+.1,o[1]),u(0,c,l-.12,l,o[1]),h==="evan"&&p(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,c*.56,a+(g-a)*.55,Math.min(.32,(g-a)*.55),t.ax[1]-t.ax[0]-1.2,Fh(S)>.6?"#1b2540":"#ffffff")}u(0,c,a,a+.06,"#1c2026");for(let g of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var $_=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=Cs(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,d)=>{o.save(),o.beginPath(),o.rect(0,d*s,n,s),o.clip();let f=n/i.L,u=s/(i.H-i.y0),p=g=>h>0?n-g*f:g*f,x=g=>d*s+(i.H-g)*u;J_(o,i,t,p,x,(g,S,O,I,G,D)=>{if(!g)return;o.save(),o.translate(p(S),x(O)),o.scale(f/u,1),o.fillStyle=D;let b=I*u*1.1;do o.font=`800 ${b}px ${Hh}`,b-=2;while(o.measureText(g).width*(f/u)>G*f&&b>8);o.fillText(g,0,0),o.restore()}),o.restore()});let c=s*2,l=n*.125,a=n/4;(t.signs||[]).forEach(([h,d,f,u=2],p)=>{f&&(o.fillStyle=f,o.fillRect(p*a,c,a,l)),o.save(),o.translate((p+.5)*a,c+l/2),o.scale(2/u,1),o.fillStyle=d;let x=l*.68;do o.font=`800 ${x}px ${Hh}`,x-=2;while(o.measureText(h).width>a*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},xr=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function y0(i,t,e,n,s,r,o){let{W:c,H:l,y0:a,wy:h}=i,[d,f,u]=i.nose,p=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,m=Math.min(p-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),g=[[c,a],[c,Math.min(a+.35,x-.1)],[c,x],[c,m],[c,p],[c-.04,p+.14],[c-.15,l-.06],[c-.42,l],[0,l+.03]],S=g.length,O=[0,(a+l)/2,0],I=-e/2,G=(W,V)=>{let X=W<0?d:.22,y=W<0?u:.14,P=V*Math.PI/2,J=y*(1-Math.cos(P)),N=X*Math.sin(P),k=W<0?f:.06;return g.map(([T,F])=>{let z=yn(x-.05,l,F);return[T*(c-J)/c,F>p?F-J*.55:F<a+.1?F+J*.15:F,W*(e/2-X+N*(1-k*z))]})},D=W=>[-W[0],W[1],W[2]],b=[0,.4,.7,.88,1],C=(W,V)=>(V<0?n:r)(W);for(let W of[-1,1]){let V=G(W,0);for(let X=1;X<b.length;X++){let y=G(W,b[X]);for(let P=0;P<S-1;P++){let J=(g[P][1]+g[P+1][1])/2,N=P===2&&X>(W<0?1:3)&&!(W>0&&i.truck),k=N?t.gk:P>=5?s:C(J,W),T=N?t.gls:t.body;qi(T,V[P],y[P],y[P+1],V[P+1],k,O),qi(T,D(V[P]),D(y[P]),D(y[P+1]),D(V[P+1]),k,O)}V=y}for(let X=0;X<S-1;X++){let y=(g[X][1]+g[X+1][1])/2,P=X===2&&!(W>0&&i.truck);qi(P?t.gls:t.body,V[X],V[X+1],D(V[X+1]),D(V[X]),P?t.gk:X>=5?s:C(y,W),[0,V[X][1],0])}}t.front=W=>I+d*f*yn(x-.05,l,W);let tt=G(-1,0),j=G(1,0);for(let W=o?4:0;W<S-1;W++){let V=W>=5?s:n((g[W][1]+g[W+1][1])/2);qi(t.body,tt[W],j[W],j[W+1],tt[W+1],V,O),qi(t.body,D(tt[W]),D(j[W]),D(j[W+1]),D(tt[W+1]),V,O)}if(qi(t.body,tt[0],j[0],D(j[0]),D(tt[0]),A("#15181c"),O),o){let W=I+d,V=e/2-.22,X=P=>1-.4*(l-P)/(l-a),y=P=>(P-I)/e;t.tx.add([c,a,V],[c,a,W],[c,p,W],[c,p,V],[1-y(V),.6,1-y(W),X(p)]),t.tx.add([-c,a,W],[-c,a,V],[-c,p,V],[-c,p,W],[y(W),.2,y(V),X(p)-.4])}}var Oh=()=>({body:new Le,det:new Le,gls:new Le,glow:new Le,lamp:new Le,tail:new Le,amb:new Le,tx:new Fu,gk:A("#1d2833")}),wc=(i,t,e,n,s,r,o,c)=>{let l=[t*e,r,n],a=[t*e,r,s],h=[t*e,o,s],d=[t*e,o,n];t>0?i.quad(a,l,d,h,c):i.quad(l,a,h,d,c)};function v0(i,t,e,n){let{W:s,H:r,y0:o}=t,c=i.det,l=A("#1a1d22"),a=A("#b9c0c8"),h=-e/2,d=i.front,f=t.truck?o+.42:o+.36,u=t.van;c.box(ot,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||A("#2a2e34"));for(let x of[1,-1]){let m=(S,O)=>x>0?[S,O]:[-O,-S];c.box(ot,...m(s-.56,s-.2),f-.02,f+.2,d(f)-.03,d(f)+.2,a),i.lamp.box(ot,...m(s-.53,s-.35),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]),i.amb.box(ot,...m(s-.32,s-.23),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;c.box(ot,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),c.box(ot,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}c.box(ot,-.42,.42,f+.02,f+.17,d(f)-.02,d(f)+.1,l);for(let x=0;x<3;x++)c.box(ot,-.4,.4,f+.04+x*.045,f+.055+x*.045,d(f)-.03,d(f),a);c.box(ot,-.26,.26,o-.02,o+.1,h-.105,h-.08,A("#f2c230"));let p=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=d(p)-.02,g=d(p+.55)-.02;c.quad([x,p+.02,m],[x-.03,p+.02,m],[x+.3,p+.55,g],[x+.33,p+.55,g],l)}}function Bh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(c,l)=>r>0?[c,l]:[-l,-c];i.det.box(ot,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,A("#2a1416")),i.tail.box(ot,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(ot,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(ot,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,A("#2a2e34"))}function j_(i,t){let e=Oh(),{L:n,W:s,H:r,y0:o,wy:c}=i,l=t.kind,a=t.cl,h=-n/2,d=A("#12161b"),f=A("#263544"),u=A(a[0]),p=zh(91+n*10|0),x=e.det,m=c[0],g=A(a[1]||a[0]),S=A(a[2]||a[1]||a[0]),O=l==="ord"?V=>V<m-.3?u:g:i.st?V=>V<m-.35?S:u:()=>u,I=l==="ord"||l==="ecity"?g:ut(u,Fh(a[0])>.6?.97:1.12);y0(i,e,n,O,I,O,!0),v0(e,i,n);let G=[c].concat(i.wy2?[i.wy2]:[]),D=(i.w[1]-i.w[0])/i.n,b=!!i.wy2,C=t.ac||b;for(let V of[1,-1])for(let[X,y]of G){let P=(F,z,it,At,st,Ct,Et)=>wc(F,V,z,h+it,h+At,st,Ct,Et),J=(F,z)=>V<0&&i.dr.find(it=>z>it[0]-.02&&F<it[1]+.02),N=(F,z)=>{if(i.strip||P(x,s+.006,F-.04,z+.04,X-.05,y+.05,d),P(e.gls,s+.012,F,z,X,y,ut(f,.85+p()*.4)),P(e.glow,s+.024,F,z,X,y,ut([1,.82,.52],.45+p()*.45)),!b&&p()<.8){let it=Ot(F,z,.35+p()*.3),At=ut(A(xn(Li,p)),.62),st=ut(A(xn(Kn,p)),.5),Ct=X+(y-X)*.42;P(x,s+.016,it-.2,it+.2,X,Ct-.02,st),P(x,s+.016,it-.1,it+.1,Ct,Ct+.25,At),P(x,s+.018,it-.11,it+.11,Ct+.17,Ct+.27,ut(d,1.3))}if(C){let it=ut(A(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);P(x,s+.02,F,F+(z-F)*.16,X,y,it),P(x,s+.02,z-(z-F)*.16,z,X,y,it)}if(i.bars){P(x,s+.02,(F+z)/2-.02,(F+z)/2+.02,X,y,A("#b9c0c8"));for(let it of[.22,.4])P(x,s+.02,F,z,X+(y-X)*it,X+(y-X)*it+.025,A("#b9c0c8"))}};if(i.strip)for(let[F,z]of V>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((it,At)=>[it[1],i.dr[At+1]?i.dr[At+1][0]:i.w[1]])))z-F>.05&&P(x,s+.006,F,z,X-.07,y+.07,d);for(let F=0;F<i.n;F++){let z=i.w[0]+F*D+.05,it=i.w[0]+(F+1)*D-.05,At=J(z,it);At?At[0]-z>.35?N(z,At[0]-.06):it-At[1]>.35&&N(At[1]+.06,it):N(z,it)}let k=i.nose[0]*.8,T=(V<0?i.dr[0][0]:i.w[0])-.08;T-k>.4&&X===m&&(P(x,s+.01,k,T,X-.05,y+.05,d),P(e.gls,s+.016,k+.05,T-.05,X,y,f))}let tt=Math.min(c[1]+.16,r-.34);e.doors=[];for(let[V,X]of i.dr){let y=h+V,P=h+X,J=(F,z,it,At,st,Ct,Et)=>wc(F,-1,z,it,At,st,Ct,Et),N=X-V,k=Math.max(1,Math.round((i.fl-o)/.28));J(x,s+.026,y-.05,P+.05,o-.02,tt+.05,A("#31363d")),J(x,s+.029,y,P,o,tt,A("#0b0d10"));for(let F=0;F<k;F++)J(x,s+.031,y,P,o+F*(i.fl-o)/k+.2,o+F*(i.fl-o)/k+.25,A("#9aa1a9"));J(e.glow,s+.033,y,P,o,tt,[.5,.42,.28]);let T=(F,z)=>{let it=new Le,At=l==="ord"||i.van?i.st?S:u:d,st=i.van||i.bars?m:.75,Ct=(Et,Nt,Ht,at,kt,q,H)=>it.box(ot,Ht,at,Et,Nt,z>0?kt:-q,z>0?q:-kt,H);return Ct(o+.02,tt,-.025,.025,0,F,At),Ct(st+.05,tt-.1,-.035,-.025,.09,F-.09,f),Ct(o+.14,Math.max(o+.3,st-.12),-.035,-.025,.09,F-.09,i.van||i.bars?ut(At,.85):f),Ct(st-.02,st+.4,-.07,-.035,F-.12,F-.09,A("#f2c230")),it};N>1.05?e.doors.push([y,T(N/2-.01,1),1],[P,T(N/2-.01,-1),-1]):e.doors.push([y,T(N,1),1])}e.gate=i.dr.map(([V,X])=>h+(V+X)/2);let j=(V,X,y,P,J)=>x.box(ot,-V,V,r-.02,r+X,h+y,h+P,J),W=A("#8b929b");if(i.carrier||i.rack){let V=n*(i.carrier?.42:i.van?.4:.24),X=n-.35,y=s-.14,P=i.carrier?.32:.26,J=i.carrier?W:d;for(let T of[.1,P]){for(let F of[1,-1])x.box(ot,F*y-.02,F*y+.02,r+T-.04,r+T,h+V,h+X,J);for(let F of[V,X])x.box(ot,-y,y,r+T-.04,r+T,h+F-.02,h+F+.02,J)}for(let T=V;T<=X+.01;T+=(X-V)/6){for(let F of[1,-1])x.box(ot,F*y-.02,F*y+.02,r-.08,r+P,h+T-.02,h+T+.02,J);x.box(ot,-y,y,r+.06,r+.1,h+T-.03,h+T+.03,J)}let N=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let T=V+.2;T<X-.7;){let F=.5+p()*.5;if(p()<(i.carrier?.45:.8)){let z=-y+.12+p()*.5;x.box(ot,z,Math.min(y-.08,z+.6+p()*.6),r+.1,r+.32+p()*.34,h+T,Math.min(h+X-.05,h+T+F),A(xn(N,p)))}T+=F+.08}let k=n/2+.05;for(let T of[.35,.75])x.box(ot,T-.02,T+.02,o+.6,r+.1,k-.02,k+.03,J);for(let T=o+.75;T<r;T+=.32)x.box(ot,.35,.75,T,T+.035,k-.01,k+.03,J)}if(i.tanks){for(let V of[-.75,-.25,.25,.75])x.box(ot,V-.2,V+.2,r,r+.32,-2.4,2,ut(A("#d3d8dd"),V>0?1:.95));x.box(ot,-1,1,r-.02,r+.12,-2.6,2.2,W)}if(i.pod){let V=A(i.pod);j(s-.2,.34,n*.18,n*.46,V),j(s-.2,.34,n*.5,n*.76,V);for(let X of[1,-1])for(let y of[.2,.52])for(let P=0;P<4;P++)wc(x,X,s-.19,h+n*y+P*.7,h+n*y+P*.7+.5,r+.08,r+.26,d)}else t.ac&&!i.van&&(j(s-.35,.24,n*.4,n*.66,ut(I,.94)),j(s-.5,.1,n*.12,n*.2,ut(I,.9)));if(i.bull){for(let V of[-.5,0,.5])x.box(ot,V-.03,V+.03,o-.1,o+.75,h-.2,h-.14,d);for(let V of[.1,.45,.75])x.box(ot,-s+.2,s-.2,o+V-.03,o+V+.03,h-.2,h-.14,d)}i.batt&&x.box(ot,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,A("#39424d")),Bh(e,i,n/2,o+.25);{let V=n/2+.012,X=s-.42;x.quad([-X,m+.05,V],[X,m+.05,V],[X,c[1],V],[-X,c[1],V],d),e.gls.quad([-X+.06,m+.1,V+.006],[X-.06,m+.1,V+.006],[X-.06,c[1]-.05,V+.006],[-X+.06,c[1]-.05,V+.006],f),e.tx.add([-.3,o+.7,V+.01],[.3,o+.7,V+.01],[.3,o+.88,V+.01],[-.3,o+.88,V+.01],xr(0))}if(!i.van){let V=r-.36,X=r-.1,y=e.front,P=Math.min(.95,s-.35),J=y(V)-.04,N=(k,T,F,z,it,At)=>k.quad([T,F,it],[-T,F,it],[-T,z,it],[T,z,it],At);x.box(ot,-P-.06,P+.06,V-.03,X+.03,J+.004,J+.5,d),e.led=[[P,V,J],[-P,V,J],[-P,X,J],[P,X,J]]}return e.wh=i.ax.map((V,X)=>({z:h+V,x:s-.15,dual:i.dual[X]})),[{o:e,L:n,off:0,h:n*.28}]}function K_(i,t,e){let{L:n,W:s,H:r,y0:o,cab:c}=i,l=t.kind,a=t.cl,h=!!i.tr,d=h?6.1:n,f=A("#1b1e23"),u=A("#3a3f47"),p=A("#b9c0c8"),x=A(a[2]||"#f28c28"),m=-d/2,g=Oh(),S=Oh(),O=m+c/2;y0(i,S,c,()=>x,ut(x,1.05),()=>ut(x,.85),!1),v0(S,i,c,l==="truck"?A("#c0392b"):null);for(let W of["body","det","gls","glow","lamp","tail","amb"]){let V=S[W],X=g[W];for(let y=0;y<V.p.length;y+=3)X.p.push(V.p[y],V.p[y+1],V.p[y+2]+O);for(let y of V.n)X.n.push(y);for(let y of V.c)X.c.push(y)}let I=g.det;for(let W of[1,-1]){let V=(X,y,P,J,N,k,T)=>wc(X,W,y,P,J,N,k,T);V(I,s+.008,m+.42,m+c-.4,i.wy[0]-.05,i.wy[1]+.05,f),V(g.gls,s+.014,m+.48,m+c-.46,i.wy[0],i.wy[1],A("#2b3b4a"));for(let X of[m+.4,m+c-.4])V(I,s+.008,X,X+.03,o+.1,i.wy[1],ut(x,.6));I.box(ot,...W>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,p),V(I,s+.008,m+.36,m+c-.1,o+.5,o+.56,l==="truck"?A("#f2c230"):ut(x,.75))}for(let W of[-.45,.45])I.box(ot,W-.07,W+.07,.72,.95,m+.6,d/2-.1,u);if(I.box(ot,s-.62,s-.06,.42,.92,m+c+.25,m+c+1.35,p),I.box(ot,-s+.06,-s+.55,.45,.9,m+c+.25,m+c+.95,u),g.wh=i.ax.map((W,V)=>({z:m+W,x:s-.14,dual:i.dual[V]})),l==="truck"){let W=m+c+.12,V=n/2,X=1.02,y=2.75,P=7,J=(V-W)/P,N=A(a[0]),k=A("#f2c230"),T=A("#c0392b");I.box(ot,-s,s,X-.14,X,W,V,A("#2a7a3a")),g.body.box(ot,-s+.03,s-.03,X,y,W,V,N);for(let z of[1,-1]){let it=(At,st)=>z>0?[s-.03+At,s-.03+st]:[-s+.03-st,-s+.03-At];for(let At=0;At<=P;At++){let st=W+At*J;I.box(ot,...it(0,.05),X,y+.04,Math.max(W,st-.05),Math.min(V,st+.05),k)}for(let At of[X+.02,X+.58,X+1.14,y-.06])I.box(ot,...it(0,.045),At,At+.08,W,V,At>y-.1?T:k);for(let At=0;At<P;At++)for(let st=0;st<3;st++){let Ct=W+(At+.5)*J,Et=X+.36+st*.56,Nt=.16,Ht=z*(s-.012);qi(I,[Ht,Et-Nt,Ct],[Ht,Et,Ct+Nt],[Ht,Et+Nt,Ct],[Ht,Et,Ct-Nt],(At+st)%2?k:T,[0,Et,Ct])}}let F=A(t.load||"#66793a");for(let z=0;z<6;z++){let At=Ot(W+.06,V-.1,z/6),st=Ot(W+.06,V-.1,(z+1)/6),Ct=Et=>.62*Math.sqrt(Je(Math.min(Et,1-Et)*4.8+.15));for(let Et=0;Et<9;Et++){let Nt=H=>{let rt=Math.PI*H/9;return[-Math.cos(rt)*(s-.02),Math.pow(Math.sin(rt),.6)]},Ht=Nt(Et),at=Nt(Et+1),kt=Ct(z/6),q=Ct((z+1)/6);qi(g.body,[Ht[0],y+Ht[1]*kt,At],[at[0],y+at[1]*kt,At],[at[0],y+at[1]*q,st],[Ht[0],y+Ht[1]*q,st],ut(F,.9+.16*((z+Et)%2)),[0,1.5,(At+st)/2])}}for(let z of[W+.06,V-.1])g.body.box(ot,-s+.1,s-.1,y-.1,y+.22,z-.02,z+.02,ut(F,.85));return I.box(ot,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,T),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],xr(1)),I.box(ot,-s+.02,s-.02,X+.05,y,V-.02,V+.03,k),I.box(ot,-s+.12,s-.12,X+.62,y-.1,V+.03,V+.04,N),g.tx.add([-s+.15,X+.14,V+.045],[s-.15,X+.14,V+.045],[s-.15,X+.56,V+.045],[-s+.15,X+.56,V+.045],xr(0)),g.tx.add([-.7,X+1.02,V+.045],[.7,X+1.02,V+.045],[.7,X+1.42,V+.045],[-.7,X+1.42,V+.045],xr(2)),Bh(g,{...i,y0:.72},V,.56,1.1),[{o:g,L:d,off:0,h:2.6}]}I.box(ot,-.5,.5,.95,1.12,m+3.9,m+5.1,f),I.box(ot,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,ut(x,1.02)),Bh(g,{...i,y0:.72},d/2,.6,1.1);let G=Oh(),D=G.det,b=i.tr,C=-b/2,tt=b/2;for(let W of[-.5,.5])D.box(ot,W-.09,W+.09,.98,1.24,C+.2,tt-.05,u);let j=i.tx.map(W=>C+W);for(let W of[1,-1]){let V=(X,y)=>W>0?[X,y]:[-y,-X];for(let X of[.62,.85])D.box(ot,...V(s-.085,s-.035),X,X+.08,C+3.4,j[0]-.75,p);D.box(ot,...V(.64,.76),.2,1,C+2.6,C+2.75,u);for(let X of j)D.box(ot,...V(s-.42,s),1.1,1.14,X-.6,X+.6,f)}if(l==="cont"){let W=A(a[0]),V=1.28,X=3.98,y=1.22,P=(N,k,T)=>N>0?[y+k,y+T]:[-y-T,-y-k];G.body.box(ot,-y,y,V,X,C,tt,W,ut(W,1.12));let J=e?46:24;for(let N of[1,-1]){for(let F=0;F<J;F++){let z=C+.25+(F+.5)*(b-.5)/J;wc(D,N,y+.02,z-.06,z+.06,V+.14,X-.14,ut(W,.82))}for(let F of[C,tt-.16])D.box(ot,...P(N,0,.03),V,X,F,F+.16,ut(W,.7));for(let F of[V,X-.13])D.box(ot,...P(N,0,.03),F,F+.13,C,tt,ut(W,.7));let k=N>0?[1.9,-4.6]:[-4.6,1.9],T=N>0?[-1,-4.2]:[-4.2,-1];G.tx.add([N*(y+.034),2.75,k[0]],[N*(y+.034),2.75,k[1]],[N*(y+.034),3.6,k[1]],[N*(y+.034),3.6,k[0]],xr(1)),G.tx.add([N*(y+.034),2.15,T[0]],[N*(y+.034),2.15,T[1]],[N*(y+.034),2.5,T[1]],[N*(y+.034),2.5,T[0]],xr(2))}for(let N of[-.8,-.25,.25,.8])D.box(ot,N-.02,N+.02,V+.1,X-.1,tt+.01,tt+.05,p);D.box(ot,-.01,.01,V,X,tt,tt+.015,f)}else{let W=e?24:14,V=t.lpg?1.15:.98,X=t.lpg?1.15:1.22,y=1.32+V,P=A(a[0]),J=A(a[1]),N=[[C,.02],[C+.06,.62],[C+.22,.88],[C+.5,1],[tt-.5,1],[tt-.22,.88],[tt-.06,.62],[tt,.02]];for(let k=0;k<N.length-1;k++)for(let T=0;T<W;T++){let F=(st,Ct)=>{let Et=st/W*6.2832;return[Math.sin(Et)*X*N[Ct][1],y+Math.cos(Et)*V*N[Ct][1],N[Ct][0]]},z=st=>{let Ct=st/W*6.2832,Et=k<3?-.6:k>3?.6:0,Nt=1-Math.abs(Et)*.4;return[Math.sin(Ct)*Nt,Math.cos(Ct)*Nt,Et]},it=Math.cos((T+.5)/W*6.2832),At=it<.02&&it>-.4?J:P;G.body.squad(F(T,k),F(T,k+1),F(T+1,k+1),F(T+1,k),z(T),z(T),z(T+1),z(T+1),At)}for(let k of[1,-1]){let T=k*(X+.02),F=k>0?[2.6,-2.6]:[-2.6,2.6],z=k>0?[tt-.9,tt-1.9]:[tt-1.9,tt-.9];G.tx.add([T*.99,y+.1,F[0]],[T*.99,y+.1,F[1]],[T*.93,y+.5,F[1]],[T*.93,y+.5,F[0]],xr(1)),G.tx.add([T,y-.38,z[0]],[T,y-.38,z[1]],[T,y+.02,z[1]],[T,y+.02,z[0]],xr(2))}for(let k=0;k<5;k++){let T=C+1+k*(b-2)/4;D.box(ot,-.8,.8,1.2,1.5,T-.08,T+.08,u)}if(!t.lpg){D.box(ot,-.3,.3,y+V-.02,y+V+.05,C+.6,tt-.6,p);for(let k=0;k<4;k++)Gn(D,0,C+1.6+k*(b-3.2)/3,y+V,y+V+.16,.24,12,p,p)}for(let k of[-.22,.22])D.box(ot,k-.02,k+.02,1.2,y+V,tt+.02,tt+.06,p);for(let k=1.35;k<y+V;k+=.3)D.box(ot,-.22,.22,k,k+.03,tt+.02,tt+.06,p)}return Bh(G,{...i,y0:.72},tt,.6,1.15),G.tx.add([-.3,.9,tt+.065],[.3,.9,tt+.065],[.3,1.08,tt+.065],[-.3,1.08,tt+.065],xr(0)),G.wh=j.map(W=>({z:W,x:s-.14,dual:1})),[{o:g,L:d,off:n/2-d/2,h:1.6},{o:G,L:b,off:-n/2+b/2,h:3.4}]}function bc(i,t,e,n){let s=A("#15181c"),r=A("#27313d"),o=(f,u,p)=>{for(let x of f)for(let m of[p,-p])i.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},c=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=A(xn(c,e)),a=(f,u,p)=>{for(let x of[u,-u])i.box(t,f-.02,f+.02,p,p+.14,x-.1,x+.1,A("#d8322b"))};if(n==="auto"){let f=A("#e9c21d"),u=A("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,u),i.box(t,-1.2,.75,1,1.72,-.6,.6,f),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),a(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])i.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,A(xn(Kn,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,A(xn(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,A("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,A(xn(Kn,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,A("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let f=n==="jeep",u=f?.25:0,p=f?2.15:1.95;i.box(t,-p,p,.3+u*.3,.9+u,-.82,.82,l);let x=[[-p+.15,.9+u],[p-.95,.9+u],[p-1.55,1.45+u*1.4],[-p+(f?.2:.7),1.45+u*1.4]],m=(S,O)=>me(t,x[S][0],x[S][1],O*(S<2?.76:.66)),g=me(t,0,1.1,0);return qi(i,m(0,1),m(1,1),m(2,1),m(3,1),r,g),qi(i,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),qi(i,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),qi(i,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),qi(i,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-p+.7,p-.75],f?.36:.31,.76),a(-p-.01,.62,.62+u),[p+.01,.6,.62+u]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),a(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let f=xn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,A(f[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,A(f[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)i.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,A(f[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),a(-5.41,1,.8),[5.42,.9,.75]}let h=A(xn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),d=A(xn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,p=(f+1)/8*6.2832,x=(m,g)=>me(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);qi(i,x(u,-4),x(p,-4),x(p,1.4),x(u,1.4),ut(A("#d9dde2"),.9+.1*(f%2)),me(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,A("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,ut(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,d),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),a(-4.02,.9,.8),[3.52,.8,.9]}var kh=55,p0=i=>i<0||Ke(i,44)<.15?null:{s:(i+.15+Ke(i,41)*.6)*kh,l:Ke(i,42)<.6},ua=(i,t="#0b6b3a",e=512,n=192)=>Cs(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>Yr(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),Q_=(i,t,e)=>Cs(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",Yr(n,i,48,66,86,20),Yr(n,String(t),48,102,80,36)}),ty=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,m0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],ey={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},ny='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',iy='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',sy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',ry=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Ob(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${ty}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${ry(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${m0.map(([M,_,E])=>`<button type="button" data-c="${M}" aria-pressed="${!M}" title="${E}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=M=>n.querySelector(M),r=s("canvas"),o;try{o=new Ih({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(M){throw n.remove(),M}let c=i.unit?E_(i.unit):null,l=i.hsr||null,a=i.road||null,h=i.metro||l?10.4:0,d=a?0:c?c.n*(c.L+Wi):i.rake?(i.rake.cars.length+1)*(Pi+Wi)+Es:16*(Js+_o),f=a?-.3:-.9-h,u=a?X_:m_,p=c,x=a?45:Math.max(i.metro?62:130,Math.min(i.rake&&i.rake.goods?170:300,d/2+9)),m=x;p&&(p.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,S=e.saver?720:1200,O=e.saver?360:600,I=S,G=O;a&&(a.K=fa[a.kind]||fa.ord,a.truck=!!a.K.truck,a.city=/city/.test(a.kind)),x_(l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=Si,o.shadowMap.enabled=!e.saver,o.shadowMap.type=ao;let D=new qa,b=new Ri(50,1,.3,4200);D.fog=new Xa("#bcd3e6",220,e.saver?680:1080);let C=new nc("#dcebff","#8b8468",1.5),tt=new ac("#fff2dc",2.6),j=new rc("#fff3d6",0,220,.27,1,1);if(D.add(C,tt,tt.target,j,j.target),!e.saver){let M=e.phone?1024:2048;tt.castShadow=!0,tt.shadow.mapSize.set(M,M),tt.shadow.bias=-6e-4,tt.shadow.normalBias=.06,tt.shadow.camera.near=10,tt.shadow.camera.far=700}let W={top:{value:new qe},hor:{value:new qe},sunC:{value:new qe},sd:{value:new Bt(0,1,0)},md:{value:new Bt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},V=new gn(new tc(3800,32,20),new is({uniforms:W,side:wi,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));V.renderOrder=-10,V.frustumCulled=!1,D.add(V);let X=(()=>{let M=zh(11),_=[];for(let w=0;w<900;w++){let St=M()*6.2832,Mt=.06+M()*.94,Gt=Math.sqrt(1-Mt*Mt);_.push(Math.cos(St)*Gt*3600,Mt*3600,Math.sin(St)*Gt*3600)}let E=new qn;E.setAttribute("position",new ln(_,3));let L=new jo(E,new oo({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return L.renderOrder=-9,L.frustumCulled=!1,L})();D.add(X);let y=(()=>{let M=new qn,_=180,E=[],L=[];for(let St=0;St<=_;St++){let Mt=St/_*6.2832;if(E.push(Math.sin(Mt)*1500,-1,Math.cos(Mt)*1500,Math.sin(Mt)*1500,.2+la(Math.cos(Mt)*5+20,Math.sin(Mt)*5+20),Math.cos(Mt)*1500),St<_){let Gt=St*2;L.push(Gt,Gt+1,Gt+2,Gt+1,Gt+3,Gt+2)}}M.setAttribute("position",new ln(E,3)),M.setIndex(L);let w=new gn(M,new ei({color:"#88aaaa",fog:!1,side:Gi,depthWrite:!1}));return w.frustumCulled=!1,w.renderOrder=-8,w})(),P=(()=>{let M=y.geometry.attributes.position.array,_=[],E=[],L=180;for(let Mt=0;Mt<=L;Mt++){let Gt=M[Mt*6],B=M[Mt*6+2],pt=M[Mt*6+4],vt=.6+.07*_r(Mt*1.3,5);if(_.push(Gt*.999,Math.min(pt,vt),B*.999,Gt*.999,Math.max(pt,vt*0+Math.min(pt,vt)),B*.999),Mt<L){let ne=Mt*2;E.push(ne,ne+1,ne+2,ne+1,ne+3,ne+2)}}let w=new qn;w.setAttribute("position",new ln(_,3)),w.setIndex(E);let St=new gn(w,new ei({color:"#ffffff",fog:!1,side:Gi,depthWrite:!1}));return St.frustumCulled=!1,St.renderOrder=-7,St.visible=!1,St})();D.add(y,P);let J=k_(),N=W_(),k=new ss({vertexColors:!0}),T=new ei({vertexColors:!0}),F=new ss({map:J}),z=new Jo({color:"#3a4048"}),it=new fr({vertexColors:!0,roughness:.42,metalness:.08}),At=new ei({vertexColors:!0,transparent:!0,blending:zr,depthWrite:!1,fog:!1}),st=new fr({vertexColors:!0,roughness:.07,metalness:.35}),Ct=new ei({color:"#ffffff"}),Et=new ei({color:"#4a1a1c"}),Nt=new oo({map:N,color:"#ffe3a8",size:5,transparent:!0,blending:zr,depthWrite:!1}),Ht=new ei({color:"#ffca7a",transparent:!0,opacity:0,blending:zr,depthWrite:!1}),at=new ei({color:"#ffffff"}),kt=new ei({vertexColors:!0,side:Gi}),q=new ei({color:"#ff3333"}),H=new ei({color:"#ff3333"}),rt=new ei({color:"#b0641c"}),mt=[];if(J.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let M=G_();it.envMap=st.envMap=M,it.roughness=.34}let zt=[[-1e9,"nh2"]],It=null,Dt="",Ut="",lt=1e3,yt=[],ee=[],_t=[],Lt=[],Z=[],fe=[],Ee=0;function de(){if(Ut=t.key,Xh=-1,En={i:-1,ti:-1e3,T:0},lt=1e3*Math.min(1,(l?320:a?95:150)/(t.tot/Math.max(.01,t.Lh||1))),yt=t.st.map(E=>({s:E[2]*lt,en:E[0],mr:E[1],tag:E[3]})),!a){let E=1e9;for(let L=1;L<yt.length;L++)E=Math.min(E,Math.abs(yt[L].s-yt[L-1].s));x=Math.min(m,Math.max(i.metro?62:130,E*.4))}a&&(zt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(E=>[E[0]*lt,xo[E[1]]?E[1]:"nh2"]),zt[0][0]=-1e9,xe=NaN),ee=t.rg.map(E=>[E[0]*lt,os[d_[E[1]]||E[1]]||os.plains]);let M=E=>yt.reduce((L,w)=>Math.abs(w.s-E)<Math.abs(L-E)?w.s:L,-1e9),_=E=>{let L=M((E[0]+E[1])/2);return L<E[0]+(E[1]-E[0])/2?E[0]=Math.max(E[0],L+x+(a?75:190)):E[1]=Math.min(E[1],L-x-(a?75:190)),E};if(a){let E=(t.rx||[]).map(L=>{let w=/tunnel|uwt/.test(L[2]),St=(L[0]+L[1])/2*lt,Mt=Je((L[1]-L[0])*lt,w?170:L[2]==="bridge"?60:130,w||L[2]==="elev"?9e3:700);return[w,L,_([St-Mt/2,St+Mt/2])]}).filter(L=>L[2][1]-L[2][0]>50);Lt=E.filter(L=>L[0]).map(([,L,w])=>[w[0],w[1],(L[3]||"").split(" \xB7 ")[0],L[1]-L[0]]),_t=E.filter(L=>!L[0]).map(([,L,w])=>{let St=L[2]==="bridge"||/river|creek|sea|setu|lake/i.test(L[3]||"");return[w[0],w[1],St?11:8,St?"c":"f",L[3]||"",St?50:110]}).sort((L,w)=>L[0]-w[0]),_t=_t.filter((L,w)=>!Lt.some(St=>St[1]>L[0]-L[5]-40&&St[0]<L[1]+L[5]+40)&&!(w&&_t[w-1][1]+_t[w-1][5]+L[5]+10>L[0])),Z=[]}else Lt=(t.tn||[]).map(E=>{let L=(E[0]+E[1])/2*lt,w=Math.max(170,(E[1]-E[0])*lt);return _([L-w/2,L+w/2,E[2],E[1]-E[0]])}).filter(E=>E[1]-E[0]>120),_t=(t.br||[]).filter(E=>!h||E[2]).map(E=>{let L=E[3]||"",w=L&&L!=="Chenab Bridge",St=E[2]?L?w?"v":"a":"r":"m",Mt=St==="m"?Je(E[1]*2e3,24,60):w?E[1]*2e3:Je(E[1]*1e3,160,900);return _([E[0]*lt-Mt/2,E[0]*lt+Mt/2,{m:5,r:15,v:L==="Panval viaduct"?60:38,a:130}[St],St,L,St==="m"?14:St==="r"?70:St==="v"?90:220])}).filter(E=>E[1]-E[0]>20&&!Lt.some(L=>L[1]>E[0]-E[5]-30&&L[0]<E[1]+E[5]+30)).sort((E,L)=>E[0]-L[0]),Z=(t.gt||[]).map(E=>E*lt).filter(E=>Math.abs(M(E)-E)>x+120&&!Lt.some(L=>E>L[0]-90&&E<L[1]+90)&&!_t.some(L=>E>L[0]-L[5]-30&&E<L[1]+L[5]+30));t.rg.forEach((E,L)=>{let w=E[0]*lt,St=(L+1<t.rg.length?t.rg[L+1][0]:t.tot)*lt;if(!(St-w<500)){if(E[1]==="subsea"){let Mt=_([w+150,St-150,"Undersea tunnel",(St-w)/lt]);Mt[1]-Mt[0]>200&&Lt.push(Mt)}else if(E[1]==="ocean"){let Mt=_([w+120,St-120,15,"o","Sea bridge",90]);Mt[1]-Mt[0]>200&&(_t=_t.filter(Gt=>Gt[1]<Mt[0]-160||Gt[0]>Mt[1]+160),_t.push(Mt),Z=Z.filter(Gt=>Gt<Mt[0]-150||Gt>Mt[1]+150))}}}),Lt=Lt.filter(E=>!_t.some(L=>L[3]==="o"&&E[1]>L[0]-140&&E[0]<L[1]+140)),fe=[],ve=null,t.st.forEach((E,L)=>{E[0]==="Agra"&&fe.push([E[2]*lt+700,-330,"taj"],[E[2]*lt-900,-330,"taj"])}),Ee=Ke(t.st.length,Math.round(t.tot*10))*1e6|0;{let E=t.st[t.st.length-1];Ct.map&&Ct.map.dispose(),Ct.map=V_(E[0],E[1]),Ct.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(E=>`<u style="left:${(E[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),Dt=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=Dt}let ie=M=>{let _=0;for(;_<ee.length-1&&ee[_+1][0]<=M;)_++;let E=ee[_][1],L=ee[_+1],w=ee[_-1],St=280;return L&&L[0]-M<St?[E,L[1],.5*(1-(L[0]-M)/St)]:w&&M-ee[_][0]<St?[E,w[1],.5*(1-(M-ee[_][0])/St)]:[E,E,0]},Re=(M,_)=>Ot(M[0][_],M[1][_],M[2]),ve=null,De=[],Y=[],R=[],Tt=M=>{let _=Math.floor(M/100);if(_!==ve){ve=_;let E=_*100-240,L=E+580;De=Lt.filter(w=>w[1]>E&&w[0]<L),Y=_t.filter(w=>w[1]+w[5]>E&&w[0]-w[5]<L),R=Z.filter(w=>w>E&&w<L)}},re=M=>{Tt(M);let _=0;for(let E of Y)_=Math.max(_,yn(E[0]-E[5],E[0]+E[5]*.12,M)*(1-yn(E[1]-E[5]*.12,E[1]+E[5],M)));return _},jt=(M,_=0)=>{for(let E of Lt)if(M>E[0]-_&&M<E[1]+_)return E;return null},Me=(M,_)=>{let E=1-Math.abs(2*_r(M,_)-1),L=1-Math.abs(2*_r(M*2.1+9,_*2.1+4)-1);return Math.pow(E*.68+L*.32,1.6)};function oe(M,_,E){E=E||ie(M),Tt(M);let L=Math.abs(_),w=Re(E,"r"),St=Re(E,"l"),Mt=Re(E,"sea"),Gt=Re(E,"mt"),B=Re(E,"tc"),pt=Re(E,"lag"),vt=f,ne=0,qt=null;a&&(qt=ye(M),ne=1-yn(60,130,hn(M)[0]));let $t=a?qt.XR+2+6*ne:13,Kt=a?Ot(14,40,ne)-Math.min(0,qt.XL+6):31;if(_>$t?vt+=yn($t,(w>40?190:130)+$t-13,_)*w*(.25+1.1*la(M/210,_/170+3)):_<-Kt&&(vt+=yn(Kt,St<0?170:150,L)*St*(.25+1.1*la(M/230+40,_/180))),L>330&&(vt+=yn(330,820,L)*Re(E,"far")*la(M/420+9,_/400)*(_>0?1-Mt:1)),Gt&&L>95&&(vt+=yn(95,560,L)*Gt*Me(M/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-Mt:1)),B&&vt>12){let le=vt/42,pe=Math.floor(le);vt=Ot(vt,(pe+yn(.45,.95,le-pe))*42,B)}if(Mt&&_>32){let le=a?_-Math.max(0,qt.XR-22):_;vt=Ot(vt,-6-h,yn(34,60+14*_r(M/70,5),le)*Mt)}if(pt&&_<-36&&(vt=Ot(vt,-4.5-h,yn(38,52+10*_r(M/60,8),L)*(1-yn(150,175+30*_r(M/90,3),L))*pt)),!(Mt>.3&&_>30))for(let le of R){let pe=(1-yn(7,34,Math.abs(M-le)))*(1-yn(70,170,L));pe&&(vt=Ot(vt,-.9-h,pe))}if(Y.length){let le=re(M);if(le){let pe=15,Ve=0;for(let en of Y)M>en[0]-en[5]&&M<en[1]+en[5]&&(pe=en[2],Ve=en[3]==="o");vt=Ot(vt,-pe+(L>300&&!Ve?6:0)+(pe>20?L*.12*(.4+la(M/90,_/90)):0),le)}}for(let le of De){let pe=Math.max(le[0]-M,M-le[1]);if(pe>130)continue;let Ve=1-.55*yn(60,330,L),en=pe<=0?17+Math.min(70,-pe*.3)*(.45+la(M/90,_/90)):17,Tn=pe<=0?1:1-yn(0,130,pe),Ln=Ot(vt,Math.max(vt,en*Ve),Tn);if(a){let Wn=qt.XL-2.5,Un=qt.XR+2.5;vt=pe<=0?Ln:_<Wn?Ot(vt,Ln,Je((Wn-_)/7)):_>Un?Ot(vt,Ln,Je((_-Un)/7)):vt}else vt=pe<=0?Ln:_<-6.4?Ot(vt,Ln,Je((-6.4-_)/7.6)):_>11.2?Ot(vt,Ln,Je((_-11.2)/6.8)):vt}let ce=Re(E,"est");return ce&&_>-330&&(vt=Ot(vt,Math.min(vt,-6-h),ce*(h?1:yn(13,24,Math.abs(_-2)))*(1-yn(250,330,-_)))),vt}let Qt=new Map,se=null;function ft(M,_,E,L){let w=da(_),St=Math.hypot(1,w);return[po(_)-M.cx+E/St,L,-(_-M.s0)+E*w/St]}function K(M,_,E,L,w=0){let St=ft(M,_,E,L),Mt=Math.atan2(da(_),1)+w;return{c:M,x:St[0],y:St[1],z:St[2],rx:Math.cos(Mt),rz:Math.sin(Mt)}}function Rt(M,_,E,L,w,St,Mt,Gt=15){let B=Math.max(1,Math.ceil((L-E)/Gt));for(let pt=0;pt<B;pt++){let vt=Ot(E,L,pt/B),ne=Ot(E,L,(pt+1)/B);M.quad(ft(_,ne,...w),ft(_,ne,...St),ft(_,vt,...St),ft(_,vt,...w),Mt)}}let te=A("#8d959e"),we=M=>{let _=M.n*M.w-M.w/2,E=_+M.m;return[-M.w/2,_,E,E+M.n*M.w,M.l,M.w]},xe=NaN,be=null;function ye(M){if(M===xe)return be;let _=0;for(;_<zt.length-1&&zt[_+1][0]<=M;)_++;let E=xo[zt[_][1]],L=zt[_+1],w=zt[_-1],St=E,Mt=0;L&&L[0]-M<40?(St=xo[L[1]],Mt=.5*(1-(L[0]-M)/40)):w&&M-zt[_][0]<40&&(St=xo[w[1]],Mt=.5*(1-(M-zt[_][0])/40));let Gt=we(E),B=Mt?we(St):Gt,pt=Gt.map((vt,ne)=>Ot(vt,B[ne],Mt));return xe=M,be={L:pt[0],OR:pt[1],OL:pt[2],OE:pt[3],sh:pt[4],w:pt[5],A:E,ty:zt[_][1],XL:pt[0]-pt[4],XR:pt[3]+pt[4],t:Mt}}let hn=M=>{let _=1e9,E=null;for(let L of yt){let w=Math.abs(L.s-M);w<_&&(_=w,E=L)}return[_,E]},ue=M=>/toll/i.test(M.en)||!a.city&&/check ?naka/i.test(M.en)?"toll":a.truck?"truck":M.tag||/mall|dhaba|food/i.test(M.en)?"food":"bus";function He(M,_,E,L,w,St,Mt,Gt,B,pt,vt,ne,qt){let $t=!e.saver,Kt=(v,$,et,ct,ht,Yt=_,nt=E,wt=L,gt=15)=>{let Q=Math.max(1,Math.ceil((nt-Yt)/gt)),Jt=(bt,Vt)=>typeof bt=="function"?bt(Vt):bt;for(let bt=0;bt<Q;bt++){let Vt=Ot(Yt,nt,bt/Q),he=Ot(Yt,nt,(bt+1)/Q),Xt=ye(Vt),xt=ye(he),Pt=ft(M,he,Jt($,xt),Jt(ct,xt)),ae=ft(M,he,Jt(v,xt),Jt(et,xt)),ge=ft(M,Vt,Jt(v,Xt),Jt(et,Xt)),Oe=ft(M,Vt,Jt($,Xt),Jt(ct,Xt));wt.quad(Pt,ae,ge,Oe,typeof ht=="function"?ht(ye((Vt+he)/2),(Vt+he)/2):ht)}},ce=(v,$,et,ct,ht,Yt,nt)=>Kt(v,$,et,et,ct,ht,Yt,nt),le=(v,$,et,ct,ht,Yt,nt,wt,gt,Q=L)=>Q.box(K(M,v,$,0),et,ct,ht,Yt,nt,wt,gt),pe=(v,$,et,ct,ht,Yt,nt)=>{ne(v);let wt=ne(new ss({map:v,emissive:"#ffffff",emissiveMap:v,emissiveIntensity:0})),gt=new gn(ne(new ns($,et)),wt),Q=K(M,ct,ht,0);return mt.push(wt),gt.rotation.y=nt-Math.atan2(Q.rz,Q.rx),gt.position.set(Q.x,Yt,Q.z),M.g.add(gt),gt},Ve=(v,$,et,ct=8)=>{let ht=K(M,v,$,0),Yt=A("#8a929b");L.box(ht,-.08,.08,0,ct,-.08,.08,Yt),L.box(ht,et>0?0:-2.2,et>0?2.2:0,ct-.1,ct+.02,-.05,.05,Yt),w.box(ht,et>0?1.4:-2.3,et>0?2.3:-1.4,ct-.2,ct-.1,-.16,.16,[1,.9,.68]),Mt.push(...ft(M,v,$+et*1.85,ct-.3))},en=(v,$,et=0)=>{for(let ct=Math.ceil((_-et)/v)*v+et;ct<E;ct+=v)$(ct,ye(ct))},Tn=(v,$=0)=>jt(v,$),Ln=v=>re(v)>.02,Wn=v=>Gt.find($=>Math.abs($.s-v)<x+12),Un=A("#e9e6dc"),hi=A("#eeb82e"),Rn=A("#c4c0b8"),Us=A("#22252a"),Jn=A("#9aa2ab"),To=A("#6f8f46");ce(v=>v.XL,v=>v.L,-.025,v=>A(v.A.sh)),ce(v=>v.OE,v=>v.XR,-.025,v=>A(v.A.sh));let $n=(v,$)=>ut(A(v.A.c),.95+Ke(Math.round($),3)*.1);ce(v=>v.L,v=>v.OR,0,$n),ce(v=>v.OL,v=>v.OE,0,$n),Kt(v=>v.XL-1.5,v=>v.XL,-.4,-.025,v=>ut(A(v.A.sh),.85)),Kt(v=>v.XR,v=>v.XR+1.5,-.025,-.4,v=>ut(A(v.A.sh),.85));for(let v=0;v<Yn;v++){let $=_+v*15,et=$+15,ct=ye($+7.5),ht=ct.A,Yt=.03;if(!ht.ln)continue;let nt=(wt,gt,Q)=>ce(Jt=>wt(Jt)-gt/2,Jt=>wt(Jt)+gt/2,Yt,Q,$,et);ht.ln>1&&(nt(wt=>wt.L+.14,.12,Un),nt(wt=>wt.OE-.14,.12,Un)),ht.m&&(nt(wt=>wt.OR-.14,.12,hi),nt(wt=>wt.OL+.14,.12,hi)),ht.ln===3&&(nt(wt=>wt.OR-.1,.1,hi),nt(wt=>wt.OR+.1,.1,hi))}en(9,(v,$)=>{if(!$.A.ln||$.t>.3)return;let et=ct=>L.up(ft(M,v,ct-.07,.03),ft(M,v,ct+.07,.03),ft(M,v+3,ct+.07,.03),ft(M,v+3,ct-.07,.03),Un);!$.A.m&&$.A.ln!==3&&et($.OR);for(let ct=1;ct<$.A.n;ct++)et($.L+ct*$.w),et($.OL+ct*$.w)});for(let v=0;v<Yn;v++){let $=_+v*15,et=$+15,ct=ye($+7.5),ht=ct.A;if(ct.OL-ct.OR<.7)continue;let Yt=(gt,Q,Jt,bt)=>ce(gt,Q,Jt,bt,$,et),nt=gt=>gt.OR,wt=gt=>gt.OL;if(ht.rail){if(Yt(nt,wt,.02,ut(A(ht.sh),.95)),ht===xo.nh8){let gt=Q=>(Q.OR+Q.OL)/2;Kt(Q=>gt(Q)-.3,Q=>gt(Q)-.12,0,.9,Rn,$,et),Kt(Q=>gt(Q)+.12,Q=>gt(Q)+.3,.9,0,Rn,$,et),Yt(Q=>gt(Q)-.12,Q=>gt(Q)+.12,.9,ut(Rn,1.05))}}else Kt(nt,nt,0,.24,Rn,$,et),Kt(wt,wt,.24,0,Rn,$,et),Yt(nt,Q=>Q.OR+.25,.24,Rn),Yt(Q=>Q.OL-.25,wt,.24,Rn),Yt(Q=>Q.OR+.25,Q=>Q.OL-.25,.24,ht.m>2?To:ut(Rn,.9))}Gt.some(v=>ue(v)==="toll")||en(5,(v,$)=>{let et=$.OL-$.OR,ct=($.OR+$.OL)/2;if(!(et<.7||Tn(v,4)||Ln(v)&&et>2)){if(et>2&&!$.A.rail){if(B()<.9){let ht=ft(M,v+B()*2,ct+(B()-.5)*.8,.75);Xi(L,...ht,.8+B()*.4,.6+B()*.35,ut(A(xn(pt.lf,B)),.95+B()*.2),B),B()<.5&&Xi(L,ht[0]+.3,ht[1]+.45,ht[2],.38,.25,A(xn(["#d9487d","#e8e4da","#e07a3a"],B)),B)}}else if(et<2){for(let ht=0;ht<4;ht++){let Yt=K(M,v+ht*1.25,ct,.24);L.box(Yt,-.03,.03,0,.95,-.03,.03,A("#2f7a4a"))}Kt(ht=>(ht.OR+ht.OL)/2-.02,ht=>(ht.OR+ht.OL)/2-.02,1,1.08,A("#2f7a4a"),v,v+5),Kt(ht=>(ht.OR+ht.OL)/2+.02,ht=>(ht.OR+ht.OL)/2+.02,1.08,1,A("#2f7a4a"),v,v+5)}}});let bi=(v,$,et,ct)=>{Kt(ht=>v(ht)+($>0?.05:-.05),ht=>v(ht)+($>0?.05:-.05),...$>0?[.78,.48]:[.48,.78],Jn,et,ct),Kt(ht=>v(ht)-($>0?.03:-.03),ht=>v(ht)-($>0?.03:-.03),...$>0?[.48,.78]:[.78,.48],ut(Jn,.75),et,ct)};for(let v=0;v<Yn;v++){let $=_+v*15,et=$+15,ct=$+7.5,ht=ye(ct);if(!ht.A.rail||Tn(ct,12)||Ln(ct))continue;let Yt=[];Wn(ct)||Yt.push([nt=>nt.XL-.3,1],[nt=>nt.XR+.3,-1]),ht.ty==="acx"&&Yt.push([nt=>nt.OR+.6,-1],[nt=>nt.OL-.6,1]);for(let[nt,wt]of Yt){bi(nt,wt,$,et);for(let gt=0;gt<($t?4:2);gt++)le($+2+gt*3.75,nt(ht),-.05,.05,-.3,.8,-.05,.05,ut(Jn,.7))}}for(let v=0;v<Yn;v++){let $=_+v*15,et=$+15,ct=$+7.5,ht=ye(ct);if(!(Tn(ct,10)||Ln(ct))){if(ht.ty==="city"){let Yt=A("#b4aca0");Wn(ct)||ce(nt=>nt.XL-13.5,nt=>nt.XL-3,-.06,ut(A("#9d968a"),1),$,et);for(let nt of[1,0]){if(nt&&Wn(ct))continue;let wt=nt?Q=>Q.XL-3:Q=>Q.XR,gt=nt?Q=>Q.XL:Q=>Q.XR+3;ce(wt,gt,.17,Yt,$,et),Kt(nt?gt:wt,nt?gt:wt,...nt?[.17,-.02]:[-.02,.17],Rn,$,et),Kt(nt?wt:gt,nt?wt:gt,...nt?[-.4,.17]:[.17,-.4],Rn,$,et);for(let Q=0;Q<($t?8:0);Q++){let Jt=$+Q*1.875,bt=nt?Vt=>Vt.XL+.005:Vt=>Vt.XR-.005;Kt(bt,bt,...nt?[.17,-.02]:[-.02,.17],Q%2?Us:hi,Jt,Jt+1.875),ce(nt?Vt=>Vt.XL-.28:Vt=>Vt.XR,nt?Vt=>Vt.XL:Vt=>Vt.XR+.28,.18,Q%2?Us:hi,Jt,Jt+1.875)}}}else if(ht.ty==="ghat"&&!Wn(ct))for(let Yt=0;Yt<6;Yt++)for(let nt of Re(vt,"l")<0?[ht.XL-.35]:[ht.XL-.35,ht.XR+.35])le($+1.25+Yt*2.5,nt,-.2,.2,-.5,.72,-.85,.85,Yt&1?Un:Us)}}for(let v=Math.floor(_/kh);v*kh<E;v++){let $=p0(v);if(!$||$.s<_||$.s>=E)continue;let et=ye($.s);if(et.ty!=="city"||Tn($.s,10)||Ln($.s)||$.l&&yt.some(nt=>Math.abs(nt.s-$.s)<x+16)||yt.some(nt=>ue(nt)==="toll"&&Math.abs(nt.s-$.s)<70))continue;let ct=K(M,$.s,$.l?et.XL-2.45:et.XR+2.45,.17),ht=A(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][v&3]),Yt=A("#f4efe2");L.box(ct,-.42,.42,.45,.95,-.95,.95,ht),L.box(ct,-.48,.48,.95,1,-1.02,1.02,A("#c9cdd2"));for(let nt of[-.65,.65])L.box(ct,-.5,.5,0,.5,nt-.05,nt+.05,A("#22252a"));for(let nt of[-.95,.95])L.box(ct,-.03,.03,1,2.15,nt-.03,nt+.03,Jn);for(let nt=0;nt<4;nt++)L.box(ct,-.75,.75,2.15,2.22,-1.15+nt*.575,-.575+nt*.575,nt&1?Yt:ht);for(let[nt,wt,gt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])L.box(ct,-.2,.2,1,1+wt,nt-.2,nt+.2,A(gt));$t&&(w.box(ct,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),Mt.push(...ft(M,$.s,$.l?et.XL-2.45:et.XR+2.45,2.2)))}for(let v of["city","nh6","nh8"])en(xo[v].lamp,($,et)=>{if(et.ty!==v||Tn($,4)||et.OL-et.OR<.7||Gt.some(ht=>ue(ht)==="toll"&&Math.abs(ht.s-$)<30))return;let ct=(et.OR+et.OL)/2;Ve($,ct,-1,v==="city"?8:10),Ve($,ct,1,v==="city"?8:10)});en(45,(v,$)=>{if(!$.A.pole||Tn(v,20)||Ln(v)||Tn(v+45,20))return;let et=$.XR+4.2,ct=oe(v,et),ht=A("#9c968a"),Yt=ye(v+45),nt=Yt.XR+4.2,wt=oe(v+45,nt);if(le(v,et,-.11,.11,ct-.5,ct+8,-.11,.11,ht),le(v,et,-.9,.9,ct+7.4,ct+7.52,-.05,.05,ht),!Ln(v+45)&&Yt.A.pole)for(let gt of[-.8,0,.8])for(let Q=0;Q<4;Q++){let Jt=bt=>ft(M,v+45*bt,Ot(et,nt,bt)+gt,Ot(ct,wt,bt)+7.6-2.4*bt*(1-bt));St.push(...Jt(Q/4),...Jt((Q+1)/4))}}),pt.tr>6&&en(17,(v,$)=>{if(!/state|nh2|pukka|single/.test($.ty)||Tn(v,12)||Ln(v)||Wn(v)||B()<.35)return;let et=$.XR+2+B()*1.2,ct=ft(M,v+B()*5,et,oe(v,et)-.1);if(f0(L,...ct,pt,B()<pt.palm*.4,B,!1),!pt.pine)for(let[ht,Yt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])L.box({...ot,x:ct[0],y:ct[1],z:ct[2]},-.27,.27,ht+.1,ht+.5,-.27,.27,A(Yt))});let Qr=v=>yt.find($=>$.s>v+60)||yt[yt.length-1];en(lt*(lt>400?1:Math.ceil(700/lt)),(v,$)=>{if(v<lt*.5||Tn(v,6)||Ln(v)||Wn(v))return;let et=Qr(v),ct=$.XL-($.ty==="city"?3.4:1.1),ht=/nh|acx/.test($.ty)?"#f2c230":$.ty==="pukka"||$.ty==="single"?"#ff8a1a":"#2e9d4a";le(v,ct,-.32,.32,-.5,.92,-.14,.14,Un),le(v,ct,-.33,.33,.62,.93,-.145,.145,A(ht)),pe(Q_(et.en,Math.max(1,Math.round((et.s-v)/lt)),ht),.64,.86,v-.16,ct,.47,0)}),en(3600,(v,$)=>{if(Tn(v,60)||Tn(v+120,60)||Ln(v)||Wn(v))return;let et=yt.indexOf(Qr(v)),ct=yt.slice(et,et+2).map(ht=>ht.en+"   "+Math.max(1,Math.round((ht.s-v)/lt)));if($.A.n>1){let ht=A("#5c7a68"),Yt=$.XL-.9,nt=($.OR+$.OL)/2,wt=6.1;for(let bt of[Yt,nt])le(v,bt,-.16,.16,-.5,wt+2.3,-.16,.16,ht);for(let bt of[wt+.2,wt+1.9])Kt(()=>Yt,()=>nt,bt,bt,ht,v-.1,v+.1);let gt=K(M,v,0,0);for(let bt of[wt,wt+1.9])L.box(gt,Yt,nt,bt,bt+.16,-.12,.12,ht);let Q=(Yt+nt)/2,Jt=Math.min(7,(nt-Yt)*.75);L.box(gt,Q-Jt/2-.05,Q+Jt/2+.05,wt-.1,wt+2.35,-.1,.14,ht),pe(ua(ct,"#0b6b3a",768,256),Jt,2.4,v-.16,Q,wt+1.12,0)}else{let ht=$.XL-2;for(let Yt of[-1.1,1.1])le(v,ht+Yt,-.05,.05,-.5,3.3,-.05,.05,Jn);le(v,ht,-1.45,1.45,1.95,3.3,.02,.06,Jn),pe(ua(ct,"#0b6b3a",512,224),2.8,1.26,v,ht,2.63,0)}},2100);for(let v of _t){let $=v[5],et=Math.max(v[0]-$,_),ct=Math.min(v[1]+$,E);if(ct<=et)continue;let ht=gt=>gt.XL-.1,Yt=gt=>gt.XR+.1,nt=v[3]==="f",wt=(gt,Q)=>{Kt(gt,gt,...Q>0?[.95,-.03]:[-.03,.95],Rn,et,ct);let Jt=bt=>gt(bt)-Q*.28;Kt(Jt,Jt,...Q>0?[-1.5,.95]:[.95,-1.5],ut(Rn,.93),et,ct),ce(Q>0?Jt:gt,Q>0?gt:Jt,.95,ut(Rn,1.06),et,ct)};wt(ht,1),wt(Yt,-1),Kt(gt=>Yt(gt)+.28,gt=>ht(gt)-.28,-1.5,-1.5,ut(Rn,.6),et,ct);for(let gt=Math.ceil(et/6)*6;gt<ct;gt+=6){let Q=ye(gt),Jt=Math.min(oe(gt,Q.XL-1),oe(gt,Q.XR+1));if(Jt>-3.4){let bt=Vt=>Vt;for(let[Vt,he]of[[Q.XL-.38,-1],[Q.XR+.38,1]]){let Xt=ye(Math.min(ct,gt+6)),xt=he<0?Xt.XL-.38:Xt.XR+.38;Kt(()=>bt(Vt),()=>bt(Vt),...he<0?[-4,-1.4]:[-1.4,-4],ut(Rn,.88),gt,Math.min(ct,gt+6),L,6)}}else if(Math.round(gt/6)%5===0){let bt=(Q.XL+Q.XR)/2,Vt=(Q.XR-Q.XL)/2,he=Vt>9?3:2;for(let Xt=0;Xt<he;Xt++)le(gt,bt+(Xt-(he-1)/2)*Vt*.75,-.8,.8,Jt-2,-2.4,-.8,.8,ut(Rn,.92));le(gt,bt,-Vt,Vt,-2.4,-1.5,-1.1,1.1,Rn)}}for(let gt=Math.ceil(et/30)*30;gt<ct;gt+=30)!/city|nh6|nh8/.test(ye(gt).ty)&&v[1]-v[0]>90&&Ve(gt+15,ye(gt+15).XL-.24,1,8);if(nt){let gt=(v[0]+v[1])/2;if(gt>=_&&gt<E&&!/sea|metro/i.test(v[4]||"")){let Q=oe(gt,0)+.1,Jt=A("#45454b");for(let bt=-170;bt<170;bt+=34)L.up(ft(M,gt-5,bt,oe(gt-5,bt)+.12),ft(M,gt-5,bt+34,oe(gt-5,bt+34)+.12),ft(M,gt+5,bt+34,oe(gt+5,bt+34)+.12),ft(M,gt+5,bt,oe(gt+5,bt)+.12),Jt);for(let bt=0;bt<7;bt++){let Vt=-70+B()*150,he=B()<.5;bc(L,K(M,gt+(he?2.4:-2.4),Vt,oe(gt,Vt)+.14,he?0:Math.PI),B,xn(["car","auto","scoot","van","bus"],B))}}}}for(let v of qt){let $=ye((v[0]+v[1])/2),et=$.OL-$.OR>2,ct=et?[[$.XL-.5,$.OR+.6],[$.OL-.6,$.XR+.5]]:[[$.XL-.5,$.XR+.5]],ht=Math.max(v[0],_),Yt=Math.min(v[1],E),nt=4,wt=new Le,gt=0,Q=ct.map(([bt,Vt])=>{let he=(bt+Vt)/2,Xt=(Vt-bt)/2,xt=Math.min(3.6,Xt*.62),Pt=[[bt,-.4],[bt,1.5],[bt,nt]];for(let ae=1;ae<10;ae++){let ge=Math.PI*(1-ae/10);Pt.push([he+Xt*Math.cos(ge),nt+xt*Math.sin(ge)])}return Pt.push([Vt,nt],[Vt,1.5],[Vt,-.4]),gt=Math.max(gt,nt+xt),Pt}),Jt=gt+1.6;if(Yt>ht){let bt=Math.max(1,Math.ceil((Yt-ht)/6));Q.forEach((Vt,he)=>{let Xt=Vt[0][0],xt=Vt[Vt.length-1][0];for(let Pt=0;Pt<bt;Pt++){let ae=Ot(ht,Yt,Pt/bt),ge=Ot(ht,Yt,(Pt+1)/bt),Oe=(ae+ge)/2,Ze=Math.abs((Oe%18+18)%18-9)/9,nn=Math.max(0,1-Math.min(Oe-v[0],v[1]-Oe)/40);for(let _e=0;_e<Vt.length-1;_e++){let Xe=Vt[_e],rn=Vt[_e+1],On=(Xe[1]+rn[1])/2,mn=.24+.5*(1-Ze)*Math.max(.35,1-Math.abs(On-4.2)/6)+nn*.3;wt.quad(ft(M,ae,...Xe),ft(M,ae,...rn),ft(M,ge,...rn),ft(M,ge,...Xe),ut(On<2.2?ni([.82,.78,.66],[.8,.84,.88],nn):ni([.6,.55,.46],[.75,.8,.85],nn),mn*(.94+.1*Ke(Math.round(Oe),_e))))}wt.up(ft(M,ae,Xt,.015),ft(M,ae,xt,.015),ft(M,ge,xt,.015),ft(M,ge,Xt,.015),ut([.34,.33,.32],.35+.45*(1-Ze)+nn*.4));for(let _e of he?[$.OL+.14,$.OE-.14]:[$.L+.14,et?$.OR-.14:$.OE-.14])wt.up(ft(M,ae,_e-.06,.04),ft(M,ae,_e+.06,.04),ft(M,ge,_e+.06,.04),ft(M,ge,_e-.06,.04),[.5,.48,.42])}for(let Pt=1;Pt<$.A.n;Pt++)for(let ae of et?[(he?$.OL:$.L)+Pt*$.w]:[$.L+Pt*$.w,$.OL+Pt*$.w])for(let ge=Math.ceil(ht/9)*9;ge<Yt;ge+=9)wt.up(ft(M,ge,ae-.07,.04),ft(M,ge,ae+.07,.04),ft(M,ge+3,ae+.07,.04),ft(M,ge+3,ae-.07,.04),[.5,.48,.42]);for(let Pt=Math.ceil(ht/18)*18;Pt<Yt;Pt+=18)for(let ae of[Xt+.12,xt-.12])wt.box(K(M,Pt,ae,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),M.g.add(new gn(ne(wt.geo()),kt))}for(let[bt,Vt]of[[v[0],-1],[v[1],1]]){if(bt<_||bt>=E)continue;let he=_e=>ut(A("#b0a898"),.92+Ke(_e,3)*.16),Xt=bt+Vt*.35,xt=(_e,Xe,rn=Xt)=>ft(M,rn,_e,Xe),Pt=(_e,Xe)=>L.quad(...Vt<0?_e:[..._e].reverse(),Xe),ae=$.XL-10,ge=$.XR+10;Q.forEach(_e=>{let Xe=(_e[0][0]+_e[_e.length-1][0])/2;for(let rn=0;rn<_e.length-1;rn++){let On=_e[rn],mn=_e[rn+1];Math.abs(On[0]-mn[0])>.01&&Pt([xt(...On),xt(...mn),xt(mn[0],Jt),xt(On[0],Jt)],he(rn));let fs=eo=>{let Ca=eo[0]-Xe,Ui=Math.max(0,eo[1]-nt),Fi=Math.hypot(Ca,Ui)||1;return[eo[0]+Ca/Fi*.5,eo[1]+Ui/Fi*.5]},us=bt+Vt*.6;Pt([xt(...On,us),xt(...mn,us),xt(...fs(mn),us),xt(...fs(On),us)],rn&1?Un:Us);let to=[xt(...On,bt),xt(...mn,bt),xt(...mn,us),xt(...On,us)];L.quad(...Vt<0?to:to.reverse(),ut(Rn,.7))}});let Oe=[ae,...ct.flat(),ge];for(let _e=0;_e<Oe.length;_e+=2)for(let Xe=-.5;Xe<Jt;Xe+=(Jt+.5)/5)for(let rn=0;rn<3;rn++)Pt([xt(Ot(Oe[_e],Oe[_e+1],rn/3),Xe),xt(Ot(Oe[_e],Oe[_e+1],(rn+1)/3),Xe),xt(Ot(Oe[_e],Oe[_e+1],(rn+1)/3),Xe+(Jt+.5)/5),xt(Ot(Oe[_e],Oe[_e+1],rn/3),Xe+(Jt+.5)/5)],he(rn*7+Math.round(Xe*9)+_e));let Ze=K(M,bt,(ae+ge)/2,0),nn=(ge-ae)/2;L.box(Ze,-nn-.6,nn+.6,Jt,Jt+.8,...Vt<0?[-.6,.9]:[-.9,.6],Rn),Pt([xt(ae,Jt+.7),xt(ge,Jt+.7),xt(ge,18.4),xt(ae,18.4)],A("#6b5f52")),v[2]&&pe(d0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*100)*10+" m"),7.5,1.25,bt+Vt*.66,et?(ct[0][0]+ct[0][1])/2:(ae+ge)/2,Jt-.75,Vt<0?0:Math.PI)}}for(let v of Gt){let $=ue(v),et=Math.max(v.s-x,_),ct=Math.min(v.s+x,E),ht=ye(v.s),Yt=Vt=>Vt>=_&&Vt<E,nt=a.city||pt===os.city,wt=A("#c9c2b4"),gt=A("#b8312f"),Q=A("#efe6d0"),Jt=A("#dfe6ea");if($==="toll"){let Vt=K(M,v.s,0,0);if(Yt(v.s)){let he=ht.XL-2.2,Xt=ht.XR+2.2;L.box(Vt,he,Xt,5.5,6.9,-7,7,Jt),L.box(Vt,he-.1,Xt+.1,5.9,6.5,-7.1,7.1,A("#1f5fa8"));for(let Pt=he+2;Pt<Xt-1;Pt+=4)w.box(Vt,Pt-.8,Pt+.8,5.42,5.5,-4,4,[1,.96,.85]),Mt.push(...ft(M,v.s,Pt,5.3));let xt=[];for(let Pt=0;Pt<=ht.A.n;Pt++)xt.push(Pt?ht.L+Pt*ht.w:ht.L-.35);for(let Pt=0;Pt<=ht.A.n;Pt++)xt.push(Pt<ht.A.n?ht.OL+Pt*ht.w:ht.OE+.35);for(let Pt of xt)L.box(Vt,Pt-.2,Pt+.2,0,.26,-9,9,hi),L.box(Vt,Pt-.18,Pt+.18,0,5.5,-5.2,-4.9,Jn),L.box(Vt,Pt-.18,Pt+.18,0,5.5,4.9,5.2,Jn),L.box(Vt,Pt-.2,Pt+.2,.26,2.5,-1.1,1.1,Jt),Zs(w,Vt,Pt+.22,1,1.2,2.1,-.8,.8,1),Zs(w,Vt,Pt-.22,-1,1.2,2.1,-.8,.8,1),L.box(Vt,Pt-.06,Pt+.06,.2,1.2,-2.6,-2.45,hi),L.box(Vt,Pt-.05,Pt+.05,1.1,4,-2.56,-2.48,gt),w.box(Vt,Pt-.16,Pt+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);pe(ua([v.mr&&v.mr!==v.en?v.mr:v.en,v.en===v.mr?"TOLL PLAZA":v.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Xt-he)*.6),1.2,v.s-7.15,(ht.XL+ht.OR)/2+1,6.2,0),L.box(K(M,v.s-4,he-9,0),-3.5,3.5,-.4,3.4,-7,7,Q)}continue}if(ct>et&&(ce($==="bus"&&nt?-9:-40,he=>he.XL,he=>$==="bus"&&nt?-.02:-.05,A($==="bus"?"#8e8c86":"#a3988a"),et,ct),$==="bus"&&(ce(-8.6,-1.95,.16,wt,et,ct),Kt(-1.95,-1.95,.16,-.03,ut(wt,.8),et,ct),ce(-2.15,-1.95,.17,hi,et,ct),Kt(-8.6,-8.6,-.05,.16,ut(wt,.8),et,ct))),$==="bus"){let Vt=Ye/2-1.6;for(let Xt=0;Xt<(nt?2:3);Xt++){let xt=v.s+Vt-16+Xt*8;if(!Yt(xt))continue;let Pt=K(M,xt,0,.16),ae=nt?Jt:gt;L.box(Pt,-8.3,-3.5,2.95,3.1,-4,4,ae),L.box(Pt,-3.56,-3.44,2.75,3.15,-4,4,nt?A("#1f6fb2"):Q);for(let ge of[-3.6,3.6])L.box(Pt,-7.95,-7.8,0,3,ge-.06,ge+.06,Jn);L.box(Pt,-7.95,-7.85,nt?1.9:0,nt?2.95:2.2,-4,4,nt?Jt:Q),L.box(Pt,-7.6,-7.1,.4,.48,-2.8,2.8,A("#8a5a35"));for(let ge of[-2.4,2.4])L.box(Pt,-7.4,-7.3,0,.4,ge-.05,ge+.05,Jn);w.box(Pt,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Mt.push(...ft(M,xt,-5.9,2.9)),Xt===0&&L.box(Pt,-7.7,-4.6,.3,2.4,4.02,4.12,Jn)}if((Xt=>!!Yt(Xt))(v.s+Vt-22.5)){let Xt=v.s+Vt-22.5,xt=-6;for(let Pt of[-2,2])le(Xt,xt+Pt,-.06,.06,0,3.9,-.06,.06,Jn);le(Xt,xt,-2.3,2.3,2.5,3.95,.02,.08,gt),pe(ua([v.mr||v.en,...v.mr&&v.mr!==v.en?[v.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Xt,xt,3.22,0);{let Pt=M.g.children[M.g.children.length-1].clone(),ae=K(M,Xt+.1,xt,0);Pt.rotation.y+=Math.PI,Pt.position.set(ae.x,3.22,ae.z),M.g.add(Pt)}}if(!nt&&Yt(v.s)){let Xt=K(M,v.s-2,-27,-.1);L.box(Xt,-5,5,0,4.6,-15,15,Q),L.box(Xt,-5.4,9,4.6,4.95,-15.6,15.6,gt);for(let xt=-13;xt<=13;xt+=5.2)L.box(Xt,8,8.3,0,4.6,xt-.15,xt+.15,Q),Zs(w,Xt,5.04,1,1,3,xt-1.6,xt+1.6,B()<.8?1:.35);w.box(Xt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),pe(ua([(v.mr||v.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,v.s-2,-17.9,5.7,Math.PI/2),L.box(Xt,8.8,9,5.05,6.35,-6.6,6.6,gt);for(let xt=0;xt<3;xt++){let Pt=v.s+[-27,24,31][xt];Yt(Pt)&&bc(L,K(M,Pt,-16-xt%2*2,-.04,xt?-.35:.35),B,"bus")}}}else{if(Yt(v.s)){let Vt=K(M,v.s,-30,-.1),he=A($==="truck"?"#d98a3a":"#e9d9b8"),Xt=$==="food";L.box(Vt,-6,6,0,Xt?5.5:3.6,-13,13,he),L.box(Vt,-6.6,Xt?9:10.5,Xt?5.5:3.6,Xt?5.9:3.8,-13.8,13.8,A(Xt?"#c0392b":"#7d7468"));for(let xt=-11;xt<=11;xt+=4.4)L.box(Vt,8.2,8.4,0,Xt?5.5:3.6,xt-.1,xt+.1,Jn),Zs(w,Vt,6.04,1,.6,Xt?3.4:2.5,xt-1.6,xt+1.6,1),Xt||(L.box(Vt,7,9.4,.7,.76,xt-.5,xt+.5,A("#8a5a35")),gr(L,K(M,v.s-xt-1,-21.4,-.05,B()*6),B));for(let xt=-12;xt<=12;xt+=1.2)w.box(Vt,10.4,10.5,Xt?5.2:3.4,Xt?5.32:3.52,xt-.05,xt+.05,xn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],B));Mt.push(...ft(M,v.s-8,-20,3.4),...ft(M,v.s+8,-20,3.4)),pe(ua([v.mr&&v.mr!==v.en?v.mr:v.en,$==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],$==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,v.s,-19.2,Xt?7:4.9,Math.PI/2),L.box(Vt,10.5,10.7,Xt?5.9:3.8,Xt?8:5.9,-4.7,4.7,Jn)}for(let Vt=0;Vt<6;Vt++){let he=v.s-36+Vt*12+B()*4;Yt(he)&&Math.abs(he-v.s)>5&&bc(L,K(M,he,-13.5-B()*2,-.03,(B()<.5?0:Math.PI)+.2),B,xn($==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],B))}}let bt=$==="truck"?3:ct>et?Math.round((ct-et)/(nt?6:7)*(e.saver?.5:1)):0;for(let Vt=0;Vt<bt;Vt++){let he=et+B()*Math.max(0,ct-et);if(Math.abs(he-v.s-Ye*.3)<9&&$==="bus"){gr(L,K(M,he,-6-B()*1.1,.16,B()*6.28),B);continue}gr(L,K(M,he,$==="bus"?-4.6-B()*3:-11-B()*8,$==="bus"?.16:-.04,B()*6.28),B)}}if(pt===os.city||pt.hs>1.5&&Gt.length)for(let v of[1,0])for(let $=_+6;$<E-4;){let et=8+B()*5,ct=$+et/2,ht=ye(ct);if($+=et+(B()<.25?6:.6),ht.ty==="acx"||Tn(ct,60)||Ln(ct)||Wn(ct)&&v||B()<.12)continue;let Yt=1+(B()*(pt===os.city?4:2)|0),nt=3.5+Yt*3.1-3.1,wt=8+B()*3,gt=v?ht.XL-(ht.ty==="city"?13.5:15):ht.XR+(ht.ty==="city"?4.6:8),Q=K(M,ct,gt,oe(ct,gt)),Jt=v?-1:1,bt=A(xn(_0,B)),Vt=(xt,Pt)=>Jt>0?[xt,Pt]:[-Pt,-xt];L.box(Q,...Vt(0,wt),-.5,nt+.4,-et/2,et/2,bt,ut(bt,.8));let he=-Jt,Xt=Jt>0?-.03:.03;for(let xt=-et/2+.4,Pt=0;xt+3<et/2+.2;xt+=3.4,Pt++)Zs(w,Q,Xt,he,.25,2.5,xt,xt+2.9,B()<.8?1:.2),L.box(Q,...Vt(-.9,0),2.75,2.85,xt-.1,xt+3,A(xn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],B))),L.box(Q,...Vt(-.14,0),2.9,3.6,xt,xt+2.9,A(xn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],B)));for(let xt=1;xt<Yt;xt++)for(let Pt=-et/2+1;Pt<et/2-1.4;Pt+=2.6)Zs(w,Q,Xt,he,.9+xt*3.1,2.3+xt*3.1,Pt,Pt+1.3,B()<.6?1:.25);for(let xt=1;xt<Yt;xt++)B()<.6&&L.box(Q,...Vt(-.9,0),xt*3.1+.35,xt*3.1+.45,-et/2+.6,et/2-.6,ut(bt,.85))}}function cn(){let M=a.K,_=M.truck?K_(M,a,mi):j_(M,a),E=tn($_(M,a,mi&&!e.phone)),L=tn(new fr({map:E,alphaTest:.45,roughness:.4,metalness:.05,envMap:it.envMap}));It=L;for(let w of _){let St=w.o,Mt=new oi,Gt=(pt,vt,ne)=>{let qt=new gn(tn(pt),vt);return qt.castShadow=ne>0,qt.receiveShadow=ne>=0,Mt.add(qt),qt};for(let[pt,vt,ne]of[[St.body,it,1],[St.det,it,0],[St.tx,L,1],[St.gls,st,0],[St.glow,At,-1],[St.lamp,at,-1],[St.tail,H,-1],[St.amb,rt,-1]])pt.empty||Gt(pt.geo(),vt,ne);if(St.led){let pt=new qn,vt=[];for(let ne of[0,1,2,0,2,3])vt.push(...St.led[ne]);pt.setAttribute("position",new ln(vt,3)),pt.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),Gt(pt,Ct,-1)}let B={g:Mt,off:w.off,h:w.h,leaf:[]};for(let[pt,vt,ne]of St.doors||[]){let qt=Gt(vt.geo(),it,0);qt.position.set(-M.W-.06,0,pt),qt.userData.k=ne,B.leaf.push(qt)}for(let pt of St.gate||[])dt.push(B.off-pt);D.add(Mt),jn.push(B);for(let pt of St.wh)for(let vt of[1,-1])_a.push({c:B,z:pt.z,x:vt*(pt.x-(pt.dual?.13:0)),r:M.r,w:pt.dual?1.9:1})}Ls=new Hs(tn(q_(mi?30:16).geo()),Zt,_a.length),Ls.frustumCulled=!1,Ls.castShadow=!0,D.add(Ls),Ai.push(Ls)}function Ce(M){let _={i:M,s0:M*Bn,cx:po(M*Bn),g:new oi,own:[],T:[]},E=_.s0,L=E+Bn,w=new Le,St=new Le,Mt=[],Gt=[],B=zh(Ee+M*7919),pt=ie(E+Bn/2),vt=B()<pt[2]?pt[1]:pt[0],ne=yt.filter(v=>v.s+x+60>E&&v.s-x-60<L),qt=v=>(_.own.push(v),v),$t=A("#e2cf9c"),Kt=A("#7d7866"),ce=A("#6b5f52"),le=A("#f3f7fb"),pe=A("#8d8560"),Ve=[];for(let v=0;v<=Yn;v++)Ve.push(E+Bn*v/Yn);let en=Lt.filter(v=>v[1]>E-40&&v[0]<L+40);for(let v of en)for(let $ of[v[0],v[1]])$>E+.1&&$<L-.1&&Ve.push($-.002,$+.002);Ve.sort((v,$)=>v-$);let Tn=Ve.map(v=>{let $=ie(v);return u.map(et=>ft(_,v,et,oe(v,et,$)))});for(let v=0;v<Ve.length-1;v++){if(Ve[v+1]-Ve[v]<.01)continue;let $=(Ve[v]+Ve[v+1])/2,et=Ve[v+1]-Ve[v],ct=Math.min(Yn-1,Math.floor(($-E)/Bn*Yn)),ht=ie($),Yt=re($),nt=Yt>.15&&Y.some(Q=>(Q[2]>20||Q[3]==="f")&&$>Q[0]-Q[5]&&$<Q[1]+Q[5]),wt=Re(ht,"sea"),gt=Re(ht,"lag");for(let Q=0;Q<u.length-1;Q++){let Jt=(u[Q]+u[Q+1])/2,bt=Tn[v][Q],Vt=Tn[v][Q+1],he=Tn[v+1][Q+1],Xt=Tn[v+1][Q],xt=Ke(M*Yn+ct,Q+50)<ht[2]?ht[1]:ht[0],Pt=xt.fld&&Math.abs(Jt)>28&&Ke(Math.floor($/45),Q*3+1)<xt.fld?Ke(Math.floor($/60),Q+9):Ke(M*Yn+ct,Q),ae=(bt[1]+Vt[1]+he[1]+Xt[1])/4,ge=Math.max(Math.abs(bt[1]-Vt[1])/(u[Q+1]-u[Q]),Math.abs(bt[1]-Xt[1])/et),Oe=ut(A(xt.g[Pt*xt.g.length|0]),.93+Ke(M*Yn+ct,Q+7)*.14);(!xt.fld||xt.mt>300)&&(Oe=ni(Oe,A(xt.g[0]),.82)),wt>.5&&Jt>28&&ae<-1.3-h?Oe=ut($t,.95+Ke(ct,Q)*.08):gt>.5&&Jt<-30&&ae<-2-h||Yt>.15&&!nt?Oe=pe:ge>.95?Oe=ni(xt.mt>200||xt.tc?ce:Kt,Oe,.15+Ke(ct+M*Yn,Q)*.35):Jt>-14&&Jt<18&&ae<2&&(Oe=ut(Oe,.9)),xt.sn&&ae>xt.sn*(.8+.4*Ke(M*Yn+ct,Q+3))&&(Oe=ge>1.3?ni(Oe,le,.45):ut(le,.93+Ke(ct,Q)*.07)),w.up(bt,Vt,he,Xt,Oe)}}if(Re(pt,"est")>.05)for(let v=0;v<Yn;v++)for(let[$,et]of[[-340,-120],[-120,-30],[-30,38]]){let ct=E+Bn*v/Yn,ht=ct+Bn/Yn;w.up(ft(_,ct,$,-2.5-h),ft(_,ct,et,-2.5-h),ft(_,ht,et,-2.5-h),ft(_,ht,$,-2.5-h),ut(A($<-200?"#2f93a8":"#3f9cae"),.94+Ke(M*Yn+v,$)*.13))}if(Re(pt,"sea")>.05){for(let v=0;v<Yn;v++)for(let[$,et]of[[38,80],[80,200],[200,420],[420,900]]){let ct=E+Bn*v/Yn,ht=ct+Bn/Yn;w.up(ft(_,ct,$,-2.5-h),ft(_,ct,et,-2.5-h),ft(_,ht,et,-2.5-h),ft(_,ht,$,-2.5-h),ut(A($<50?"#58b3b4":$<120?"#2f93a8":"#1f7596"),.94+Ke(M*Yn+v,$)*.13))}if(B()<.45){let v=K(_,E+B()*Bn,170+B()*260,-2.5-h,B()*6),$=[me(v,0,1.2,-2.5),me(v,0,1.2,3),me(v,0,8,0)],et=A("#f5f0e4");w.box(v,-1.1,1.1,0,1,-4,4,A(xn(["#b8433a","#2f5f8f","#e0a63a"],B))),w.tri($[0],$[1],$[2],et),w.tri($[1],$[0],$[2],et)}}if(Re(pt,"vr")&&(M%7+7)%7===3){let v=K(_,E+40,330,-2.5-h),$=A("#6e6157");for(let ct=0;ct<7;ct++){let ht=me(v,(B()-.5)*70,0,(B()-.5)*60);Xi(w,ht[0],ht[1],ht[2],16+B()*12,6+B()*4,$,B)}Wr.temple(w,{...v,y:v.y+7},B);let et={...me(v,30,0,10)};w.box(v,24,34,0,14,-5,5,A("#9a8f82")),w.box(v,27,31,14,38,-2,2,A("#8e8070"));{let ct=me(v,29,40,0);Xi(w,...ct,2.2,2.6,A("#8e8070"),B)}}if(Re(pt,"lag")>.05&&Re(pt,"est")<.5){for(let v=0;v<Yn;v+=2){let $=E+Bn*v/Yn,et=$+Bn/Yn*2;w.up(ft(_,$,-230,-2.1-h),ft(_,$,-34,-2.1-h),ft(_,et,-34,-2.1-h),ft(_,et,-230,-2.1-h),ut(A("#5d9a96"),.94+Ke(M,v)*.12))}if(B()<.35){let v=K(_,E+B()*Bn,-80-B()*50,-2.1-h,B()*.6),$=A("#8a6a45");w.box(v,-2,2,0,1,-8,8,A("#4a3524")),w.box(v,-1.7,1.7,1,2.6,-5.5,6,$),w.gable(v,-2.1,2.1,2.6,1,-6,6.5,A("#b08d5c"),$)}}for(let v of _t){let $=v[5],et=v[2],ct=v[3],ht=Math.max(v[0]-$,E),Yt=Math.min(v[1]+$,L);if(Yt<=ht)continue;if(ct!=="f")if(et<20)for(let[bt,Vt]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])w.up(ft(_,ht,bt,-et*.8),ft(_,ht,Vt,-et*.8),ft(_,Yt,Vt,-et*.8),ft(_,Yt,bt,-et*.8),ut(A("#3f86a0"),.95+Ke(M,bt)*.1));else{let bt=(v[0]+v[1])/2,Vt=Math.min(16,(v[1]-v[0])*.16);for(let he=0;he<2;he++){let Xt=Math.max(ht,bt-Vt+he*Vt),xt=Math.min(Yt,bt+he*Vt);if(xt>Xt)for(let[Pt,ae]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])w.up(ft(_,Xt,Pt,-et+Math.max(Math.abs(Pt),0)*.11+1.4),ft(_,Xt,ae,-et+Math.abs(ae)*.11+1.4),ft(_,xt,ae,-et+Math.abs(ae)*.11+1.4),ft(_,xt,Pt,-et+Math.abs(Pt)*.11+1.4),ut(A("#6fa9b4"),.95+he*.06))}}if(h||a)continue;let nt=ct==="m"?4:30,wt=Math.max(v[0]-nt,E),gt=Math.min(v[1]+nt,L),Q=A(ct==="a"?"#8f9aa4":"#6f7c8a"),Jt=A("#bdb6a8");if(!(gt<=wt))if(ct==="v"){let bt=(Vt,he,Xt,xt,Pt)=>{Rt(w,_,wt,gt,[he,Xt],[he,xt],Pt),Rt(w,_,wt,gt,[Vt,xt],[Vt,Xt],Pt),Rt(w,_,wt,gt,[he,xt],[Vt,xt],ut(Pt,1.08))};if(bt(-3.6,-3.3,-1.1,.5,Jt),bt(8,8.3,-1.1,.5,Jt),Rt(w,_,wt,gt,[8,-.95],[-3.3,-.95],ut(Jt,.8)),v[2]>50){Rt(w,_,wt,gt,[8.3,-3.4],[8.3,-1.1],Jt),Rt(w,_,wt,gt,[-3.6,-1.1],[-3.6,-3.4],Jt),Rt(w,_,wt,gt,[-3.6,-3.4],[8.3,-3.4],ut(Jt,.7));for(let Vt=Math.ceil((wt-v[0])/40)*40+v[0];Vt<gt;Vt+=40){let he=oe(Vt,2,0);if(he>-6)continue;let Xt=K(_,Vt,2.35,0);for(let xt=0;xt<4;xt++){let Pt=Ot(he-2,-3.4,xt/4),ae=Ot(he-2,-3.4,(xt+1)/4),ge=3.6-xt*.45;w.box(Xt,-ge,ge,Pt,ae,-ge*.55,ge*.55,Jt)}}}else for(let Xt=Math.floor((wt-v[0])/16)*16+v[0];Xt<gt;Xt+=16)for(let xt=0;xt<8;xt++){let Pt=Xt+16*xt/8,ae=Xt+16*(xt+1)/8;if(Pt<wt-.01||Pt>=gt)continue;let ge=rn=>{let On=Je((rn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-On*On))},Oe=Math.min(oe(Pt,0),oe(ae,0))-2,Ze=xt===0||xt===7,nn=Ze?Math.min(Oe,-4):ge(xt/8),_e=Ze?Math.min(Oe,-4):ge((xt+1)/8),Xe=ut(A("#8d7f6d"),.92+Ke(Math.round(Pt),xt)*.14);if(w.quad(ft(_,Pt,8.3,nn),ft(_,ae,8.3,_e),ft(_,ae,8.3,-1.1),ft(_,Pt,8.3,-1.1),Xe),w.quad(ft(_,ae,-3.6,_e),ft(_,Pt,-3.6,nn),ft(_,Pt,-3.6,-1.1),ft(_,ae,-3.6,-1.1),Xe),!Ze)w.quad(ft(_,Pt,-3.6,nn),ft(_,ae,-3.6,_e),ft(_,ae,8.3,_e),ft(_,Pt,8.3,nn),ut(Xe,.75));else{let rn=xt?Pt:ae,On=xt?1:-1,mn=[ft(_,rn,-3.6,Oe),ft(_,rn,8.3,Oe),ft(_,rn,8.3,ge(xt?xt/8:1/8)),ft(_,rn,-3.6,ge(xt?xt/8:1/8))];w.quad(...xt?mn:mn.reverse(),ut(Xe,.8))}}}else{for(let bt of[0,4.7])Rt(w,_,wt,gt,[bt+2,-2.6],[bt+2,-.3],Q),Rt(w,_,wt,gt,[bt-2,-.3],[bt-2,-2.6],Q),Rt(w,_,wt,gt,[bt-2,-2.6],[bt+2,-2.6],Q);for(let bt of[-2.6,7.3])Rt(w,_,wt,gt,[bt+.06,.75],[bt-.06,.75],A("#c7ced6")),Rt(w,_,wt,gt,[bt+.05,.65],[bt+.05,.75],Q),Rt(w,_,wt,gt,[bt-.05,.75],[bt-.05,.65],Q);if(ct==="m")for(let bt of[v[0]+1,(v[0]+v[1])/2,v[1]-1])bt>=E&&bt<L&&w.box(K(_,bt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,A("#b9b2a4"));else if(ct==="r"||ct==="o")for(let bt=Math.ceil(wt/30)*30;bt<gt;bt+=30)w.box(K(_,bt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,A("#b9b2a4"));else{let bt=(v[0]+v[1])/2,Vt=(v[1]-v[0])*.36,he=Xt=>-4-(et-26)*Math.pow(Math.min(1,Math.abs(Xt-bt)/Vt),2);for(let Xt=Math.max(E,Math.ceil((bt-Vt)/10)*10);Xt<Math.min(L,bt+Vt);Xt+=10)for(let xt of[-3,7.7]){let Pt=Math.min(Xt+10,bt+Vt),ae=ft(_,Xt,xt,he(Xt)),ge=ft(_,Pt,xt,he(Pt)),Oe=1.6,Ze=rn=>[rn[0],rn[1]+Oe,rn[2]],nn=rn=>[rn[0],rn[1]-Oe,rn[2]],_e=.9,Xe=(rn,On)=>[rn[0]+On,rn[1],rn[2]];w.quad(Xe(nn(ae),_e),Xe(nn(ge),_e),Xe(Ze(ge),_e),Xe(Ze(ae),_e),Q),w.quad(Xe(nn(ge),-_e),Xe(nn(ae),-_e),Xe(Ze(ae),-_e),Xe(Ze(ge),-_e),Q),w.up(Xe(Ze(ae),-_e),Xe(Ze(ae),_e),Xe(Ze(ge),_e),Xe(Ze(ge),-_e),ut(Q,1.1)),w.quad(Xe(nn(ae),-_e),Xe(nn(ge),-_e),Xe(nn(ge),_e),Xe(nn(ae),_e),ut(Q,.7))}for(let Xt=Math.ceil(wt/30)*30;Xt<gt;Xt+=30){let xt=Math.abs(Xt-bt)<Vt,Pt=xt?he(Xt):oe(Xt,2,0)-2;if(Pt<-3.5)for(let ae of[-3,7.7])w.box(K(_,Xt,ae,0),-.7,.7,Pt,-2.6,-.7,.7,Q);xt&&Pt<-6&&w.box(K(_,Xt,2.35,0),-5.3,5.3,Pt-.5,Pt+.5,-.5,.5,Q)}}if(ct==="r"&&v[1]-v[0]>=160){let bt=v[0]-5,Vt=v[1]+5,he=Math.max(bt,E),Xt=Math.min(Vt,L),xt=Ps?9.4:8.6;if(Xt>he)for(let Pt of[-2.9,7.6])Rt(w,_,he,Xt,[Pt+.2,xt],[Pt-.2,xt],Q),Rt(w,_,he,Xt,[Pt+.2,xt-.45],[Pt+.2,xt],Q),Rt(w,_,he,Xt,[Pt-.2,xt],[Pt-.2,xt-.45],Q),Rt(w,_,he,Xt,[Pt-.2,xt-.45],[Pt+.2,xt-.45],Q);for(let Pt=bt,ae=0;Pt<=Vt+.1;Pt+=10,ae++)if(!(Pt<E||Pt>=L)){for(let ge of[-2.9,7.6])if(w.box(K(_,Pt,ge,0),-.14,.14,-.6,xt,-.16,.16,Q),Pt+10<=Vt+.1)for(let Oe of[1,-1]){let Ze=ae%2?[-.3,xt-.2]:[xt-.2,-.3],nn=ft(_,Pt,ge,Ze[0]),_e=ft(_,Pt+10,ge,Ze[1]),Xe=.17,rn=[[nn[0],nn[1]-Xe,nn[2]],[_e[0],_e[1]-Xe,_e[2]],[_e[0],_e[1]+Xe,_e[2]],[nn[0],nn[1]+Xe,nn[2]]];w.quad(...Oe>0?rn:rn.reverse(),Q)}w.box(K(_,Pt,2.35,0),-5.2,5.2,xt-.5,xt-.1,-.12,.12,Q)}}else if(ct==="m")for(let bt=Math.ceil(wt/5)*5;bt<gt;bt+=5)for(let Vt of[-2.6,7.3])w.box(K(_,bt,Vt,0),-.05,.05,-.4,.75,-.05,.05,Q)}}for(let v of a?[]:en){let $=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Yt=1;Yt<10;Yt++){let nt=Math.PI*(1-Yt/10);$.push([2.35+5.85*Math.cos(nt),3.8+5*Math.sin(nt)])}$.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let et=Math.max(v[0],E),ct=Math.min(v[1],L),ht=new Le;if(ct>et){let Yt=Math.max(1,Math.ceil((ct-et)/6));for(let nt=0;nt<Yt;nt++){let wt=Ot(et,ct,nt/Yt),gt=Ot(et,ct,(nt+1)/Yt),Q=(wt+gt)/2,Jt=Math.abs((Q%24+24)%24-12)/12,bt=Math.min(Q-v[0],v[1]-Q),Vt=Math.max(0,1-bt/40);for(let he=0;he<$.length-1;he++){let Xt=$[he],xt=$[he+1],Pt=1-Math.abs((Xt[1]+xt[1])/2-4.4)/6,ae=.16+.5*(1-Jt)*Math.max(.25,Pt)+Vt*.3;ht.quad(ft(_,wt,...Xt),ft(_,wt,...xt),ft(_,gt,...xt),ft(_,gt,...Xt),ut(ni([.62,.55,.44],[.75,.8,.85],Vt),ae*(.94+.1*Ke(Math.round(Q),he))))}ht.up(ft(_,wt,-3.5,-.9),ft(_,wt,8.2,-.9),ft(_,gt,8.2,-.9),ft(_,gt,-3.5,-.9),ut([.4,.36,.3],.3+.4*(1-Jt)+Vt*.4))}for(let[nt,wt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(nt<0?1:-1)>0?Rt(ht,_,et,ct,[nt,wt+.1],[nt,wt],[.05,.05,.06]):Rt(ht,_,et,ct,[nt,wt],[nt,wt+.1],[.05,.05,.06]);for(let nt=Math.ceil(et/24)*24;nt<ct;nt+=24)for(let[wt,gt]of[[-3.4,.14],[7.96,.14]])ht.box(K(_,nt,wt,0),0,gt,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new gn(qt(ht.geo()),kt))}for(let[Yt,nt]of[[v[0],-1],[v[1],1]]){if(Yt<E||Yt>=L)continue;let wt=Xt=>ut(A("#a2988a"),.9+Ke(Xt,3)*.2),gt=Yt+nt*.35,Q=(Xt,xt,Pt=gt)=>ft(_,Pt,Xt,xt),Jt=(Xt,xt)=>w.quad(...nt<0?Xt:[...Xt].reverse(),xt),bt=12.2;for(let Xt=0;Xt<$.length-1;Xt++){let xt=$[Xt],Pt=$[Xt+1];Math.abs(xt[0]-Pt[0])>.01&&Jt([Q(...xt),Q(...Pt),Q(Pt[0],bt),Q(xt[0],bt)].map((Ze,nn)=>Ze),wt(Xt));let ae=Ze=>{let nn=Ze[0]-2.35,_e=Math.max(0,Ze[1]-3.8),Xe=Math.hypot(nn,_e)||1;return[Ze[0]+nn/Xe*.9,Ze[1]+_e/Xe*.9]},ge=Yt+nt*.6;Jt([Q(...xt,ge),Q(...Pt,ge),Q(...ae(Pt),ge),Q(...ae(xt),ge)],ut(A("#c9c0b0"),Xt%2?1:.9));let Oe=[Q(...xt,Yt),Q(...Pt,Yt),Q(...Pt,ge),Q(...xt,ge)];w.quad(...nt<0?Oe:Oe.reverse(),ut(A("#8d8474"),.8))}if(h)for(let Xt=0;Xt<7;Xt++)for(let xt=0;xt<6;xt++){let Pt=Ot(-14.5,18.5,xt/6),ae=Ot(-14.5,18.5,(xt+1)/6),ge=Ot(-2-h,-1.2,Xt/7),Oe=Ot(-2-h,-1.2,(Xt+1)/7);Jt([Q(Pt,ge),Q(ae,ge),Q(ae,Oe),Q(Pt,Oe)],wt(xt*5+Xt*3))}for(let[Xt,xt]of[[-14.5,-3.5],[8.2,18.5]])for(let Pt=-1.2;Pt<bt;Pt+=1.675)for(let ae=0;ae<4;ae++)Jt([Q(Ot(Xt,xt,ae/4),Pt),Q(Ot(Xt,xt,(ae+1)/4),Pt),Q(Ot(Xt,xt,(ae+1)/4),Pt+1.675),Q(Ot(Xt,xt,ae/4),Pt+1.675)],wt(ae*7+Math.round(Pt*9)));let Vt=K(_,Yt,2.35,0),he=nt<0?[-.4,.9]:[-.9,.4];if(w.box(Vt,-17.2,16.6,bt,bt+.8,...nt<0?[-.6,.9]:[-.9,.6],A("#bdb4a4")),w.box(Vt,-14,14,bt+.8,bt+2.6,...nt<0?[-.1,.9]:[-.9,.1],A("#9a9082")),Jt([Q(-14.5,bt+.7),Q(18.5,bt+.7),Q(18.5,18),Q(-14.5,18)].map((Xt,xt)=>Xt),ce),v[2]){let Xt=qt(d0(v[2],v[3]>=1?v[3].toFixed(1)+" km":Math.round(v[3]*1e3/10)*10+" m")),xt=qt(new ss({map:Xt,emissive:"#ffffff",emissiveMap:Xt,emissiveIntensity:0})),Pt=qt(new ns(9,1.5)),ae=new gn(Pt,xt),ge=ft(_,Yt+nt*.72,2.35,10.95);mt.push(xt),ae.position.set(...ge),ae.rotation.y=-Math.atan2(Vt.rz,Vt.rx)+(nt<0?0:Math.PI),_.g.add(ae)}}}for(let v of Z){if(v<E||v>=L)continue;let $=A("#4b4b50"),et=nt=>oe(v,nt)+.08,ct=[-260,-170,-100,-60,-30,-14,-6.4];for(let nt=0;nt<ct.length-1;nt++)w.up(ft(_,v-3.2,ct[nt],et(ct[nt])),ft(_,v-3.2,ct[nt+1],et(ct[nt+1])),ft(_,v+3.2,ct[nt+1],et(ct[nt+1])),ft(_,v+3.2,ct[nt],et(ct[nt])),$);let ht=[11.2,18,30,60,100,170,260];for(let nt=0;nt<(Re(ie(v),"sea")>.3?1:ht.length-1);nt++)w.up(ft(_,v-3.2,ht[nt],et(ht[nt])),ft(_,v-3.2,ht[nt+1],et(ht[nt+1])),ft(_,v+3.2,ht[nt+1],et(ht[nt+1])),ft(_,v+3.2,ht[nt],et(ht[nt])),$);for(let[nt,wt,gt,Q]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])w.up(ft(_,v-3.2,nt,gt),ft(_,v-3.2,wt,Q),ft(_,v+3.2,wt,Q),ft(_,v+3.2,nt,gt),A("#5a5752"));for(let[nt,wt]of[[-5.2,1],[10,-1]]){let gt=K(_,v,nt,-.8);w.box(gt,-.25,.25,0,1.2,wt*4-.25,wt*4+.25,A("#d8d4c8"));for(let Q=0;Q<8;Q++)w.box(gt,-.05,.05,1,1.12,wt*4-(wt>0?(Q+1)*1.02:-Q*1.02),wt*4-(wt>0?Q*1.02:-(Q+1)*1.02),A(Q%2?"#f4f2ec":"#c62828"));w.box(gt,-.06,.06,0,3,wt*-4.6-.06,wt*-4.6+.06,te);for(let Q of[-.3,.3])w.box(gt,-.16,.16,2.5,2.8,wt*-4.6+Q-.14,wt*-4.6+Q+.14,A("#e8382c"))}let Yt=K(_,v+9,-11,-.9);w.box(Yt,-1.8,1.8,0,2.9,-1.8,1.8,A("#e8dfc8")),w.gable(Yt,-2.2,2.2,2.9,1.1,-2.2,2.2,A("#9a4a2a"),A("#e8dfc8")),Zs(St,Yt,1.84,1,1.1,2.1,-1.2,-.1,1),gr(w,K(_,v+5.5,-7.6,-.85),B);for(let[nt,wt]of Re(ie(v),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let gt=nt;for(let Q=0,Jt=2+B()*3|0;Q<Jt;Q++){let bt=gt+wt*2.4,Vt=K(_,v+(wt<0?1.5:-1.5),bt,et(bt),wt<0?0:Math.PI);u0(w,Vt,B),gt+=wt*7}for(let Q=0;Q<3;Q++)gr(w,K(_,v+(B()-.5)*5,nt+wt*(B()*1.2-.8),et(nt)-.05,B()*6),B)}}if(!h&&!a){let v=[],$=[],et=[],ht=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let wt of[0,4.7])for(let gt=0;gt<8;gt++){let Q=E+Bn*gt/8,Jt=Q+Bn/8;for(let bt=0;bt<3;bt++){let Vt=ht[bt],he=ht[bt+1];for(let[Xt,xt]of[[Q,Vt],[Q,he],[Jt,he],[Q,Vt],[Jt,he],[Jt,Vt]])v.push(...ft(_,Xt,wt+xt[0],xt[1])),$.push(bt===0?-.5:bt===2?.5:0,bt===1?1:.86,0),et.push(xt[2],(Xt-E)/2.4)}}let Yt=qt(new qn);Yt.setAttribute("position",new ln(v,3)),Yt.setAttribute("normal",new ln($,3)),Yt.setAttribute("uv",new ln(et,2));let nt=new gn(Yt,F);nt.receiveShadow=!0,_.g.add(nt)}let Ln=A("#9aa0a6"),Wn=A("#6e5a4a"),Un=A("#8d959e"),hi=A("#7a3b2c");for(let v of a?[]:[-.84,.84,3.86,5.54])Rt(w,_,E,L,[v+.04,0],[v-.04,0],Ln),Rt(w,_,E,L,[v+.04,-.17],[v+.04,0],Wn),Rt(w,_,E,L,[v-.04,0],[v-.04,-.17],Wn);for(let v of a?[]:[E+30,E+90]){if(jt(v,3)||h&&yt.some(et=>Math.abs(et.s-v)<x+4))continue;let $=yt.some(et=>Math.abs(et.s-v)<x+8);for(let[et,ct]of[[$?-9.3:-3.3,0],[$?13.6:8,4.7]]){let ht=K(_,v,et,0),Yt=Math.sign(ct-et),nt=Math.abs(ct-et),wt=(gt,Q)=>w.box(ht,Yt>0?.1:-nt-.2,Yt>0?nt+.2:-.1,gt,gt+Q,-.04,.04,Un);w.box(ht,-.13,.13,-1.4,vr+.8,-.13,.13,Un),wt(vr-.05,.08),wt(yr+.32,.06),w.box(ht,Yt>0?.2:-.65,Yt>0?.65:-.2,vr-.16,vr+.14,-.09,.09,hi)}}for(let v of a?[]:[0,4.7])for(let $ of[E+30,E+90])for(let et=0;et<6;et++){let ct=et/6,ht=(et+1)/6,Yt=$+60*ct,nt=$+60*ht,wt=Q=>vr-4*Q*(1-Q)*1.05,gt=(ct+ht)/2;Mt.push(...ft(_,Yt,v,wt(ct)),...ft(_,nt,v,wt(ht)),...ft(_,Yt,v,yr),...ft(_,nt,v,yr),...ft(_,(Yt+nt)/2,v,wt(gt)),...ft(_,(Yt+nt)/2,v,yr))}if(h){let v=A("#cfcabf"),$=ut(v,.72),et=-.9-h,ct=A("#45454b"),ht=nt=>re(nt)>.02;Rt(w,_,E,L,[7.9,-.28],[-3.2,-.28],ut(v,.8));for(let[nt,wt,gt,Q]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Rt(w,_,E,L,[wt,gt],[wt,Q],v),Rt(w,_,E,L,[nt,Q],[nt,gt],v),Rt(w,_,E,L,[wt,Q],[nt,Q],ut(v,1.07));Rt(w,_,E,L,[8.2,-1.45],[8.2,-1.1],v),Rt(w,_,E,L,[-3.5,-1.1],[-3.5,-1.45],v),Rt(w,_,E,L,[5,-3.1],[8.2,-1.45],$),Rt(w,_,E,L,[-3.5,-1.45],[-.3,-3.1],$),Rt(w,_,E,L,[-.3,-3.1],[5,-3.1],ut($,.85));for(let nt of[-.84,.84,3.86,5.54])for(let wt=E;wt<L;wt+=3)w.box(K(_,wt+1.5,nt,0),-.3,.3,-.3,-.16,-1.05,1.05,ut(v,.7));for(let nt=Math.ceil(E/30)*30;nt<L;nt+=30){let wt=K(_,nt,2.35,0),gt=ht(nt)?oe(nt,2.35)-2:et-.4;for(let Q=0;Q<2;Q++){let Jt=Q?.85:1.25,bt=Q?1.45:1.1;w.box(wt,-bt,bt,gt,-4.5,-Jt,Jt,v)}for(let Q=0;Q<3;Q++){let Jt=1.7+Q*.85;w.box(wt,-Jt,Jt,-4.5+Q*.48,-4.02+Q*.48,-1.25,1.25,ut(v,.97+Q*.03))}w.box(wt,-1.15,1.15,et,et+1.1,-1.35,1.35,A("#e5c33c"))}let Yt=(nt,wt,gt,Q)=>Rt(w,_,E,L,[wt,et+gt],[nt,et+gt],Q,15);if(l)!jt(E+Bn/2,40)&&re(E+Bn/2)<.02&&re(E)<.02&&re(L)<.02&&Yt(-9.2,-5.4,.1,A("#a3967c"));else{for(let[nt,wt]of[[-9.6,.6],[4.1,14.3]])Yt(nt,wt,.1,ct);Yt(.6,4.1,.3,A("#8f9a6a"));for(let nt of[.6,4.1])Rt(w,_,E,L,nt<2?[nt,et+.3]:[nt,et+.1],nt<2?[nt,et+.1]:[nt,et+.3],A("#d9d4c6"),15);for(let[nt,wt]of[[-12.6,-9.6],[14.3,17.3]]){Yt(nt,wt,.26,A("#b9b1a1"));let gt=nt<0?wt:nt;Rt(w,_,E,L,nt<0?[gt,et+.1]:[gt,et+.26],nt<0?[gt,et+.26]:[gt,et+.1],A("#d9d4c6"),15)}for(let nt=Math.ceil(E/8)*8;nt<L;nt+=8)for(let wt of[-6.2,-2.8,7.5,10.9])w.up(ft(_,nt,wt-.08,et+.13),ft(_,nt,wt+.08,et+.13),ft(_,nt+3,wt+.08,et+.13),ft(_,nt+3,wt-.08,et+.13),A("#ece8da"));for(let[nt,wt]of[[-11.2,1],[15.9,-1]])for(let gt=Math.ceil(E/40)*40;gt<L;gt+=40){let Q=K(_,gt+10,nt,et+.2);w.box(Q,-.08,.08,0,7,-.08,.08,A("#7d858e")),w.box(Q,wt>0?0:-2.4,wt>0?2.4:0,6.9,7.02,-.05,.05,A("#7d858e")),St.box(Q,wt>0?1.5:-2.5,wt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Gt.push(...ft(_,gt+10,nt+wt*2,et+7))}for(let nt=0;nt<(e.saver?2:6);nt++){let wt=B()<.5?-10.2-B()*2:14.8+B()*2;gr(w,K(_,E+B()*Bn,wt,et+.26,B()*6.28),B)}}for(let nt of ne){let wt=nt.s-x,gt=nt.s+x,Q=Math.max(wt,E),Jt=Math.min(gt,L),bt=A("#d3cfc6"),Vt=A("#aab0b7"),he=A(l?l.line:(p&&p.c||["#2A7AD0"])[0]),Xt=A("#e9ecef"),xt=A("#c9d0d6"),Pt=A("#8a929b");if(Jt>Q){for(let[ge,Oe,Ze]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Rt(w,_,Q,Jt,[Oe,.82],[ge,.82],bt),Rt(w,_,Q,Jt,[Oe,-1.2],[Oe,.82],Vt),Rt(w,_,Q,Jt,[ge,.82],[ge,-1.2],Vt);let nn=Ze?Oe-.75:ge+.6;Rt(w,_,Q,Jt,[nn+.18,.835],[nn,.835],A("#f2c230"));let _e=Ze?ge:Oe,Xe=Ze?-1:1,rn=(mn,fs,us)=>{Rt(w,_,Q,Jt,[_e+.07,mn],[_e+.07,fs],us),Rt(w,_,Q,Jt,[_e-.07,fs],[_e-.07,mn],us)};rn(.82,1.9,Xt),rn(1.9,2.1,he),rn(4.5,4.75,he),Rt(St,_,Q,Jt,[_e+.03,2.1],[_e+.03,4.5],[.5,.62,.7]),Rt(St,_,Q,Jt,[_e-.03,4.5],[_e-.03,2.1],[.5,.62,.7]);let On=[];for(let mn=0;mn<=7;mn++){let fs=mn/7;On.push([Ze?Ot(_e-1.1,.2,fs):Ot(4.5,_e+1.1,fs),Ze?4.55+4.3*Math.sin(fs*1.45):4.55+4.3*Math.sin((1-fs)*1.45)])}for(let mn=0;mn<7;mn++)Rt(w,_,Q,Jt,On[mn+1],On[mn],ut(Xt,.94+mn%2*.04)),Rt(w,_,Q,Jt,[On[mn][0],On[mn][1]-.14],[On[mn+1][0],On[mn+1][1]-.14],ut(xt,.9));for(let mn=Math.ceil(Q/12)*12;mn<Jt;mn+=12){let fs=K(_,mn,_e,0);w.box(fs,-.14,.14,-1.2,4.8,-.14,.14,Pt);for(let to=0;to<7;to++){let eo=On[to],Ca=On[to+1],Ui=ft(_,mn,eo[0],eo[1]-.4),Fi=ft(_,mn,Ca[0],Ca[1]-.4),Rr=.07;w.quad([Ui[0],Ui[1],Ui[2]+Rr],[Fi[0],Fi[1],Fi[2]+Rr],[Fi[0],Fi[1]+.3,Fi[2]+Rr],[Ui[0],Ui[1]+.3,Ui[2]+Rr],Pt),w.quad([Fi[0],Fi[1],Fi[2]-Rr],[Ui[0],Ui[1],Ui[2]-Rr],[Ui[0],Ui[1]+.3,Ui[2]-Rr],[Fi[0],Fi[1]+.3,Fi[2]-Rr],Pt)}let us=Ze?_e+3:_e-3;St.box(K(_,mn+4,us,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Gt.push(...ft(_,mn+4,us,5.5)),Math.round(mn/12)%3===1&&w.box(K(_,mn+6,Ze?_e+1.1:_e-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,he)}}Rt(w,_,Q,Jt,[13.9,-5.6],[13.9,-1.2],bt),Rt(w,_,Q,Jt,[-9.2,-1.2],[-9.2,-5.6],bt),Rt(w,_,Q,Jt,[-9.2,-5.6],[13.9,-5.6],ut(bt,.6)),Rt(w,_,Q,Jt,[13.97,-1.6],[13.97,-1.2],he),Rt(w,_,Q,Jt,[-9.27,-1.2],[-9.27,-1.6],he);for(let[ge,Oe]of[[-9.2,-1],[13.9,1]]){for(let Ze=Math.ceil(Q/5)*5;Ze<Jt-4;Ze+=5){let nn=ft(_,Ze+.4,ge+Oe*.04,-4.7),_e=ft(_,Ze+4.4,ge+Oe*.04,-4.7),Xe=[nn,_e,[_e[0],-2.1,_e[2]],[nn[0],-2.1,nn[2]]];St.quad(...Oe>0?Xe:Xe.reverse(),[.86,.8,.62])}for(let Ze=Math.ceil(Q/24)*24;Ze<Jt;Ze+=24)w.box(K(_,Ze,ge-Oe*1.1,0),-.55,.55,et,-5.6,-.55,.55,v)}let ae=Math.round((Jt-Q)/5*(e.saver?.5:1));for(let ge=0;ge<ae;ge++){let Oe=Q+B()*(Jt-Q),Ze=B()<.65?-7-B()*1.8:8.2+B()*5;gr(w,K(_,Oe,Ze,.82,B()*6.28),B)}}for(let[ae,ge]of[[wt,-1],[gt,1]])if(ae>=E&&ae<L){let Oe=K(_,ae,2.35,0);for(let[Ze,nn]of[[-11.55,-4.2],[4.2,11.55]])w.box(Oe,Ze,nn,-5.6,.82,-.12,.12,bt);w.box(Oe,-11.55,11.55,-5.6,-3.1,-.12,.12,bt)}for(let[ae,ge]of[[-9.2,-1],[13.9,1]])for(let Oe=0;Oe<12;Oe++){let Ze=nt.s-10-Oe*1.5;if(Ze<E||Ze>=L)continue;let nn=Ot(-4.6,et,Oe/12),_e=K(_,Ze,ae+ge*1.5,0);w.box(_e,-1.3,1.3,nn-.7,nn,-.8,.8,Vt);for(let Xe of[-1.3,1.3])w.box(_e,Xe-.05,Xe+.05,nn,nn+1.1,-.8,.8,he);Oe%3===0&&w.box(_e,-1.5,1.5,nn+2.6,nn+2.75,-2.4,2.4,Xt)}}}a&&He(_,E,L,w,St,Mt,Gt,ne,B,vt,pt,qt,en);for(let v of a?[]:ne){if(!h){let et=Math.max(v.s-x,E),ct=Math.min(v.s+x,L);if(ct>et){let ht=A("#c9c2b4"),Yt=A("#9d968a"),nt=A("#5b7f9d"),wt=A("#dfe6ea");for(let[Q,Jt,bt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){Rt(w,_,et,ct,[Jt,.82],[Q,.82],ht),Rt(w,_,et,ct,[Jt,-1],[Jt,.82],Yt),Rt(w,_,et,ct,[Q,.82],[Q,-1],Yt);{let ae=bt?Jt-.75:Q+.6;Rt(w,_,et,ct,[ae+.16,.835],[ae,.835],A("#f2c230"))}let Vt=bt?Q-.4:Q+.75,he=bt?Jt-.75:Jt+.4,Xt=(Vt+he)/2,xt=Math.max(et,v.s-95),Pt=Math.min(ct,v.s+95);Pt>xt&&(Rt(w,_,xt,Pt,[he,4.75],[Xt,5.25],nt),Rt(w,_,xt,Pt,[Xt,5.25],[Vt,4.75],nt),Rt(w,_,xt,Pt,[Xt,5.13],[he,4.63],wt),Rt(w,_,xt,Pt,[Vt,4.63],[Xt,5.13],wt),Rt(w,_,xt,Pt,[he+.01,4.5],[he+.01,4.78],wt),Rt(w,_,xt,Pt,[Vt-.01,4.78],[Vt-.01,4.5],wt));for(let ae=Math.ceil(et/15)*15;ae<ct;ae+=15)if(Math.abs(ae-v.s)<96){let ge=K(_,ae,Xt,.82);w.box(ge,-.14,.14,0,4.3,-.14,.14,wt),w.box(ge,-2.6,2.6,3.75,3.87,-.06,.06,wt),St.box(ge,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Gt.push(...ft(_,ae,Xt-1.3,4.3)),Math.round(ae/15)%2&&w.box(K(_,ae+6,Xt,.82),-.35,.35,.05,.5,-1.2,1.2,A("#3f6f8f"))}else if(!bt||ae<v.s||ae>v.s+120){let ge=K(_,ae,(Q+Jt)/2,.82);w.box(ge,-.07,.07,0,4.6,-.07,.07,Un),St.box(ge,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Gt.push(...ft(_,ae,(Q+Jt)/2,5.2))}}let gt=Math.round((ct-et)/5*(e.saver?.5:1));for(let Q=0;Q<gt;Q++){let Jt=et+B()*(ct-et),bt=B()<.72?-3.1-B()*5:7.9+B()*5;(bt>0||Jt<v.s+84)&&gr(w,K(_,Jt,bt<0?Math.min(bt,-7.2):bt,.82,B()*6.28),B)}}if(v.s>=E&&v.s<L){let ht=vt===os.city,Yt=K(_,v.s-18,-17.5,-.9),nt=A(ht?"#e9d9b8":"#f0e4c8"),wt=ht?11:6,gt=ht?34:20;w.box(Yt,-5.5,5.5,0,wt,-gt,gt,nt),w.gable(Yt,-6.4,6.4,wt,3,-gt-1,gt+1,A("#a6492f"),nt),w.box(Yt,5.5,6.6,wt*.45,wt*.45+.3,-gt,gt,A("#5b7f9d"));for(let Q=-gt+2;Q<gt-2;Q+=4)for(let Jt=1.2;Jt<wt-1.5;Jt+=3.6)Zs(St,Yt,5.54,1,Jt,Jt+1.9,Q,Q+1.7,B()<.8?1:.3)}}let $=(h?[[v.s-34,-8.7,1],[v.s-34,13.4,-1],[v.s+20,-8.7,1],[v.s+20,13.4,-1]]:[[v.s-88,-8.9,1],[v.s-88,13.4,-1],[v.s-20,13.4,-1],[v.s+46,-8.9,1],[v.s+46,13.4,-1],[v.s-122,-5.8,0],[v.s+126,-5.8,0]]).filter(et=>et[0]>=E&&et[0]<L);if($.length){let et=qt(z_(v.en,v.mr)),ct=qt(new ss({map:et,emissive:"#ffffff",emissiveMap:et,emissiveIntensity:0})),ht=qt(new ns(4.6,1.44));mt.push(ct);for(let[Yt,nt,wt]of $){let gt=K(_,Yt,nt,.82);for(let Q of[0,Math.PI]){let Jt=new gn(ht,ct);Jt.rotation.y=wt*Math.PI/2-Math.atan2(gt.rz,gt.rx)+Q,Jt.position.set(gt.x+Math.sin(Jt.rotation.y)*.02,2.95,gt.z+Math.cos(Jt.rotation.y)*.02),_.g.add(Jt)}for(let Q of[-2.1,2.1])wt?w.box(gt,-.06,.06,0,2.8,Q-.06,Q+.06,Un):w.box(gt,Q-.06,Q+.06,0,2.8,-.16,-.05,Un)}}}let Rn=Re(pt,"sea")>.1,Us=(v,$,et)=>{if(re(v)>.02&&!(Math.abs($)>40&&Y.some(ct=>ct[3]==="f"||ct[2]>20&&Math.abs(v-(ct[0]+ct[1])/2)>26))||R.some(ct=>Math.abs(ct-v)<9+et)||vt.lag&&$<-32&&$>-190)return!1;if(a){let ct=ye(v);return $>-43-et&&$<ct.XR+16+et&&ne.some(ht=>Math.abs(ht.s-v)<x+25)?!1:$<-16-et-(ct.ty==="city"&&et>3?16:0)||$>ct.XR+3+et+(ct.ty==="city"&&et>3?14:0)}return $>-34-et&&$<20+et&&ne.some(ct=>Math.abs(ct.s-v)<x+25)?!1:$<-33-et||$>14.5+et},Jn=(v,$)=>{for(let et=0;et<6;et++){let ct=E+B()*Bn,ht=B(),Yt=a?B()<.5?-(16.1+v+ht*ht*$):ye(ct).XR+3.1+v+ht*ht*(Rn?16:$):B()<.5?-(33.1+v+ht*ht*$):14.6+v+ht*ht*(Rn?16:$);if(Us(ct,Yt,v))return[ct,Yt]}return null},To=Math.round(Re(pt,"tr")*g*(ne.length?.7:1));for(let v=0;v<To;v++){let $=Jn(1.5,vt.tr>100?330:260);if($){let et=oe(...$);if(vt.sn&&et>vt.sn*.8)continue;f0(w,...ft(_,$[0],$[1],et-.15),vt,B()<vt.palm,B,Math.abs($[1])>90)}}for(let v=0;v<26*g;v++){let $=Jn(0,50);$&&L_(w,...ft(_,$[0],$[1],oe(...$)-.1),vt,B)}for(let v=0;v<70*g;v++){let $=E+B()*Bn,et=a?B()<.6?ye($).XL-1.6-(ye($).ty==="city"?3:0)-B()*14:ye($).XR+1.6+(ye($).ty==="city"?3:0)+B()*6:B()<.75?-6.6-B()*24:11.4+B()*5;if(re($)>.02||jt($,1)||R.some(gt=>Math.abs(gt-$)<5)||ne.some(gt=>Math.abs(gt.s-$)<x+25))continue;let[ct,ht,Yt]=ft(_,$,et,oe($,et)-.05),nt=ut(A(xn(vt.lf,B)),1+B()*.5),wt=.3+B()*.5;for(let gt=0;gt<3;gt++){let Q=B()*6.28,Jt=Math.cos(Q)*.35,bt=Math.sin(Q)*.35,Vt=[ct+Jt*1.4,ht+wt,Yt+bt*1.4];w.tri([ct-bt*.4,ht,Yt+Jt*.4],[ct+bt*.4,ht,Yt-Jt*.4],Vt,nt,[0,1,0]),w.tri([ct+bt*.4,ht,Yt-Jt*.4],[ct-bt*.4,ht,Yt+Jt*.4],Vt,nt,[0,1,0])}}for(let v=0,$=vt.hs*(.5+B());v<$;v++){let et=Jn(6,120);et&&U_(w,St,K(_,et[0],et[1],oe(...et),(B()-.5)*.9+(B()<.5?0:1.57)),B)}let $n={mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[75,120,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1]},bi={seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[v,$,et]of vt.ex||[])for(let ct=0,ht=$>4&&$n[v]?$*Math.max(.5,g):$,Yt=ht*(.4+1.2*B())+B()|0;ct<Yt;ct++){let nt=$n[v],wt=v==="turbine",gt=bi[v];if(gt){if(v==="ghats"&&a)continue;let bt=E+B()*Bn,Vt=(v==="trawler"&&vt.est&&B()<.5?-1:1)*gt[0]+(gt[1]?B()*gt[1]*(v==="trawler"&&vt.est?.5:1):0);if(re(bt)>.02||jt(bt,40)||v==="ghats"&&ne.some(he=>Math.abs(he.s-bt)<x+30))continue;Wr[v](w,K(_,bt,Vt,v==="ghats"?.2:-2.5-h,v==="ghats"?0:B()*6),B,et);continue}if(nt){let bt=null;if(B_.has(v)&&vt.lag){for(let Xt=0;Xt<6&&!bt;Xt++){let xt=E+B()*Bn,Pt=-(v==="mangrove"?31+B()*9:v==="salt"?178+B()*40:46+B()*26);re(xt)<.02&&!jt(xt,5)&&!ne.some(ae=>Math.abs(ae.s-xt)<x+25)&&!(a&&Pt>-45)&&(bt=[xt,Pt])}if(!bt&&v!=="mangrove")continue}if(bt||(bt=Jn(nt[0],nt[1])),!bt)continue;let Vt=oe(...bt);if(!nt[2]&&Math.abs(Vt-oe(bt[0],bt[1]+4))>1.8)continue;let he=v==="cane"||v==="vine"||v==="cotton"||v==="onionrow"||v==="laterite"||v==="paddy";Wr[v](w,K(_,bt[0],bt[1],v==="flamingo"&&vt.lag?-1.8-h:Vt,he?(B()-.5)*.12:v==="cave"?bt[1]>0?Math.PI:0:v==="fort"?B()*.6:(B()-.5)*.3+(B()<.5?0:1.57)),B,et);continue}let Q=Jn(v==="rock"||v==="cow"||v==="camel"?1:v==="gopuram"||v==="dome"?14:wt?120:9,wt?240:v==="cow"?28:v==="rock"?70:60);if(!Q)continue;let Jt=oe(...Q);Math.abs(Jt-oe(Q[0],Q[1]+3))>2.4&&v!=="rock"||Wr[v](w,K(_,Q[0],Q[1],Jt,wt?(B()-.5)*.5:v==="cow"||v==="camel"||v==="rock"?B()*6.28:B()<.5?0:1.57),B,et)}for(let v of fe)v[0]>=E&&v[0]<L&&Wr[v[2]](w,K(_,v[0],v[1],oe(v[0],v[1])-1),B);if(B()<Re(pt,"wf")&&!ne.length){let v=E+20+B()*80;if(!re(v)&&!jt(v,40)){let $=[200,170,145,120,100,86,74,62,52,42,34],et=oe(v,200),ct=1.6+B()*1.6;for(let ht=0;ht<$.length-1;ht++){let Yt=oe(v,$[ht])+.5,nt=oe(v,$[ht+1])+.5;Yt-nt>1.5&&w.up(ft(_,v-ct,$[ht],Yt),ft(_,v+ct,$[ht],Yt),ft(_,v+ct*1.2,$[ht+1],nt),ft(_,v-ct*1.2,$[ht+1],nt),ut([.86,.93,.97],.9+B()*.12))}}}for(let v=0;v<vt.tw*(e.saver?.5:1);v++){let $=Jn(12,260);$&&F_(w,St,K(_,$[0],$[1],oe(...$),(B()-.5)*.3),B)}if(vt===os.city&&!h&&!a&&!ne.length&&!_t.some(v=>v[1]+80>E&&v[0]-80<L))for(let v of[-31,13.2]){let $=A("#b3a994");Rt(w,_,E,L,[v+.12,-1],[v+.12,1.1],$,30),Rt(w,_,E,L,[v-.12,1.1],[v-.12,-1],$,30),Rt(w,_,E,L,[v+.12,1.1],[v-.12,1.1],ut($,1.1),30)}_.T=_.T.map(([v,$])=>{if(!se){let ct=new Le;Wr.rotor(ct),Ai.push(se=ct.geo())}let et=new gn(se,k);return et.castShadow=!0,et.position.set(v.x,v.y+63,v.z),et.rotation.y=-Math.atan2(v.rz,v.rx),et.userData.a=$,_.g.add(et),et});{let v=new gn(qt(w.geo()),k);v.castShadow=v.receiveShadow=!0,_.g.add(v)}St.empty||_.g.add(new gn(qt(St.geo()),T));let Qr=(v,$,et)=>{let ct=qt(new qn);ct.setAttribute("position",new ln(v,3)),_.g.add(new $(ct,et))};Qr(Mt,$o,z),Gt.length&&!e.saver&&Qr(Gt,jo,Nt),D.add(_.g),Qt.set(M,_)}function wn(M){D.remove(M.g);for(let _ of M.own){_.dispose();let E=mt.indexOf(_);E>=0&&mt.splice(E,1)}Qt.delete(M.i)}function Qn(M,_){let E=Math.floor((M-G)/Bn),L=Math.floor((M+I)/Bn),w=Math.floor(M/Bn);for(let St of[...Qt.values()])(St.i<E-1||St.i>L+1)&&wn(St);for(let St=0,Mt=0;St<=L-w&&Mt<_;St++)for(let Gt of St?[w+St,w-St]:[w])Gt>=E&&Gt<=L&&!Qt.has(Gt)&&Mt<_&&(Ce(Gt),Mt++)}let ke=i.rake||null,Is=p?p.L:0,Di=p?p.n:ke?ke.cars.length+1:16,Zr=ke&&ke.goods?x0:Pi,Ks=ke&&ke.goods?b_:Wi,ga=ke&&ke.goods?.64:Pu,cs=ke&&ke.dual?Es*2+.02:Es,Ps=ke&&ke.dual,yr=Ps?7.03:5.53,vr=Ps?8.2:7.1,Ye=a?(fa[a.kind]||fa.ord).L:p?Di*Is+(Di-1)*Wi:ke?cs+ga-Ks+(Di-1)*(Zr+Ks)+(ke.rear?Pu+Es:0):Di*Js+(Di-1)*_o,yo=a?(fa[a.kind]||fa.ord).fl:ke||p?qr:1.1,Tc=a?.85:p?1.9:ke?{hood:3.5,dual:2.25}[ke.eng.k]||2.45:di?_i+as*.2:1.7,jn=[],Ai=[],tn=M=>(Ai.push(M),M),xa=null,Ls=null,_a=[],Ec=0,mi=!e.saver,U=[],dt=[],Zt=new fr({vertexColors:!0,roughness:.6,metalness:.2}),Ft=ke||p||a?[1,1,1]:Wh(i.livery)(1-.285),Wt=Ft[0]*.3+Ft[1]*.59+Ft[2]*.11,Ae=!ke&&!p&&!a&&(l?!!l.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),Ne=new fr({map:ke?tn(ke.goods?(xa=A_(ke.cars)).t:P_(ke.name)):Ae?tn(H_(Wt>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(a)cn();else if(p)Te();else if(ke)Ie();else{let M=Mt=>{let Gt=(B,pt,vt)=>B.empty?null:[tn(B.geo()),pt,vt];return{m:[Gt(Mt.body,it,1),Gt(Mt.det,it,0),Gt(Mt.gls,st,0),Gt(Mt.glow,At,-1),Mt.led.length?[tn(Cu(Mt.led,.024)),Ct,-1]:null,Ae&&Mt.name.length?[tn(Cu([1,-1].map(B=>[B,Mt.name[0][0],Mt.name[0][1],_i+.24*as,_i+.33*as]),.012)),Ne,-1]:null].filter(Boolean),r:tn(Mt.doorR.geo()),l:tn(Mt.doorL.geo()),h:Mt.lamp.empty?null:tn(Mt.lamp.geo()),t:Mt.tail.empty?null:tn(Mt.tail.geo()),bg:Mt.bg,dz:Mt.dz}},_=M(a0(i.livery,!0,mi)),E=M(a0(i.livery,!1,mi)),L=tn(Iu().geo()),w=tn(v_(mi).geo()),St=tn(new ns(3.2,Js-2));St.rotateX(-Math.PI/2);for(let Mt=0;Mt<Di;Mt++){let Gt=Mt===Di-1,B=Mt===0||Gt?_:E,pt=new oi,vt=new oi,ne=(ce,le,pe)=>{let Ve=new gn(ce,le);return Ve.castShadow=pe>0,Ve.receiveShadow=pe>=0,vt.add(Ve),Ve};for(let ce of B.m)ne(...ce);let qt=ne(B.r,it,1),$t=ne(B.l,it,1);if(B.h&&ne(B.h,Mt?q:at,-1),B.t&&ne(B.t,Mt?q:Et,-1),(Mt===2||Mt===5)&&ne(L,it,1),Gt&&(vt.rotation.y=Math.PI),pt.add(vt),!Gt){let ce=new gn(w,it);ce.castShadow=ce.receiveShadow=!0,ce.position.z=Js/2+_o/2,pt.add(ce)}for(let ce of[-3.5,3.5]){let le=new gn(St,Ht);le.position.set(ce,-.12,0),pt.add(le)}D.add(pt);let Kt={g:pt,d:Gt?qt:$t,off:Ye/2-Js/2-Mt*(Js+_o)};jn.push(Kt);for(let ce of B.bg)U.push({c:Kt,z:Gt?-ce:ce,ax:[-Rs,Rs],k:1});for(let ce of B.dz)dt.push(Kt.off-(Gt?-ce:ce))}}function Te(){let M=p,_={},E=tn(c0(mi).geo()),L=tn(Iu("#8a3a30").geo()),w=tn(new ns(3.2,Is-2)),St=Di-1;w.rotateX(-Math.PI/2);for(let Mt=0;Mt<Di;Mt++){let Gt=Mt===0?-1:Mt===St?1:0,B=M.dz?!1:M.me?Mt===1||Di>3&&Mt===Di-2:Mt%3===1,pt=Gt+"|"+(B?1:0)+"|"+(Gt?0:Mt%2),vt=new oi,ne=(Kt,ce,le)=>{let pe=new gn(Kt,ce);return pe.castShadow=le>0,pe.receiveShadow=le>=0,vt.add(pe),pe},qt=_[pt]||(_[pt]=(()=>{let Kt=R_(M,Gt,mi,B,Mt+2),ce=le=>le.empty?null:tn(le.geo());return{...Kt,G:[[ce(Kt.body),it,1],[ce(Kt.det),it,0],[ce(Kt.gls),st,0],[ce(Kt.glow),At,-1],[ce(Kt.lamp),Gt<0?at:Et,-1],[ce(Kt.tail),Gt>0?q:Et,-1]].filter(le=>le[0]),A:ce(Kt.lA),B2:ce(Kt.lB)}})());for(let Kt of qt.G)ne(...Kt);if(qt.ledP){let Kt=new qn,ce=[];for(let le of[0,1,2,0,2,3])ce.push(...qt.ledP[le]);Kt.setAttribute("position",new ln(ce,3)),Kt.setAttribute("uv",new ln([0,0,1,0,1,1,0,0,1,1,0,1],2)),ne(tn(Kt),Ct,-1)}B&&ne(L,it,1),Mt<St&&(ne(E,it,1).position.z=Is/2+Wi/2);for(let Kt of[-3.5,3.5])ne(w,Ht,-1).position.set(Kt,-.12,0);let $t={g:vt,off:Ye/2-Is/2-Mt*(Is+Wi),sl:qt.A?[ne(qt.A,it,0),ne(qt.B2,it,0)]:null};D.add(vt),jn.push($t);for(let Kt of qt.bg)U.push({c:$t,z:Kt,ax:[-Rs,Rs],k:1});for(let Kt of qt.DC)dt.push($t.off-Kt)}}function Ie(){let M={},_=tn(new ns(3.2,Pi-2)),E=tn(c0(mi).geo()),L=(Gt,B,pt,vt)=>{let ne=new gn(B,pt);return ne.castShadow=vt>0,ne.receiveShadow=vt>=0,Gt.add(ne),ne},w=(Gt,B,pt)=>{for(let[vt,ne,qt]of pt)if(vt&&!vt.empty){let $t=B+pt.indexOf(pt.find(Kt=>Kt[0]===vt));L(Gt,M[$t]||(M[$t]=tn(vt.geo())),ne,qt)}};_.rotateX(-Math.PI/2);let St=C_(ke.eng,mi);for(let Gt of ke.rear?[0,1]:Ps?[0,2]:[0]){let B=new oi,pt=B;if(Gt===1&&(B.rotation.y=Math.PI),w(pt,"e",[[St.body,it,1],[St.det,it,1],[St.gls,st,0],[St.lamp,Gt?Et:at,-1],[St.tail,Gt===1?q:Et,-1],[St.lampB,Et,-1]]),St.elec){let qt=tn(Iu("#b8362a",yr).geo()),$t=L(pt,qt,it,1);$t.position.z=Es/2-4.2;{let Kt=new Le,ce=A("#b8362a"),le=Hi+Xr;Kt.box(ot,-.75,.75,le-.05,le+.2,-.9,.9,ce);for(let pe of[-.45,.45])Kt.box(ot,pe-.05,pe+.05,le+.24,le+.32,-.8,.75,ce),Kt.box(ot,pe-.03,pe+.03,le+.34,le+.4,-.75,.4,ce);for(let pe of[-.15,.15])Kt.box(ot,-.9,.9,le+.42,le+.48,pe-.05,pe+.05,ce);L(pt,tn(Kt.geo()),it,1).position.z=-Es/2+4.2}}let vt=new oi;vt.add(B),D.add(vt);let ne={g:vt,off:Gt===1?Es/2-Ye/2:Ye/2-Es/2-(Gt?Es+.02:0),h:8};jn.push(ne);for(let qt of St.bg)U.push({c:ne,z:qt,ax:[-pa,0,pa],k:Uu/js,e:1})}if(ke.goods){ke.cars.forEach((Gt,B)=>{let pt=w_(Gt,mi,B===ke.cars.length-1),vt=new oi,ne=T_(pt.mk,xa.at);w(vt,"w"+B,[[pt.body,it,1],[pt.det,it,1],[pt.gls,st,0],[pt.glow,At,-1],[pt.tail,q,-1]]),ne&&L(vt,tn(ne),Ne,-1);let qt={g:vt,off:Ye/2-cs-ga-Zr/2-B*(Zr+Ks)};D.add(vt),jn.push(qt);for(let $t of pt.bg)U.push({c:qt,z:$t,ax:[-Vh,Vh],k:1})});return}let Mt={};ke.cars.forEach((Gt,B)=>{let pt=B===ke.cars.length-1,vt=pt&&!ke.rear,ne=B%2,qt=Gt.id+(vt?"L":"")+(Gt.van?"":ne),$t=Mt[qt]||(Mt[qt]=M_(Gt,mi,vt,B+3)),Kt=new oi;if(w(Kt,"c"+qt,[[$t.body,it,1],[$t.det,it,0],[$t.gls,st,0],[$t.glow,At,-1],[$t.tail,q,-1]]),$t.name.length){let le="n"+$t.ny;L(Kt,M[le]||(M[le]=tn(Cu([1,-1].map(pe=>[pe,...$t.name[0],...$t.ny]),0,Gh+.02))),Ne,-1)}pt||(L(Kt,E,it,1).position.z=Pi/2+Wi/2);for(let le of[-3.5,3.5])L(Kt,_,Ht,-1).position.set(le,-.12,0);let ce={g:Kt,off:Ye/2-Es-Pu-Pi/2-B*(Pi+Wi),leaf:[]};if($t.leaf){let le="l"+qt;M[le]=M[le]||tn($t.leaf.geo());for(let pe of $t.DD){let Ve=L(Kt,M[le],it,0);Ve.position.set(-Gh+.06,0,pe-mr),ce.leaf.push(Ve)}}D.add(Kt),jn.push(ce);for(let le of $t.bg)U.push({c:ce,z:le,ax:[-Rs,Rs],k:1});for(let le of $t.DD)dt.push(ce.off-le)})}let Be=new Hs(tn((ke&&ke.goods?S_:y_)(mi).geo()),Zt,Math.max(1,U.filter(M=>!M.e).length)),Qe=ke?new Hs(tn(I_(mi).geo()),Zt,ke.rear||Ps?4:2):null,fn=new Hs(tn(__(mi?28:14).geo()),Zt,Math.max(1,U.reduce((M,_)=>M+_.ax.length,0))),Se=new Sn,We=new Sn,Vn=0;for(let M of[Be,fn,Qe])M&&(M.frustumCulled=!1,M.receiveShadow=!0,D.add(M),Ai.push(M));a&&(Be.visible=fn.visible=!1),Ai.push(Zt,Ne,st,Ct,Et,H,rt);let Pn=()=>{let M=t&&(t.halt>=0||t.red||t.kmh<ls*3.6/(lt/1e3)-4);H.color.set(M?"#ff2a20":"#7a1512")};function In(M){M>0&&M<20&&(Vn=(Vn+Math.min(M/js,.42))%6.2832);let _=0,E=0,L=0;if(Ls){Ec+=Je(M,-.2,.2),_a.forEach((w,St)=>{let Mt=w.c.g.rotation.y,Gt=Math.sin(Mt),B=Math.cos(Mt),pt=w.c.g.position;We.makeRotationX(-(Ec/w.r)%6.2832).scale({x:w.w,y:w.r*2,z:w.r*2}),Se.makeRotationY(Mt).setPosition(pt.x+B*w.x+Gt*w.z,w.r,pt.z-Gt*w.x+B*w.z).multiply(We),Ls.setMatrixAt(St,Se)}),Ls.instanceMatrix.needsUpdate=!0;return}for(let w of U){let St=w.c.g.rotation.y,Mt=Math.sin(St),Gt=Math.cos(St),B=w.c.g.position;Se.makeRotationY(St).setPosition(B.x+Mt*w.z,0,B.z+Gt*w.z),w.e?Qe.setMatrixAt(L++,Se):Be.setMatrixAt(E++,Se),We.makeRotationX(-Vn),w.k!==1&&We.scale({x:1,y:w.k,z:w.k});for(let pt of w.ax){let vt=w.z+pt;Se.makeRotationY(St).setPosition(B.x+Mt*vt,js*w.k,B.z+Gt*vt).multiply(We),fn.setMatrixAt(_++,Se)}}Qe&&(Qe.instanceMatrix.needsUpdate=!0),Be.instanceMatrix.needsUpdate=fn.instanceMatrix.needsUpdate=!0}let si=3.4,Fe=[],ti=()=>Math.max(1,Fe.length);{let M=Math.max(1,Math.ceil(dt.length/(e.saver?14:34)));for(let _=0;_<dt.length;_+=M)for(let E=0;E<7;E++)Fe.push([_,E])}let _n=M=>{let _=new Le;return M(_),tn(_.geo())},Yi=[1,1,1],ci=new ss({vertexColors:!0}),Ni=(M,_)=>{let E=new Hs(M,ci,_);return E.frustumCulled=!1,E.castShadow=!e.saver,E.visible=!1,E.setColorAt(0,new qe),D.add(E),Ai.push(E),E},zi=Ni(_n(M=>{M.box(ot,-.2,.2,.8,1.4,-.12,.12,Yi),M.box(ot,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),ti()),Zi=Ni(_n(M=>{Gn(M,0,0,1.46,1.66,.105,8,Yi),Gn(M,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),ti()),un=Ni(_n(M=>M.box(ot,-.075,.075,-.8,.02,-.085,.085,Yi)),ti()*2),Hn=Ni(_n(M=>{M.box(ot,-.05,.05,-.56,0,-.06,.06,Yi)}),ti()*2),yi=Ni(_n(M=>{M.box(ot,-.17,.17,.1,.62,-.11,.11,Yi),M.box(ot,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),ti()),Fn=[zi,Zi,un,Hn,yi];Ai.push(ci);let Nn=a?.16:.82,En={i:-1,ti:-1e3,T:0},vi=new Sn,Mr=new Sn().makeScale(0,0,0),Xh=-1;function M0(M){if(t.halt>=0||t.done){let B=t.done?t.st.length-1:t.halt,pt=t.done?1e3:t.wait?t.wait*3600:60;En.i!==B||!En.in?En={i:B,ti:t.done?ls>1?0:1e3:pt-t.left*3600,T:pt,in:1}:En.ti=t.done?En.ti+M:pt-t.left*3600}else{En.in=0;let B=-1,pt=520;yt.forEach((vt,ne)=>{let qt=Math.abs(vt.s-Ue);qt<pt&&(!t.stops||t.stops[ne])&&(pt=qt,B=ne)}),B!==En.i?En={i:B,ti:B>=0&&yt[B].s<Ue-2?1e3:-1e3,T:60}:En.ti>-999&&(En.ti+=M)}let _=Fe.length>0&&En.i>=0&&Math.abs(yt[En.i].s-Ue)<520&&dn!==3&&!(a&&ue(yt[En.i])==="toll");for(let B of Fn)B.visible=_;if(!_)return;let E=En.i,L=yt[E].s,w=En.ti,St=Xh!==E,Mt=new qe,Gt=B=>{let pt=A(B);return Mt.setRGB(pt[0],pt[1],pt[2])};Fe.forEach(([B,pt],vt)=>{let ne=$n=>Ke(E*131+B*17+pt*5,$n),qt=E===0?0:1+Math.floor(Ke(E*7+B,3)*3),$t=E===yt.length-1?0:1+Math.floor(Ke(E*5+B,8)*4),Kt=pt<3,ce=Kt?pt:pt-3,le=Je((En.T-si-4)/(1+qt+$t*1.1+1),.25,1),pe=mo(L,dt[B]),Ve=Ke(E,B)<.5?1:-1;if(St){zi.setColorAt(vt,Gt(Kn[ne(1)*Kn.length|0])),Zi.setColorAt(vt,Gt(Li[ne(2)*Li.length|0]));let $n=Gt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][ne(3)*4|0]);un.setColorAt(vt*2,$n),un.setColorAt(vt*2+1,$n);let bi=Gt(Kn[ne(1)*Kn.length|0]).multiplyScalar(.88);Hn.setColorAt(vt*2,bi),Hn.setColorAt(vt*2+1,bi),yi.setColorAt(vt,Gt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][ne(4)*4|0]))}let en=$n=>{if(Kt){if(ce>=qt)return null;let ht=$n-si-.3-ce*le;if(ht<0)return null;let Yt=L-(a?14:18)+(ne(5)-.5)*9,nt=-3.7-ne(6)*.6,wt=1.15+ne(7)*.4;if(ht<1){let Xt=ht;return[pe+(ne(8)-.5)*.3,Ot(-1,-2.7,Xt),Xt<.42?yo:Nn]}let gt=2.2/wt,Q=ht-1;if(Q<gt){let Xt=Q/gt;return[Ot(pe,pe+Math.sign(Yt-pe)*1.4,Xt),Ot(-2.7,nt,Xt),Nn]}let Jt=pe+Math.sign(Yt-pe)*1.4,bt=Math.abs(Yt-Jt),Vt=(Q-gt)*wt;if(Vt<bt)return[Jt+Math.sign(Yt-Jt)*Vt,nt,Nn];let he=Vt-bt;return he<5?[Yt,nt-he,Nn]:null}if(ce>=$t)return null;let bi=($n-si-.3-(qt+.4)*le)/(1.1*le),Qr=bi<=0?0:Math.floor(bi)+yn(0,.5,bi%1),v=ht=>[pe+Ve*(.75+ht*.68),-2.75-ht%2*.1,Nn],$=ce-Math.min(Qr,ce);if(bi>ce){let ht=bi-ce;if(ht>=1)return null;let Yt=v(0);return ht<.45?[Ot(Yt[0],pe,ht/.45),Ot(Yt[1],-2.45,ht/.45),Nn]:[pe,Ot(-2.45,-.9,(ht-.45)/.55),ht>.62?yo:Nn]}let et=yn(-3,2.2,$n),ct=v($);return[Ot(pe+(ne(9)-.5)*5,ct[0],et),Ot(-3.1-ne(10)*1.5,ct[1],et),Nn]},Tn=en(w);if(!Tn||Math.abs(Tn[0]-Ue)>420){for(let $n of[zi,Zi,yi])$n.setMatrixAt(vt,Mr);for(let $n of[un,Hn])$n.setMatrixAt(vt*2,Mr),$n.setMatrixAt(vt*2+1,Mr);return}let Ln=en(w+.12),Wn=an(Tn[0],Tn[1],Tn[2]+jn[0].g.position.y*0),Un=Ln&&an(Ln[0],Ln[1],0),hi=Un?Math.hypot(Un.x-Wn.x,Un.z-Wn.z)/.12:1,Rn=hi>.15,Us=.9+ne(11)*.16,Jn=Un&&Rn?Math.atan2(Un.x-Wn.x,Un.z-Wn.z):Math.PI/2+(w<-2?(ne(12)-.5)*2.4:0),To=Rn?Math.sin($i*7.5+vt)*.5:0;Se.makeRotationY(Jn).scale({x:Us,y:Us,z:Us}).setPosition(Wn.x,Wn.y,Wn.z),zi.setMatrixAt(vt,Se),Zi.setMatrixAt(vt,Se);for(let $n of[0,1]){let bi=$n?-1:1;We.makeRotationX(To*bi).setPosition(bi*.1,.8,0),vi.multiplyMatrices(Se,We),un.setMatrixAt(vt*2+$n,vi),We.makeRotationX(-To*bi*.8).setPosition(bi*.255,1.37,0),vi.multiplyMatrices(Se,We),Hn.setMatrixAt(vt*2+$n,vi)}ne(13)<.5?(We.makeTranslation(.36,0,Rn?-.25:0),vi.multiplyMatrices(Se,We),yi.setMatrixAt(vt,vi)):yi.setMatrixAt(vt,Mr)}),Xh=E;for(let B of Fn)B.instanceMatrix.needsUpdate=!0,St&&(B.instanceColor.needsUpdate=!0)}let qh=a?e.saver?12:30:0,Yh=a?e.saver?8:16:0,vo=Math.max(1,qh+Yh),Rc=a?Ni(zi.geometry,vo):null,Cc=a?Ni(Zi.geometry,vo):null,Ic=a?Ni(un.geometry,vo*2):null,ya=a?Ni(Hn.geometry,vo*2):null,va=a?Ni(_n(M=>{M.box(ot,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),M.box(ot,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),vo):null,Zh=[Rc,Cc,Ic,ya,va],Ou=!1,Bu=(M,_)=>!(ye(M).ty!=="city"||jt(M,10)||re(M)>.02);function b0(){let M=dn!==3||e.saver===!1;for(let B of Zh)B.visible=M;if(!M)return;let _=new qe,E=B=>{let pt=A(B);return _.setRGB(pt[0],pt[1],pt[2])},L=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],w=B=>{for(let pt of[Rc,Cc,va])pt.setMatrixAt(B,Mr);for(let pt of[Ic,ya])pt.setMatrixAt(B*2,Mr),pt.setMatrixAt(B*2+1,Mr)},St=(B,pt,vt,ne,qt,$t,Kt)=>{let ce=an(pt,vt,ne),le=.9+Ke(B,61)*.16,pe=$t>2,Ve=pe?11:7.2,en=$t?Math.sin($i*Ve+B*1.7)*(pe?.95:.5):0,Tn=pe?Math.abs(Math.sin($i*Ve+B*1.7))*.09:0,Ln=da(pt);Se.makeRotationY(qt==null?0:qt+Math.atan2(Ln,-1)-Math.PI).scale({x:le,y:le,z:le}).setPosition(ce.x,ce.y+Tn,ce.z),Rc.setMatrixAt(B,Se),Cc.setMatrixAt(B,Se);let Wn=Kt?yn(-.2,.7,Math.sin($i*1.5+B*2.3)):0;for(let Un of[0,1]){let hi=Un?-1:1;if(We.makeRotationX(en*hi).setPosition(hi*.1,.8,0),vi.multiplyMatrices(Se,We),Ic.setMatrixAt(B*2+Un,vi),Kt&&!Un){let Rn=-.95-Wn*1.15;We.makeRotationX(Rn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),vi.multiplyMatrices(Se,We),ya.setMatrixAt(B*2,vi),We.makeTranslation(.2,1.36-Math.cos(Rn)*.4+.03,.03-Math.sin(Rn)*.4),vi.multiplyMatrices(Se,We),va.setMatrixAt(B,vi)}else We.makeRotationX(pe?-.9-en*hi*.8:Kt?-.75:-en*hi*.8).setPosition(hi*.255,1.37,0),vi.multiplyMatrices(Se,We),ya.setMatrixAt(B*2+Un,vi)}Kt||va.setMatrixAt(B,Mr)};if(!Ou){Ou=!0;for(let B=0;B<vo;B++){let pt=vt=>Ke(B*97+31,vt);Rc.setColorAt(B,E(Kn[pt(1)*Kn.length|0])),Cc.setColorAt(B,E(Li[pt(2)*Li.length|0])),va.setColorAt(B,_.setRGB(1,1,1));for(let vt of[0,1])Ic.setColorAt(B*2+vt,E(L[pt(3)*4|0])),ya.setColorAt(B*2+vt,E(Kn[pt(1)*Kn.length|0]).multiplyScalar(.88))}for(let B of Zh)B.instanceColor.needsUpdate=!0}let Mt=210;for(let B=0;B<qh;B++){let pt=en=>Ke(B*53+11,en),vt=B%6===5,ne=B%6===2,qt=pt(1)<.5?1:-1,$t=vt?2.7+pt(2)*.8:1.05+pt(2)*.5,Kt=Ue-70+((pt(3)*Mt+qt*$t*$i-Ue)%Mt+Mt)%Mt,ce=pt(4)<.55;if(!Bu(Kt)){w(B);continue}let le=ye(Kt),pe=ce?le.XL-.5-pt(5)*.85:le.XR+.5+pt(5)*.85,Ve=.17;if(ce){let en=0;for(let Tn of yt)ue(Tn)==="bus"&&(en=Math.max(en,yn(x+16,x,Math.abs(Tn.s-Kt))));en>0&&(pe=Ot(pe,-8.3,en),pe<le.XL-3&&(Ve=en>=1?.16:-.06))}St(B,Kt,pe,Ve,qt>0?0:Math.PI,$t,ne)}let Gt=Math.round(Ue/kh);for(let B=0;B<Yh/4;B++){let pt=Gt-1+B,vt=p0(pt),ne=(pt%4+4)%4;for(let qt=0;qt<4;qt++){let $t=qh+(ne*4+qt)%Yh;if(!vt||!Bu(vt.s)||vt.l&&yt.some(Ve=>Math.abs(Ve.s-vt.s)<x+16)||yt.some(Ve=>ue(Ve)==="toll"&&Math.abs(Ve.s-vt.s)<70)){w($t);continue}let Kt=ye(vt.s),ce=vt.l?-1:1,le=vt.l?Kt.XL:Kt.XR,pe=vt.l?Math.PI/2:-Math.PI/2;qt===0?St($t,vt.s,le+ce*3.35,0,-pe,0,1):St($t,vt.s+(qt-2)*.95,le+ce*(1.55+Ke(pt,qt+50)*.25),.17,pe+(qt-2)*.45*ce,0,1)}}for(let B of Zh)B.instanceMatrix.needsUpdate=!0}let Pc=[],S0=7;if(a){let M=new ss({vertexColors:!0});Ai.push(M);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},E=e.saver?8:22,L=a.kind==="city"||a.kind==="ecity";for(let w=0;w<E+3;w++){let St=0,Mt=()=>Ke(w*13+7+S0,++St),Gt=w>=E?_.x:L?_.city:w%3?_.x:_.v,B=Gt[w%8],pt=new Le,vt=bc(pt,{...ot},Mt,B),ne=new oi,qt=new gn(tn(pt.geo()),M),$t=new Le,Kt=new Le;qt.castShadow=!0,ne.add(qt);for(let pe of vt[1]?[vt[1],-vt[1]]:[0])$t.box(ot,vt[0],vt[0]+.03,vt[2],vt[2]+.14,pe-.12,pe+.12,[1,1,1]);ne.add(new gn(tn($t.geo()),at)),D.add(ne);let ce=w>=E,le=ce||w%5>2;Pc.push({m:ne,ty:B,own:ce?w-E+1:0,fw:le,j:w%3+(w%7===3?1:0),v:(le?1:-1)*((B==="auto"||B==="scoot"?9:B==="truck"||B==="bus"?13:18)+Ke(w,4)*5),q:Ke(w,9)*700,gap:0})}}else if(i.metro){let M=new ss({vertexColors:!0}),_=E=>{let L=0;return()=>Ke(E*13+7,++L)};Ai.push(M);for(let E=0;E<(e.saver?8:18);E++){let L=new Le;u0(L,{...ot},_(E));let w=new gn(tn(L.geo()),M),St=E%2===0;w.castShadow=!0,D.add(w),Pc.push({m:w,x:(St?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(E>>1)%3],v:(St?1:-1)*(8+Ke(E,4)*6),q:Ke(E,9)*640})}}function w0(M){let _=Mo&&t.jam,E=t.halt>=0||t.done||ls<1.5;for(let L of Pc){let w,St;if(L.own){if(_){L.m.visible=!1,L.gap=420,L.back=220;continue}L.own===3&&(L.back=Math.max(0,(L.back||0)-5*M));let B=[0,62,128,-70][L.own]+18*Math.sin($i*.045+L.own*2);L.own<3?(L.gap=Je(L.gap+(E?10:-3)*M,0,420),w=Ye/2+B+L.gap):w=-Ye/2+B-(L.back||0),St=0;let pt=ye(Ue+w);if(L.gap>300||L.own===3&&Kr()>.2||pt.A===xo.kaccha){L.m.visible=!1;continue}}else{if(L.q+=L.v*M,w=((L.q-Ue)%700+700)%700-240,_&&(w>_.x*lt-8&&w<Jr+30||w<8-_.y*lt&&w>-$r-30||!L.fw&&Ue+w>_.a*lt-40&&Ue+w<_.b*lt+Jr)?L.hid=1:Math.abs(w)>200&&(L.hid=0),L.hid){L.m.visible=!1;continue}let B=ye(Ue+w),pt=B.A.n;if(/auto|scoot/.test(L.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(B.ty)||L.fw&&(pt<2||B.t>.2)||!L.fw&&L.j>=pt){L.m.visible=!1;continue}St=L.fw?B.L+B.w*(1.5+L.j%(pt-1)):B.OL+B.w*(pt-1-L.j+.5)}let Mt=an(Ue+w,St,0),Gt=an(Ue+w+4,St,0);L.m.visible=!0,L.m.position.copy(Mt),L.m.rotation.y=Math.atan2(-(Gt.z-Mt.z),Gt.x-Mt.x)+(L.fw?0:Math.PI)}}let Qs=[],Jr=e.saver?95:190,$r=e.saver?45:85,Jh=e.saver?14:28,Mo=null,$h=null,jh=0,Kh=0;if(a){let M=new ss({vertexColors:!0});Ai.push(M),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,E)=>{let L=0,w=new Le,St=new Le,Mt=bc(w,{...ot},()=>++L<4?(E*.381+L*.13+.07)%1:Ke(E*29+5,L),_);for(let vt of Mt[1]?[Mt[1],-Mt[1]]:[0])St.box(ot,Mt[0],Mt[0]+.03,Mt[2],Mt[2]+.14,vt-.12,vt+.12,[1,1,1]);let Gt=tn(w.geo());Gt.computeBoundingBox();let B=(vt,ne)=>{let qt=new Hs(vt,ne,Jh);return qt.frustumCulled=!1,qt.visible=!1,D.add(qt),Ai.push(qt),qt},pt=B(Gt,M);pt.castShadow=!e.saver,Qs.push({ty:_,m:pt,l:B(tn(St.geo()),at),a:Gt.boundingBox.min.x,e:Gt.boundingBox.max.x})})}function A0(M){$h=M,Mo=[],jh=Kh=0;let _=0,E=/acx|nh8/.test(ye(Ue).ty),L=Qs.map(()=>0),w=Jr+$r,St=()=>Ke(M*7+13,++_);for(let Mt=0;Mt<(e.saver?4:8);Mt++){let Gt=Mt%2===0,B=Mt>>1,pt=Gt&&B===0;for(let vt of pt?[1,-1]:[0]){let ne=pt?Ye/2+3.2:0,qt=pt?vt>0?Jr:$r:w;for(let $t=0;$t<60;$t++){let Kt=-1;for(let pe=0;pe<12;pe++){let Ve=St()*Qs.length|0,en=Qs[Ve];if(!(L[Ve]>=(/bus|truck/.test(en.ty)?Jh*.3:Jh)||E&&/auto|scoot/.test(en.ty)||pt&&vt<0&&$t===0&&/bus|truck/.test(en.ty))){Kt=Ve;break}}if(Kt<0)break;let ce=Qs[Kt],le=ce.e-ce.a;if(ne+le>qt)break;L[Kt]++,Mo.push({v:Kt,fw:Gt,j:B,own:pt?vt:0,p:ne+le/2,sh:(St()-.5)*.35,c:(ce.a+ce.e)/2}),ne+=le+1.3+St()*1.9}}}}function T0(M){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(Mo){Mo=null,$h=null;for(let pt of Qs)pt.m.visible=pt.l.visible=!1}return}$h!==_.id&&A0(_.id);let L=_.x*lt,w=_.y*lt,St=_.a*lt,Mt=_.b*lt,Gt=Jr+$r,B=Qs.map(()=>0);jh+=Math.sin($i*.17)*1.1*M,Kh+=(ls+2.2+Math.sin($i*.4))*M;for(let pt of Mo){let vt;if(pt.own)vt=pt.own*(pt.p+.45*(1+Math.sin($i*.5-pt.p*.09)))+(pt.own>0?L:-w);else if(pt.fw){let en=((pt.p+jh*(pt.j&1?1:-1))%Gt+Gt)%Gt-$r;vt=en>=0?en+L:en-w}else if(vt=((pt.p-Kh)%Gt+Gt)%Gt-$r,Ue+vt<St-25||Ue+vt>Mt+Jr*.8)continue;if(vt>Jr+25||vt<-$r-25)continue;let ne=ye(Ue+vt);if(pt.j>=ne.A.n||ne.t>.5)continue;let qt=(pt.own?0:pt.fw?ne.L+ne.w*(pt.j+.5):ne.OL+ne.w*(ne.A.n-1-pt.j+.5))+pt.sh,$t=pt.fw?1:-1,Kt=an(Ue+vt,qt,0),ce=an(Ue+vt+4,qt,0),le=Qs[pt.v],pe=B[pt.v]++,Ve=Math.atan2(-(ce.z-Kt.z),ce.x-Kt.x)+(pt.fw?0:Math.PI);Se.makeRotationY(Ve).setPosition(Kt.x-Math.cos(Ve)*pt.c,Kt.y,Kt.z+Math.sin(Ve)*pt.c),le.m.setMatrixAt(pe,Se),le.l.setMatrixAt(pe,Se)}Qs.forEach((pt,vt)=>{pt.m.count=pt.l.count=B[vt],pt.m.visible=pt.l.visible=B[vt]>0,pt.m.instanceMatrix.needsUpdate=pt.l.instanceMatrix.needsUpdate=!0})}let br=new oi,Ma=null,ku=!1,Qh=["#ff3b30","#2ee36a"].map(M=>tn(new ei({color:M})));if(a){let M=new Le,_=A("#39414b");for(let E of[-2.9])M.box(ot,E-.07,E+.07,-.3,5.6,-.07,.07,_),M.box(ot,E,.9,5.4,5.52,-.05,.05,_);for(let[E,L]of[[-2.9,3.1],[.6,5]])M.box(ot,E-.2,E+.2,L-.5,L+.55,-.14,.1,A("#15181c"));br.add(new gn(tn(M.geo()),k));for(let[E,L]of[[0,.28],[1,-.28]])for(let[w,St]of[[-2.9,3.1],[.6,5]]){let Mt=new Le;Gn(Mt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Gt=tn(Mt.geo());Gt.rotateX(Math.PI/2);let B=new gn(Gt,Qh[E]);B.position.set(w,St+L,.11),B.userData.i=E,br.add(B)}br.visible=!1,D.add(br)}function E0(){let M=!!t.red;if(M&&!ku&&(Ma=mo(Ue,Ye/2+Je(ls*1.9,5,34))),ku=M,br.visible=Ma!=null&&Ma>Ue-120,!br.visible)return;let _=an(Ma,0,0),E=an(Ma+2,0,0);br.position.copy(_),br.rotation.y=Math.atan2(_.x-E.x,_.z-E.z),Qh[0].color.set(M?"#ff3b30":"#3a1210"),Qh[1].color.set(M?"#0d3318":"#2ee36a")}function R0(M){for(let _ of Pc){_.q+=_.v*M;let E=((_.q-Ue)%640+640)%640-260,L=an(Ue+E,_.x,-.8-h),w=an(Ue+E+4,_.x,0);_.m.position.copy(L),_.m.rotation.y=Math.atan2(-(w.z-L.z),w.x-L.x)+(_.v<0?Math.PI:0)}}let Ds=new gn(tn(new ns(a?4.5:9,a?4.5:9)),tn(new ei({map:N,color:"#fff1cf",transparent:!0,opacity:0,blending:zr,depthWrite:!1})));D.add(Ds);let Ue=0,ls=0,bo=0,dn=0,Ji=1,ba=null,Mi="auto",An=null,tr=0,Lc=0,tf=0,Dc=!1,zu=0,$i=0,Sa=0,wa=0,Gu=0,jr=!0,Vu=-1,Hu=0,So=0,Wu=0,Nc=0,er=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];er.push({yaw:0,pit:0,d:0}),a||(er[3].d=Math.max(170,Ye*.5)),a&&(er[0].d=Ye*1.15+6,er[3].d=95,er[4].d=Ye*1.1+5);let nr=er.map(M=>({...M})),an=(M,_,E)=>{let L=da(M),w=Math.hypot(1,L);return new Bt(po(M)-po(Ue)+_/w,E,-(M-Ue)+_*L/w)},Kr=()=>{let M=1e9;for(let _ of yt)(!a||ue(_)!=="toll")&&(M=Math.min(M,Math.abs(_.s-Ue)));return a?1-yn(45,130,M):1-yn(120,340,M)},C0=M=>{let _=1e9;for(let E of yt)(!a||ue(E)==="bus")&&(_=Math.min(_,Math.abs(E.s-M)));return _<x-4?1:0},Aa=M=>{let _=jt(M,12);return _?yn(-12,6,Math.min(M-_[0],_[1]-M)):0},ef=0,Xu=a?a.K.H+.3:Ps?6.45:4.35,Sr=a||ke&&ke.goods?jn[0]:jn[Math.min(2,jn.length-1)],qu=a?a.K.W:ke&&ke.goods?1.5:1.6,hs=a?a.K.truck?a.K.ey:(a.K.wy[0]+a.K.wy[1])/2+.1:yo+1.28,Uc=a?a.K.truck?-Sr.off*0-(a.K.tr?6.1:Ye)/2+1.15:-Ye*.12:ke&&ke.goods?-5:2.2,Ns=0,Ta=new ei({vertexColors:!0}),ji=new oi;Ai.push(Ta);{let M=new Le,_=A(a?"#cfc9bd":"#dcd8cc"),E=A("#3a3f47"),L=A(a?"#8a3b34":"#2f5f86"),w=qu,St=[-.95,.75],Mt=hs-.42,Gt=hs+.42,B=(qt,$t,Kt,ce,le)=>M.box(ot,w-.07,w,Kt,ce,qt,$t,le);B(-2.6,2.4,hs-1.4,Mt,_),B(-2.6,2.4,Gt,hs+1.1,_),B(-1.12,St[0],Mt,Gt,_),B(St[1],2.4,Mt,Gt,_),B(-2.6,-2.45,Mt,Gt,_),M.box(ot,w-.14,w,Mt-.05,Mt,-2.6,2.4,ut(_,.8));for(let[qt,$t]of[[St[0]-.04,St[0]],[St[1],St[1]+.04]])M.box(ot,w-.1,w,Mt,Gt,qt,$t,E);if(M.box(ot,w-.1,w,Gt,Gt+.04,St[0],St[1],E),a?a.K.bars:ke&&!ke.goods&&ke.cars.some(qt=>/sl|gs|mail|icf/i.test(qt.id||"")))for(let qt of[.2,.4])M.box(ot,w-.06,w-.045,Mt+qt,Mt+qt+.018,St[0],St[1],A("#aab2ba"));else(!a||!a.truck)&&M.box(ot,w-.12,w-.07,Mt,Gt+.1,St[1]-.2,St[1]+.1,ut(L,.8));!(a&&a.truck)&&!(ke&&ke.goods)&&(M.box(ot,w-1.05,w-.16,hs-1.1,hs-.08,-1.2,-1.08,L),M.box(ot,w-.95,w-.28,hs-.08,hs+.08,-1.2,-1.09,ut(L,1.15)),M.box(ot,w-.16,w-.1,hs-.62,hs-.56,-.9,.3,E));let vt=new gn(tn(M.geo()),Ta),ne=new gn(vt.geometry,Ta);ne.scale.x=-1,ne.material=tn(new ei({vertexColors:!0,side:2})),ji.add(vt,ne),ji.visible=!1,D.add(ji)}let wr=null;function I0(M){return(wr===null||M-wr>Ye+30+ls*1.2||wr-M>320)&&(wr=M+Je(ls*4.5,12,150)),wr}function P0(M){let _=L0(M);if(M===0||M===4){let E=_.p,L=Ue-E.z,w=E.x-an(L,0,0).x,St=(1-yn(1.5,2.6,Math.abs(w)))*(1-yn(Ye/2+.5,Ye/2+4,Math.abs(L-Ue)));St>0&&E.y<Xu+.9&&(Aa(L)>.5?E.x+=(w<0?-1:1)*Math.max(0,2.4-Math.abs(w))*St:E.y=Ot(E.y,Xu+.9,St))}return _}function L0(M){let _=D0(M===3&&ef?0:M),E=Ue-_.p.z,L=M===1||M===5||M===7||M===8?0:Aa(E);if(h&&(M===0||M===4&&nr[4].d<60)){let Gt=yt.reduce((vt,ne)=>Math.min(vt,Math.abs(ne.s-E)),1e9),B=1-yn(x+16,x+50,Gt),pt=an(E,0,0);B&&(_.p.x=Ot(_.p.x,pt.x+Je(_.p.x-pt.x,-7.6,12.2),B),_.p.y=Ot(_.p.y,Je(_.p.y,2,4.3),B))}if(!L)return _;let w=_.p,St=an(E,0,0),Mt=w.x-St.x;if(a&&M!==2){let Gt=ye(E),B=Gt.OL-Gt.OR>2?Gt.OR+.2:Gt.XR-.2;return w.x=Ot(w.x,St.x+Je(Mt,Gt.XL+.2,B),L),w.y=Ot(w.y,Je(w.y,.9,4.4),L),_}if(M===2){let Gt=an(E-6,-2.55,2.7),B=an(E+30,-1.7,2.2);return w.lerp(Gt,L),_.t.lerp(B,L),_.f=Ot(_.f,62,L),_}return w.x=Ot(w.x,St.x+Je(Mt,-2.5,6.8),L),w.y=Ot(w.y,Je(w.y,.9,5.6),L),_}function D0(M){let _=mo(Ue,Ye/2),E=Sa<wa,L=Kr(),w=nr[M];if(M===0&&L>0&&w.yaw===er[0].yaw&&w.pit===er[0].pit&&(w={yaw:Ot(w.yaw,a?2.72:2.86,L),pit:Ot(w.pit,a?.13:.05,L),d:Ot(w.d,a?Ye*1.1+6:27,L)}),M===5){let qt=Sr.g,$t=qt.rotation.y,Kt=Math.cos($t),ce=Math.sin($t),le=(en,Tn,Ln)=>new Bt(qt.position.x+Kt*en+ce*Ln,Tn,qt.position.z-ce*en+Kt*Ln),pe=.62+w.yaw*Ns*-1,Ve=Ns*(qu-.62);return{p:le(Ve,hs,Uc+.12),t:le(Ve+Ns*Math.cos(pe)*20,hs-1.1-w.pit*26,Uc+.12-Math.sin(pe)*20),f:E?74:60}}if(M===6){let qt=I0(_),$t=C0(qt),Kt=a?$t>.5?-2.75:ye(qt).XL-2.4:h?-6:$t>.5?-3.6:-6.4,ce=an(qt,Kt,0);ce.y=a?$t>.5?1.75:Math.max(1.5,oe(qt,Kt)+1.6):h||$t>.5?2.6:Math.max(1.5,oe(qt,Kt)+1.7);let le=_-qt,pe=Ot(_,_-Ye,yn(-30,Ye+30,le)),Ve=an(pe+w.yaw*-Math.max(8,Math.abs(pe-qt)),0,(a?1.3:1.9)-w.pit*14),en=Math.hypot(pe-qt,6);return{p:ce,t:Ve,f:Je(2*Math.atan((a?5:7)*w.d/en)*57.3,20,E?80:66)}}if(M===7){if(a){let $t=a.K;return{p:an(Ue-Ye*.1,-$t.W-1.25,.62),t:an(_-$t.ax[0]+6+w.yaw*-9,-$t.W+.5,.62-w.pit*9),f:E?74:60}}let qt=Ue+Sr.off-(ke&&!ke.goods||p?11:8);return{p:an(qt,2.75,.72),t:an(qt+9+w.yaw*9,1.15,.55-w.pit*9),f:E?72:56}}if(M===8){let qt=mo(Ue,-Ye/2),$t=an(qt+(a?.45:.2),a&&!a.K.tr?-.2:0,a?Math.max(1.3,a.K.ey):3.05),Kt=an(qt-70,0,(a?a.K.ey-2.4:2.2)-w.pit*40),ce=Math.atan2(Kt.x-$t.x,$t.z-Kt.z)+w.yaw;return{p:$t,t:new Bt($t.x+Math.sin(ce)*70,Kt.y,$t.z-Math.cos(ce)*70),f:E?74:60}}if(a&&M===1){let qt=an(_-.45,.36,a.K.ey),$t=an(_+70,0,a.K.ey-2.4-w.pit*40),Kt=Math.atan2($t.x-qt.x,qt.z-$t.z)+w.yaw;return{p:qt,t:new Bt(qt.x+Math.sin(Kt)*70,$t.y,qt.z-Math.cos(Kt)*70),f:E?74:60}}if(a&&M===2){let qt=Math.max(2.5,(Ye*.55+4.5)*w.d),$t=Ot(1.2,2.3,Je(w.d)),Kt=an(Ue,-qt,$t),ce=an(Ue+w.yaw*40,0,1.55-w.pit*14),le=an(_+3.4,-3.05,1.85),pe=an(_-5.5+w.yaw*12,-1.5,1.5-w.pit*8);return{p:Kt.lerp(le,L),t:ce.lerp(pe,L),f:Ot(E?72:56,E?76:64,L)}}if(M===1){let qt=an(_-.2,0,3.05),$t=an(_+70,0,2.2-w.pit*40),Kt=Math.atan2($t.x-qt.x,qt.z-$t.z)+w.yaw;return{p:qt,t:new Bt(qt.x+Math.sin(Kt)*70,$t.y,qt.z-Math.cos(Kt)*70),f:E?72:58}}if(M===2){let qt=1-L,$t=Je(w.d),Kt=Ue+Ot(p?Ye/2-Is-Wi-3.4:ke?Ye/2-cs-Ks-Zr-Ks-(ke.goods?2.9:1.12*gs)-1.5:Ye/2-53,Ot(p?Ye/2-Is*1.5-Wi-(p.me?2:0):ke?Ye/2-cs-Ks*1.5-Zr-1:Ye/2-2*Js-1.5*_o-1,Ye*(E?.36:.28),qt),yn(.25,.9,w.d));return{p:an(Kt+Ot(2,Ot(-2.5,4,qt),$t),-Math.max(3.4,Ot(6.3,17,qt)*w.d),Ot(1.5,Ot(2.75,3.3,qt),$t)),t:an(Kt+Ot(2,Ot(1.2,E?1:8,qt),$t)+w.yaw*40,0,Ot(1.2,1.9,$t)-w.pit*14),f:E?Ot(74,66,qt):Ot(66,52,qt)}}let St=M===4&&Aa(_-10);St>.01&&(w={...w,d:Ot(w.d,Math.min(w.d,26),St)});let Mt=M===3?an(Ue+Ye*.18,0,0):a?an(M===4?Ue:_-Math.min(13,Ye*.5),0,M===4?1.7:1.3):M===4?an(Ot(_-10,Ue,yn(60,230,w.d)),0,1.9):an(_-13,0,2.4),Gt=Math.atan2(da(_-13),1)+w.yaw+Math.PI,B=w.d*(E?M===3?1.25:1.12:1),pt=Math.cos(w.pit),vt=new Bt(Mt.x+Math.sin(Gt)*pt*B,Mt.y+Math.sin(w.pit)*B,Mt.z-Math.cos(Gt)*pt*B),ne=Ue-vt.z;if(vt.y=Math.max(vt.y,(M!==3&&jt(ne,0)?-9:oe(ne,vt.x+po(Ue)-po(ne)))+1.6,L>.5&&M===4?2.6:.75),M===0){Mt.y+=1.2;let qt=a?4:7;Mt.x-=Math.sin(Gt)*qt*pt,Mt.z+=Math.cos(Gt)*qt*pt}return Mt.y-=B*(E?.12:.05),{p:vt,t:Mt,f:E?60:48}}let wo=new Bt,Zn=new qe,nf=new qe;function N0(M){let _=t.T||{dl:1,gw:0,fr:.5},E=Mi==="day"?1:Mi==="night"?0:_.dl,L=Mi==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(An===null)An=E,tr=L;else{let Gt=e.reduced?1:1-Math.exp(-M*2.2);An+=(E-An)*Gt,tr+=(L-tr)*Gt}let w=1-An,St=(Mi==="auto"?Je(_.fr,.04,.96):.36)*Math.PI;W.top.value.set("#050a1f").lerp(Zn.set("#2f7fd0"),An).lerp(Zn.set("#4a5f9c"),tr*.6),W.hor.value.set("#1b2a4a").lerp(Zn.set("#c6dff0"),An).lerp(Zn.set("#f3b184"),tr*.75),W.sunC.value.set("#fff0d0").lerp(Zn.set("#ff9a4a"),tr).multiplyScalar(An),W.nt.value=w,W.tm.value=$i,W.sd.value.set(-Math.cos(St)*.9,Math.max(.06,Math.sin(St)*.95),.42).normalize(),D.fog.color.copy(W.hor.value),y.material.color.copy(W.hor.value).lerp(Zn.set("#050a1f").lerp(nf.set("#5f86a0"),An),.42);let Mt=An>.5;tt.color.set(Mt?"#fff1da":"#9fb6ff").lerp(Zn.set("#ffb070"),tr*.7*An),tt.intensity=Mt?2.7*yn(.5,.9,An)+.05:.75*yn(.5,.1,An)+.05,tt.target.position.copy(wo),tt.position.copy(wo).addScaledVector(Mt?W.sd.value:W.md.value,320),C.intensity=Ot(.55,1.55,An),C.color.set("#7f97d8").lerp(Zn.set("#dcecff"),An),C.groundColor.set("#1d2238").lerp(Zn.set("#8f8a68"),An);{let Gt=Kr();C.intensity+=Gt*(.35+.75*w),C.color.lerp(Zn.set("#ffe2b4"),Gt*w*.6),C.groundColor.lerp(Zn.set("#a89a80"),Gt*.5)}T.color.setRGB(Ot(1,.13,An),Ot(1,.2,An),Ot(1,.36,An)),At.color.setRGB(Ot(1,.03,An),Ot(1,.035,An),Ot(1,.045,An)),it.envMapIntensity=Ot(.04,.42,An)*(1-tr*.35),st.envMapIntensity=Ot(.05,.95,An)*(1-tr*.3),Ct.color.setScalar(Ot(1,.8,An)),Ht.opacity=.13*w;for(let Gt of mt)Gt.emissiveIntensity=.55*w;z.color.set("#59627a").lerp(Zn.set("#3a4048"),An),Nt.opacity=.5*w,X.material.opacity=yn(.55,1,w),X.visible=w>.5,j.intensity=w*300,Ds.material.opacity=(.15+.75*w)*(di?.5:1)}let li=0;function U0(M){let _=Aa(Ue-b.position.z);li=jr?_:li+(_-li)*Math.min(1,M*5),P.material.color.copy(W.hor.value).lerp(Zn.set("#1d2740").lerp(nf.set("#ffffff"),An),.7),!(li<.01)&&(tt.intensity*=1-li,C.intensity=Ot(C.intensity,.85,li),C.color.lerp(Zn.set("#ffe6bf"),li),C.groundColor.lerp(Zn.set("#6a5c48"),li),D.fog.color.lerp(Zn.set("#1c1915"),li),At.color.lerp(Zn.setRGB(1,1,1),li),it.envMapIntensity*=1-li*.8,st.envMapIntensity*=1-li*.85,Ht.opacity=Math.max(Ht.opacity,.13*li),j.intensity=Math.max(j.intensity,240*li),Ds.material.opacity=Math.max(Ds.material.opacity,.7*li))}function Yu(){Wu=Fc?0:s(".r3-b").offsetHeight;let M=t,_=(B,pt)=>{let vt=s(B);vt.textContent!==pt&&(vt.textContent=pt)},E=B=>String(B).padStart(2,"0"),L,w;if(M.done)L="Arrived",w=M.st[M.st.length-1][0];else if(M.halt>=0){let B=Math.max(0,Math.round(M.left*3600));L="Stopped, leaves in "+(B>=3600?Math.floor(B/3600)+" h "+Math.floor(B%3600/60)+" min":Math.floor(B/60)+":"+E(B%60)),w=M.st[M.halt][0]}else{let B=Math.max(0,M.nx[2]-M.km);L=`Next stop in ${B<10?B.toFixed(1):Math.round(B)} km`,w=M.nx[0]}{let B=jt(Ue+Ye/2-20),pt=Ue+Ye/2-20,vt=_t.find(qt=>qt[4]&&pt>qt[0]&&pt<qt[1]),ne=qt=>qt>=1?qt.toFixed(1)+" km":Math.round(qt*100)*10+" m";_("[data-rt]",B?(B[2]||"Tunnel")+", "+ne(B[3]):vt?vt[4]:Dt),_("[data-ld]",M.land||"")}_("[data-v]",String(Math.round(M.kmh))),_("[data-nl]",L),_("[data-nx]",w),_("[data-q]",(M.pct*100).toFixed(1)+"%");let St=M.info||{},Mt=St.max||160,Gt=Je(M.kmh/Mt);_("[data-a]",(St.done||Math.round(M.km))+" km done"),_("[data-b]",(St.left||Math.round(Math.max(0,M.tot-M.km)))+" km left"),sf(),_("[data-mx]","up to "+Mt),s("[data-g]").setAttribute("stroke-dasharray",(Gt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Gt-90).toFixed(1)}deg)`,_("[data-st]",St.status||""),_("[data-tr]",St.trip||""),_("[data-al]",St.all||""),s("[data-f]").style.width=(M.km/M.tot*100).toFixed(3)+"%"}let Ea=i.details!=null?i.details:n.clientWidth>900,Fc=!1,Zu=0,Ju=M=>{Fc=M,n.classList.toggle("z",M);let _=s(".r3-h");clearTimeout(Zu),_.classList.toggle("y",M),M&&(r.focus({preventScroll:!0}),Zu=setTimeout(()=>_.classList.remove("y"),2200))},$u=()=>{s("[data-dt]").hidden=!Ea,s("[data-i]").setAttribute("aria-pressed",Ea)},oy=()=>Mi==="auto"?(t.T?t.T.dl:1)<.5:Mi==="night",Ar="auto",Ki=0,xs=0,ay=!1,F0=()=>Ar==="auto"?t.wx||"clear":Ar;function ju(){let M=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[Ar],E={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[Ar];M.innerHTML=ey[Ar]+`<span>${_}</span>`,M.title=Ar==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),M.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${E}`)}let O0=e.saver?450:e.phone?800:1500,Tr={cp:{value:new Bt},of:{value:new Bt},vl:{value:new Bt},op:{value:0},sd:{value:0},c:{value:new qe}},Ku=new is({uniforms:Tr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),Qu=(()=>{let M=new qn,_=[],E=[];for(let w=0;w<O0;w++){let St=Ke(w,1),Mt=Ke(w,2),Gt=Ke(w,3);_.push(St,Mt,Gt,St,Mt,Gt),E.push(0,1)}M.setAttribute("position",new ln(_,3)),M.setAttribute("e",new ln(E,1));let L=new $o(M,Ku);return L.frustumCulled=!1,L.visible=!1,D.add(L),Ai.push(M,Ku),L})();function B0(M){let _=jr||e.reduced?1:Math.min(1,M*.9),E=F0();Ki+=((E==="rain"?1:0)-Ki)*_,xs+=((E==="fog"?1:0)-xs)*_;let L=Math.max(Ki*.8,xs*.9);if(D.fog.near=Ot(220,xs>Ki?14:70,Math.max(Ki,xs)),D.fog.far=Ot(e.saver?680:1080,xs>Ki?230:560,Math.max(Ki,xs)),k.color.setScalar(1-.2*Ki),L<.01)return;Zn.set("#1a2233").lerp(nf.set(xs>Ki?"#cfd6da":"#9aa7b0"),An),W.hor.value.lerp(Zn,L),W.top.value.lerp(Zn.multiplyScalar(xs>Ki?.97:.8),L),W.sunC.value.multiplyScalar(1-L),D.fog.color.copy(W.hor.value),y.material.color.lerp(W.hor.value,xs>Ki?.96*L:.75*L),tt.intensity*=1-.85*L,C.intensity*=1-.08*L,C.color.lerp(Zn.set("#c4ccd4").multiplyScalar(Ot(.6,1,An)),L*.6),X.material.opacity*=1-L,st.envMapIntensity*=1-.5*L;let w=.35*L*An;At.color.lerp(Zn.setRGB(1,1,1),w),Ds.material.opacity=Math.max(Ds.material.opacity,.55*L)}function k0(){let M=Ki*(1-li)*(1-Aa(Ue-b.position.z));if(Qu.visible=M>.02,!Qu.visible)return;let _=Tr.vl.value.set(1.2,-11,Je(ls,0,16)),E=Math.min(.1,td);Tr.of.value.addScaledVector(_,E);let L=Tr.of.value;L.set(L.x%34,L.y%20,L.z%34),Tr.cp.value.copy(b.position),Tr.op.value=.62*M,Tr.sd.value=dn===5?Ns:0,Tr.c.value.set("#7f8ca0").lerp(Zn.set("#e6eef4"),An)}let td=0;function sf(){let M=s("[data-dn]"),_=new Date,E=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),L=Mi+E;M.dataset.k!==L&&(M.dataset.k=L,M.innerHTML=(Mi==="auto"?ny:Mi==="day"?iy:sy)+`<span>${Mi==="auto"?"Live "+E:Mi==="day"?"Day":"Night"}</span>`,M.title=Mi==="auto"?"Light follows the real time of day":Mi==="day"?"Always day":"Always night",M.setAttribute("aria-label",Mi==="auto"?`Light: live time, ${E}. Switch to day`:Mi==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let ed=null,nd=()=>ed||(ed=jn.reduce((M,_)=>_.off<M.off?_:M,jn[0]));function id(M){if(So=3,I=M===8?O+60:S+(Ye>300?120:0),G=M===8?S+(Ye>300?120:0):O,M===5&&(dn===5||!Ns)&&(Ns=Ns?-Ns:Re(ie(Ue),"sea")>.4&&!(h&&!a)?1:-1),M===6&&(wr=null),M===dn){Object.assign(nr[M],er[M]);return}ba={p:b.position.clone(),t:wo.clone(),f:b.fov},Ji=e.reduced?1:0,dn=M,M>4&&Ji<1&&M!==6&&(Ji=1),M===4&&Kr()>.5&&(nr[4].yaw=2.86,nr[4].pit=.06),n.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===M))}function z0(){let M=n.clientWidth,_=n.clientHeight,E=e.dpr();!M||!_||M===Sa&&_===wa&&E===Gu||(Sa=M,wa=_,Gu=E,o.setPixelRatio(E),o.setSize(M,_,!1),b.aspect=M/_)}function sd(M){if(Dc)return;tf=requestAnimationFrame(sd);let _=e.fps();if(!_||M-Lc<1e3/_-3)return;let E=Lc?Math.min(.5,(M-Lc)/1e3):0,L=Math.min(.1,E);Lc=M,$i+=L;let w=i.get();if(!w){i.close();return}t=w,t.key!==Ut&&(de(),jr=!0);let St=t.km*lt;if(ls+=(t.kmh/3.6*(lt/1e3)-ls)*Math.min(1,L*4),jr||Math.abs(St-Ue)>400){if(jr)for(let $t of[...Qt.values()])wn($t);Ue=St,Qn(Ue,99),s(".r3-l").classList.add("x"),jr=!1}else t.halt>=0||t.done?Ue+=(St-Ue)*Math.min(1,L*3):(Ue+=ls*L,Ue+=(St-Ue)*Math.min(1,L*1.5));Qn(Ue,1),z0();for(let $t of Qt.values())$t.g.position.set($t.cx-po(Ue),0,Ue-$t.s0);bo+=((t.halt>=0?t.doors:t.done&&En.in&&En.ti>2&&En.ti<60?1:0)-bo)*Math.min(1,L*6);for(let $t of jn){let Kt=mo(Ue,$t.off),ce=$t.h||8,le=an(Kt+ce,0,0),pe=an(Kt-ce,0,0);if($t.g.position.set((le.x+pe.x)/2,ls>1?Math.sin($i*6+$t.off)*.012:0,(le.z+pe.z)/2),$t.g.rotation.y=Math.atan2(pe.x-le.x,pe.z-le.z),$t.sl)$t.sl[0].position.z=-bo*p.DH*.94,$t.sl[1].position.z=bo*p.DH*.94;else if($t.d)$t.d.position.z=bo*1.24;else if($t.leaf)for(let Ve of $t.leaf)Ve.rotation.y=bo*1.45*(Ve.userData.k||1)}In(Ue-Hu),Hu=Ue;for(let $t of Qt.values())for(let Kt of $t.T)Kt.rotation.z=Kt.userData.a+$i*.2094;if(M0(E),i.metro&&R0(E),a&&(b0(),T0(E),w0(E),E0(),Pn()),dn===4&&(So+=E,!e.reduced&&!Er.size&&So>(Kr()>.5?15:3))){let $t=nr[4],Kt=Kr(),ce=Math.min(1,E*1.2)*Kt;$t.yaw+=E*.16*yn(3,5,So)*(1-Kt)+(Math.round(($t.yaw-2.86)/6.2832)*6.2832+2.86-$t.yaw)*ce,$t.pit+=(.06-$t.pit)*ce}{let $t=jt(Ue+Ye/2,0),Kt=dn===3&&$t&&Ue-Ye/2>$t[0]+10&&Ue+Ye/2<$t[1]-70?1:0;Kt!==ef&&(ef=Kt,Ji=1)}let Mt=P0(dn);if(Ji<1&&ba){Ji=Math.min(1,Ji+E/1.3);let $t=Ji*Ji*(3-2*Ji);b.position.lerpVectors(ba.p,Mt.p,$t),wo.lerpVectors(ba.t,Mt.t,$t),b.fov=Ot(ba.f,Mt.f,$t)}else b.position.copy(Mt.p),wo.copy(Mt.t),b.fov=Mt.f;Nc+=((dn===2?Kr()*yn(.25,.9,nr[2].d)*Wu:0)-Nc)*(jr||e.reduced?1:Math.min(1,E*3)),b.lookAt(wo),Nc>1?b.setViewOffset(Sa,wa,0,Nc,Sa,wa):(b.clearViewOffset(),b.updateProjectionMatrix()),V.position.set(b.position.x,0,b.position.z),X.position.copy(V.position),y.position.copy(V.position);let Gt=ie(Ue),B=(Gt[0].sn?1-Gt[2]:0)+(Gt[1].sn?Gt[2]:0);P.visible=B>.4,P.position.copy(b.position).setY(0);let pt=30+Re(Gt,"far")*1.5;if(y.scale.y=y.scale.y<5?pt:y.scale.y+(pt-y.scale.y)*Math.min(1,L*.4),P.scale.y=y.scale.y,N0(E),td=E,B0(E),U0(E),tt.castShadow&&Vu!==dn){Vu=dn;let $t=tt.shadow.camera,Kt=dn===3?210:75;$t.left=$t.bottom=-Kt,$t.right=$t.top=Kt,$t.updateProjectionMatrix()}let vt=mo(Ue,Ye/2),ne=an(vt+.1,0,Tc),qt=an(vt+60,0,-1);j.position.copy(ne),j.target.position.copy(qt),Ds.position.copy(ne),Ds.lookAt(b.position),Ds.visible=dn!==1&&b.position.clone().sub(ne).dot(qt.sub(ne))>0,jn[0].g.visible=dn!==1||Ji<.85;{let $t=nd();$t!==jn[0]?$t.g.visible=dn!==8||Ji<.85:dn===8&&($t.g.visible=Ji<.85)}if(dn===8){let $t=mo(Ue,-Ye/2);j.position.copy(an($t-.2,0,3)),j.target.position.copy(an($t-60,0,-.5)),j.intensity*=.45}if((Sr!==jn[0]&&Sr!==nd()||dn===5)&&(Sr.g.visible=dn!==5),ji.visible=dn===5,dn===5){ji.position.copy(Sr.g.position),ji.rotation.y=Sr.g.rotation.y,ji.position.x+=Math.sin(ji.rotation.y)*Uc,ji.position.z+=Math.cos(ji.rotation.y)*Uc,ji.children[0].visible=Ns>0,ji.children[1].visible=Ns<0;let $t=Ot(.34,.8,An)*(1-.35*li);Ta.color.setRGB($t,$t*.97,$t*.92),ji.children[1].material.color.copy(Ta.color)}(dn===5||dn===1||dn===8)&&(Ds.visible=!1),k0(),o.render(D,b),M-zu>120&&(zu=M,Yu(),i.cam&&i.cam({mode:dn,deep:li,rain:Ki*(1-li),fog:xs,away:dn===6&&wr!=null?Math.max(0,Math.abs(Ue-wr)-Ye/2):0}))}let Er=new Map,Ra=0,Ao=null,G0=()=>dn===0||dn===3||dn===4,rd=(M,_)=>{let E=nr[dn];So=0,G0()?(E.yaw+=M,E.pit=Je(E.pit+_,dn===3?.2:dn===4?-.04:.03,1.5)):dn===5?(E.yaw=Je(E.yaw-M*.5,-1.1,1.1),E.pit=Je(E.pit-_*.4,-.3,.3)):(E.yaw=Je(E.yaw-M*.5,-.9,.9),E.pit=Je(E.pit-_*.4,-.16,.14))},rf=M=>{let _=nr[dn];So=0,dn===0?_.d=Je(_.d*M,9,90):dn===4?_.d=Je(_.d*M,6.5,260):dn===6?_.d=Je(_.d*M,.5,2):dn===2?_.d=Je(_.d*M,.24,1.8):dn===3&&(_.d=Je(_.d*M,a?35:70,Math.max(330,Ye*1.1)))};r.addEventListener("pointerdown",M=>{try{r.setPointerCapture(M.pointerId)}catch{}Er.set(M.pointerId,[M.clientX,M.clientY]),Ra=0,Ao=Er.size===1&&M.button===0?[M.clientX,M.clientY,M.timeStamp]:null}),r.addEventListener("pointermove",M=>{let _=Er.get(M.pointerId);if(!_)return;let E=M.clientX-_[0],L=M.clientY-_[1];if(Er.set(M.pointerId,[M.clientX,M.clientY]),Er.size===2){let[w,St]=[...Er.values()],Mt=Math.hypot(w[0]-St[0],w[1]-St[1]);Ra&&rf(Ra/Mt),Ra=Mt}else rd(E*.006,L*.005)});let od=M=>{Er.delete(M.pointerId),Ra=0};r.addEventListener("pointerup",M=>{od(M),Ao&&M.timeStamp-Ao[2]<350&&Math.hypot(M.clientX-Ao[0],M.clientY-Ao[1])<8&&Ju(!Fc),Ao=null}),r.addEventListener("pointercancel",od),r.addEventListener("wheel",M=>{M.preventDefault(),rf(Math.exp(M.deltaY*.001))},{passive:!1}),n.addEventListener("click",M=>{let _=M.target.closest("button");_&&(_.dataset.c!=null?id(+_.dataset.c):_.hasAttribute("data-tt")?i.timetable():_.hasAttribute("data-i")?(Ea=!Ea,$u(),i.onDetails&&i.onDetails(Ea)):_.hasAttribute("data-x")?i.close():_.hasAttribute("data-wx")?(Ar={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[Ar],ju()):_.hasAttribute("data-dn")&&(Mi={auto:"day",day:"night",night:"auto"}[Mi],sf()))});function ad(M){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,E={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[M.key];if(Fc&&(M.key==="Escape"||M.key==="Tab"))M.preventDefault(),Ju(!1);else if(M.key==="Escape")M.preventDefault(),i.close();else if(/^[1-9]$/.test(M.key))id(m0[+M.key-1][0]);else if(E&&_===r)M.preventDefault(),rd(...E);else if(_===r&&/^[+=-]$/.test(M.key))rf(M.key==="-"?1.1:.9);else if(M.key==="Tab"){let L=[...n.querySelectorAll("button,canvas")],w=L.indexOf(_);M.preventDefault(),L[(w+(M.shiftKey?L.length-1:1)+L.length)%L.length].focus()}M.stopImmediatePropagation()}addEventListener("keydown",ad,!0),r.addEventListener("webglcontextlost",M=>{M.preventDefault(),Dc||i.close("lost")}),$u(),sf(),de(),ju(),Yu(),s("[data-x]").focus({preventScroll:!0});let V0=setTimeout(()=>{tf=requestAnimationFrame(sd)},60);return{el:n,close(){if(!Dc){Dc=!0,clearTimeout(V0),cancelAnimationFrame(tf),removeEventListener("keydown",ad,!0);for(let M of[...Qt.values()])wn(M);for(let M of Ai)M.dispose();for(let M of[V,X,y,P])M.geometry.dispose(),M.material.dispose();for(let M of[kt,k,T,F,z,it,At,Nt,Ht,at,q,J,N])M.dispose();tt.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:Qt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{Ob as open};
