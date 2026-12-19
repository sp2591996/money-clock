/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js cf2c8f10486e. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var Ld=0,Pu=1,Dd=2;var no=1,Nd=2,Zo=3,Dr=0,bi=1,Oi=2,io=0,Jo=1,Nr=2,Lu=3,Du=4,Ud=5;var so=100,Fd=101,Od=102,Bd=103,kd=104,zd=200,Gd=201,Vd=202,Hd=203,Nu=204,Uu=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,Jd=211,$d=212,jd=213,Kd=214,sl=0,rl=1,ol=2,No=3,al=4,cl=5,ll=6,hl=7,Ul=0,Qd=1,tp=2,ks=0,Fu=1,Ou=2,Bu=3,ku=4,zu=5,Gu=6,Vu=7;var Hu=300,ro=301,$o=302,jo=303,Fl=304,Uo=1e3,Ls=1001,ul=1002,gi=1003,ep=1004;var ec=1005;var Di=1006,Ol=1007;var cr=1008;var Bi=1009,Wu=1010,Xu=1011,Ko=1012,Bl=1013,Ms=1014,ss=1015,bs=1016,kl=1017,zl=1018,oo=1020,qu=35902,Yu=35899,Zu=1021,Ju=1022,Ss=1023,rr=1026,lr=1027,Gl=1028,Vl=1029,Ur=1030,Hl=1031;var Wl=1033,nc=33776,ic=33777,sc=33778,rc=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,$l=37492,jl=37496,Kl=37488,Ql=37489,oc=37490,th=37491,eh=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,ch=37815,lh=37816,hh=37817,uh=37818,fh=37819,dh=37820,ph=37821,mh=36492,gh=36494,xh=36495,_h=36283,yh=36284,ac=36285,vh=36286;var Pa=2300,fl=2301,nl=2302,bu=2303,Su=2400,wu=2401,Au=2402;var np=3200;var cc=0,ip=1,hr="",Mi="srgb",La="srgb-linear",Da="linear",In="srgb";var il=7680;var sp=519,rp=512,op=513,ap=514,$u=515,cp=516,lp=517,ju=518,Ku=519,hp=35044;var Qu="300 es",is=2e3,Fo=2001;function U0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){let i=Na("canvas");return i.style.display="block",i}var ed={},Oo=null;function tf(...i){let t="THREE."+i.shift();Oo?Oo("log",t,...i):console.log(t,...i)}function fp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=fp(i);let t="THREE."+i.shift();if(Oo)Oo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function tn(...i){i=fp(i);let t="THREE."+i.shift();if(Oo)Oo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ia(...i){let t=i.join(" ");t in ed||(ed[t]=!0,Ze(...i))}function dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pp={[sl]:sl,[ol]:ll,[al]:al,[No]:cl,[rl]:rl,[ll]:ol,[hl]:hl,[cl]:No},Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,Ua=180/Math.PI;function lc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ai[i&255]+Ai[i>>8&255]+Ai[i>>16&255]+Ai[i>>24&255]+"-"+Ai[t&255]+Ai[t>>8&255]+"-"+Ai[t>>16&15|64]+Ai[t>>24&255]+"-"+Ai[e&63|128]+Ai[e>>8&255]+"-"+Ai[e>>16&255]+Ai[e>>24&255]+Ai[n&255]+Ai[n>>8&255]+Ai[n>>16&255]+Ai[n>>24&255]).toLowerCase()}function Mn(i,t,e){return Math.max(t,Math.min(e,i))}function O0(i,t){return(i%t+t)%t}function tu(i,t,e){return(1-e)*i+e*t}function mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ef(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(i,t){if(t.constructor===Float32Array)return i;let e=ef(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function k0(i,t){if(t.constructor===Float32Array)return i;let e=ef(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var af=class af{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Mn(this.x,t.x,e.x),this.y=Mn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Mn(this.x,t,e),this.y=Mn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};af.prototype.isVector2=!0;var _n=af,Ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*x;m<0&&(f=-f,u=-u,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),N=Math.sin(M);p=Math.sin(p*M)/N,a=Math.sin(a*M)/N,l=l*p+f*a,c=c*p+u*a,h=h*p+g*a,d=d*p+x*a}else{l=l*p+f*a,c=c*p+u*a,h=h*p+g*a,d=d*p+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cf=class cf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Mn(this.x,t.x,e.x),this.y=Mn(this.y,t.y,e.y),this.z=Mn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Mn(this.x,t,e),this.y=Mn(this.y,t,e),this.z=Mn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cf.prototype.isVector3=!0;var zt=cf,eu=new zt,nd=new Ns,lf=class lf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],N=s[4],T=s[7],k=s[2],D=s[5],b=s[8];return r[0]=o*x+a*M+l*k,r[3]=o*m+a*N+l*D,r[6]=o*p+a*T+l*b,r[1]=c*x+h*M+d*k,r[4]=c*m+h*N+d*D,r[7]=c*p+h*T+d*b,r[2]=f*x+u*M+g*k,r[5]=f*m+u*N+g*D,r[8]=f*p+u*T+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return Ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return Ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lf.prototype.isMatrix3=!0;var nn=lf,nu=new nn,id=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let i={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===In&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===In&&(s.r=Do(s.r),s.g=Do(s.g),s.b=Do(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hr?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[La]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:id,fromXYZ:sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:n,transfer:In,toXYZ:id,fromXYZ:sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),i}var xn=z0();function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Do(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yo,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yo===void 0&&(yo=Na("canvas")),yo.width=t.width,yo.height=t.height;let s=yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sr(e[n]/255)*255):e[n]=sr(e[n]);return{data:e,width:t.width,height:t.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},G0=0,Bo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=lc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var V0=0,su=new zt,Ni=class i extends Ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=Di,o=cr,a=Ss,l=Bi,c=i.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=lc(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _n(0,0),this.repeat=new _n(1,1),this.center=new _n(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ze(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ni.DEFAULT_IMAGE=null;Ni.DEFAULT_MAPPING=Hu;Ni.DEFAULT_ANISOTROPY=1;var hf=class hf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,T=(u+1)/2,k=(p+1)/2,D=(h+f)/4,b=(d+x)/4,C=(g+m)/4;return N>T&&N>k?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=D/n,r=b/n):T>k?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=D/s,r=C/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=b/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Mn(this.x,t.x,e.x),this.y=Mn(this.y,t.y,e.y),this.z=Mn(this.z,t.z,e.z),this.w=Mn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Mn(this.x,t,e),this.y=Mn(this.y,t,e),this.z=Mn(this.z,t,e),this.w=Mn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hf.prototype.isVector4=!0;var Vn=hf,pl=class extends Ds{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Vn(0,0,t,e),this.scissorTest=!1,this.viewport=new Vn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ni({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends Ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nl=class Nl{constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),o=1/vo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H0,t,W0)}lookAt(t,e,n){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Sr.crossVectors(n,Xi),Sr.lengthSq()===0&&(Math.abs(n.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Sr.crossVectors(n,Xi)),Sr.normalize(),Pc.crossVectors(Xi,Sr),s[0]=Sr.x,s[4]=Pc.x,s[8]=Xi.x,s[1]=Sr.y,s[5]=Pc.y,s[9]=Xi.y,s[2]=Sr.z,s[6]=Pc.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],N=n[7],T=n[11],k=n[15],D=s[0],b=s[4],C=s[8],et=s[12],$=s[1],Y=s[5],G=s[9],X=s[13],y=s[2],I=s[6],Z=s[10],R=s[14],O=s[3],A=s[7],L=s[11],B=s[15];return r[0]=o*D+a*$+l*y+c*O,r[4]=o*b+a*Y+l*I+c*A,r[8]=o*C+a*G+l*Z+c*L,r[12]=o*et+a*X+l*R+c*B,r[1]=h*D+d*$+f*y+u*O,r[5]=h*b+d*Y+f*I+u*A,r[9]=h*C+d*G+f*Z+u*L,r[13]=h*et+d*X+f*R+u*B,r[2]=g*D+x*$+m*y+p*O,r[6]=g*b+x*Y+m*I+p*A,r[10]=g*C+x*G+m*Z+p*L,r[14]=g*et+x*X+m*R+p*B,r[3]=M*D+N*$+T*y+k*O,r[7]=M*b+N*Y+T*I+k*A,r[11]=M*C+N*G+T*Z+k*L,r[15]=M*et+N*X+T*R+k*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15],M=l*u-c*f,N=a*u-c*d,T=a*f-l*d,k=o*u-c*h,D=o*f-l*h,b=o*d-a*h;return e*(x*M-m*N+p*T)-n*(g*M-m*k+p*D)+s*(g*N-x*k+p*b)-r*(g*T-x*D+m*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=e*a-n*o,N=e*l-s*o,T=e*c-r*o,k=n*l-s*a,D=n*c-r*a,b=s*c-r*l,C=h*x-d*g,et=h*m-f*g,$=h*p-u*g,Y=d*m-f*x,G=d*p-u*x,X=f*p-u*m,y=M*X-N*G+T*Y+k*$-D*et+b*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/y;return t[0]=(a*X-l*G+c*Y)*I,t[1]=(s*G-n*X-r*Y)*I,t[2]=(x*b-m*D+p*k)*I,t[3]=(f*D-d*b-u*k)*I,t[4]=(l*$-o*X-c*et)*I,t[5]=(e*X-s*$+r*et)*I,t[6]=(m*T-g*b-p*N)*I,t[7]=(h*b-f*T+u*N)*I,t[8]=(o*G-a*$+c*C)*I,t[9]=(n*$-e*G-r*C)*I,t[10]=(g*D-x*T+p*M)*I,t[11]=(d*T-h*D-u*M)*I,t[12]=(a*et-o*Y-l*C)*I,t[13]=(e*Y-n*et+s*C)*I,t[14]=(x*N-g*k-m*M)*I,t[15]=(h*k-d*N+f*M)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,x=o*h,m=o*d,p=a*d,M=l*c,N=l*h,T=l*d,k=n.x,D=n.y,b=n.z;return s[0]=(1-(x+p))*k,s[1]=(u+T)*k,s[2]=(g-N)*k,s[3]=0,s[4]=(u-T)*D,s[5]=(1-(f+p))*D,s[6]=(m+M)*D,s[7]=0,s[8]=(g+N)*b,s[9]=(m-M)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vo.set(s[0],s[1],s[2]).length(),a=vo.set(s[4],s[5],s[6]).length(),l=vo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ms.copy(this);let c=1/o,h=1/a,d=1/l;return ms.elements[0]*=c,ms.elements[1]*=c,ms.elements[2]*=c,ms.elements[4]*=h,ms.elements[5]*=h,ms.elements[6]*=h,ms.elements[8]*=d,ms.elements[9]*=d,ms.elements[10]*=d,e.setFromRotationMatrix(ms),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=is,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===is)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=is,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===is)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Nl.prototype.isMatrix4=!0;var bn=Nl,vo=new zt,ms=new bn,H0=new zt(0,0,0),W0=new zt(1,1,1),Sr=new zt,Pc=new zt,Xi=new zt,rd=new bn,od=new Ns,Us=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return od.setFromEuler(this),this.setFromQuaternion(od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Us.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X0=0,ad=new zt,Mo=new Ns,Qs=new bn,Lc=new zt,Sa=new zt,q0=new zt,Y0=new Ns,cd=new zt(1,0,0),ld=new zt(0,1,0),hd=new zt(0,0,1),ud={type:"added"},Z0={type:"removed"},bo={type:"childadded",child:null},ru={type:"childremoved",child:null},ri=class i extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=lc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new zt,e=new Us,n=new Ns,s=new zt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bn},normalMatrix:{value:new nn}}),this.matrix=new bn,this.matrixWorld=new bn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(cd,t)}rotateY(t){return this.rotateOnAxis(ld,t)}rotateZ(t){return this.rotateOnAxis(hd,t)}translateOnAxis(t,e){return ad.copy(t).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cd,t)}translateY(t){return this.translateOnAxis(ld,t)}translateZ(t){return this.translateOnAxis(hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lc.copy(t):Lc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qs.lookAt(Sa,Lc,this.up):Qs.lookAt(Lc,Sa,this.up),this.quaternion.setFromRotationMatrix(Qs),s&&(Qs.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(Qs),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(tn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ud),bo.child=t,this.dispatchEvent(bo),bo.child=null):tn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z0),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ud),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ri.DEFAULT_UP=new zt(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new zt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new zt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new zt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new zt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xn.workingColorSpace){if(t=O0(t,1),e=Mn(e,0,1),n=Mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ou(o,r,t+1/3),this.g=ou(o,r,t),this.b=ou(o,r,t-1/3)}return xn.colorSpaceToWorking(this,s),this}setStyle(t,e=Mi){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ze("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ze("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){let n=gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ze("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=Do(t.r),this.g=Do(t.g),this.b=Do(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return xn.workingToColorSpace(Ti.copy(this),t),Math.round(Mn(Ti.r*255,0,255))*65536+Math.round(Mn(Ti.g*255,0,255))*256+Math.round(Mn(Ti.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(Ti.copy(this),e);let n=Ti.r,s=Ti.g,r=Ti.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(Ti.copy(this),e),t.r=Ti.r,t.g=Ti.g,t.b=Ti.b,t}getStyle(t=Mi){xn.workingToColorSpace(Ti.copy(this),t);let e=Ti.r,n=Ti.g,s=Ti.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wr),this.setHSL(wr.h+t,wr.s+e,wr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wr),t.getHSL(Dc);let n=tu(wr.h,Dc.h,e),s=tu(wr.s,Dc.s,e),r=tu(wr.l,Dc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new qe;qe.NAMES=gp;var Ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ka=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Us,this.environmentIntensity=1,this.environmentRotation=new Us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gs=new zt,tr=new zt,au=new zt,er=new zt,So=new zt,wo=new zt,fd=new zt,cu=new zt,lu=new zt,hu=new zt,uu=new Vn,fu=new Vn,du=new Vn,Rr=class i{constructor(t=new zt,e=new zt,n=new zt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gs.subVectors(t,e),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gs.subVectors(s,e),tr.subVectors(n,e),au.subVectors(t,e);let o=gs.dot(gs),a=gs.dot(tr),l=gs.dot(au),c=tr.dot(tr),h=tr.dot(au),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uu.setScalar(0),fu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,n),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,n,s){return gs.subVectors(n,e),tr.subVectors(t,e),gs.cross(tr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gs.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),gs.cross(tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;So.subVectors(s,n),wo.subVectors(r,n),cu.subVectors(t,n);let l=So.dot(cu),c=wo.dot(cu);if(l<=0&&c<=0)return e.copy(n);lu.subVectors(t,s);let h=So.dot(lu),d=wo.dot(lu);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(So,o);hu.subVectors(t,r);let u=So.dot(hu),g=wo.dot(hu);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(wo,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return fd.subVectors(r,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(fd,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(So,o).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fs=class{constructor(t=new zt(1/0,1/0,1/0),e=new zt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xs):xs.fromBufferAttribute(r,o),xs.applyMatrix4(t.matrixWorld),this.expandByPoint(xs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(t.matrixWorld),this.union(Nc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xs),xs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),Uc.subVectors(this.max,wa),Ao.subVectors(t.a,wa),To.subVectors(t.b,wa),Eo.subVectors(t.c,wa),Ar.subVectors(To,Ao),Tr.subVectors(Eo,To),jr.subVectors(Ao,Eo);let e=[0,-Ar.z,Ar.y,0,-Tr.z,Tr.y,0,-jr.z,jr.y,Ar.z,0,-Ar.x,Tr.z,0,-Tr.x,jr.z,0,-jr.x,-Ar.y,Ar.x,0,-Tr.y,Tr.x,0,-jr.y,jr.x,0];return!pu(e,Ao,To,Eo,Uc)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Ao,To,Eo,Uc))?!1:(Fc.crossVectors(Ar,Tr),e=[Fc.x,Fc.y,Fc.z],pu(e,Ao,To,Eo,Uc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nr=[new zt,new zt,new zt,new zt,new zt,new zt,new zt,new zt],xs=new zt,Nc=new Fs,Ao=new zt,To=new zt,Eo=new zt,Ar=new zt,Tr=new zt,jr=new zt,wa=new zt,Uc=new zt,Fc=new zt,Kr=new zt;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Kr.fromArray(i,r);let a=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=t.dot(Kr),c=e.dot(Kr),h=n.dot(Kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ii=new zt,Oc=new _n,$0=0,ys=class extends Ds{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hp,this.updateRanges=[],this.gpuType=ss,this.version=0,this._normalizationScale=t!==void 0?ef(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oc.fromBufferAttribute(this,e),Oc.applyMatrix3(t),this.setXY(e,Oc.x,Oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix3(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):k0(t,this.array)}};var za=class extends ys{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ga=class extends ys{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends ys{constructor(t,e,n){super(new Float32Array(t),e,n)}},j0=new Fs,Aa=new zt,mu=new zt,Os=class{constructor(t=new zt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):j0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(mu)),this.expandByPoint(Aa.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K0=0,ns=new bn,gu=new ri,Ro=new zt,qi=new Fs,Ta=new Fs,mi=new zt,Hn=class i extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=lc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(U0(t)?Ga:za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ns.makeRotationFromQuaternion(t),this.applyMatrix4(ns),this}rotateX(t){return ns.makeRotationX(t),this.applyMatrix4(ns),this}rotateY(t){return ns.makeRotationY(t),this.applyMatrix4(ns),this}rotateZ(t){return ns.makeRotationZ(t),this.applyMatrix4(ns),this}translate(t,e,n){return ns.makeTranslation(t,e,n),this.applyMatrix4(ns),this}scale(t,e,n){return ns.makeScale(t,e,n),this.applyMatrix4(ns),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new zt(-1/0,-1/0,-1/0),new zt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(mi.addVectors(this.boundingBox.min,qi.min),this.boundingBox.expandByPoint(mi),mi.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(mi)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new zt,1/0);return}if(t){let n=this.boundingSphere.center;if(qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(mi.addVectors(qi.min,Ta.min),qi.expandByPoint(mi),mi.addVectors(qi.max,Ta.max),qi.expandByPoint(mi)):(qi.expandByPoint(Ta.min),qi.expandByPoint(Ta.max))}qi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mi.fromBufferAttribute(a,c),l&&(Ro.fromBufferAttribute(t,c),mi.add(Ro)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){tn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ys(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let et=0;et<n.count;et++)a[et]=new zt,l[et]=new zt;let h=new zt,d=new zt,f=new zt,u=new _n,g=new _n,x=new _n,m=new zt,p=new zt;function M(et,$,Y){c[et]=c[$]=c[Y]=1,h.fromBufferAttribute(n,et),d.fromBufferAttribute(n,$),f.fromBufferAttribute(n,Y),u.fromBufferAttribute(r,et),g.fromBufferAttribute(r,$),x.fromBufferAttribute(r,Y),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let G=1/(g.x*x.y-x.x*g.y);isFinite(G)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(G),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(G),a[et].add(m),a[$].add(m),a[Y].add(m),l[et].add(p),l[$].add(p),l[Y].add(p))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let et=0,$=N.length;et<$;++et){let Y=N[et],G=Y.start,X=Y.count;for(let y=G,I=G+X;y<I;y+=3)M(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let T=new zt,k=new zt,D=new zt,b=new zt;function C(et){D.fromBufferAttribute(s,et),b.copy(D);let $=a[et];T.copy($),T.sub(D.multiplyScalar(D.dot($))).normalize(),k.crossVectors(b,$);let G=k.dot(l[et])<0?-1:1;o.setXYZW(et,T.x,T.y,T.z,G)}for(let et=0,$=n.count;et<$;++et)c[et]&&C(et);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ys(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new zt,r=new zt,o=new zt,a=new zt,l=new zt,c=new zt,h=new zt,d=new zt;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new ys(f,h,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xu=new zt,Q0=new zt,tm=new nn,_s=class{constructor(t=new zt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,vs=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=lc(),this.name="",this.type="Material",this.blending=Jo,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Uu,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ze(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ze(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _s().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _n().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _n().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ir=new zt,_u=new zt,Bc=new zt,kc=new zt,zo=class{constructor(t=new zt,e=new zt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ir)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ir.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ir.copy(this.origin).addScaledVector(this.direction,e),ir.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_u.copy(t).add(e).multiplyScalar(.5),Bc.copy(e).sub(t).normalize(),kc.copy(this.origin).sub(_u);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bc),a=kc.dot(this.direction),l=-kc.dot(Bc),c=kc.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_u).addScaledVector(Bc,f),u}intersectSphere(t,e){if(t.radius<0)return null;ir.subVectors(t.center,this.origin);let n=ir.dot(this.direction),s=ir.dot(ir)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ir)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,p=n.x-o.x,M=n.y-o.y,N=n.z-o.z,T=Math.abs(l),k=Math.abs(c),D=Math.abs(h),b,C,et,$,Y,G,X,y,I,Z,R,O;if(T>=k&&T>=D?(et=l,G=d,I=g,O=p,l>=0?(b=c,C=h,$=f,Y=u,X=x,y=m,Z=M,R=N):(b=h,C=c,$=u,Y=f,X=m,y=x,Z=N,R=M)):k>=D?(et=c,G=f,I=x,O=M,c>=0?(b=h,C=l,$=u,Y=d,X=m,y=g,Z=N,R=p):(b=l,C=h,$=d,Y=u,X=g,y=m,Z=p,R=N)):(et=h,G=u,I=m,O=N,h>=0?(b=l,C=c,$=d,Y=f,X=g,y=x,Z=p,R=M):(b=c,C=l,$=f,Y=d,X=x,y=g,Z=M,R=p)),et===0)return null;let A=b/et,L=C/et,B=1/et,lt=$-A*G,St=Y-L*G,it=X-A*I,Lt=y-L*I,Rt=Z-A*O,Ot=R-L*O,Ht=Rt*Lt-Ot*it,at=lt*Ot-St*Rt,Ut=it*St-Lt*lt;if(s){if(Ht<0||at<0||Ut<0)return null}else if((Ht<0||at<0||Ut<0)&&(Ht>0||at>0||Ut>0))return null;let q=Ht+at+Ut;if(q===0)return null;let V=B*(Ht*G+at*I+Ut*O);return(q>0?V<0:V>0)?null:this.at(V/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Us,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dd=new bn,Qr=new zo,zc=new Os,pd=new zt,Gc=new zt,Vc=new zt,Hc=new zt,yu=new zt,Wc=new zt,md=new zt,Xc=new zt,fn=class extends ri{constructor(t=new Hn,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(yu.fromBufferAttribute(d,t),o?Wc.addScaledVector(yu,h):Wc.addScaledVector(yu.sub(e),h))}e.add(Wc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),Qr.copy(t.ray).recast(t.near),!(zc.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(zc,pd)===null||Qr.origin.distanceToSquared(pd)>(t.far-t.near)**2))&&(dd.copy(r).invert(),Qr.copy(t.ray).applyMatrix4(dd),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),N=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let T=M,k=N;T<k;T+=3){let D=a.getX(T),b=a.getX(T+1),C=a.getX(T+2);s=qc(this,p,t,n,c,h,d,D,b,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),N=a.getX(m+1),T=a.getX(m+2);s=qc(this,o,t,n,c,h,d,M,N,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),N=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let T=M,k=N;T<k;T+=3){let D=T,b=T+1,C=T+2;s=qc(this,p,t,n,c,h,d,D,b,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let M=m,N=m+1,T=m+2;s=qc(this,o,t,n,c,h,d,M,N,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function nm(i,t,e,n,s,r,o,a){let l;if(t.side===bi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Dr,a),l===null)return null;Xc.copy(a),Xc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xc);return c<e.near||c>e.far?null:{distance:c,point:Xc.clone(),object:i}}function qc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Gc),i.getVertexPosition(l,Vc),i.getVertexPosition(c,Hc);let h=nm(i,t,e,n,Gc,Vc,Hc,md);if(h){let d=new zt;Rr.getBarycoord(md,Gc,Vc,Hc,d),s&&(h.uv=Rr.getInterpolatedAttribute(s,a,l,c,d,new _n)),r&&(h.uv1=Rr.getInterpolatedAttribute(r,a,l,c,d,new _n)),o&&(h.normal=Rr.getInterpolatedAttribute(o,a,l,c,d,new zt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new zt,materialIndex:0};Rr.getNormal(Gc,Vc,Hc,f.normal),h.face=f,h.barycoord=d}return h}var Va=class extends Ni{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gi,h=gi,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends ys{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Co=new bn,gd=new bn,Yc=[],xd=new Fs,im=new bn,Ea=new fn,Ra=new Os,Bs=class extends fn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Co),xd.copy(t.boundingBox).applyMatrix4(Co),this.boundingBox.union(xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Co),Ra.copy(t.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),gd.multiplyMatrices(n,Co),Ea.matrixWorld=gd,Ea.raycast(t,Yc);for(let o=0,a=Yc.length;o<a;o++){let l=Yc[o];l.instanceId=r,l.object=this,e.push(l)}Yc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(s*this.count),s,this.count,Gl,ss));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},to=new Os,sm=new _n(.5,.5),Zc=new zt,Cr=class{constructor(t=new _s,e=new _s,n=new _s,s=new _s,r=new _s,o=new _s){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=is,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],N=r[13],T=r[14],k=r[15];if(s[0].setComponents(c-o,u-h,p-g,k-M).normalize(),s[1].setComponents(c+o,u+h,p+g,k+M).normalize(),s[2].setComponents(c+a,u+d,p+x,k+N).normalize(),s[3].setComponents(c-a,u-d,p-x,k-N).normalize(),n)s[4].setComponents(l,f,m,T).normalize(),s[5].setComponents(c-l,u-f,p-m,k-T).normalize();else if(s[4].setComponents(c-l,u-f,p-m,k-T).normalize(),e===is)s[5].setComponents(c+l,u+f,p+m,k+T).normalize();else if(e===Fo)s[5].setComponents(l,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),to.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),to.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(to)}intersectsSprite(t){to.center.set(0,0,0);let e=sm.distanceTo(t.center);return to.radius=.7071067811865476+e,to.applyMatrix4(t.matrixWorld),this.intersectsSphere(to)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zc.x=s.normal.x>0?t.max.x:t.min.x,Zc.y=s.normal.y>0?t.max.y:t.min.y,Zc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new bn,gl=class i{constructor(){this.coordinateSystem=is,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cr),n[s].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Go=class extends vs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xl=new zt,_l=new zt,yd=new bn,Ca=new zo,Jc=new Os,vu=new zt,vd=new zt,yl=class extends ri{constructor(t=new Hn,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xl.fromBufferAttribute(e,s-1),_l.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xl.distanceTo(_l);t.setAttribute("lineDistance",new an(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;yd.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),N=$c(this,t,Ca,l,p,M,x);N&&e.push(N)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=$c(this,t,Ca,l,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=$c(this,t,Ca,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=$c(this,t,Ca,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $c(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(xl.fromBufferAttribute(a,s),_l.fromBufferAttribute(a,r),e.distanceSqToSegment(xl,_l,vu,vd)>n)return;vu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vu);if(!(c<t.near||c>t.far))return{distance:c,point:vd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Md=new zt,bd=new zt,Vo=class extends yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Md.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Md.distanceTo(bd);t.setAttribute("lineDistance",new an(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var eo=class extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sd=new bn,Tu=new zo,jc=new Os,Kc=new zt,Ho=class extends ri{constructor(t=new Hn,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(s),jc.radius+=r,t.ray.intersectsSphere(jc)===!1)return;Sd.copy(s).invert(),Tu.copy(t.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,x=u;g<x;g++){let m=c.getX(g);Kc.fromBufferAttribute(d,m),wd(Kc,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,x=u;g<x;g++)Kc.fromBufferAttribute(d,g),wd(Kc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(i,t,e,n,s,r,o){let a=Tu.distanceSqToPoint(i);if(a<e){let l=new zt;Tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wa=class extends Ni{constructor(t=[],e=ro,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Ni{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var or=class extends Ni{constructor(t,e,n=Ms,s,r,o,a=gi,l=gi,c,h=rr,d=1){if(h!==rr&&h!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends or{constructor(t,e=Ms,n=ro,s,r,o=gi,a=gi,l,c=rr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends Ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xo=class i extends Hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(d,2));function g(x,m,p,M,N,T,k,D,b,C,et){let $=T/b,Y=k/C,G=T/2,X=k/2,y=D/2,I=b+1,Z=C+1,R=0,O=0,A=new zt;for(let L=0;L<Z;L++){let B=L*Y-X;for(let lt=0;lt<I;lt++){let St=lt*$-G;A[x]=St*M,A[m]=B*N,A[p]=y,c.push(A.x,A.y,A.z),A[x]=0,A[m]=0,A[p]=D>0?1:-1,h.push(A.x,A.y,A.z),d.push(lt/b),d.push(1-L/C),R+=1}}for(let L=0;L<C;L++)for(let B=0;B<b;B++){let lt=f+B+I*L,St=f+B+I*(L+1),it=f+(B+1)+I*(L+1),Lt=f+(B+1)+I*L;l.push(lt,St,Lt),l.push(St,it,Lt),O+=6}a.addGroup(u,O,et),u+=O,f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zi=class i extends Hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let N=0;N<c;N++){let T=N*d-r;g.push(T,-M,0),x.push(0,0,1),m.push(N/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let N=M+c*p,T=M+c*(p+1),k=M+1+c*(p+1),D=M+1+c*p;u.push(N,T,D),u.push(T,k,D)}this.setIndex(u),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ya=class i extends Hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new zt,f=new zt,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],N=p/n,T=o+N*a,k=t*Math.cos(T),D=Math.sqrt(t*t-k*k),b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let et=C/e,$=s+et*r;d.x=-D*Math.cos($),d.y=k,d.z=D*Math.sin($),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(et+b,1-N),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let N=h[p][M+1],T=h[p][M],k=h[p+1][M],D=h[p+1][M+1];(p!==0||o>0)&&u.push(N,T,D),(p!==n-1||l<Math.PI)&&u.push(T,k,D)}this.setIndex(u),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ao(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ri(i){let t={};for(let e=0;e<i.length;e++){let n=ao(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var xp={clone:ao,merge:Ri},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ao(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new _n().fromArray(s.value);break;case"v3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vl=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ar=class extends vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new _n(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $i=class extends vs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new _n(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Us,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ml=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=t,a=2*e-n;break;case Au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:o=t,l=2*n-e;break;case Au:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,N=(-1-u)*m+(1.5+u)*x+.5*g,T=u*m-u*x;for(let k=0;k!==a;++k)r[k]=p*o[h+k]+M*o[c+k]+N*o[l+k]+T*o[d+k];return r}},wl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Al=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tl=class extends Ir{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let f=a*2,u=t-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],p=u*f+g*2,M=d[p],N=d[p+1],T=t*f+g*2,k=h[T],D=h[T+1],b=lm(n,e,M,k,s);r[g]=_p(b,x,N,D,m)}return r}};function _p(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=_p(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=cm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ji=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qc(t.settings)&&(n.settings={inTangents:Io(t.settings.inTangents,Array),outTangents:Io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case bu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qc(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qc(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(tn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tn("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){tn("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&F0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tn("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=fl;var Pr=class extends ji{constructor(t,e,n){super(t,e,n)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Pa;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="color";var Rl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="number";var Cl=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},Za=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends ji{constructor(t,e,n){super(t,e,n)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Pa;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new Pl,Ll=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends ri{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ja=class extends qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mu=new bn,Rd=new zt,Cd=new zt,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _n(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new bn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new _n(1,1),this._viewportCount=1,this._viewports=[new Vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new zt,el=new Ns,Ps=new zt,ja=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bn,this.projectionMatrix=new bn,this.projectionMatrixInverse=new bn,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tl,el,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Er=new zt,Id=new _n,Pd=new _n,Ei=class extends ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Er.x,Er.y).multiplyScalar(-t/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Er.x,Er.y).multiplyScalar(-t/Er.z)}getViewSize(t,e){return this.getViewBounds(t,Id,Pd),e.subVectors(Pd,Id)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Eu=class extends $a{constructor(){super(new Ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ua*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ka=class extends qo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Qa=class extends ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ru=class extends $a{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tc=class extends qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Po=-90,Lo=1,Yo=class extends ri{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ei(Po,Lo,t,e);s.layers=this.layers,this.add(s);let r=new Ei(Po,Lo,t,e);r.layers=this.layers,this.add(r);let o=new Ei(Po,Lo,t,e);o.layers=this.layers,this.add(o);let a=new Ei(Po,Lo,t,e);a.layers=this.layers,this.add(a);let l=new Ei(Po,Lo,t,e);l.layers=this.layers,this.add(l);let c=new Ei(Po,Lo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dl=class extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sf="\\[\\]\\.:\\/",hm=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",um="[^"+sf.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",rf),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),gm=new RegExp("^"+fm+dm+pm+mm+"$"),xm=["material","materials","bones","map"],Cu=class{constructor(t,e,n){let s=n||On.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},On=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){tn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){tn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){tn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){tn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){tn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){tn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){tn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;tn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){tn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){tn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};On.Composite=Cu;On.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};On.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};On.prototype.GetterByBindingType=[On.prototype._getValue_direct,On.prototype._getValue_array,On.prototype._getValue_arrayElement,On.prototype._getValue_toArray];On.prototype.SetterByBindingTypeAndVersioning=[[On.prototype._setValue_direct,On.prototype._setValue_direct_setNeedsUpdate,On.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[On.prototype._setValue_array,On.prototype._setValue_array_setNeedsUpdate,On.prototype._setValue_array_setMatrixWorldNeedsUpdate],[On.prototype._setValue_arrayElement,On.prototype._setValue_arrayElement_setNeedsUpdate,On.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[On.prototype._setValue_fromArray,On.prototype._setValue_fromArray_setNeedsUpdate,On.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var uf=class uf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uf.prototype.isMatrix2=!0;var Iu=uf;function of(i,t,e,n){let s=_m(n);switch(e){case Zu:return i*t;case Gl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case Ur:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case Ju:return i*t*3/s.components*s.byteLength;case Ss:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case $l:case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:case oc:case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mh:case gh:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ac:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(i){switch(i){case Bi:case Wu:return{byteLength:1,components:1};case Ko:case Xu:case bs:return{byteLength:2,components:1};case kl:case zl:return{byteLength:2,components:4};case Ms:case Bl:case ss:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,y1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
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
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,un={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Am,alphatest_pars_fragment:Tm,aomap_fragment:Em,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Im,begin_vertex:Pm,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:km,color_fragment:zm,color_pars_fragment:Gm,color_pars_vertex:Vm,color_vertex:Hm,common:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:$m,colorspace_pars_fragment:jm,envmap_fragment:Km,envmap_common_pars_fragment:Qm,envmap_pars_fragment:t1,envmap_pars_vertex:e1,envmap_physical_pars_fragment:f1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:c1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:x1,lights_physical_pars_fragment:_1,lights_fragment_begin:y1,lights_fragment_maps:v1,lights_fragment_end:M1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:T1,map_fragment:E1,map_pars_fragment:R1,map_particle_fragment:C1,map_particle_pars_fragment:I1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:L1,morphinstance_vertex:D1,morphcolor_vertex:N1,morphnormal_vertex:U1,morphtarget_pars_vertex:F1,morphtarget_vertex:O1,normal_fragment_begin:B1,normal_fragment_maps:k1,normal_pars_fragment:z1,normal_pars_vertex:G1,normal_vertex:V1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:j1,dithering_fragment:K1,dithering_pars_fragment:Q1,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:cg,skinnormal_vertex:lg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:_g,worldpos_vertex:yg,background_vert:vg,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:wg,cube_frag:Ag,depth_vert:Tg,depth_frag:Eg,distance_vert:Rg,distance_frag:Cg,equirect_vert:Ig,equirect_frag:Pg,linedashed_vert:Lg,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:Ug,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:kg,meshnormal_vert:zg,meshnormal_frag:Gg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:Jg,shadow_vert:$g,shadow_frag:jg,sprite_vert:Kg,sprite_frag:Qg},Ie={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new _n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new _n(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},Gs={basic:{uniforms:Ri([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:un.meshbasic_vert,fragmentShader:un.meshbasic_frag},lambert:{uniforms:Ri([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:un.meshlambert_vert,fragmentShader:un.meshlambert_frag},phong:{uniforms:Ri([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:un.meshphong_vert,fragmentShader:un.meshphong_frag},standard:{uniforms:Ri([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag},toon:{uniforms:Ri([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:un.meshtoon_vert,fragmentShader:un.meshtoon_frag},matcap:{uniforms:Ri([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:un.meshmatcap_vert,fragmentShader:un.meshmatcap_frag},points:{uniforms:Ri([Ie.points,Ie.fog]),vertexShader:un.points_vert,fragmentShader:un.points_frag},dashed:{uniforms:Ri([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:un.linedashed_vert,fragmentShader:un.linedashed_frag},depth:{uniforms:Ri([Ie.common,Ie.displacementmap]),vertexShader:un.depth_vert,fragmentShader:un.depth_frag},normal:{uniforms:Ri([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:un.meshnormal_vert,fragmentShader:un.meshnormal_frag},sprite:{uniforms:Ri([Ie.sprite,Ie.fog]),vertexShader:un.sprite_vert,fragmentShader:un.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:un.background_vert,fragmentShader:un.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:un.backgroundCube_vert,fragmentShader:un.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:un.cube_vert,fragmentShader:un.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:un.equirect_vert,fragmentShader:un.equirect_frag},distance:{uniforms:Ri([Ie.common,Ie.displacementmap,{referencePosition:{value:new zt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:un.distance_vert,fragmentShader:un.distance_frag},shadow:{uniforms:Ri([Ie.lights,Ie.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:un.shadow_vert,fragmentShader:un.shadow_frag}};Gs.physical={uniforms:Ri([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new _n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new _n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new _n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag};var Mh={r:0,b:0,g:0},tx=new bn,Vp=new nn;Vp.set(-1,0,0,0,1,0,0,0,1);function ex(i,t,e,n,s,r){let o=new qe(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(M){let N=M.isScene===!0?M.background:null;if(N&&N.isTexture){let T=M.backgroundBlurriness>0;N=t.get(N,T)}return N}function g(M){let N=!1,T=u(M);T===null?m(o,a):T&&T.isColor&&(m(T,1),N=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?e.buffers.color.setClear(0,0,0,1,r):k==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,N){let T=u(N);T&&T.isCubeTexture?(c===void 0&&(c=new fn(new Xo(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:ao(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(N.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=xn.getTransfer(T.colorSpace)!==In,(h!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new fn(new Zi(2,2),new Ji({name:"BackgroundMaterial",uniforms:ao(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,l.material.toneMapped=xn.getTransfer(T.colorSpace)!==In,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,N){M.getRGB(Mh,nf(i)),e.buffers.color.setClear(Mh.r,Mh.g,Mh.b,N,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,N=1){o.set(M),a=N,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:x,dispose:p}}function nx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(Y,G,X,y,I){let Z=!1,R=d(Y,y,X,G);r!==R&&(r=R,c(r.object)),Z=u(Y,y,X,I),Z&&g(Y,y,X,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,T(Y,G,X,y),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(Y){return i.bindVertexArray(Y)}function h(Y){return i.deleteVertexArray(Y)}function d(Y,G,X,y){let I=y.wireframe===!0,Z=n[G.id];Z===void 0&&(Z={},n[G.id]=Z);let R=Y.isInstancedMesh===!0?Y.id:0,O=Z[R];O===void 0&&(O={},Z[R]=O);let A=O[X.id];A===void 0&&(A={},O[X.id]=A);let L=A[I];return L===void 0&&(L=f(l()),A[I]=L),L}function f(Y){let G=[],X=[],y=[];for(let I=0;I<e;I++)G[I]=0,X[I]=0,y[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:y,object:Y,attributes:{},index:null}}function u(Y,G,X,y){let I=r.attributes,Z=G.attributes,R=0,O=X.getAttributes();for(let A in O)if(O[A].location>=0){let B=I[A],lt=Z[A];if(lt===void 0&&(A==="instanceMatrix"&&Y.instanceMatrix&&(lt=Y.instanceMatrix),A==="instanceColor"&&Y.instanceColor&&(lt=Y.instanceColor)),B===void 0||B.attribute!==lt||lt&&B.data!==lt.data)return!0;R++}return r.attributesNum!==R||r.index!==y}function g(Y,G,X,y){let I={},Z=G.attributes,R=0,O=X.getAttributes();for(let A in O)if(O[A].location>=0){let B=Z[A];B===void 0&&(A==="instanceMatrix"&&Y.instanceMatrix&&(B=Y.instanceMatrix),A==="instanceColor"&&Y.instanceColor&&(B=Y.instanceColor));let lt={};lt.attribute=B,B&&B.data&&(lt.data=B.data),I[A]=lt,R++}r.attributes=I,r.attributesNum=R,r.index=y}function x(){let Y=r.newAttributes;for(let G=0,X=Y.length;G<X;G++)Y[G]=0}function m(Y){p(Y,0)}function p(Y,G){let X=r.newAttributes,y=r.enabledAttributes,I=r.attributeDivisors;X[Y]=1,y[Y]===0&&(i.enableVertexAttribArray(Y),y[Y]=1),I[Y]!==G&&(i.vertexAttribDivisor(Y,G),I[Y]=G)}function M(){let Y=r.newAttributes,G=r.enabledAttributes;for(let X=0,y=G.length;X<y;X++)G[X]!==Y[X]&&(i.disableVertexAttribArray(X),G[X]=0)}function N(Y,G,X,y,I,Z,R){R===!0?i.vertexAttribIPointer(Y,G,X,I,Z):i.vertexAttribPointer(Y,G,X,y,I,Z)}function T(Y,G,X,y){x();let I=y.attributes,Z=X.getAttributes(),R=G.defaultAttributeValues;for(let O in Z){let A=Z[O];if(A.location>=0){let L=I[O];if(L===void 0&&(O==="instanceMatrix"&&Y.instanceMatrix&&(L=Y.instanceMatrix),O==="instanceColor"&&Y.instanceColor&&(L=Y.instanceColor)),L!==void 0){let B=L.normalized,lt=L.itemSize,St=t.get(L);if(St===void 0)continue;let it=St.buffer,Lt=St.type,Rt=St.bytesPerElement,Ot=Lt===i.INT||Lt===i.UNSIGNED_INT||L.gpuType===Bl;if(L.isInterleavedBufferAttribute){let Ht=L.data,at=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,Ut=L.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let q=0;q<A.locationSize;q++)p(A.location+q,Ht.meshPerAttribute);Y.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let q=0;q<A.locationSize;q++)m(A.location+q);i.bindBuffer(i.ARRAY_BUFFER,it);for(let q=0;q<A.locationSize;q++)N(A.location+q,lt/A.locationSize,Lt,B,at*Rt,(Ut+lt/A.locationSize*q)*Rt,Ot)}else{if(L.isInstancedBufferAttribute){for(let Ht=0;Ht<A.locationSize;Ht++)p(A.location+Ht,L.meshPerAttribute);Y.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Ht=0;Ht<A.locationSize;Ht++)m(A.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Ht=0;Ht<A.locationSize;Ht++)N(A.location+Ht,lt/A.locationSize,Lt,B,lt*Rt,lt/A.locationSize*Ht*Rt,Ot)}}else if(R!==void 0){let B=R[O];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(A.location,B);break;case 3:i.vertexAttrib3fv(A.location,B);break;case 4:i.vertexAttrib4fv(A.location,B);break;default:i.vertexAttrib1fv(A.location,B)}}}}M()}function k(){et();for(let Y in n){let G=n[Y];for(let X in G){let y=G[X];for(let I in y){let Z=y[I];for(let R in Z)h(Z[R].object),delete Z[R];delete y[I]}}delete n[Y]}}function D(Y){if(n[Y.id]===void 0)return;let G=n[Y.id];for(let X in G){let y=G[X];for(let I in y){let Z=y[I];for(let R in Z)h(Z[R].object),delete Z[R];delete y[I]}}delete n[Y.id]}function b(Y){for(let G in n){let X=n[G];for(let y in X){let I=X[y];if(I[Y.id]===void 0)continue;let Z=I[Y.id];for(let R in Z)h(Z[R].object),delete Z[R];delete I[Y.id]}}}function C(Y){for(let G in n){let X=n[G],y=Y.isInstancedMesh===!0?Y.id:0,I=X[y];if(I!==void 0){for(let Z in I){let R=I[Z];for(let O in R)h(R[O].object),delete R[O];delete I[Z]}delete X[y],Object.keys(X).length===0&&delete n[G]}}}function et(){$(),o=!0,r!==s&&(r=s,c(r.object))}function $(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:et,resetDefaultState:$,dispose:k,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function ix(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Ss&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let C=b===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Bi&&b!==ss&&!C&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:N,maxFragmentUniforms:T,maxSamples:k,samples:D}}function rx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _s,a=new nn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,N=M*4,T=p.clippingState||null;l.value=T,T=h(g,f,N,u);for(let k=0;k!==N;++k)T[k]=e[k];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let N=0,T=u;N!==x;++N,T+=4)o.copy(d[N]).applyMatrix4(M,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var fc=class extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xo(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bi,blending:io});r.uniforms.tEquirect.value=e;let o=new fn(s,r),a=e.minFilter;return e.minFilter===cr&&(e.minFilter=Di),new Yo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vp=256,ox=3,ax=20,Hp=256,Wp=16,cx=3,lx=new zt,hx=new qe,Sh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yo(1,10,null),this._boxMesh=new fn(new Xo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=lx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(hx));let m=new Yo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vp,mp(t))}_fromTexture(t,e){t.mapping===ro||t.mapping===$o?this._setSize(t.image.length===0?vp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mp(t,!1,!1),n=Math.log2(t)-ox;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ro||t.mapping===$o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ux(),this._integrationMaterial=fx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-cx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mp(i,t,e){return new fc(i,{minFilter:cr,generateMipmaps:t,type:bs,colorSpace:La,depthBuffer:e})}function dc(i,t,e){return new Ji({name:i,uniforms:t,vertexShader:un.cube_vert,fragmentShader:e,side:bi,blending:io,depthTest:!1,depthWrite:!1})}function ux(){return dc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hp}u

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
	`)}function fx(){return dc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function dx(){return dc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function bp(){return dc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(){return dc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function px(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===jo||u===Fl)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new fc(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===jo||u===Fl,x=u===ro||u===$o;if(g||x){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Sh(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Sh(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===jo?f.mapping=ro:u===Fl&&(f.mapping=$o),f}function l(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ia("WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,N=m.count>=65535?Ga:za,T=new N(Math.ceil(M/3)*6,1),k=T.array;if(x!==null){let b=x.array;p=x.version;for(let C=0,et=0;C<M;C+=3){let $=b[C+0],Y=b[C+1],G=b[C+2];k[et++]=$,k[et++]=Y,k[et++]=Y,k[et++]=G,k[et++]=G,k[et++]=$}}else{p=m.version;for(let b=0,C=0;b<M;b+=3){let et=b+0,$=b+1,Y=b+2;k[C++]=et,k[C++]=$,k[C++]=$,k[C++]=Y,k[C++]=Y,k[C++]=et}}T.version=p;let D=r.get(g);D&&t.remove(D),r.set(g,T)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function xx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _x(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:tn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,t,e){let n=new WeakMap,s=new Vn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let et=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",et)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],N=0;u===!0&&(N=1),g===!0&&(N=2),x===!0&&(N=3);let T=a.attributes.position.count*N,k=1;T>t.maxTextureSize&&(k=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let D=new Float32Array(T*k*4*d),b=new Fa(D,T,k,d);b.type=ss,b.needsUpdate=!0;let C=N*4;for(let $=0;$<d;$++){let Y=m[$],G=p[$],X=M[$],y=T*k*4*$;for(let I=0;I<Y.count;I++){let Z=I*C;u===!0&&(s.fromBufferAttribute(Y,I),D[y+Z+0]=s.x,D[y+Z+1]=s.y,D[y+Z+2]=s.z,D[y+Z+3]=0),g===!0&&(s.fromBufferAttribute(G,I),D[y+Z+4]=s.x,D[y+Z+5]=s.y,D[y+Z+6]=s.z,D[y+Z+7]=0),x===!0&&(s.fromBufferAttribute(X,I),D[y+Z+8]=s.x,D[y+Z+9]=s.y,D[y+Z+10]=s.z,D[y+Z+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new _n(T,k)},n.set(a,f),a.addEventListener("dispose",et)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Mx={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[zu]:"CUSTOM_TONE_MAPPING"};function bx(i,t,e,n,s,r){let o=new Yi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Hn;h.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new an([0,2,0,0,2,0],2));let d=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fn(h,d),u=new Qa(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,M=null,N=[],T=!1;this.setSize=function(k,D){o.setSize(k,D),a!==null&&a.setSize(k,D),l!==null&&l.setSize(k,D);for(let b=0;b<N.length;b++){let C=N[b];C.setSize&&C.setSize(k,D)}},this.setEffects=function(k){N=k,T=N.length>0&&N[0].isRenderPass===!0;let D=o.width,b=o.height;N.length>0&&a===null&&(a=new Yi(D,b,{type:bs,depthBuffer:!1,stencilBuffer:!1}),l=new Yi(D,b,{type:bs,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&N.some(et=>et.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new or(D,b),r===!0&&(c.format=lr,c.type=oo)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let et=0;et<N.length;et++){let $=N[et];$.setSize&&$.setSize(D,b),C&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(c)}},this.begin=function(k,D){if(m||k.toneMapping===ks&&N.length===0)return!1;if(M=D,D!==null){let b=D.width,C=D.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return T===!1&&k.setRenderTarget(o),p=k.toneMapping,k.toneMapping=ks,!0},this.hasRenderPass=function(){return T},this.end=function(k,D){k.toneMapping=p,m=!0;let b=o,C=a;for(let et=0;et<N.length;et++){let $=N[et];$.enabled!==!1&&($.render(k,C,b,D),$.needsSwap!==!1&&(b=C,C=C===a?l:a))}if(g!==k.outputColorSpace||x!==k.toneMapping){g=k.outputColorSpace,x=k.toneMapping,d.defines={},xn.getTransfer(g)===In&&(d.defines.SRGB_TRANSFER="");let et=Mx[x];et&&(d.defines[et]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,k.setRenderTarget(M),k.render(f,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Xp=new Ni,qp=new or(1,1),Yp=new Xa(1),Zp=new Fa,Jp=new ml,$p=new Wa,wp=[],Ap=[],Tp=new Float32Array(16),Ep=new Float32Array(9),Rp=new Float32Array(4);function ta(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ui(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ah(i,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hi(e,t))return;i.uniform2fv(this.addr,t),ui(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hi(e,t))return;i.uniform3fv(this.addr,t),ui(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hi(e,t))return;i.uniform4fv(this.addr,t),ui(e,t)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ui(e,t)}else{if(hi(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),ui(e,n)}}function Rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ui(e,t)}else{if(hi(e,n))return;Ep.set(n),i.uniformMatrix3fv(this.addr,!1,Ep),ui(e,n)}}function Cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ui(e,t)}else{if(hi(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),ui(e,n)}}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hi(e,t))return;i.uniform2iv(this.addr,t),ui(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hi(e,t))return;i.uniform3iv(this.addr,t),ui(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hi(e,t))return;i.uniform4iv(this.addr,t),ui(e,t)}}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hi(e,t))return;i.uniform2uiv(this.addr,t),ui(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hi(e,t))return;i.uniform3uiv(this.addr,t),ui(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hi(e,t))return;i.uniform4uiv(this.addr,t),ui(e,t)}}function Th(i){return i.version===0&&(i.compareFunction=Ku,i.needsUpdate=!0),i}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(qp):r=Xp,e.setTexture2D(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jp,s)}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(Yp):r=$p,e.setTextureCube(t||r,s)}function Gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zp,s)}function Vx(i){switch(i){case 5126:return Sx;case 35664:return wx;case 35665:return Ax;case 35666:return Tx;case 35674:return Ex;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Hx(i,t){i.uniform1fv(this.addr,t)}function Wx(i,t){let e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function Xx(i,t){let e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function qx(i,t){let e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function Yx(i,t){let e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zx(i,t){let e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jx(i,t){let e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $x(i,t){i.uniform1iv(this.addr,t)}function jx(i,t){i.uniform2iv(this.addr,t)}function Kx(i,t){i.uniform3iv(this.addr,t)}function Qx(i,t){i.uniform4iv(this.addr,t)}function t2(i,t){i.uniform1uiv(this.addr,t)}function e2(i,t){i.uniform2uiv(this.addr,t)}function n2(i,t){i.uniform3uiv(this.addr,t)}function i2(i,t){i.uniform4uiv(this.addr,t)}function s2(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);hi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(qp):o=Xp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function r2(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);hi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jp,r[o])}function o2(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);hi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(Yp):o=$p;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function a2(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);hi(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zp,r[o])}function c2(i){switch(i){case 5126:return Hx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return jx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return t2;case 36294:return e2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return a2}}var pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vx(e.type)}},mf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c2(e.type)}},gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ff=/(\w+)(\])?(\[|\.)?/g;function Cp(i,t){i.seq.push(t),i.map[t.id]=t}function l2(i,t,e){let n=i.name,s=n.length;for(ff.lastIndex=0;;){let r=ff.exec(n),o=ff.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cp(e,c===void 0?new pf(a,i,t):new mf(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new gf(a),Cp(e,d)),e=d}}}var Qo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);l2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ip(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var h2=37297,u2=0;function f2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pp=new nn;function d2(i){xn._getMatrix(Pp,xn.workingColorSpace,i);let t=`mat3( ${Pp.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case In:return[t,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+f2(i.getShaderSource(t),a)}else return r}function p2(i,t){let e=d2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m2={[Fu]:"Linear",[Ou]:"Reinhard",[Bu]:"Cineon",[ku]:"ACESFilmic",[Gu]:"AgX",[Vu]:"Neutral",[zu]:"Custom"};function g2(i,t){let e=m2[t];return e===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new zt;function x2(){xn.getLuminanceCoefficients(bh);let i=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function y2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uc(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xf(i){return i.replace(M2,b2)}function b2(i,t){let e=un[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xf(e)}var S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(S2,w2)}function w2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var A2={[no]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function T2(i){return A2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E2={[$o]:"ENVMAP_MODE_REFRACTION"};function R2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C2={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function I2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C2[i.combine]||"ENVMAP_BLENDING_NONE"}function P2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=T2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R2(e),d=I2(e),f=_2(e),u=y2(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(uc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(uc).join(`
`),m.length>0&&(m+=`
`)):(x=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),m=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ks?"#define TONE_MAPPING":"",e.toneMapping!==ks?un.tonemapping_pars_fragment:"",e.toneMapping!==ks?g2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",un.colorspace_pars_fragment,p2("linearToOutputTexel",e.outputColorSpace),x2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uc).join(`
`)),o=xf(o),o=Dp(o,e),o=Np(o,e),a=xf(a),a=Dp(a,e),a=Np(a,e),o=Up(o),a=Up(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+x+o,N=p+m+a,T=Ip(s,s.VERTEX_SHADER,M),k=Ip(s,s.FRAGMENT_SHADER,N);s.attachShader(g,T),s.attachShader(g,k),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D($){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(T)||"",X=s.getShaderInfoLog(k)||"",y=Y.trim(),I=G.trim(),Z=X.trim(),R=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,k);else{let A=Lp(s,T,"vertex"),L=Lp(s,k,"fragment");tn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+y+`
`+A+`
`+L)}else y!==""?Ze("WebGLProgram: Program Info Log:",y):(I===""||Z==="")&&(O=!1);O&&($.diagnostics={runnable:R,programLog:y,vertexShader:{log:I,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(T),s.deleteShader(k),b=new Qo(s,g),C=v2(s,g)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let et=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return et===!1&&(et=s.getProgramParameter(g,h2)),et},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=k,this}var L2=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yf(t),e.set(t,n)),n}},yf=class{constructor(t){this.id=L2++,this.code=t,this.usedTimes=0}};function D2(i){return i===Ur||i===oc||i===ac}function N2(i,t,e,n,s,r){let o=new Oa,a=new _f,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,C,et,$,Y,G){let X=$.fog,y=Y.geometry,I=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?$.environment:null,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,R=t.get(b.envMap||I,Z),O=f[b.type],A=n.precision;b.precision!==null&&(A=n.getMaxPrecision(b.precision),A!==b.precision&&Ze("WebGLProgram.getParameters:",b.precision,"not supported, using",A,"instead."));let L=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,B=L!==void 0?L.length:0,lt=0;y.morphAttributes.position!==void 0&&(lt=1),y.morphAttributes.normal!==void 0&&(lt=2),y.morphAttributes.color!==void 0&&(lt=3);let St,it,Lt,Rt;if(O){let be=Gs[O];St=be.vertexShader,it=be.fragmentShader}else{St=b.vertexShader,it=b.fragmentShader;let be=a.getVertexShaderStage(b),vn=a.getFragmentShaderStage(b);a.update(b,be,vn),Lt=be.id,Rt=vn.id}let Ot=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),at=Y.isInstancedMesh===!0,Ut=Y.isBatchedMesh===!0,q=!!b.map,V=!!b.matcap,st=!!R,rt=st&&R.isPMREMTexture===!0,Ct=!!b.aoMap,Tt=!!b.lightMap,wt=!!b.bumpMap&&b.wireframe===!1,It=!!b.normalMap,pt=!!b.displacementMap,Ft=!!b.emissiveMap,re=!!b.metalnessMap,Et=!!b.roughnessMap,Dt=b.anisotropy>0,W=b.clearcoat>0,pe=b.diffuseRoughness>0,Ee=b.dispersion>0,me=b.retroreflectivity>0,ae=b.iridescence>0,He=b.sheen>0,ge=b.transmission>0,Ce=Dt&&!!b.anisotropyMap,J=W&&!!b.clearcoatMap,w=W&&!!b.clearcoatNormalMap,gt=W&&!!b.clearcoatRoughnessMap,he=pe&&!!b.diffuseRoughnessMap,tt=ae&&!!b.iridescenceMap,Zt=ae&&!!b.iridescenceThicknessMap,jt=He&&!!b.sheenColorMap,ne=He&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Me=!!b.specularColorMap,ct=!!b.specularIntensityMap,qt=ge&&!!b.transmissionMap,Qt=ge&&!!b.thicknessMap,_e=!!b.gradientMap,ve=!!b.alphaMap,Se=b.alphaTest>0,Ve=!!b.alphaHash,sn=!!b.extensions,xe=ks;b.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(xe=i.toneMapping);let fe=rt?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Qe={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:St,fragmentShader:it,defines:b.defines,customVertexShaderID:Lt,customFragmentShaderID:Rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:A,batching:Ut,batchingColor:Ut&&Y._colorsTexture!==null,instancing:at,instancingColor:at&&Y.instanceColor!==null,instancingMorph:at&&Y.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:q,matcap:V,envMap:st,envMapMode:st&&R.mapping,envMapPMREM:rt,envMapMaxLod:rt?fe.length-1:null,envMapSize:rt?fe[0].width:null,aoMap:Ct,lightMap:Tt,bumpMap:wt,normalMap:It,displacementMap:pt,emissiveMap:Ft,normalMapObjectSpace:It&&b.normalMapType===ip,normalMapTangentSpace:It&&b.normalMapType===cc,packedNormalMap:It&&b.normalMapType===cc&&D2(b.normalMap.format),metalnessMap:re,roughnessMap:Et,anisotropy:Dt,anisotropyMap:Ce,clearcoat:W,clearcoatMap:J,clearcoatNormalMap:w,clearcoatRoughnessMap:gt,diffuseRoughness:pe,diffuseRoughnessMap:he,dispersion:Ee,retroreflection:me,iridescence:ae,iridescenceMap:tt,iridescenceThicknessMap:Zt,sheen:He,sheenColorMap:jt,sheenRoughnessMap:ne,specularMap:oe,specularColorMap:Me,specularIntensityMap:ct,transmission:ge,transmissionMap:qt,thicknessMap:Qt,gradientMap:_e,opaque:b.transparent===!1&&b.blending===Jo&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:Se,alphaHash:Ve,combine:b.combine,mapUv:q&&u(b.map.channel),aoMapUv:Ct&&u(b.aoMap.channel),lightMapUv:Tt&&u(b.lightMap.channel),bumpMapUv:wt&&u(b.bumpMap.channel),normalMapUv:It&&u(b.normalMap.channel),displacementMapUv:pt&&u(b.displacementMap.channel),emissiveMapUv:Ft&&u(b.emissiveMap.channel),metalnessMapUv:re&&u(b.metalnessMap.channel),roughnessMapUv:Et&&u(b.roughnessMap.channel),anisotropyMapUv:Ce&&u(b.anisotropyMap.channel),clearcoatMapUv:J&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&u(b.sheenRoughnessMap.channel),specularMapUv:oe&&u(b.specularMap.channel),specularColorMapUv:Me&&u(b.specularColorMap.channel),specularIntensityMapUv:ct&&u(b.specularIntensityMap.channel),transmissionMapUv:qt&&u(b.transmissionMap.channel),thicknessMapUv:Qt&&u(b.thicknessMap.channel),alphaMapUv:ve&&u(b.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(It||Dt),vertexNormals:!!y.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!y.attributes.uv&&(q||ve),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||y.attributes.normal===void 0&&It===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ht,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:lt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:G.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&et.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:q&&b.map.isVideoTexture===!0&&xn.getTransfer(b.map.colorSpace)===In,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&xn.getTransfer(b.emissiveMap.colorSpace)===In,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oi,flipSided:b.side===bi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:sn&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sn&&b.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let et in b.defines)C.push(et),C.push(b.defines[et]);return b.isRawShaderMaterial===!1&&(m(C,b),p(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function m(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function p(b,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function M(b){let C=f[b.type],et;if(C){let $=Gs[C];et=xp.clone($.uniforms)}else et=b.uniforms;return et}function N(b,C){let et=h.get(C);return et!==void 0?++et.usedTimes:(et=new P2(i,C,b,s),c.push(et),h.set(C,et)),et}function T(b){if(--b.usedTimes===0){let C=c.indexOf(b);c[C]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function k(b){a.remove(b)}function D(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:N,releaseProgram:T,releaseShaderCache:k,programs:c,dispose:D}}function U2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function F2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,g,x,m,p){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},i[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=g,M.materialVariant=o(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=m,M.group=p),t++,M}function l(f,u,g,x,m,p,M){M.reversedDepth===!0&&(m=-m);let N=a(f,u,g,x,m,p);g.transmission>0?n.push(N):g.transparent===!0?s.push(N):e.push(N)}function c(f,u,g,x,m,p){let M=a(f,u,g,x,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||F2),n.length>1&&n.sort(u||Op),s.length>1&&s.sort(u||Op)}function d(){for(let f=t,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function O2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new zt,color:new qe};break;case"SpotLight":e={position:new zt,direction:new zt,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new zt,color:new qe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new zt,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":e={color:new qe,position:new zt,halfWidth:new zt,halfHeight:new zt};break}return i[t.id]=e,e}}}function k2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z2=0;function G2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V2(i){let t=new B2,e=k2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new zt);let s=new zt,r=new bn,o=new bn;function a(c){let h=0,d=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,M=0,N=0,T=0,k=0,D=0,b=0,C=0,et=0,$=0;c.sort(G2);for(let G=0,X=c.length;G<X;G++){let y=c[G],I=y.color,Z=y.intensity,R=y.distance,O=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Ur?O=y.shadow.map.texture:O=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=I.r*Z,d+=I.g*Z,f+=I.b*Z;else if(y.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(y.sh.coefficients[A],Z);$++}else if(y.isSunLight){let A=t.get(y);if(A.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let L=y.shadow,B=e.get(y);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=O;let lt=L.getViewportCount();for(let St=0;St<lt;St++)n.sunShadowMatrix[x+St]=L.getMatrix(St),n.sunShadowCascade[x+St]=L._cascadeData[St];x+=lt,g++}n.sun[u]=A,u++}else if(y.isDirectionalLight){let A=t.get(y);if(A.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let L=y.shadow,B=e.get(y);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=y.shadow.matrix,k++}n.directional[m]=A,m++}else if(y.isSpotLight){let A=t.get(y);A.position.setFromMatrixPosition(y.matrixWorld),A.color.copy(I).multiplyScalar(Z),A.distance=R,A.coneCos=Math.cos(y.angle),A.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),A.decay=y.decay,n.spot[M]=A;let L=y.shadow;if(y.map&&(n.spotLightMap[C]=y.map,C++,L.updateMatrices(y),y.castShadow&&et++),n.spotLightMatrix[M]=L.matrix,y.castShadow){let B=e.get(y);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,n.spotShadow[M]=B,n.spotShadowMap[M]=O,b++}M++}else if(y.isRectAreaLight){let A=t.get(y);A.color.copy(I).multiplyScalar(Z),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),n.rectArea[N]=A,N++}else if(y.isPointLight){let A=t.get(y);if(A.color.copy(y.color).multiplyScalar(y.intensity),A.distance=y.distance,A.decay=y.decay,y.castShadow){let L=y.shadow,B=e.get(y);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=y.shadow.matrix,D++}n.point[p]=A,p++}else if(y.isHemisphereLight){let A=t.get(y);A.skyColor.copy(y.color).multiplyScalar(Z),A.groundColor.copy(y.groundColor).multiplyScalar(Z),n.hemi[T]=A,T++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let Y=n.hash;(Y.sunLength!==u||Y.directionalLength!==m||Y.pointLength!==p||Y.spotLength!==M||Y.rectAreaLength!==N||Y.hemiLength!==T||Y.numSunShadows!==g||Y.numDirectionalShadows!==k||Y.numPointShadows!==D||Y.numSpotShadows!==b||Y.numSpotMaps!==C||Y.numLightProbes!==$)&&(n.sun.length=u,n.directional.length=m,n.spot.length=M,n.rectArea.length=N,n.point.length=p,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+C-et,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=et,n.numLightProbes=$,Y.sunLength=u,Y.directionalLength=m,Y.pointLength=p,Y.spotLength=M,Y.rectAreaLength=N,Y.hemiLength=T,Y.numSunShadows=g,Y.numDirectionalShadows=k,Y.numPointShadows=D,Y.numSpotShadows=b,Y.numSpotMaps=C,Y.numLightProbes=$,n.version=z2++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let M=0,N=c.length;M<N;M++){let T=c[M];if(T.isSunLight){let k=n.sun[d];k.direction.setFromMatrixPosition(T.matrixWorld),k.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let k=n.directional[f];k.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(p),f++}else if(T.isSpotLight){let k=n.spot[g];k.position.setFromMatrixPosition(T.matrixWorld),k.position.applyMatrix4(p),k.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let k=n.rectArea[x];k.position.setFromMatrixPosition(T.matrixWorld),k.position.applyMatrix4(p),o.identity(),r.copy(T.matrixWorld),r.premultiply(p),o.extractRotation(r),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),k.halfWidth.applyMatrix4(o),k.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let k=n.point[u];k.position.setFromMatrixPosition(T.matrixWorld),k.position.applyMatrix4(p),u++}else if(T.isHemisphereLight){let k=n.hemi[m];k.direction.setFromMatrixPosition(T.matrixWorld),k.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function kp(i){let t=new V2(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function H2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kp(i),t.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var W2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X2=`uniform sampler2D shadow_pass;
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
}`,q2=[new zt(1,0,0),new zt(-1,0,0),new zt(0,1,0),new zt(0,-1,0),new zt(0,0,1),new zt(0,0,-1)],Y2=[new zt(0,-1,0),new zt(0,-1,0),new zt(0,0,1),new zt(0,0,-1),new zt(0,-1,0),new zt(0,-1,0)],zp=new bn,hc=new zt,df=new zt;function Z2(i,t,e){let n=new Cr,s=new _n,r=new _n,o=new Vn,a=new Ml,l=new bl,c={},h=e.maxTextureSize,d={[Dr]:bi,[bi]:Dr,[Oi]:Oi},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _n},radius:{value:4}},vertexShader:W2,fragmentShader:X2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Hn;g.setAttribute("position",new ys(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let p=this.type;this.render=function(D,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===Nd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let et=i.getRenderTarget(),$=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),G=i.state;G.setBlending(io),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=p!==this.type;X&&b.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(I=>I.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,I=D.length;y<I;y++){let Z=D[y],R=Z.shadow;if(R===void 0){Ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let O=R.getFrameExtents();s.multiply(O),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,R.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=A,R.map===null||X===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Zo){if(Z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Yi(s.x,s.y,{format:Ur,type:bs,minFilter:Di,magFilter:Di,generateMipmaps:!1}),R.map.texture.name=Z.name+".shadowMap",R.map.depthTexture=new or(s.x,s.y,ss),R.map.depthTexture.name=Z.name+".shadowMapDepth",R.map.depthTexture.format=rr,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=gi,R.map.depthTexture.magFilter=gi}else Z.isPointLight?(R.map=new fc(s.x),R.map.depthTexture=new Xa(s.x,Ms)):(R.map=new Yi(s.x,s.y),R.map.depthTexture=new or(s.x,s.y,Ms)),R.map.depthTexture.name=Z.name+".shadowMap",R.map.depthTexture.format=rr,this.type===no?(R.map.depthTexture.compareFunction=A?ju:$u,R.map.depthTexture.minFilter=Di,R.map.depthTexture.magFilter=Di):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=gi,R.map.depthTexture.magFilter=gi);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let L=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();Z.isPointLight!==!0&&R.updateMatrices(Z,C);let B=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:C.layers;for(let lt=0;lt<L;lt++){let St=R.getCamera(lt);if(Z.isPointLight){let it=R.camera,Lt=R.matrix,Rt=Z.distance||it.far;Rt!==it.far&&(it.far=Rt,it.updateProjectionMatrix()),hc.setFromMatrixPosition(Z.matrixWorld),it.position.copy(hc),df.copy(it.position),df.add(q2[lt]),it.up.copy(Y2[lt]),it.lookAt(df),it.updateMatrixWorld(),Lt.makeTranslation(-hc.x,-hc.y,-hc.z),zp.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),R._frustum.setFromProjectionMatrix(zp,it.coordinateSystem,it.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(R.map),i.clear());let it=R.getViewport(lt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),G.viewport(o)}n=R.getFrustum(lt),T(b,C,St,Z,B,this.type)}R.isPointLightShadow!==!0&&this.type===Zo&&M(R,C),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(et,$,Y)};function M(D,b){let C=t.update(x);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,u.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),D.mapPass===null?D.mapPass=new Yi(s.x,s.y,{format:Ur,type:bs}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),f.uniforms.shadow_pass.value=D.map.depthTexture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(b,null,C,f,x,null),u.uniforms.shadow_pass.value=D.mapPass.texture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(b,null,C,u,x,null)}function N(D,b,C,et){let $=null,Y=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Y!==void 0)$=Y;else if($=C.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let G=$.uuid,X=b.uuid,y=c[G];y===void 0&&(y={},c[G]=y);let I=y[X];I===void 0&&(I=$.clone(),y[X]=I,b.addEventListener("dispose",k)),$=I}if($.visible=b.visible,$.wireframe=b.wireframe,et===Zo?$.side=b.shadowSide!==null?b.shadowSide:b.side:$.side=b.shadowSide!==null?b.shadowSide:d[b.side],$.alphaMap=b.alphaMap,$.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,$.map=b.map,$.clipShadows=b.clipShadows,$.clippingPlanes=b.clippingPlanes,$.clipIntersection=b.clipIntersection,$.displacementMap=b.displacementMap,$.displacementScale=b.displacementScale,$.displacementBias=b.displacementBias,$.wireframeLinewidth=b.wireframeLinewidth,$.linewidth=b.linewidth,C.isPointLight===!0&&$.isMeshDistanceMaterial===!0){let G=i.properties.get($);G.light=C}return $}function T(D,b,C,et,$,Y){if(D.visible===!1)return;if(D.layers.test($)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Y===Zo)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let y=t.update(D),I=D.material;if(Array.isArray(I)){let Z=y.groups;for(let R=0,O=Z.length;R<O;R++){let A=Z[R],L=I[A.materialIndex];if(L&&L.visible){let B=N(D,L,et,Y);D.onBeforeShadow(i,D,b,C,y,B,A),i.renderBufferDirect(C,null,y,B,D,A),D.onAfterShadow(i,D,b,C,y,B,A)}}}else if(I.visible){let Z=N(D,I,et,Y);D.onBeforeShadow(i,D,b,C,y,Z,null),i.renderBufferDirect(C,null,y,Z,D,null),D.onAfterShadow(i,D,b,C,y,Z,null)}}let X=D.children;for(let y=0,I=X.length;y<I;y++)T(X[y],b,C,et,$,Y)}function k(D){D.target.removeEventListener("dispose",k);for(let C in c){let et=c[C],$=D.target.uuid;$ in et&&(et[$].dispose(),delete et[$])}}}function J2(i,t){function e(){let ct=!1,qt=new Vn,Qt=null,_e=new Vn(0,0,0,0);return{setMask:function(ve){Qt!==ve&&!ct&&(i.colorMask(ve,ve,ve,ve),Qt=ve)},setLocked:function(ve){ct=ve},setClear:function(ve,Se,Ve,sn,xe){xe===!0&&(ve*=sn,Se*=sn,Ve*=sn),qt.set(ve,Se,Ve,sn),_e.equals(qt)===!1&&(i.clearColor(ve,Se,Ve,sn),_e.copy(qt))},reset:function(){ct=!1,Qt=null,_e.set(-1,0,0,0)}}}function n(){let ct=!1,qt=!1,Qt=null,_e=null,ve=null;return{setReversed:function(Se){if(qt!==Se){let Ve=t.get("EXT_clip_control");Se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),qt=Se;let sn=ve;ve=null,this.setClear(sn)}},getReversed:function(){return qt},setTest:function(Se){Se?Ht(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Se){Qt!==Se&&!ct&&(i.depthMask(Se),Qt=Se)},setFunc:function(Se){if(qt&&(Se=pp[Se]),_e!==Se){switch(Se){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case No:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Se}},setLocked:function(Se){ct=Se},setClear:function(Se){ve!==Se&&(ve=Se,qt&&(Se=1-Se),i.clearDepth(Se))},reset:function(){ct=!1,Qt=null,_e=null,ve=null,qt=!1}}}function s(){let ct=!1,qt=null,Qt=null,_e=null,ve=null,Se=null,Ve=null,sn=null,xe=null;return{setTest:function(fe){ct||(fe?Ht(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(fe){qt!==fe&&!ct&&(i.stencilMask(fe),qt=fe)},setFunc:function(fe,Qe,be){(Qt!==fe||_e!==Qe||ve!==be)&&(i.stencilFunc(fe,Qe,be),Qt=fe,_e=Qe,ve=be)},setOp:function(fe,Qe,be){(Se!==fe||Ve!==Qe||sn!==be)&&(i.stencilOp(fe,Qe,be),Se=fe,Ve=Qe,sn=be)},setLocked:function(fe){ct=fe},setClear:function(fe){xe!==fe&&(i.clearStencil(fe),xe=fe)},reset:function(){ct=!1,qt=null,Qt=null,_e=null,ve=null,Se=null,Ve=null,sn=null,xe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,m=!1,p=null,M=null,N=null,T=null,k=null,D=null,b=null,C=new qe(0,0,0),et=0,$=!1,Y=null,G=null,X=null,y=null,I=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,O=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(A)[1]),R=O>=1):A.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),R=O>=2);let L=null,B={},lt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),it=new Vn().fromArray(lt),Lt=new Vn().fromArray(St);function Rt(ct,qt,Qt,_e){let ve=new Uint8Array(4),Se=i.createTexture();i.bindTexture(ct,Se),i.texParameteri(ct,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ct,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Qt;Ve++)ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?i.texImage3D(qt,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(qt+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Se}let Ot={};Ot[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ht(i.DEPTH_TEST),o.setFunc(No),wt(!1),It(Pu),Ht(i.CULL_FACE),Ct(io);function Ht(ct){h[ct]!==!0&&(i.enable(ct),h[ct]=!0)}function at(ct){h[ct]!==!1&&(i.disable(ct),h[ct]=!1)}function Ut(ct,qt){return f[ct]!==qt?(i.bindFramebuffer(ct,qt),f[ct]=qt,ct===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=qt),ct===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=qt),!0):!1}function q(ct,qt){let Qt=g,_e=!1;if(ct){Qt=u.get(qt),Qt===void 0&&(Qt=[],u.set(qt,Qt));let ve=ct.textures;if(Qt.length!==ve.length||Qt[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ve=ve.length;Se<Ve;Se++)Qt[Se]=i.COLOR_ATTACHMENT0+Se;Qt.length=ve.length,_e=!0}}else Qt[0]!==i.BACK&&(Qt[0]=i.BACK,_e=!0);_e&&i.drawBuffers(Qt)}function V(ct){return x!==ct?(i.useProgram(ct),x=ct,!0):!1}let st={[so]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};st[Bd]=i.MIN,st[kd]=i.MAX;let rt={[zd]:i.ZERO,[Gd]:i.ONE,[Vd]:i.SRC_COLOR,[Nu]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Uu]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Kd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(ct,qt,Qt,_e,ve,Se,Ve,sn,xe,fe){if(ct===io){m===!0&&(at(i.BLEND),m=!1);return}if(m===!1&&(Ht(i.BLEND),m=!0),ct!==Ud){if(ct!==p||fe!==$){if((M!==so||k!==so)&&(i.blendEquation(i.FUNC_ADD),M=so,k=so),fe)switch(ct){case Jo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tn("WebGLState: Invalid blending: ",ct);break}else switch(ct){case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:tn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:tn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tn("WebGLState: Invalid blending: ",ct);break}N=null,T=null,D=null,b=null,C.set(0,0,0),et=0,p=ct,$=fe}return}ve=ve||qt,Se=Se||Qt,Ve=Ve||_e,(qt!==M||ve!==k)&&(i.blendEquationSeparate(st[qt],st[ve]),M=qt,k=ve),(Qt!==N||_e!==T||Se!==D||Ve!==b)&&(i.blendFuncSeparate(rt[Qt],rt[_e],rt[Se],rt[Ve]),N=Qt,T=_e,D=Se,b=Ve),(sn.equals(C)===!1||xe!==et)&&(i.blendColor(sn.r,sn.g,sn.b,xe),C.copy(sn),et=xe),p=ct,$=!1}function Tt(ct,qt){ct.side===Oi?at(i.CULL_FACE):Ht(i.CULL_FACE);let Qt=ct.side===bi;qt&&(Qt=!Qt),wt(Qt),ct.blending===Jo&&ct.transparent===!1?Ct(io):Ct(ct.blending,ct.blendEquation,ct.blendSrc,ct.blendDst,ct.blendEquationAlpha,ct.blendSrcAlpha,ct.blendDstAlpha,ct.blendColor,ct.blendAlpha,ct.premultipliedAlpha),o.setFunc(ct.depthFunc),o.setTest(ct.depthTest),o.setMask(ct.depthWrite),r.setMask(ct.colorWrite);let _e=ct.stencilWrite;a.setTest(_e),_e&&(a.setMask(ct.stencilWriteMask),a.setFunc(ct.stencilFunc,ct.stencilRef,ct.stencilFuncMask),a.setOp(ct.stencilFail,ct.stencilZFail,ct.stencilZPass)),Ft(ct.polygonOffset,ct.polygonOffsetFactor,ct.polygonOffsetUnits),ct.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(ct){Y!==ct&&(ct?i.frontFace(i.CW):i.frontFace(i.CCW),Y=ct)}function It(ct){ct!==Ld?(Ht(i.CULL_FACE),ct!==G&&(ct===Pu?i.cullFace(i.BACK):ct===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),G=ct}function pt(ct){ct!==X&&(R&&i.lineWidth(ct),X=ct)}function Ft(ct,qt,Qt){ct?(Ht(i.POLYGON_OFFSET_FILL),(y!==qt||I!==Qt)&&(y=qt,I=Qt,o.getReversed()&&(qt=-qt,Qt=-Qt),i.polygonOffset(qt,Qt))):at(i.POLYGON_OFFSET_FILL)}function re(ct){ct?Ht(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function Et(ct){ct===void 0&&(ct=i.TEXTURE0+Z-1),L!==ct&&(i.activeTexture(ct),L=ct)}function Dt(ct,qt,Qt){Qt===void 0&&(L===null?Qt=i.TEXTURE0+Z-1:Qt=L);let _e=B[Qt];_e===void 0&&(_e={type:void 0,texture:void 0},B[Qt]=_e),(_e.type!==ct||_e.texture!==qt)&&(L!==Qt&&(i.activeTexture(Qt),L=Qt),i.bindTexture(ct,qt||Ot[ct]),_e.type=ct,_e.texture=qt)}function W(){let ct=B[L];ct!==void 0&&ct.type!==void 0&&(i.bindTexture(ct.type,null),ct.type=void 0,ct.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function me(){try{i.texSubImage2D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function ae(){try{i.texSubImage3D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function Ce(){try{i.texStorage2D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function J(){try{i.texStorage3D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function w(){try{i.texImage2D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function gt(){try{i.texImage3D(...arguments)}catch(ct){tn("WebGLState:",ct)}}function he(ct){return d[ct]!==void 0?d[ct]:i.getParameter(ct)}function tt(ct,qt){d[ct]!==qt&&(i.pixelStorei(ct,qt),d[ct]=qt)}function Zt(ct){it.equals(ct)===!1&&(i.scissor(ct.x,ct.y,ct.z,ct.w),it.copy(ct))}function jt(ct){Lt.equals(ct)===!1&&(i.viewport(ct.x,ct.y,ct.z,ct.w),Lt.copy(ct))}function ne(ct,qt){let Qt=c.get(qt);Qt===void 0&&(Qt=new WeakMap,c.set(qt,Qt));let _e=Qt.get(ct);_e===void 0&&(_e=i.getUniformBlockIndex(qt,ct.name),i.uniformBlockBinding(qt,_e,_e),Qt.set(ct,_e))}function oe(ct,qt,Qt){let ve=c.get(qt).get(ct);l[ve]!==Qt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,Qt),l[ve]=Qt)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},L=null,B={},f={},l={},u=new WeakMap,g=[],x=null,m=!1,p=null,M=null,N=null,T=null,k=null,D=null,b=null,C=new qe(0,0,0),et=0,$=!1,Y=null,G=null,X=null,y=null,I=null,it.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ht,disable:at,bindFramebuffer:Ut,drawBuffers:q,useProgram:V,setBlending:Ct,setMaterial:Tt,setFlipSided:wt,setCullFace:It,setLineWidth:pt,setPolygonOffset:Ft,setScissorTest:re,activeTexture:Et,bindTexture:Dt,unbindTexture:W,compressedTexImage2D:pe,compressedTexImage3D:Ee,texImage2D:w,texImage3D:gt,pixelStorei:tt,getParameter:he,updateUBOMapping:ne,uniformBlockBinding:oe,texStorage2D:Ce,texStorage3D:J,texSubImage2D:me,texSubImage3D:ae,compressedTexSubImage2D:He,compressedTexSubImage3D:ge,scissor:Zt,viewport:jt,reset:Me}}function $2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _n,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(J=>g.delete(J)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(J,w){return m?new OffscreenCanvas(J,w):Na("canvas")}function M(J,w,gt){let he=1,tt=Ce(J);if((tt.width>gt||tt.height>gt)&&(he=gt/Math.max(tt.width,tt.height)),he<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let Zt=Math.floor(he*tt.width),jt=Math.floor(he*tt.height);f===void 0&&(f=p(Zt,jt));let ne=w?p(Zt,jt):f;return ne.width=Zt,ne.height=jt,ne.getContext("2d").drawImage(J,0,0,Zt,jt),Ze("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Zt+"x"+jt+")."),ne}else return"data"in J&&Ze("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),J;return J}function N(J){return J.generateMipmaps}function T(J){i.generateMipmap(J)}function k(J){return J.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?i.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(J,w,gt,he,tt,Zt=!1){if(J!==null){if(i[J]!==void 0)return i[J];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let jt;he&&(jt=t.get("EXT_texture_norm16"),jt||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(gt===i.FLOAT&&(ne=i.R32F),gt===i.HALF_FLOAT&&(ne=i.R16F),gt===i.UNSIGNED_BYTE&&(ne=i.R8),gt===i.UNSIGNED_SHORT&&jt&&(ne=jt.R16_EXT),gt===i.SHORT&&jt&&(ne=jt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(gt===i.UNSIGNED_BYTE&&(ne=i.R8UI),gt===i.UNSIGNED_SHORT&&(ne=i.R16UI),gt===i.UNSIGNED_INT&&(ne=i.R32UI),gt===i.BYTE&&(ne=i.R8I),gt===i.SHORT&&(ne=i.R16I),gt===i.INT&&(ne=i.R32I)),w===i.RG&&(gt===i.FLOAT&&(ne=i.RG32F),gt===i.HALF_FLOAT&&(ne=i.RG16F),gt===i.UNSIGNED_BYTE&&(ne=i.RG8),gt===i.UNSIGNED_SHORT&&jt&&(ne=jt.RG16_EXT),gt===i.SHORT&&jt&&(ne=jt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(gt===i.UNSIGNED_BYTE&&(ne=i.RG8UI),gt===i.UNSIGNED_SHORT&&(ne=i.RG16UI),gt===i.UNSIGNED_INT&&(ne=i.RG32UI),gt===i.BYTE&&(ne=i.RG8I),gt===i.SHORT&&(ne=i.RG16I),gt===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(gt===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),gt===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),gt===i.UNSIGNED_INT&&(ne=i.RGB32UI),gt===i.BYTE&&(ne=i.RGB8I),gt===i.SHORT&&(ne=i.RGB16I),gt===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(gt===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),gt===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),gt===i.UNSIGNED_INT&&(ne=i.RGBA32UI),gt===i.BYTE&&(ne=i.RGBA8I),gt===i.SHORT&&(ne=i.RGBA16I),gt===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(gt===i.UNSIGNED_SHORT&&jt&&(ne=jt.RGB16_EXT),gt===i.SHORT&&jt&&(ne=jt.RGB16_SNORM_EXT),gt===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),gt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let oe=Zt?Da:xn.getTransfer(tt);gt===i.FLOAT&&(ne=i.RGBA32F),gt===i.HALF_FLOAT&&(ne=i.RGBA16F),gt===i.UNSIGNED_BYTE&&(ne=oe===In?i.SRGB8_ALPHA8:i.RGBA8),gt===i.UNSIGNED_SHORT&&jt&&(ne=jt.RGBA16_EXT),gt===i.SHORT&&jt&&(ne=jt.RGBA16_SNORM_EXT),gt===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),gt===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ne}function b(J,w){let gt;return J?w===null||w===Ms||w===oo?gt=i.DEPTH24_STENCIL8:w===ss?gt=i.DEPTH32F_STENCIL8:w===Ko&&(gt=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ms||w===oo?gt=i.DEPTH_COMPONENT24:w===ss?gt=i.DEPTH_COMPONENT32F:w===Ko&&(gt=i.DEPTH_COMPONENT16),gt}function C(J,w){return N(J)===!0||J.isFramebufferTexture&&J.minFilter!==gi&&J.minFilter!==Di?Math.log2(Math.max(w.width,w.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?w.mipmaps.length:1}function et(J){let w=new WeakRef(J);n.get(J).__ref=w,g.add(w),x.register(J,w,w)}function $(J){let w=n.get(J).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function Y(J){X(J.target)}function G(J){y(J.target)}function X(J){J.removeEventListener("dispose",Y),$(J),Z(J),J.isVideoTexture&&h.delete(J),J.isHTMLTexture&&d.delete(J)}function y(J){J.removeEventListener("dispose",G),$(J),O(J)}function I(){for(let J of g){let w=J.deref();w!==void 0&&(w.isRenderTarget===!0?y(w):X(w))}g.clear(),d.clear()}function Z(J){let w=n.get(J);if(w.__webglInit===void 0)return;let gt=J.source,he=u.get(gt);if(he){let tt=he[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&R(J),Object.keys(he).length===0&&u.delete(gt)}n.remove(J)}function R(J){let w=n.get(J);i.deleteTexture(w.__webglTexture);let gt=J.source,he=u.get(gt);delete he[w.__cacheKey],o.memory.textures--}function O(J){let w=n.get(J);w.__depthDisposeCallback&&w.__depthDisposeCallback();let gt=J.depthTexture;if(gt&&gt.renderTarget===J&&X(gt),J.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let Zt=0;Zt<w.__webglFramebuffer[tt].length;Zt++)i.deleteFramebuffer(w.__webglFramebuffer[tt][Zt]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=J.textures;for(let tt=0,Zt=he.length;tt<Zt;tt++){let jt=n.get(he[tt]);jt.__webglTexture&&(i.deleteTexture(jt.__webglTexture),o.memory.textures--),n.remove(he[tt])}n.remove(J)}let A=0;function L(){A=0}function B(){return A}function lt(J){A=J}function St(){let J=A;return J>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+s.maxTextures),A+=1,J}function it(J){let w=[];return w.push(J.wrapS),w.push(J.wrapT),w.push(J.wrapR||0),w.push(J.magFilter),w.push(J.minFilter),w.push(J.anisotropy),w.push(J.internalFormat),w.push(J.format),w.push(J.type),w.push(J.generateMipmaps),w.push(J.mipmapsAutoUpdate),w.push(J.premultiplyAlpha),w.push(J.flipY),w.push(J.unpackAlignment),w.push(J.colorSpace),w.join()}function Lt(J,w){let gt=n.get(J);if(J.isVideoTexture&&He(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&gt.__version!==J.version){let he=J.image;if(he===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(gt,J,w);return}}else J.isExternalTexture&&(gt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture,i.TEXTURE0+w)}function Rt(J,w){let gt=n.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&gt.__version!==J.version){Tt(gt,J,w);return}else J.isExternalTexture&&(gt.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,gt.__webglTexture,i.TEXTURE0+w)}function Ot(J,w){let gt=n.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&gt.__version!==J.version){Tt(gt,J,w);return}e.bindTexture(i.TEXTURE_3D,gt.__webglTexture,i.TEXTURE0+w)}function Ht(J,w){let gt=n.get(J);if(J.version>0&&gt.__version!==J.version){wt(gt,J,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture,i.TEXTURE0+w)}let at={[Uo]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},Ut={[gi]:i.NEAREST,[ep]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[Di]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},q={[rp]:i.NEVER,[Ku]:i.ALWAYS,[op]:i.LESS,[$u]:i.LEQUAL,[ap]:i.EQUAL,[ju]:i.GEQUAL,[cp]:i.GREATER,[lp]:i.NOTEQUAL};function V(J,w){if(w.type===ss&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Di||w.magFilter===Ol||w.magFilter===ec||w.magFilter===cr||w.minFilter===Di||w.minFilter===Ol||w.minFilter===ec||w.minFilter===cr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(J,i.TEXTURE_WRAP_S,at[w.wrapS]),i.texParameteri(J,i.TEXTURE_WRAP_T,at[w.wrapT]),(J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY)&&i.texParameteri(J,i.TEXTURE_WRAP_R,at[w.wrapR]),i.texParameteri(J,i.TEXTURE_MAG_FILTER,Ut[w.magFilter]),i.texParameteri(J,i.TEXTURE_MIN_FILTER,Ut[w.minFilter]),w.compareFunction&&(i.texParameteri(J,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(J,i.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gi||w.minFilter!==ec&&w.minFilter!==cr||w.type===ss&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(J,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(J,w){let gt=!1;J.__webglInit===void 0&&(J.__webglInit=!0,w.addEventListener("dispose",Y),et(w));let he=w.source,tt=u.get(he);tt===void 0&&(tt={},u.set(he,tt));let Zt=it(w);if(Zt!==J.__cacheKey){tt[Zt]===void 0&&(tt[Zt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,gt=!0),tt[Zt].usedTimes++;let jt=tt[J.__cacheKey];jt!==void 0&&(tt[J.__cacheKey].usedTimes--,jt.usedTimes===0&&R(w)),J.__cacheKey=Zt,J.__webglTexture=tt[Zt].texture}return gt}function rt(J,w,gt){return Math.floor(Math.floor(J/gt)/w)}function Ct(J,w,gt,he){let Zt=J.updateRanges;if(Zt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,gt,he,w.data);else{Zt.sort((ct,qt)=>ct.start-qt.start);let jt=0;for(let ct=1;ct<Zt.length;ct++){let qt=Zt[jt],Qt=Zt[ct],_e=qt.start+qt.count,ve=rt(Qt.start,w.width,4),Se=rt(qt.start,w.width,4);Qt.start<=_e+1&&ve===Se&&rt(Qt.start+Qt.count-1,w.width,4)===ve?qt.count=Math.max(qt.count,Qt.start+Qt.count-qt.start):(++jt,Zt[jt]=Qt)}Zt.length=jt+1;let ne=e.getParameter(i.UNPACK_ROW_LENGTH),oe=e.getParameter(i.UNPACK_SKIP_PIXELS),Me=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ct=0,qt=Zt.length;ct<qt;ct++){let Qt=Zt[ct],_e=Math.floor(Qt.start/4),ve=Math.ceil(Qt.count/4),Se=_e%w.width,Ve=Math.floor(_e/w.width),sn=ve,xe=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),e.texSubImage2D(i.TEXTURE_2D,0,Se,Ve,sn,xe,gt,he,w.data)}J.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ne),e.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Tt(J,w,gt){let he=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=i.TEXTURE_3D);let tt=st(J,w),Zt=w.source;e.bindTexture(he,J.__webglTexture,i.TEXTURE0+gt);let jt=n.get(Zt);if(Zt.version!==jt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+gt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xe=xn.getPrimaries(xn.workingColorSpace),fe=w.colorSpace===hr?null:xn.getPrimaries(w.colorSpace),Qe=w.colorSpace===hr||xe===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=M(w.image,!1,s.maxTextureSize);oe=ge(w,oe);let Me=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),qt=D(w.internalFormat,Me,ct,w.normalized,w.colorSpace,w.isVideoTexture);V(he,w);let Qt,_e=w.mipmaps,ve=w.isVideoTexture!==!0,Se=jt.__version===void 0||tt===!0,Ve=Zt.dataReady,sn=C(w,oe);if(w.isDepthTexture)qt=b(w.format===lr,w.type),Se&&(ve?e.texStorage2D(i.TEXTURE_2D,1,qt,oe.width,oe.height):e.texImage2D(i.TEXTURE_2D,0,qt,oe.width,oe.height,0,Me,ct,null));else if(w.isDataTexture)if(_e.length>0){ve&&Se&&e.texStorage2D(i.TEXTURE_2D,sn,qt,_e[0].width,_e[0].height);for(let xe=0,fe=_e.length;xe<fe;xe++)Qt=_e[xe],ve?Ve&&e.texSubImage2D(i.TEXTURE_2D,xe,0,0,Qt.width,Qt.height,Me,ct,Qt.data):e.texImage2D(i.TEXTURE_2D,xe,qt,Qt.width,Qt.height,0,Me,ct,Qt.data);w.generateMipmaps=!1}else ve?(Se&&e.texStorage2D(i.TEXTURE_2D,sn,qt,oe.width,oe.height),Ve&&Ct(w,oe,Me,ct)):e.texImage2D(i.TEXTURE_2D,0,qt,oe.width,oe.height,0,Me,ct,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,sn,qt,_e[0].width,_e[0].height,oe.depth);for(let xe=0,fe=_e.length;xe<fe;xe++)if(Qt=_e[xe],w.format!==Ss)if(Me!==null)if(ve){if(Ve)if(w.layerUpdates.size>0){let Qe=of(Qt.width,Qt.height,w.format,w.type);for(let be of w.layerUpdates){let vn=Qt.data.subarray(be*Qe/Qt.data.BYTES_PER_ELEMENT,(be+1)*Qe/Qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,be,Qt.width,Qt.height,1,Me,vn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Qt.width,Qt.height,oe.depth,Me,Qt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,qt,Qt.width,Qt.height,oe.depth,0,Qt.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ve&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Qt.width,Qt.height,oe.depth,Me,ct,Qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xe,qt,Qt.width,Qt.height,oe.depth,0,Me,ct,Qt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Se&&e.texStorage2D(i.TEXTURE_2D,sn,qt,_e[0].width,_e[0].height);for(let xe=0,fe=_e.length;xe<fe;xe++)Qt=_e[xe],w.format!==Ss?Me!==null?ve?Ve&&e.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Qt.width,Qt.height,Me,Qt.data):e.compressedTexImage2D(i.TEXTURE_2D,xe,qt,Qt.width,Qt.height,0,Qt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ve&&e.texSubImage2D(i.TEXTURE_2D,xe,0,0,Qt.width,Qt.height,Me,ct,Qt.data):e.texImage2D(i.TEXTURE_2D,xe,qt,Qt.width,Qt.height,0,Me,ct,Qt.data)}else if(w.isDataArrayTexture)if(ve){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,sn,qt,oe.width,oe.height,oe.depth),Ve)if(w.layerUpdates.size>0){let xe=of(oe.width,oe.height,w.format,w.type);for(let fe of w.layerUpdates){let Qe=oe.data.subarray(fe*xe/oe.data.BYTES_PER_ELEMENT,(fe+1)*xe/oe.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,oe.width,oe.height,1,Me,ct,Qe)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,ct,oe.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,oe.width,oe.height,oe.depth,0,Me,ct,oe.data);else if(w.isData3DTexture)ve?(Se&&e.texStorage3D(i.TEXTURE_3D,sn,qt,oe.width,oe.height,oe.depth),Ve&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,ct,oe.data)):e.texImage3D(i.TEXTURE_3D,0,qt,oe.width,oe.height,oe.depth,0,Me,ct,oe.data);else if(w.isFramebufferTexture){if(Se)if(ve)e.texStorage2D(i.TEXTURE_2D,sn,qt,oe.width,oe.height);else{let xe=oe.width,fe=oe.height;for(let Qe=0;Qe<sn;Qe++)e.texImage2D(i.TEXTURE_2D,Qe,qt,xe,fe,0,Me,ct,null),xe>>=1,fe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),oe.parentNode!==xe){xe.appendChild(oe),d.add(w),xe.onpaint=fe=>{let Qe=fe.changedElements;for(let be of d)Qe.includes(be.image)&&(be.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let Qe=i.RGBA,be=i.RGBA,vn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,be,vn,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ve&&Se){let xe=Ce(_e[0]);e.texStorage2D(i.TEXTURE_2D,sn,qt,xe.width,xe.height)}for(let xe=0,fe=_e.length;xe<fe;xe++)Qt=_e[xe],ve?Ve&&e.texSubImage2D(i.TEXTURE_2D,xe,0,0,Me,ct,Qt):e.texImage2D(i.TEXTURE_2D,xe,qt,Me,ct,Qt);w.generateMipmaps=!1}else if(ve){if(Se){let xe=Ce(oe);e.texStorage2D(i.TEXTURE_2D,sn,qt,xe.width,xe.height)}Ve&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ct,oe)}else e.texImage2D(i.TEXTURE_2D,0,qt,Me,ct,oe);N(w)&&w.mipmapsAutoUpdate===!0&&T(he),jt.__version=Zt.version,w.onUpdate&&w.onUpdate(w)}J.__version=w.version}function wt(J,w,gt){if(w.image.length!==6)return;let he=st(J,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+gt);let Zt=n.get(tt);if(tt.version!==Zt.__version||he===!0){e.activeTexture(i.TEXTURE0+gt);let jt=xn.getPrimaries(xn.workingColorSpace),ne=w.colorSpace===hr?null:xn.getPrimaries(w.colorSpace),oe=w.colorSpace===hr||jt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,qt=[];for(let be=0;be<6;be++)!Me&&!ct?qt[be]=M(w.image[be],!0,s.maxCubemapSize):qt[be]=ct?w.image[be].image:w.image[be],qt[be]=ge(w,qt[be]);let Qt=qt[0],_e=r.convert(w.format,w.colorSpace),ve=r.convert(w.type),Se=D(w.internalFormat,_e,ve,w.normalized,w.colorSpace),Ve=w.isVideoTexture!==!0,sn=Zt.__version===void 0||he===!0,xe=tt.dataReady,fe=C(w,Qt);V(i.TEXTURE_CUBE_MAP,w);let Qe;if(w.isDepthTexture){if(Se=b(w.format===lr,w.type),sn)if(Ve)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,Qt.width,Qt.height);else for(let be=0;be<6;be++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,Qt.width,Qt.height,0,_e,ve,null)}else if(Me){Ve&&sn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Se,Qt.width,Qt.height);for(let be=0;be<6;be++){Qe=qt[be].mipmaps;for(let vn=0;vn<Qe.length;vn++){let Fn=Qe[vn];w.format!==Ss?_e!==null?Ve?xe&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn,0,0,Fn.width,Fn.height,_e,Fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn,Se,Fn.width,Fn.height,0,Fn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn,0,0,Fn.width,Fn.height,_e,ve,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn,Se,Fn.width,Fn.height,0,_e,ve,Fn.data)}}}else{if(Qe=w.mipmaps,Ve&&sn){Qe.length>0&&fe++;let be=Ce(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Se,be.width,be.height)}for(let be=0;be<6;be++)if(ct){Ve?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,qt[be].width,qt[be].height,_e,ve,qt[be].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,qt[be].width,qt[be].height,0,_e,ve,qt[be].data);for(let vn=0;vn<Qe.length;vn++){let as=Qe[vn].image[be].image;Ve?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn+1,0,0,as.width,as.height,_e,ve,as.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn+1,Se,as.width,as.height,0,_e,ve,as.data)}}else{Ve?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,_e,ve,qt[be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Se,_e,ve,qt[be]);for(let vn=0;vn<Qe.length;vn++){let Fn=Qe[vn];Ve?xe&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn+1,0,0,_e,ve,Fn.image[be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,vn+1,Se,_e,ve,Fn.image[be])}}}N(w)&&w.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Zt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}J.__version=w.version}function It(J,w,gt,he,tt,Zt){let jt=r.convert(gt.format,gt.colorSpace),ne=r.convert(gt.type),oe=D(gt.internalFormat,jt,ne,gt.normalized,gt.colorSpace),Me=n.get(w),ct=n.get(gt);if(ct.__renderTarget=w,!Me.__hasExternalTextures){let qt=Math.max(1,w.width>>Zt),Qt=Math.max(1,w.height>>Zt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Zt,oe,qt,Qt,w.depth,0,jt,ne,null):e.texImage2D(tt,Zt,oe,qt,Qt,0,jt,ne,null)}e.bindFramebuffer(i.FRAMEBUFFER,J),ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,tt,ct.__webglTexture,0,me(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,tt,ct.__webglTexture,Zt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(J,w,gt){if(i.bindRenderbuffer(i.RENDERBUFFER,J),w.depthBuffer){let he=w.depthTexture,tt=he&&he.isDepthTexture?he.type:null,Zt=b(w.stencilBuffer,tt),jt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(w),Zt,w.width,w.height):gt?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(w),Zt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Zt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,J)}else{let he=w.textures;for(let tt=0;tt<he.length;tt++){let Zt=he[tt],jt=r.convert(Zt.format,Zt.colorSpace),ne=r.convert(Zt.type),oe=D(Zt.internalFormat,jt,ne,Zt.normalized,Zt.colorSpace);ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(w),oe,w.width,w.height):gt?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(w),oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(J,w,gt){let he=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,J),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(w.depthTexture);tt.__renderTarget=w;let Zt=he?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||Zt.width!==w.width||Zt.height!==w.height)&&(Zt.width=w.width,Zt.height=w.height,w.depthTexture.needsUpdate=!0),he?Ht(w.depthTexture,0):Lt(w.depthTexture,0);let jt=tt.__webglTexture,ne=me(w),oe=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+gt:i.TEXTURE_2D,Me=w.depthTexture.format===lr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===rr)ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,jt,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,jt,0);else if(w.depthTexture.format===lr)ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,jt,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,jt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(J){let w=n.get(J),gt=J.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==J.depthTexture){let he=J.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",tt)};he.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=he}if(J.depthTexture&&!w.__autoAllocateDepthBuffer)if(gt)for(let he=0;he<6;he++)Ft(w.__webglFramebuffer[he],J,he);else J.texture.mipmaps.length>0?Ft(w.__webglFramebuffer[0],J,0):Ft(w.__webglFramebuffer,J,0);else if(gt){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=i.createRenderbuffer(),pt(w.__webglDepthbuffer[he],J,!1);else{let tt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=w.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Zt)}}else if(J.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),pt(w.__webglDepthbuffer,J,!1);else{let tt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Zt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(J,w,gt){let he=n.get(J);w!==void 0&&It(he.__webglFramebuffer,J,J.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),gt!==void 0&&re(J)}function Dt(J){let w=J.texture,gt=n.get(J),he=n.get(w);J.addEventListener("dispose",G),et(J);let tt=J.textures,Zt=J.isWebGLCubeRenderTarget===!0,jt=tt.length>1;if(jt||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=w.version,o.memory.textures++),Zt){gt.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){gt.__webglFramebuffer[ne]=[];for(let oe=0;oe<w.mipmaps.length;oe++)gt.__webglFramebuffer[ne][oe]=i.createFramebuffer()}else gt.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){gt.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)gt.__webglFramebuffer[ne]=i.createFramebuffer()}else gt.__webglFramebuffer=i.createFramebuffer();if(jt)for(let ne=0,oe=tt.length;ne<oe;ne++){let Me=n.get(tt[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(J.samples>0&&ae(J)===!1){gt.__webglMultisampledFramebuffer=i.createFramebuffer(),gt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer);for(let ne=0;ne<tt.length;ne++){let oe=tt[ne];gt.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,gt.__webglColorRenderbuffer[ne]);let Me=r.convert(oe.format,oe.colorSpace),ct=r.convert(oe.type),qt=D(oe.internalFormat,Me,ct,oe.normalized,oe.colorSpace,J.isXRRenderTarget===!0),Qt=me(J);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,qt,J.width,J.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),J.depthBuffer&&(gt.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(gt.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Zt){e.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),V(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)It(gt.__webglFramebuffer[ne][oe],J,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,oe);else It(gt.__webglFramebuffer[ne],J,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);N(w)?T(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(jt){for(let ne=0,oe=tt.length;ne<oe;ne++){let Me=tt[ne],ct=n.get(Me),qt=i.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(qt=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(qt,ct.__webglTexture),V(qt,Me),It(gt.__webglFramebuffer,J,Me,i.COLOR_ATTACHMENT0+ne,qt,0),N(Me)&&T(qt)}e.unbindTexture()}else{let ne=i.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(ne=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ne,he.__webglTexture),V(ne,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)It(gt.__webglFramebuffer[oe],J,w,i.COLOR_ATTACHMENT0,ne,oe);else It(gt.__webglFramebuffer,J,w,i.COLOR_ATTACHMENT0,ne,0);N(w)?T(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}J.depthBuffer&&re(J)}function W(J){let w=J.textures;for(let gt=0,he=w.length;gt<he;gt++){let tt=w[gt];if(N(tt)&&tt.mipmapsAutoUpdate===!0){let Zt=k(J),jt=n.get(tt).__webglTexture;e.bindTexture(Zt,jt),T(Zt),e.unbindTexture()}}}let pe=[];function Ee(J){if(J.samples>0){if(ae(J)===!1){let w=J.textures,gt=J.width,he=J.height,tt=i.COLOR_BUFFER_BIT,Zt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,jt=n.get(J),ne=w.length>1;if(ne)for(let Me=0;Me<w.length;Me++)e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,jt.__webglColorRenderbuffer[Me]);let ct=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,gt,he,0,0,gt,he,tt,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+Me),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&pe.push(Zt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<w.length;Me++){e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,jt.__webglColorRenderbuffer[Me]);let ct=n.get(w[Me]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&l){let w=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function me(J){return Math.min(s.maxSamples,J.samples)}function ae(J){let w=n.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(J){let w=o.render.frame;h.get(J)!==w&&(h.set(J,w),J.update())}function ge(J,w){let gt=J.colorSpace,he=J.format,tt=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||gt!==La&&gt!==hr&&(xn.getTransfer(gt)===In?(he!==Ss||tt!==Bi)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tn("WebGLTextures: Unsupported texture color space:",gt)),w}function Ce(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=L,this.getTextureUnits=B,this.setTextureUnits=lt,this.setTexture2D=Lt,this.setTexture2DArray=Rt,this.setTexture3D=Ot,this.setTextureCube=Ht,this.rebindTextures=Et,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ae,this.dispose=I}function j2(i,t){function e(n,s=hr){let r,o=xn.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Ko)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===ss)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===Zu)return i.ALPHA;if(n===Ju)return i.RGB;if(n===Ss)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===Ur)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===nc||n===ic||n===sc||n===rc)if(o===In)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===$l||n===jl||n===Kl||n===Ql||n===oc||n===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===$l)return o===In?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oc)return r.COMPRESSED_RG11_EAC;if(n===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===hh||n===uh||n===fh||n===dh||n===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ch)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return o===In?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mh||n===gh||n===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mh)return o===In?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===yh||n===ac||n===vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q2=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ji({vertexShader:K2,fragmentShader:Q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends Ds{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new vf,p={},M=e.getContextAttributes(),N=null,T=null,k=[],D=[],b=new _n,C=null,et=null,$=new Ei;$.viewport=new Vn;let Y=new Ei;Y.viewport=new Vn;let G=[$,Y],X=new Dl,y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Lt=k[it];return Lt===void 0&&(Lt=new ko,k[it]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(it){let Lt=k[it];return Lt===void 0&&(Lt=new ko,k[it]=Lt),Lt.getGripSpace()},this.getHand=function(it){let Lt=k[it];return Lt===void 0&&(Lt=new ko,k[it]=Lt),Lt.getHandSpace()};function Z(it){let Lt=D.indexOf(it.inputSource);if(Lt===-1)return;let Rt=k[Lt];Rt!==void 0&&(Rt.update(it.inputSource,it.frame,c||o),Rt.dispatchEvent({type:it.type,data:it.inputSource}))}function R(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",O);for(let it=0;it<k.length;it++){let Lt=D[it];Lt!==null&&(D[it]=null,k[it].disconnect(Lt))}y=null,I=null,m.reset();for(let it in p)delete p[it];if(t.setRenderTarget(N),u=null,f=null,d=null,s=null,T=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),et!==null){let it=et.camera;it.fov=et.fov,it.zoom=et.zoom,it.updateProjectionMatrix(),et=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",R),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ot=null,Ht=null;M.depth&&(Ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?lr:rr,Ot=M.stencil?oo:Ms);let at={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Yi(f.textureWidth,f.textureHeight,{format:Ss,type:Bi,depthTexture:new or(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Yi(u.framebufferWidth,u.framebufferHeight,{format:Ss,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(it){for(let Lt=0;Lt<it.removed.length;Lt++){let Rt=it.removed[Lt],Ot=D.indexOf(Rt);Ot>=0&&(D[Ot]=null,k[Ot].disconnect(Rt))}for(let Lt=0;Lt<it.added.length;Lt++){let Rt=it.added[Lt],Ot=D.indexOf(Rt);if(Ot===-1){for(let at=0;at<k.length;at++)if(at>=D.length){D.push(Rt),Ot=at;break}else if(D[at]===null){D[at]=Rt,Ot=at;break}if(Ot===-1)break}let Ht=k[Ot];Ht&&Ht.connect(Rt)}}function A(it,Lt){Lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Lt=it.near,Rt=it.far;m.texture!==null&&(m.depthNear>0&&(Lt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),X.near=Y.near=$.near=Lt,X.far=Y.far=$.far=Rt,(y!==X.near||I!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),y=X.near,I=X.far),X.layers.mask=it.layers.mask|6,$.layers.mask=X.layers.mask&-5,Y.layers.mask=X.layers.mask&-3;let Ot=it.parent,Ht=X.cameras;A(X,Ot);for(let at=0;at<Ht.length;at++)A(Ht[at],Ot);X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),et===null&&it.isPerspectiveCamera&&(et={camera:it,fov:it.fov,zoom:it.zoom}),L(it,X,Ot)};function L(it,Lt,Rt){Rt===null?it.matrix.copy(Lt.matrixWorld):(it.matrix.copy(Rt.matrixWorld),it.matrix.invert(),it.matrix.multiply(Lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Lt.projectionMatrix),it.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ua*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(it){return p[it]};let B=null;function lt(it,Lt){if(h=Lt.getViewerPose(c||o),g=Lt,h!==null){let Rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let Ot=!1;Rt.length!==X.cameras.length&&(X.cameras.length=0,Ot=!0);for(let q=0;q<Rt.length;q++){let V=Rt[q],st=null;if(u!==null)st=u.getViewport(V);else{let Ct=d.getViewSubImage(f,V);st=Ct.viewport,q===0&&(t.setRenderTargetTextures(T,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(T))}let rt=G[q];rt===void 0&&(rt=new Ei,rt.layers.enable(q),rt.viewport=new Vn,G[q]=rt),rt.matrix.fromArray(V.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(V.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),q===0&&(X.matrix.copy(rt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ot===!0&&X.cameras.push(rt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let q=d.getDepthInformation(Rt[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(Ht&&Ht.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let q=0;q<Rt.length;q++){let V=Rt[q].camera;if(V){let st=p[V];st||(st=new qa,p[V]=st);let rt=d.getCameraImage(V);st.sourceTexture=rt}}}}for(let Rt=0;Rt<k.length;Rt++){let Ot=D[Rt],Ht=k[Rt];Ot!==null&&Ht!==void 0&&Ht.update(Ot,Lt,c||o)}B&&B(it,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),g=null}let St=new Gp;St.setAnimationLoop(lt),this.setAnimationLoop=function(it){B=it},this.dispose=function(){}}},t_=new bn,jp=new nn;jp.set(-1,0,0,0,1,0,0,0,1);function e_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,N,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,N):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),N=M.envMap,T=M.envMapRotation;N&&(m.envMap.value=N,m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(T)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,N){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=N*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,t,e,n){let s={},r={};function o(M,N){let T=N.program;n.uniformBlockBinding(M,T,s[M.id])}function a(M,N){let T=s[M.id];T===void 0&&(g(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",m));let k=N.program;n.updateUBOMapping(M,k);let D=t.render.frame;r[M.id]!==D&&(c(M),r[M.id]=D)}function l(M){let N=i.createBuffer(),T=M.__size,k=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,T,k),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function c(M){let N=s[M.id],T=M.uniforms,k=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let D=0,b=T.length;D<b;D++){let C=T[D];if(Array.isArray(C))for(let et=0,$=C.length;et<$;et++)h(C[et],D,et,k);else h(C,D,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,N,T,k){if(f(M,N,T,k)===!0){let D=M.__offset,b=M.value;if(Array.isArray(b)){let C=0;for(let et=0;et<b.length;et++){let $=b[et],Y=x($,!0);d($,M.__data,C),C+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,M.__data)}}function d(M,N,T){typeof M=="number"||typeof M=="boolean"?N[T]=M:M.isMatrix3?(N[T]=M.elements[0],N[T+1]=M.elements[1],N[T+2]=M.elements[2],N[T+3]=0,N[T+4]=M.elements[3],N[T+5]=M.elements[4],N[T+6]=M.elements[5],N[T+7]=0,N[T+8]=M.elements[6],N[T+9]=M.elements[7],N[T+10]=M.elements[8],N[T+11]=0):ArrayBuffer.isView(M)?N.set(M.subarray(0,N.length-T),T):M.toArray(N,T)}function f(M,N,T,k){let D=M.value,b=N+"_"+T;if(Array.isArray(D)){k[b]===void 0&&(k[b]=[]);let C=k[b],et=!1;for(let $=0;$<D.length;$++)u(D[$],C,$)===!0&&(et=!0);return et}return u(D,k,b)}function u(M,N,T){if(N[T]===void 0)return typeof M=="number"||typeof M=="boolean"?N[T]=M:ArrayBuffer.isView(M)?N[T]=M.slice():N[T]=M.clone(),!0;{let k=N[T];if(typeof M=="number"||typeof M=="boolean"){if(k!==M)return N[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(k.equals(M)===!1)return k.copy(M),!0}}return!1}function g(M){let N=M.uniforms,T=0,k=16;for(let b=0,C=N.length;b<C;b++){let et=Array.isArray(N[b])?N[b]:[N[b]];for(let $=0,Y=et.length;$<Y;$++){let G=et[$],X=Array.isArray(G.value)?G.value:[G.value],y=Array.isArray(N[b])||Array.isArray(G.value),I=T;for(let R=0,O=X.length;R<O;R++){let A=X[R],L=x(A,y),B=T%k,lt=B%L.boundary,St=B+lt;T+=lt,St!==0&&k-St<L.storage&&(T+=k-St),R===0&&(I=T),T+=L.storage}let Z=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Z((T-I)/Float32Array.BYTES_PER_ELEMENT),G.__offset=I}}let D=T%k;return D>0&&(T+=k-D),M.__size=T,M.__cache={},this}function x(M,N){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),N===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){let N=M.target;N.removeEventListener("dispose",m),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zs=null;function s_(){return zs===null&&(zs=new Va(i_,16,16,Ur,bs),zs.name="DFG_LUT",zs.minFilter=Di,zs.magFilter=Di,zs.wrapS=Ls,zs.wrapT=Ls,zs.generateMipmaps=!1,zs.needsUpdate=!0),zs}var wh=class{constructor(t={}){let{canvas:e=up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Bi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=u,m=new Set([Wl,Hl,Vl]),p=new Set([Bi,Ms,Ko,oo,kl,zl]),M=new Uint32Array(4),N=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},k=null,D=null,b=[],C=[],et=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let $=this,Y=!1,G=null,X=null,y=null,I=null;this._outputColorSpace=Mi;let Z=0,R=0,O=null,A=-1,L=null,B=new Vn,lt=new Vn,St=null,it=new qe(0),Lt=0,Rt=e.width,Ot=e.height,Ht=1,at=null,Ut=null,q=new Vn(0,0,Rt,Ot),V=new Vn(0,0,Rt,Ot),st=!1,rt=new Cr,Ct=new gl,Tt=!1,wt=!1,It=new bn,pt=new zt,Ft=new Vn,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Dt(){return O===null?Ht:1}let W=n;function pe(F,ht){return e.getContext(F,ht)}let Ee,me,ae,He,ge,Ce,J,w,gt,he,tt,Zt,jt,ne,oe,Me,ct,qt,Qt,_e,ve,Se,Ve;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Qe,!1),e.addEventListener("webglcontextcreationerror",be,!1),W===null){let ht="webgl2";if(W=pe(ht,F),W===null)throw pe(ht)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}sn()}catch(F){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Qe,!1),e.removeEventListener("webglcontextcreationerror",be,!1),tn("WebGLRenderer: "+F.message),F}function sn(){Ee=new mx(W),Ee.init(),ve=new j2(W,Ee),me=new sx(W,Ee,t,ve),ae=new J2(W,Ee),me.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),X=W.createFramebuffer(),y=W.createFramebuffer(),I=W.createFramebuffer(),He=new _x(W),ge=new U2,Ce=new $2(W,Ee,ae,ge,me,ve,He),J=new px($),w=new vm(W),Se=new nx(W,w),gt=new gx(W,w,He,Se),he=new vx(W,gt,w,Se,He),qt=new yx(W,me,Ce),oe=new rx(ge),tt=new N2($,J,Ee,me,Se,oe),Zt=new e_($,ge),jt=new O2,ne=new H2(Ee),ct=new ex($,J,ae,he,g,l),Me=new Z2($,he,me),Ve=new n_(W,He,me,ae),Qt=new ix(W,Ee,He),_e=new xx(W,Ee,He),He.programs=tt.programs,$.capabilities=me,$.extensions=Ee,$.properties=ge,$.renderLists=jt,$.shadowMap=Me,$.state=ae,$.info=He}x!==Bi&&(et=new bx(x,e.width,e.height,a,s,r));let xe=new Mf($,W);this.xr=xe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let F=Ee.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Ee.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(F){F!==void 0&&(Ht=F,this.setSize(Rt,Ot,!1))},this.getSize=function(F){return F.set(Rt,Ot)},this.setSize=function(F,ht,Jt=!0){if(xe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=F,Ot=ht,e.width=Math.floor(F*Ht),e.height=Math.floor(ht*Ht),Jt===!0&&(e.style.width=F+"px",e.style.height=ht+"px"),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,F,ht)},this.getDrawingBufferSize=function(F){return F.set(Rt*Ht,Ot*Ht).floor()},this.setDrawingBufferSize=function(F,ht,Jt){Rt=F,Ot=ht,Ht=Jt,e.width=Math.floor(F*Jt),e.height=Math.floor(ht*Jt),this.setViewport(0,0,F,ht)},this.setEffects=function(F){if(x===Bi){tn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let ht=0;ht<F.length;ht++)if(F[ht].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}et.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(B)},this.getViewport=function(F){return F.copy(q)},this.setViewport=function(F,ht,Jt,Bt){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,ht,Jt,Bt),ae.viewport(B.copy(q).multiplyScalar(Dt()).round())},this.getScissor=function(F){return F.copy(V)},this.setScissor=function(F,ht,Jt,Bt){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,ht,Jt,Bt),ae.scissor(lt.copy(V).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(F){ae.setScissorTest(st=F)},this.setOpaqueSort=function(F){at=F},this.setTransparentSort=function(F){Ut=F},this.getClearColor=function(F){return F.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(F=!0,ht=!0,Jt=!0){let Bt=0;if(F){let Gt=!1;if(O!==null){let we=O.texture.format;Gt=m.has(we)}if(Gt){let we=O.texture.type,De=p.has(we),de=ct.getClearColor(),ye=ct.getClearAlpha(),Fe=de.r,en=de.g,dn=de.b;De?(M[0]=Fe,M[1]=en,M[2]=dn,M[3]=ye,W.clearBufferuiv(W.COLOR,0,M)):(N[0]=Fe,N[1]=en,N[2]=dn,N[3]=ye,W.clearBufferiv(W.COLOR,0,N))}else Bt|=W.COLOR_BUFFER_BIT}ht&&(Bt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Jt&&(Bt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Bt!==0&&W.clear(Bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),G=F},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Qe,!1),e.removeEventListener("webglcontextcreationerror",be,!1),ct.dispose(),jt.dispose(),ne.dispose(),Ce.dispose(),ge.dispose(),J.dispose(),he.dispose(),gt.dispose(),Se.dispose(),Ve.dispose(),tt.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",gr),xe.removeEventListener("sessionend",rn),cs.stop()};function fe(F){F.preventDefault(),tf("WebGLRenderer: Context Lost."),Y=!0}function Qe(){tf("WebGLRenderer: Context Restored."),Y=!1;let F=He.autoReset,ht=Me.enabled,Jt=Me.autoUpdate,Bt=Me.needsUpdate,Gt=Me.type;sn(),He.autoReset=F,Me.enabled=ht,Me.autoUpdate=Jt,Me.needsUpdate=Bt,Me.type=Gt}function be(F){tn("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function vn(F){let ht=F.target;ht.removeEventListener("dispose",vn),Fn(ht)}function Fn(F){as(F),ge.remove(F)}function as(F){let ht=ge.get(F).programs;ht!==void 0&&(ht.forEach(function(Jt){tt.releaseProgram(Jt)}),F.isShaderMaterial&&tt.releaseShaderCache(F))}this.renderBufferDirect=function(F,ht,Jt,Bt,Gt,we){ht===null&&(ht=re);let De=Gt.isMesh&&Gt.matrixWorld.determinantAffine()<0,de=xr(F,ht,Jt,Bt,Gt);ae.setMaterial(Bt,De);let ye=Jt.index,Fe=1;if(Bt.wireframe===!0){if(ye=gt.getWireframeAttribute(Jt),ye===void 0)return;Fe=2}let en=Jt.drawRange,dn=Jt.attributes.position,Ne=en.start*Fe,cn=(en.start+en.count)*Fe;we!==null&&(Ne=Math.max(Ne,we.start*Fe),cn=Math.min(cn,(we.start+we.count)*Fe)),ye!==null?(Ne=Math.max(Ne,0),cn=Math.min(cn,ye.count)):dn!=null&&(Ne=Math.max(Ne,0),cn=Math.min(cn,dn.count));let Nn=cn-Ne;if(Nn<0||Nn===1/0)return;Se.setup(Gt,Bt,de,Jt,ye);let wn,An=Qt;if(ye!==null&&(wn=w.get(ye),An=_e,An.setIndex(wn)),Gt.isMesh)Bt.wireframe===!0?(ae.setLineWidth(Bt.wireframeLinewidth*Dt()),An.setMode(W.LINES)):An.setMode(W.TRIANGLES);else if(Gt.isLine){let ai=Bt.linewidth;ai===void 0&&(ai=1),ae.setLineWidth(ai*Dt()),Gt.isLineSegments?An.setMode(W.LINES):Gt.isLineLoop?An.setMode(W.LINE_LOOP):An.setMode(W.LINE_STRIP)}else Gt.isPoints?An.setMode(W.POINTS):Gt.isSprite&&An.setMode(W.TRIANGLES);if(Gt.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))An.renderMultiDraw(Gt._multiDrawStarts,Gt._multiDrawCounts,Gt._multiDrawCount);else{let ai=Gt._multiDrawStarts,Pe=Gt._multiDrawCounts,$n=Gt._multiDrawCount,pn=ye?w.get(ye).bytesPerElement:1,Fi=ge.get(Bt).currentProgram.getUniforms();for(let Wn=0;Wn<$n;Wn++)Fi.setValue(W,"_gl_DrawID",Wn),An.render(ai[Wn]/pn,Pe[Wn])}else if(Gt.isInstancedMesh)An.renderInstances(Ne,Nn,Gt.count);else if(Jt.isInstancedBufferGeometry){let ai=Jt._maxInstanceCount!==void 0?Jt._maxInstanceCount:1/0,Pe=Math.min(Jt.instanceCount,ai);An.renderInstances(Ne,Nn,Pe)}else An.render(Ne,Nn)};function Gr(F,ht,Jt,Bt){G!==null&&F.isNodeMaterial&&G.setObject(Bt,F),Tt===!0&&oe.setState(F,Jt,!1),F.transparent===!0&&F.side===Oi&&F.forceSinglePass===!1?(F.side=bi,F.needsUpdate=!0,Zs(F,ht,Bt),F.side=Dr,F.needsUpdate=!0,Zs(F,ht,Bt),F.side=Oi):Zs(F,ht,Bt)}this.compile=function(F,ht,Jt=null){Jt===null&&(Jt=F),G!==null&&G.renderStart(F,ht,Jt),D=ne.get(Jt),D.init(ht),C.push(D),Jt.traverseVisible(function(Gt){Gt.isLight&&Gt.layers.test(ht.layers)&&(D.pushLight(Gt),Gt.castShadow&&D.pushShadow(Gt))}),F!==Jt&&F.traverseVisible(function(Gt){Gt.isLight&&Gt.layers.test(ht.layers)&&(D.pushLight(Gt),Gt.castShadow&&D.pushShadow(Gt))}),D.setupLights(),G!==null&&G.updateLights(D.state.lightsArray),wt=this.localClippingEnabled,Tt=oe.init(this.clippingPlanes,wt),Tt===!0&&oe.setGlobalState(this.clippingPlanes,ht),G!==null&&Me.render(D.state.shadowsArray,Jt,ht);let Bt=new Set;return F.traverse(function(Gt){if(!(Gt.isMesh||Gt.isPoints||Gt.isLine||Gt.isSprite))return;let we=Gt.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){let de=we[De];Gr(de,Jt,ht,Gt),Bt.add(de)}else Gr(we,Jt,ht,Gt),Bt.add(we)}),D=C.pop(),G!==null&&G.renderEnd(),Bt},this.compileAsync=function(F,ht,Jt=null){let Bt=this.compile(F,ht,Jt);return new Promise(Gt=>{function we(){if(Bt.forEach(function(De){let ye=ge.get(De).currentProgram;(ye===void 0||ye.isReady())&&Bt.delete(De)}),Bt.size===0){Gt(F);return}setTimeout(we,10)}Ee.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ts=null;function Vr(F){Ts&&Ts(F)}function gr(){cs.stop()}function rn(){cs.start()}let cs=new Gp;cs.setAnimationLoop(Vr),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(F){Ts=F,xe.setAnimationLoop(F),F===null?cs.stop():cs.start()},xe.addEventListener("sessionstart",gr),xe.addEventListener("sessionend",rn),this.render=function(F,ht){if(ht!==void 0&&ht.isCamera!==!0){tn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;G!==null&&G.renderStart(F,ht);let Jt=xe.enabled===!0&&xe.isPresenting===!0,Bt=et!==null&&(O===null||Jt)&&et.begin($,O);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(et===null||et.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(ht),ht=xe.getCamera()),F.isScene===!0&&F.onBeforeRender($,F,ht,O),D=ne.get(F,C.length),D.init(ht),D.state.textureUnits=Ce.getTextureUnits(),C.push(D),It.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),ht.isArrayCamera?Ct.setFromArrayCamera(ht):rt.setFromProjectionMatrix(It,is,ht.reversedDepth),wt=this.localClippingEnabled,Tt=oe.init(this.clippingPlanes,wt),k=jt.get(F,b.length),k.init(),b.push(k),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let De=$.xr.getDepthSensingMesh();De!==null&&la(De,ht,-1/0,$.sortObjects)}la(F,ht,0,$.sortObjects),k.finish(),G!==null&&G.updateLights(D.state.lightsArray),$.sortObjects===!0&&k.sort(at,Ut),Et=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Et&&ct.addToRenderList(k,F),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&oe.beginShadows();let Gt=D.state.shadowsArray;if(Me.render(Gt,F,ht),Tt===!0&&oe.endShadows(),(Bt&&et.hasRenderPass())===!1){let De=k.opaque,de=k.transmissive;if(D.setupLights(),ht.isArrayCamera){let ye=ht.cameras;if(de.length>0)for(let Fe=0,en=ye.length;Fe<en;Fe++){let dn=ye[Fe];_i(De,de,F,dn)}Et&&ct.render(F);for(let Fe=0,en=ye.length;Fe<en;Fe++){let dn=ye[Fe];Si(k,F,dn,dn.viewport)}}else de.length>0&&_i(De,de,F,ht),Et&&ct.render(F),Si(k,F,ht)}O!==null&&R===0&&(Ce.updateMultisampleRenderTarget(O),Ce.updateRenderTargetMipmap(O)),Bt&&et.end($),F.isScene===!0&&F.onAfterRender($,F,ht),Se.resetDefaultState(),A=-1,L=null,C.pop(),C.length>0?(D=C[C.length-1],Ce.setTextureUnits(D.state.textureUnits),Tt===!0&&oe.setGlobalState($.clippingPlanes,D.state.camera)):D=null,b.pop(),b.length>0?k=b[b.length-1]:k=null,G!==null&&G.renderEnd()};function la(F,ht,Jt,Bt){if(F.visible===!1)return;if(F.layers.test(ht.layers)){if(F.isGroup)Jt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ht);else if(F.isLight)D.pushLight(F),F.castShadow&&D.pushShadow(F);else if(F.isSprite){let De=ht.isArrayCamera?Ct:rt;if(!F.frustumCulled||F.intersectsFrustum(De)){Bt&&Ft.setFromMatrixPosition(F.matrixWorld).applyMatrix4(It);let de=he.update(F),ye=F.material;ye.visible&&k.push(F,de,ye,Jt,Ft.z,null,ht)}}else if(F.isMesh||F.isLine||F.isPoints){let De=ht.isArrayCamera?Ct:rt;if(!F.frustumCulled||F.intersectsFrustum(De)){let de=he.update(F),ye=F.material;if(Bt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ft.copy(F.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ft.copy(de.boundingSphere.center)),Ft.applyMatrix4(F.matrixWorld).applyMatrix4(It)),Array.isArray(ye)){let Fe=de.groups;for(let en=0,dn=Fe.length;en<dn;en++){let Ne=Fe[en],cn=ye[Ne.materialIndex];cn&&cn.visible&&k.push(F,de,cn,Jt,Ft.z,Ne,ht)}}else ye.visible&&k.push(F,de,ye,Jt,Ft.z,null,ht)}}}let we=F.children;for(let De=0,de=we.length;De<de;De++)la(we[De],ht,Jt,Bt)}function Si(F,ht,Jt,Bt){let{opaque:Gt,transmissive:we,transparent:De}=F;D.setupLightsView(Jt),Tt===!0&&oe.setGlobalState($.clippingPlanes,Jt),Bt&&ae.viewport(B.copy(Bt)),Gt.length>0&&$e(Gt,ht,Jt),we.length>0&&$e(we,ht,Jt),De.length>0&&$e(De,ht,Jt),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function _i(F,ht,Jt,Bt){if((Jt.isScene===!0?Jt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[Bt.id]===void 0){let Ne=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[Bt.id]=new Yi(1,1,{generateMipmaps:!0,type:Ne?bs:Bi,minFilter:cr,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let we=D.state.transmissionRenderTarget[Bt.id],De=Bt.viewport||B;we.setSize(De.z*$.transmissionResolutionScale,De.w*$.transmissionResolutionScale);let de=$.getRenderTarget(),ye=$.getActiveCubeFace(),Fe=$.getActiveMipmapLevel();$.setRenderTarget(we),$.getClearColor(it),Lt=$.getClearAlpha(),Lt<1&&$.setClearColor(16777215,.5),$.clear(),Et&&ct.render(Jt);let en=$.toneMapping;$.toneMapping=ks;let dn=Bt.viewport;if(Bt.viewport!==void 0&&(Bt.viewport=void 0),D.setupLightsView(Bt),Tt===!0&&oe.setGlobalState($.clippingPlanes,Bt),$e(F,Jt,Bt),Ce.updateMultisampleRenderTarget(we),Ce.updateRenderTargetMipmap(we),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let cn=0,Nn=ht.length;cn<Nn;cn++){let wn=ht[cn],{object:An,geometry:ai,material:Pe,group:$n}=wn;if(Pe.side===Oi&&An.layers.test(Bt.layers)){let pn=Pe.side;Pe.side=bi,Pe.needsUpdate=!0,ha(An,Jt,Bt,ai,Pe,$n),Pe.side=pn,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ce.updateMultisampleRenderTarget(we),Ce.updateRenderTargetMipmap(we))}$.setRenderTarget(de,ye,Fe),$.setClearColor(it,Lt),dn!==void 0&&(Bt.viewport=dn),$.toneMapping=en}function $e(F,ht,Jt){let Bt=ht.isScene===!0?ht.overrideMaterial:null;for(let Gt=0,we=F.length;Gt<we;Gt++){let De=F[Gt],{object:de,geometry:ye,group:Fe}=De,en=De.material;en.allowOverride===!0&&Bt!==null&&(en=Bt),de.layers.test(Jt.layers)&&ha(de,ht,Jt,ye,en,Fe)}}function ha(F,ht,Jt,Bt,Gt,we){G!==null&&Gt.isNodeMaterial&&G.setObject(F,Gt),F.onBeforeRender($,ht,Jt,Bt,Gt,we),F.modelViewMatrix.multiplyMatrices(Jt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Gt.onBeforeRender($,ht,Jt,Bt,F,we),Gt.transparent===!0&&Gt.side===Oi&&Gt.forceSinglePass===!1?(Gt.side=bi,Gt.needsUpdate=!0,$.renderBufferDirect(Jt,ht,Bt,Gt,F,we),Gt.side=Dr,Gt.needsUpdate=!0,$.renderBufferDirect(Jt,ht,Bt,Gt,F,we),Gt.side=Oi):$.renderBufferDirect(Jt,ht,Bt,Gt,F,we),F.onAfterRender($,ht,Jt,Bt,Gt,we)}function ls(F){let ht=0;for(let Jt of F)Jt.texture!==null&&ht++;return ht}function Zs(F,ht,Jt){ht.isScene!==!0&&(ht=re);let Bt=ge.get(F),Gt=D.state.lights,we=D.state.shadowsArray,De=Gt.state.version,de=tt.getParameters(F,Gt.state,we,ht,Jt,D.state.lightProbeGridArray),ye=tt.getProgramCacheKey(de),Fe=Bt.programs;Bt.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?ht.environment:null,Bt.fog=ht.fog;let en=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;Bt.envMap=J.get(F.envMap||Bt.environment,en),Bt.envMapRotation=Bt.environment!==null&&F.envMap===null?ht.environmentRotation:F.envMapRotation,Fe===void 0&&(F.addEventListener("dispose",vn),Fe=new Map,Bt.programs=Fe,Bt.programVariants=new Map);let dn=Fe.get(ye);if(dn!==void 0){if(Bt.currentProgram===dn&&Bt.lightsStateVersion===De)return hs(F,de),dn}else de.uniforms=tt.getUniforms(F),G!==null&&F.isNodeMaterial&&G.build(F,Jt,de),F.onBeforeCompile(de,$),dn=tt.acquireProgram(de,ye),Fe.set(ye,dn),Bt.uniforms=de.uniforms;let Ne=Bt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ne.clippingPlanes=oe.uniform),hs(F,de),Bt.needsLights=ua(F),Bt.lightsStateVersion=De,Bt.needsLights&&(Ne.ambientLightColor.value=Gt.state.ambient,Ne.lightProbe.value=Gt.state.probe,Ne.sunLights.value=Gt.state.sun,Ne.sunLightShadows.value=Gt.state.sunShadow,Ne.directionalLights.value=Gt.state.directional,Ne.directionalLightShadows.value=Gt.state.directionalShadow,Ne.spotLights.value=Gt.state.spot,Ne.spotLightShadows.value=Gt.state.spotShadow,Ne.rectAreaLights.value=Gt.state.rectArea,Ne.ltc_1.value=Gt.state.rectAreaLTC1,Ne.ltc_2.value=Gt.state.rectAreaLTC2,Ne.pointLights.value=Gt.state.point,Ne.pointLightShadows.value=Gt.state.pointShadow,Ne.hemisphereLights.value=Gt.state.hemi,Ne.sunShadowMatrix.value=Gt.state.sunShadowMatrix,Ne.sunShadowCascade.value=Gt.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Gt.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Gt.state.spotLightMatrix,Ne.spotLightMap.value=Gt.state.spotLightMap,Ne.pointShadowMatrix.value=Gt.state.pointShadowMatrix),Bt.numLightProbeGrids=ls(D.state.lightProbeGridArray),Bt.currentProgram=dn,Bt.uniformsList=null,dn}function vc(F,ht,Jt,Bt,Gt){let we=ge.get(F),De=we.currentProgram.id+","+Bt+","+Gt,de=we.programVariants.get(De);return de===void 0?(de=Zs(F,ht,Jt),we.programVariants.set(De,de)):(we.currentProgram=de,we.uniformsList=null,we.outputColorSpace=Bt,we.toneMapping=Gt),de}function pi(F){if(F.uniformsList===null){let ht=F.currentProgram.getUniforms();F.uniformsList=Qo.seqWithValue(ht.seq,F.uniforms)}return F.uniformsList}function hs(F,ht){let Jt=ge.get(F);Jt.outputColorSpace=ht.outputColorSpace,Jt.batching=ht.batching,Jt.batchingColor=ht.batchingColor,Jt.instancing=ht.instancing,Jt.instancingColor=ht.instancingColor,Jt.instancingMorph=ht.instancingMorph,Jt.skinning=ht.skinning,Jt.morphTargets=ht.morphTargets,Jt.morphNormals=ht.morphNormals,Jt.morphColors=ht.morphColors,Jt.morphTargetsCount=ht.morphTargetsCount,Jt.numClippingPlanes=ht.numClippingPlanes,Jt.numIntersection=ht.numClipIntersection,Jt.vertexAlphas=ht.vertexAlphas,Jt.vertexTangents=ht.vertexTangents,Jt.toneMapping=ht.toneMapping}function xr(F,ht,Jt,Bt,Gt){ht.isScene!==!0&&(ht=re),Ce.resetTextureUnits();let we=ht.fog,De=Bt.isMeshStandardMaterial||Bt.isMeshLambertMaterial||Bt.isMeshPhongMaterial?ht.environment:null,de=O===null?$.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xn.workingColorSpace,ye=Bt.isMeshStandardMaterial||Bt.isMeshLambertMaterial&&!Bt.envMap||Bt.isMeshPhongMaterial&&!Bt.envMap,Fe=J.get(Bt.envMap||De,ye),en=Bt.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,dn=!!Jt.attributes.tangent&&(!!Bt.normalMap||Bt.anisotropy>0),Ne=!!Jt.morphAttributes.position,cn=!!Jt.morphAttributes.normal,Nn=!!Jt.morphAttributes.color,wn=ks;Bt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(wn=$.toneMapping);let An=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,ai=An!==void 0?An.length:0,Pe=ge.get(Bt),$n=D.state.lights;if(Tt===!0&&(wt===!0||F!==L)){let Dn=F===L&&Bt.id===A;oe.setState(Bt,F,Dn)}let pn=!1,Fi=!1;Bt.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==$n.state.version||Gt.isBatchedMesh&&Pe.batching===!1||!Gt.isBatchedMesh&&Pe.batching===!0||Gt.isBatchedMesh&&Pe.batchingColor===!0&&Gt._colorsTexture===null||Gt.isBatchedMesh&&Pe.batchingColor===!1&&Gt._colorsTexture!==null||Gt.isInstancedMesh&&Pe.instancing===!1||!Gt.isInstancedMesh&&Pe.instancing===!0||Gt.isSkinnedMesh&&Pe.skinning===!1||!Gt.isSkinnedMesh&&Pe.skinning===!0||Gt.isInstancedMesh&&Pe.instancingColor===!0&&Gt.instanceColor===null||Gt.isInstancedMesh&&Pe.instancingColor===!1&&Gt.instanceColor!==null||Gt.isInstancedMesh&&Pe.instancingMorph===!0&&Gt.morphTexture===null||Gt.isInstancedMesh&&Pe.instancingMorph===!1&&Gt.morphTexture!==null||Pe.envMap!==Fe||Bt.fog===!0&&Pe.fog!==we||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==en||Pe.vertexTangents!==dn||Pe.morphTargets!==Ne||Pe.morphNormals!==cn||Pe.morphColors!==Nn||Pe.morphTargetsCount!==ai||Pe.numLightProbeGrids!==ls(D.state.lightProbeGridArray)?pn=!0:(Pe.outputColorSpace!==de||Pe.toneMapping!==wn)&&(Fi=!0):(pn=!0,Pe.__version=Bt.version);let Wn=Pe.currentProgram;(pn===!0||Fi===!0)&&(Wn=Fi===!0?vc(Bt,ht,Gt,de,wn):Zs(Bt,ht,Gt),G&&Bt.isNodeMaterial&&G.onUpdateProgram(Bt,Wn,Pe));let Es=!1,us=!1,wi=!1,Xe=Wn.getUniforms(),En=Pe.uniforms;if(ae.useProgram(Wn.program)&&(Es=!0,us=!0,wi=!0),Bt.id!==A&&(A=Bt.id,us=!0),Es||L!==F){ae.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Xe.setValue(W,"projectionMatrix",F.projectionMatrix),Xe.setValue(W,"viewMatrix",F.matrixWorldInverse);let ei=Xe.map.cameraPosition;ei!==void 0&&ei.setValue(W,pt.setFromMatrixPosition(F.matrixWorld)),me.logarithmicDepthBuffer&&Xe.setValue(W,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Bt.isMeshPhongMaterial||Bt.isMeshToonMaterial||Bt.isMeshLambertMaterial||Bt.isMeshBasicMaterial||Bt.isMeshStandardMaterial||Bt.isShaderMaterial)&&Xe.setValue(W,"isOrthographic",F.isOrthographicCamera===!0),L!==F&&(L=F,us=!0,wi=!0)}if(Pe.needsLights&&($n.state.sunShadowMap.length>0&&Xe.setValue(W,"sunShadowMap",$n.state.sunShadowMap,Ce),$n.state.directionalShadowMap.length>0&&Xe.setValue(W,"directionalShadowMap",$n.state.directionalShadowMap,Ce),$n.state.spotShadowMap.length>0&&Xe.setValue(W,"spotShadowMap",$n.state.spotShadowMap,Ce),$n.state.pointShadowMap.length>0&&Xe.setValue(W,"pointShadowMap",$n.state.pointShadowMap,Ce)),Gt.isSkinnedMesh){Xe.setOptional(W,Gt,"bindMatrix"),Xe.setOptional(W,Gt,"bindMatrixInverse");let Dn=Gt.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Xe.setValue(W,"boneTexture",Dn.boneTexture,Ce))}Gt.isBatchedMesh&&(Xe.setOptional(W,Gt,"batchingTexture"),Xe.setValue(W,"batchingTexture",Gt._matricesTexture,Ce),Xe.setOptional(W,Gt,"batchingIdTexture"),Xe.setValue(W,"batchingIdTexture",Gt._indirectTexture,Ce),Xe.setOptional(W,Gt,"batchingColorTexture"),Gt._colorsTexture!==null&&Xe.setValue(W,"batchingColorTexture",Gt._colorsTexture,Ce));let ti=Jt.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&qt.update(Gt,Jt,Wn),(us||Pe.receiveShadow!==Gt.receiveShadow)&&(Pe.receiveShadow=Gt.receiveShadow,Xe.setValue(W,"receiveShadow",Gt.receiveShadow)),(Bt.isMeshStandardMaterial||Bt.isMeshLambertMaterial||Bt.isMeshPhongMaterial)&&Bt.envMap===null&&ht.environment!==null&&(En.envMapIntensity.value=ht.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=s_()),us){if(Xe.setValue(W,"toneMappingExposure",$.toneMappingExposure),Pe.needsLights&&Hr(En,wi),we&&Bt.fog===!0&&Zt.refreshFogUniforms(En,we),Zt.refreshMaterialUniforms(En,Bt,Ht,Ot,D.state.transmissionRenderTarget[F.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Dn=T,ei=0;for(let Gi of D.state.lightProbeGridArray)Gi.texture!==null&&(Dn.textures[ei]=Gi.texture,Dn.min[ei]=Gi.boundingBox.min,Dn.max[ei]=Gi.boundingBox.max,Dn.resolution[ei]=Gi.resolution,ei++);for(let Gi in Dn)Dn[Gi].length=ei;En.probesSH.value=Dn.textures,En.probesMin.value=Dn.min,En.probesMax.value=Dn.max,En.probesResolution.value=Dn.resolution}Qo.upload(W,pi(Pe),En,Ce)}if(Bt.isShaderMaterial&&Bt.uniformsNeedUpdate===!0&&(Qo.upload(W,pi(Pe),En,Ce),Bt.uniformsNeedUpdate=!1),Bt.isSpriteMaterial&&Xe.setValue(W,"center",Gt.center),Xe.setValue(W,"modelViewMatrix",Gt.modelViewMatrix),Xe.setValue(W,"normalMatrix",Gt.normalMatrix),Xe.setValue(W,"modelMatrix",Gt.matrixWorld),Bt.uniformsGroups!==void 0){let Dn=Bt.uniformsGroups;for(let ei=0,Gi=Dn.length;ei<Gi;ei++){let ho=Dn[ei];Ve.update(ho,Wn),Ve.bind(ho,Wn)}}return Wn}function Hr(F,ht){F.ambientLightColor.needsUpdate=ht,F.lightProbe.needsUpdate=ht,F.sunLights.needsUpdate=ht,F.sunLightShadows.needsUpdate=ht,F.directionalLights.needsUpdate=ht,F.directionalLightShadows.needsUpdate=ht,F.pointLights.needsUpdate=ht,F.pointLightShadows.needsUpdate=ht,F.spotLights.needsUpdate=ht,F.spotLightShadows.needsUpdate=ht,F.rectAreaLights.needsUpdate=ht,F.hemisphereLights.needsUpdate=ht}function ua(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(F,ht,Jt){let Bt=ge.get(F);Bt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Bt.__autoAllocateDepthBuffer===!1&&(Bt.__useRenderToTexture=!1),ge.get(F.texture).__webglTexture=ht,ge.get(F.depthTexture).__webglTexture=Bt.__autoAllocateDepthBuffer?void 0:Jt,Bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ht){let Jt=ge.get(F);Jt.__webglFramebuffer=ht,Jt.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(F,ht=0,Jt=0){O=F,Z=ht,R=Jt;let Bt=null,Gt=!1,we=!1;if(F){let de=ge.get(F);if(de.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(W.FRAMEBUFFER,de.__webglFramebuffer),B.copy(F.viewport),lt.copy(F.scissor),St=F.scissorTest,ae.viewport(B),ae.scissor(lt),ae.setScissorTest(St),A=-1;return}else if(de.__webglFramebuffer===void 0)Ce.setupRenderTarget(F);else if(de.__hasExternalTextures)Ce.rebindTextures(F,ge.get(F.texture).__webglTexture,ge.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let en=F.depthTexture;if(de.__boundDepthTexture!==en){if(en!==null&&ge.has(en)&&(F.width!==en.image.width||F.height!==en.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(F)}}let ye=F.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(we=!0);let Fe=ge.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Fe[ht])?Bt=Fe[ht][Jt]:Bt=Fe[ht],Gt=!0):F.samples>0&&Ce.useMultisampledRTT(F)===!1?Bt=ge.get(F).__webglMultisampledFramebuffer:Array.isArray(Fe)?Bt=Fe[Jt]:Bt=Fe,B.copy(F.viewport),lt.copy(F.scissor),St=F.scissorTest}else B.copy(q).multiplyScalar(Ht).floor(),lt.copy(V).multiplyScalar(Ht).floor(),St=st;if(Jt!==0&&(Bt=X),ae.bindFramebuffer(W.FRAMEBUFFER,Bt)&&ae.drawBuffers(F,Bt),ae.viewport(B),ae.scissor(lt),ae.setScissorTest(St),Gt){let de=ge.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ht,de.__webglTexture,Jt)}else if(we){let de=ht;for(let ye=0;ye<F.textures.length;ye++){let Fe=ge.get(F.textures[ye]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ye,Fe.__webglTexture,Jt,de)}}else if(F!==null&&Jt!==0){let de=ge.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,de.__webglTexture,Jt)}A=-1};function Mc(F){let ht=ge.get(F);return(ht.__readFormat!==F.format||ht.__readType!==F.type)&&(ht.__readFormat=F.format,ht.__readType=F.type,ht.__formatReadable=me.textureFormatReadable(F.format),ht.__typeReadable=me.textureTypeReadable(F.type)),ht}this.readRenderTargetPixels=function(F,ht,Jt,Bt,Gt,we,De,de=0){if(!(F&&F.isWebGLRenderTarget)){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ge.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&De!==void 0&&(ye=ye[De],Array.isArray(ye)&&(ye=ye[0])),ye){ae.bindFramebuffer(W.FRAMEBUFFER,ye);try{let Fe=F.textures[de],en=Fe.format,dn=Fe.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+de);let Ne=Mc(Fe);if(Ne.__formatReadable===!1){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=F.width-Bt&&Jt>=0&&Jt<=F.height-Gt&&W.readPixels(ht,Jt,Bt,Gt,ve.convert(en),ve.convert(dn),we)}finally{let Fe=O!==null?ge.get(O).__webglFramebuffer:null;ae.bindFramebuffer(W.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(F,ht,Jt,Bt,Gt,we,De,de=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ge.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&De!==void 0&&(ye=ye[De],Array.isArray(ye)&&(ye=ye[0])),ye)if(ht>=0&&ht<=F.width-Bt&&Jt>=0&&Jt<=F.height-Gt){ae.bindFramebuffer(W.FRAMEBUFFER,ye);let Fe=F.textures[de],en=Fe.format,dn=Fe.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+de);let Ne=Mc(Fe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,cn),W.bufferData(W.PIXEL_PACK_BUFFER,we.byteLength,W.STREAM_READ),W.readPixels(ht,Jt,Bt,Gt,ve.convert(en),ve.convert(dn),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Nn=O!==null?ge.get(O).__webglFramebuffer:null;ae.bindFramebuffer(W.FRAMEBUFFER,Nn);let wn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await dp(W,wn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,cn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,we),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(cn),W.deleteSync(wn),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ht=null,Jt=0){let Bt=Math.pow(2,-Jt),Gt=Math.floor(F.image.width*Bt),we=Math.floor(F.image.height*Bt),De=ht!==null?ht.x:0,de=ht!==null?ht.y:0;Ce.setTexture2D(F,0),W.copyTexSubImage2D(W.TEXTURE_2D,Jt,0,0,De,de,Gt,we),ae.unbindTexture()},this.copyTextureToTexture=function(F,ht,Jt=null,Bt=null,Gt=0,we=0){let De,de,ye,Fe,en,dn,Ne,cn,Nn,wn=F.isCompressedTexture?F.mipmaps[we]:F.image;if(Jt!==null)De=Jt.max.x-Jt.min.x,de=Jt.max.y-Jt.min.y,ye=Jt.isBox3?Jt.max.z-Jt.min.z:1,Fe=Jt.min.x,en=Jt.min.y,dn=Jt.isBox3?Jt.min.z:0;else{let Xe=Math.pow(2,-Gt);De=Math.floor(wn.width*Xe),de=Math.floor(wn.height*Xe),F.isDataArrayTexture?ye=wn.depth:F.isData3DTexture?ye=Math.floor(wn.depth*Xe):ye=1,Fe=0,en=0,dn=0}Bt!==null?(Ne=Bt.x,cn=Bt.y,Nn=Bt.z):(Ne=0,cn=0,Nn=0);let An=ve.convert(ht.format),ai=ve.convert(ht.type),Pe;ht.isData3DTexture?(Ce.setTexture3D(ht,0),Pe=W.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(Ce.setTexture2DArray(ht,0),Pe=W.TEXTURE_2D_ARRAY):(Ce.setTexture2D(ht,0),Pe=W.TEXTURE_2D),ae.activeTexture(W.TEXTURE0),ae.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ht.flipY),ae.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),ae.pixelStorei(W.UNPACK_ALIGNMENT,ht.unpackAlignment);let $n=ae.getParameter(W.UNPACK_ROW_LENGTH),pn=ae.getParameter(W.UNPACK_IMAGE_HEIGHT),Fi=ae.getParameter(W.UNPACK_SKIP_PIXELS),Wn=ae.getParameter(W.UNPACK_SKIP_ROWS),Es=ae.getParameter(W.UNPACK_SKIP_IMAGES);ae.pixelStorei(W.UNPACK_ROW_LENGTH,wn.width),ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wn.height),ae.pixelStorei(W.UNPACK_SKIP_PIXELS,Fe),ae.pixelStorei(W.UNPACK_SKIP_ROWS,en),ae.pixelStorei(W.UNPACK_SKIP_IMAGES,dn);let us=F.isDataArrayTexture||F.isData3DTexture,wi=ht.isDataArrayTexture||ht.isData3DTexture;if(F.isDepthTexture){let Xe=ge.get(F),En=ge.get(ht),ti=ge.get(Xe.__renderTarget),Dn=ge.get(En.__renderTarget);ae.bindFramebuffer(W.READ_FRAMEBUFFER,ti.__webglFramebuffer),ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let ei=0;ei<ye;ei++)us&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ge.get(F).__webglTexture,Gt,dn+ei),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ge.get(ht).__webglTexture,we,Nn+ei)),W.blitFramebuffer(Fe,en,Fe+De,en+de,Ne,cn,Ne+De,cn+de,W.DEPTH_BUFFER_BIT,W.NEAREST);ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Gt!==0||F.isRenderTargetTexture||ge.has(F)){let Xe=ge.get(F),En=ge.get(ht);ae.bindFramebuffer(W.READ_FRAMEBUFFER,y),ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,I);for(let ti=0;ti<ye;ti++)us?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.__webglTexture,Gt,dn+ti):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Xe.__webglTexture,Gt),wi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,En.__webglTexture,we,Nn+ti):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,En.__webglTexture,we),Gt!==0?W.blitFramebuffer(Fe,en,Fe+De,en+de,Ne,cn,Ne+De,cn+de,W.COLOR_BUFFER_BIT,W.NEAREST):wi?W.copyTexSubImage3D(Pe,we,Ne,cn,Nn+ti,Fe,en,De,de):W.copyTexSubImage2D(Pe,we,Ne,cn,Fe,en,De,de);ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else wi?F.isDataTexture||F.isData3DTexture?W.texSubImage3D(Pe,we,Ne,cn,Nn,De,de,ye,An,ai,wn.data):ht.isCompressedArrayTexture?W.compressedTexSubImage3D(Pe,we,Ne,cn,Nn,De,de,ye,An,wn.data):W.texSubImage3D(Pe,we,Ne,cn,Nn,De,de,ye,An,ai,wn):F.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,we,Ne,cn,De,de,An,ai,wn.data):F.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,we,Ne,cn,wn.width,wn.height,An,wn.data):W.texSubImage2D(W.TEXTURE_2D,we,Ne,cn,De,de,An,ai,wn);ae.pixelStorei(W.UNPACK_ROW_LENGTH,$n),ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pn),ae.pixelStorei(W.UNPACK_SKIP_PIXELS,Fi),ae.pixelStorei(W.UNPACK_SKIP_ROWS,Wn),ae.pixelStorei(W.UNPACK_SKIP_IMAGES,Es),we===0&&ht.generateMipmaps===!0&&ht.mipmapsAutoUpdate===!0&&W.generateMipmap(Pe),ae.unbindTexture()},this.initRenderTarget=function(F){ge.get(F).__webglFramebuffer===void 0&&Ce.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Ce.setTextureCube(F,0):F.isData3DTexture?Ce.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Ce.setTexture2DArray(F,0):Ce.setTexture2D(F,0),ae.unbindTexture()},this.resetState=function(){Z=0,R=0,O=null,ae.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}};var Ye=(i,t=0,e=1)=>i<t?t:i>e?e:i,Vt=(i,t,e)=>i+(t-i)*e,yn=(i,t,e)=>{let n=Ye((e-i)/(t-i));return n*n*(3-2*n)},Ke=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Oh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},pr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Vt(Vt(Ke(e,n),Ke(e+1,n),o),Vt(Ke(e,n+1),Ke(e+1,n+1),o),a)},ea=(i,t)=>pr(i,t)*.6+pr(i*2.3+7,t*2.3+3)*.28+pr(i*5.1,t*5.1+9)*.12,co=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),ra=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),pc=(i,t)=>{let e=r=>Math.hypot(1,ra(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},Kp=new Map,z=i=>{let t=Kp.get(i);if(!t){let e=new qe(i);t=[e.r,e.g,e.b],Kp.set(i,t)}return t},Nt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Kn=(i,t,e)=>[Vt(i[0],t[0],e),Vt(i[1],t[1],e),Vt(i[2],t[2],e)],Pn=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],ot={x:0,y:0,z:0,rx:1,rz:0},Le=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],f=a*d-l*h,u=l*c-o*d,g=o*h-a*c,x=Math.hypot(f,u,g)||1;r=[f/x,u/x,g/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,l,c){let h=[t,e,n,t,n,s],d=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...d[f]),this.c.push(...c)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,l,c){let h=(N,T,k)=>Pn(t,N,T,k),d=h(e,s,a),f=h(n,s,a),u=h(n,r,a),g=h(e,r,a),x=h(e,s,o),m=h(n,s,o),p=h(n,r,o),M=h(e,r,o);this.quad(d,f,u,g,l),this.quad(m,x,M,p,l),this.quad(f,m,p,u,l),this.quad(x,d,g,M,l),this.quad(g,u,p,M,c||l)}gable(t,e,n,s,r,o,a,l,c){let h=(M,N,T)=>Pn(t,M,N,T),d=(e+n)/2,f=h(e,s,a),u=h(n,s,a),g=h(d,s+r,a),x=h(e,s,o),m=h(n,s,o),p=h(d,s+r,o);this.quad(u,m,p,g,l),this.quad(x,f,g,p,l),this.tri(f,u,g,c),this.tri(m,x,p,c)}geo(){let t=new Hn;return t.setAttribute("position",new an(this.p,3)),t.setAttribute("normal",new an(this.n,3)),t.setAttribute("color",new an(this.c,3)),t}get empty(){return!this.p.length}},Ki={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},r_={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir"},o_=(i,t)=>({...Ki[i],ex:[],...t}),Qn=(i,t,...e)=>{for(let n of e)Ki[n]=o_(i,t)};Qn("city",{},"wcity","mumbai");Qn("coast",{hs:1.2},"ocean","subsea");Ki.ocean.oc=1;Qn("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");Qn("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");Qn("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");Qn("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");Qn("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");Qn("desert",{ex:[["camel",1.4]]},"jodhpur");Qn("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");Qn("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");Qn("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");Qn("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");Qn("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");Qn("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");Qn("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");Qn("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");Qn("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");Qn("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");Qn("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");Qn("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");Qn("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in Ki)for(let t of["oc","mt","tc","lag","pine","pop","wf"])Ki[i][t]=Ki[i][t]||0;var a_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],Zn=120,oi=8,mr=23,Qi=3.5,xc=6.4,fi=null,oa=.7,bf=1.6,xi=.5,yc=i=>i<.1?Vt(1.4,bf,i/.1):i<.76?bf:bf*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),Qp=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=Ye((r-i[o][0])/e[o]),l=a*a,c=l*a;return i[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+i[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},Vs=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Fr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],c_={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Fr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Fr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Vs},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Fr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Fr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Vs},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Fr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Fr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Vs},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Vs},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Vs},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Vs},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Vs},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Fr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Fr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Vs},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Vs},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Vs}};function l_(i,t,e){let n=c_[i];if(mr=t?25:23,Qi=e?4.2:3.5,xc=n?n.L:6.4,fi=null,!n)return;let s=Qp(n.top),r=Qp(n.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};fi={top:s,wid:r,ls:Ye(xc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(xc<4.5?.78:.7))]}}var Ci=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=fi?Math.sin(t*Math.PI/2):0,o=Qi*(fi?fi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*yc(e)*(fi?fi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),xi+a+e*(o-a)]};function Gh(i){let t=i.g.map(([n,s])=>[n,z(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,z(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return Kn(r[1],o[1],o[0]>r[0]?Ye((n-r[0])/(o[0]-r[0])):0)}}function Eh(i,t){let e=[0,.05,.1,Rf,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function Ln(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,d=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),g=Math.sin(d),x=Math.cos(d),m=n+f*r,p=s+u*r,M=n+g*r,N=s+x*r;i.squad([t,m,p],[e,m,p],[e,M,N],[t,M,N],[0,f,u],[0,f,u],[0,g,x],[0,g,x],a),l&&(i.tri([e,n,s],[e,M,N],[e,m,p],l),i.tri([t,n,s],[t,m,p],[t,M,N],l))}}function Bn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,d=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),g=Math.sin(d),x=Math.cos(d),m=t+u*r,p=e+f*r,M=t+x*r,N=e+g*r;i.squad([m,n,p],[m,s,p],[M,s,N],[M,n,N],[u,0,f],[u,0,f],[x,0,g],[x,0,g],a),i.tri([t,s,e],[M,s,N],[m,s,p],l)}}function qs(i,t,e,n,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];i.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var Ys=.46,ws=1.3,Rf=.16;function h_(i){let t=new Le,e=z("#a9b1bb"),n=z("#5d6672"),s=z("#14181d"),r=z("#8b949f");if(Ln(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])Ln(t,o,o+.12,0,0,.3,i,r,z("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Ln(t,...a(.765,.8),0,0,Ys+.032,i,e),Ln(t,...a(.8,.93),0,0,Ys,i,e,e),Ln(t,...a(.93,.938),0,0,Ys*.83,i,n);for(let l=0;l<6;l++){let c=l/6*6.2832;Ln(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,i>20?8:5,s)}Ln(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function u_(i){let t=new Le,e=z("#4b5461"),n=z("#7a8491"),s=z("#1b2026"),r=z("#c9962e"),o=i?14:6;for(let a of[1,-1]){let l=(h,d)=>a>0?[h,d]:[-d,-h],c=(h,d,f,u)=>qs(t,...l(h,d),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,d([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,d([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,d([[.5,.46],[.5,.56],[ws,.53],[ws,.4]]),n),Ln(t,...l(.99,1.17),Ys,h*ws,.145,o,e,n),Ln(t,...l(1.17,1.2),Ys,h*ws,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Bn(t,a*1.1,h*ws,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(ot,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(ot,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Bn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);Ln(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(ot,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(ot,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(ot,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(ot,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(ot,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function t0(i,t,e){let n=new Le,s=new Le,r=new Le,o=new Le,a=new Le,l=new Le,c=new Le,h=new Le,d=[],f=[],u=Gh(i),g=-mr/2,x=mr/2,m=t?g+xc:g,p=Eh(i,!1),M=.2,N=z("#b9bfc8"),T=z("#12181f"),k=z("#0b1016"),D=z("#59616b"),b=V=>V>.93&&!i.rf?Kn(u(1-V),N,.55):u(1-V),C=p.reduce((V,st)=>Math.abs(st-Rf)<Math.abs(V-Rf)?st:V,9),et=xi+C*Qi,$=[t?m+2.45:g+4,x-4],Y=$.map(V=>[V-2.02,V+2.02]),G=V=>m-xc*Math.sin(V*Math.PI/2),X=V=>[...V,...V.slice(0,-1).reverse().map(st=>2-st)],y=(V,st)=>{let rt=Ci(Ye(V-.004,0,2),st),Ct=Ci(Ye(V+.004,0,2),st),Tt=Ct[1]-rt[1],wt=rt[0]-Ct[0],It=0,pt=Math.hypot(Tt,wt)||1;if(Tt/=pt,wt/=pt,st>0){let re=Math.min(1,st+.02),Et=Math.max(0,st-.02),Dt=Ci(V,re),W=Ci(V,Et),pe=G(re)-G(Et)||-.01;It=-(Tt*(Dt[0]-W[0])+wt*(Dt[1]-W[1]))/pe}let Ft=Math.hypot(Tt,wt,It)||1;return[Tt/Ft,wt/Ft,It/Ft]};{let V=X(p),st=t?m:g+M,rt=x-M;for(let wt=0;wt<V.length-1;wt++){let It=Ci(V[wt],0),pt=Ci(V[wt+1],0),Ft=(V[wt]+V[wt+1])/2,re=Ft<=1?Ft:2-Ft,Et=y(V[wt],0),Dt=y(V[wt+1],0);for(let[W,pe]of re<C?[[st,Y[0][0]],[Y[0][1],Y[1][0]],[Y[1][1],rt]]:[[st,rt]])pe>W&&n.squad([It[0],It[1],W],[pt[0],pt[1],W],[pt[0],pt[1],pe],[It[0],It[1],pe],Et,Dt,Dt,Et,b(re))}let Ct=(wt,It,pt,Ft,re)=>{let Et=e?5:3,Dt=me=>{let ae=me/Et*Math.PI/2,He=1-Math.cos(ae),ge=Math.sin(ae);return W.map(Ce=>{let J=Ci(Ce,pt),w=y(Ce,pt),gt=Math.hypot(w[0],w[1])||1,he=w[0]/gt,tt=w[1]/gt;return{p:[J[0]-he*Ft*He,Math.max(xi,J[1]-tt*Ft*He),wt+It*Ft*ge],n:[he*Math.cos(ae),tt*Math.cos(ae),It*ge]}})},W=pt?X(Eh(i,!0)):V,pe=Dt(0);for(let me=1;me<=Et;me++){let ae=Dt(me);for(let He=0;He<W.length-1;He++){let ge=(W[He]+W[He+1])/2,Ce=re(ge<=1?ge:2-ge),J=pe[He],w=pe[He+1],gt=ae[He+1],he=ae[He];It>0?n.squad(J.p,w.p,gt.p,he.p,J.n,w.n,gt.n,he.n,Ce):n.squad(he.p,gt.p,w.p,J.p,he.n,gt.n,w.n,J.n,Ce)}pe=ae}let Ee=W.length-1;for(let me=0;me<Ee/2;me++){let ae=pe[me].p,He=pe[me+1].p,ge=pe[Ee-me-1].p,Ce=pe[Ee-me].p,J=(W[me]+W[me+1])/2,w=re(J);It>0?n.quad(Ce,ae,He,ge,w,[0,0,1]):n.quad(ae,Ce,ge,He,w,[0,0,-1])}},Tt=wt=>Nt(b(wt),.8);if(Ct(x-M,1,0,M,Tt),!t)Ct(g+M,-1,0,M,Tt);else{let wt=X(Eh(i,e)),It=wt.length-1,pt=wt.map(Ft=>{let re=Ci(Ft,1);return{p:[re[0],re[1],G(1)],n:y(Ft,1)}});for(let Ft=0;Ft<It/2;Ft++){let re=pt[Ft],Et=pt[Ft+1],Dt=pt[It-Ft-1],W=pt[It-Ft];n.squad(re.p,W.p,Dt.p,Et.p,re.n,W.n,Dt.n,Et.n,u(1-(wt[Ft]+wt[Ft+1])/2))}}}let I=(V,st,rt,Ct,Tt)=>n.quad([-V,st,rt],[V,st,rt],[V,st,Ct],[-V,st,Ct],Tt,[0,-1,0]);for(let[V,st]of Y)I(1.58,et,V,st,T),n.quad([-1.56,xi,V],[1.56,xi,V],[1.56,et,V],[-1.56,et,V],T,[0,0,1]),n.quad([1.56,xi,st],[-1.56,xi,st],[-1.56,et,st],[1.56,et,st],T,[0,0,-1]);I(1.4,xi,Y[0][1],Y[1][0],T);let Z=(V,st)=>yc(Ye((V-xi)/Qi,0,1))+st,R=(V,st,rt,Ct,Tt)=>{let wt=0,It=0;for(let pt of rt)wt+=pt[0]/rt.length,It+=pt[1]/rt.length;for(let pt=0;pt<rt.length;pt++){let Ft=rt[pt],re=rt[(pt+1)%rt.length],Et=Dt=>[st*Z(Dt[1],Ct),Dt[1],Dt[0]];st>0?V.tri(Et([wt,It]),Et(re),Et(Ft),Tt,[1,0,0]):V.tri(Et([wt,It]),Et(Ft),Et(re),Tt,[-1,0,0])}},O=(V,st,rt,Ct,Tt,wt=e?4:2)=>{let It=[];for(let[pt,Ft,re]of[[st-Tt,Ct-Tt,0],[V+Tt,Ct-Tt,1],[V+Tt,rt+Tt,2],[st-Tt,rt+Tt,3]])for(let Et=0;Et<=wt;Et++){let Dt=(re+Et/wt)*Math.PI/2;It.push([pt+Math.cos(Dt)*Tt,Ft+Math.sin(Dt)*Tt])}return It},A=(V,st,rt,Ct,Tt,wt,It,pt)=>{let Ft=[Tt,...p.filter(re=>re>Tt+.002&&re<wt-.002),wt];for(let re=0;re<Ft.length-1;re++){let Et=Ci(Ft[re],0),Dt=Ci(Ft[re+1],0),W=st*(Et[0]+It),pe=st*(Dt[0]+It);st>0?V.quad([W,Et[1],Ct],[W,Et[1],rt],[pe,Dt[1],rt],[pe,Dt[1],Ct],pt):V.quad([W,Et[1],rt],[W,Et[1],Ct],[pe,Dt[1],Ct],[pe,Dt[1],rt],pt)}},L=V=>xi+V*Qi;if(t){let V=Eh(i,e),st=X(V),rt=[];{let It=e?44:20;for(let pt=0;pt<=It;pt++)rt.push(1-Math.pow(1-pt/It,1.25))}for(let It=0;It<rt.length-1;It++){let pt=rt[It],Ft=rt[It+1],re=(pt+Ft)/2;for(let Et=0;Et<st.length-1;Et++){let Dt=Ci(st[Et],pt),W=Ci(st[Et+1],pt),pe=Ci(st[Et+1],Ft),Ee=Ci(st[Et],Ft),me=(st[Et]+st[Et+1])/2,ae=me<=1?me:2-me;n.squad([Ee[0],Ee[1],G(Ft)],[pe[0],pe[1],G(Ft)],[W[0],W[1],G(pt)],[Dt[0],Dt[1],G(pt)],y(st[Et],Ft),y(st[Et+1],Ft),y(st[Et+1],pt),y(st[Et],pt),Kn(b(ae),u(1-ae),yn(.02,.2,pt)))}}let Ct=(It,pt,Ft,re,Et,Dt)=>Tt(It,(W,pe)=>[Vt(Vt(pt[0][0],pt[1][0],W),Vt(pt[3][0],pt[2][0],W),pe),Vt(Vt(pt[0][1],pt[1][1],W),Vt(pt[3][1],pt[2][1],W),pe)],Ft,re,Et,Dt),Tt=(It,pt,Ft,re,Et=6,Dt=3)=>{let W=(pe,Ee)=>{let[me,ae]=pt(pe,Ee),He=Ci(me,ae),ge=y(me,ae);return[[He[0]+ge[0]*Ft,He[1]+ge[1]*Ft,G(ae)+ge[2]*Ft],ge]};for(let pe=0;pe<Et;pe++)for(let Ee=0;Ee<Dt;Ee++){let me=W(pe/Et,Ee/Dt),ae=W((pe+1)/Et,Ee/Dt),He=W((pe+1)/Et,(Ee+1)/Dt),ge=W(pe/Et,(Ee+1)/Dt),Ce=[0,1,2].map(gt=>ae[0][gt]-me[0][gt]),J=[0,1,2].map(gt=>He[0][gt]-me[0][gt]);(Ce[1]*J[2]-Ce[2]*J[1])*me[1][0]+(Ce[2]*J[0]-Ce[0]*J[2])*me[1][1]+(Ce[0]*J[1]-Ce[1]*J[0])*me[1][2]>0?It.squad(me[0],ae[0],He[0],ge[0],me[1],ae[1],He[1],ge[1],re):It.squad(ge[0],He[0],ae[0],me[0],ge[1],He[1],ae[1],me[1],re)}},wt=It=>(pt,Ft)=>{let re=(Ft-.5)*2,Et=Vt(fi?fi.w[0]:.27,fi?fi.w[1]:.78,Ft)+re*It*.5,Dt=Math.pow(Math.max(0,1-Math.pow(Math.abs(re),3.2)),.5)*(.245-.07*Math.abs(re))+It;return[1+(pt*2-1)*Dt,Et]};Tt(s,wt(.012),.012,D,e?28:12,e?48:20),Tt(r,wt(0),.022,k,e?28:12,e?48:20);for(let It of[0,1]){let pt=Dt=>It?2-Dt:Dt,Ft=Dt=>Dt.map(W=>[pt(W[0]),W[1]]),re=Dt=>Ft(fi?Dt.map(W=>[W[0],1-(1-W[1])*fi.ls]):Dt),Et=Dt=>fi?Vt(fi.w[0],fi.w[1],(Dt-.27)/.51):Dt;Ct(r,re([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,k,8,3),Ct(c,re([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Ct(c,re([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Ct(h,re([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Ct(r,Ft([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,k,4,3),Ct(s,Ft([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,D,14,1),Ct(s,Ft([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,D,1,8);for(let[Dt,W]of[[[.955,.735],[.86,.56]]])Ct(s,Ft([[Dt[0],Et(Dt[1])],[W[0],Et(W[1])],[W[0]+.012,Et(W[1])+.008],[Dt[0]+.012,Et(Dt[1])+.008]]),.035,z("#2b3138"),6,1)}fi||Ct(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,D,6,1);{let It=G(1)-.005,pt=.78,Ft=1.18;for(let[re,Et,Dt,W]of[[-.36,.36,pt,pt+.02],[-.36,.36,Ft,Ft+.02],[-.38,-.36,pt,Ft+.02],[.36,.38,pt,Ft+.02]])s.box(ot,re,Et,Dt,W,It-.02,It+.1,D)}{let It=[];for(let re=0;re<=10;re++){let Et=.42+re*.058,Dt=Ci(0,Et);It.push([Dt[0]*.97,G(Et)])}let pt=[...It,...It.map(re=>[-re[0],re[1]]).reverse()],Ft=z("#2a3038");pt.splice(11,0,[.4,G(1)-.17],[-.4,G(1)-.17]);for(let re=0;re<pt.length-1;re++){let Et=pt[re],Dt=pt[re+1];s.quad([Dt[0],.14,Dt[1]+.12],[Et[0],.14,Et[1]+.12],[Et[0],.6,Et[1]],[Dt[0],.6,Dt[1]],Ft),s.quad([Dt[0],.2,Dt[1]+.09],[Et[0],.2,Et[1]+.09],[Et[0],.25,Et[1]+.06],[Dt[0],.25,Dt[1]+.06],z("#c9962e"))}}f.push([m+4.75,m+10.4])}let B=i.win!=="box",lt=1-i.wy,St=1-i.wy-i.wh,it=[t?m+1.5:g+1.8,x-1.8],Lt=it[0]+1.1,Rt=it[1]-1.1,Ot=[1,.83,.55],Ht=[.98,.9,.72];for(let V of[1,-1]){let st=V>0?a:l;(i.wy2!=null?[[St,lt],[1-i.wy2-i.wh,1-i.wy2]]:[[St,lt]]).forEach(([pt,Ft],re)=>{let Et=L(pt),Dt=L(Ft);B&&(R(s,V,O(Lt-.2,Rt+.2,Et-.1,Dt+.1,.16),.008,D),R(r,V,O(Lt-.17,Rt+.17,Et-.07,Dt+.07,.14),.014,k));let W=Math.max(4,Math.round((Rt-Lt)/1.75)),pe=(Rt-Lt)/W;for(let Ee=0;Ee<W;Ee++){let me=Lt+Ee*pe+.09,ae=Lt+(Ee+1)*pe-.09;if(B?Ee&&A(s,V,me-.12,me-.06,pt-.01,Ft+.01,.02,z("#262d35")):(R(s,V,O(me-.07,ae+.07,Et-.07,Dt+.07,.14),.01,D),R(r,V,O(me,ae,Et,Dt,.1),.016,k)),!re&&Ee===(V>0?0:W-1)&&B){d.push([V,me+.04,ae-.04,Et+.3*(Dt-Et),Et+.78*(Dt-Et)]);continue}let He=Ee%5===3?Ht:Ot,ge=Vt(Et,Dt,.4),Ce=.022;if(R(o,V,O(me+.05,ae-.05,ge,Dt-.05,.07,2),Ce,He),e&&!re)for(let w of[1,3]){let gt=Ke(Ee*7+w,V*3+(t?9:2));if(gt>.68)continue;let he=Vt(me+.05,ae-.05,(w+.5)/5),tt=ge+.02,Zt=z(Jn[(gt*97|0)%Jn.length]);R(s,V,O(he-.15,he+.15,tt-.05,tt+.13,.05,2),.026,Nt(Zt,.5)),R(s,V,O(he-.085,he+.085,tt+.12,tt+.32,.08,3),.026,Nt(z(Ii[(gt*61|0)%Ii.length]),.6))}let J=e?5:1;for(let w=0;w<J;w++){let gt=Vt(me+.05,ae-.05,w/J),he=Vt(me+.05,ae-.05,(w+1)/J);R(o,V,[[gt,Et+.05],[gt,ge+.07*(w%2?1:0)],[he,ge+.07*(w%2?1:0)],[he,Et+.05]].reverse(),Ce,Nt(He,w%2?.26:.9))}}});let rt=C+.012,Ct=Qi>4?.62:.74;for(let pt of it){A(s,V,pt-.72,pt+.72,rt-.012,Ct+.018,.006,D),A(s,V,pt-.64,pt+.64,rt,Ct,.012,T),A(o,V,pt-.6,pt+.6,rt,Ct,.016,[.9,.74,.5]);for(let Dt of[-.36,.36])A(s,V,pt+Dt-.02,pt+Dt+.02,rt,Ct,.02,z("#e0b13a"));let Ft=[rt,...p.filter(Dt=>Dt>rt+.003&&Dt<Ct-.003),Ct];for(let Dt=0;Dt<Ft.length-1;Dt++)A(st,V,pt-.62,pt+.62,Ft[Dt],Ft[Dt+1],.034,Nt(u(1-(Ft[Dt]+Ft[Dt+1])/2),.95));let re=Ct-.29,Et=Ct-.05;R(st,V,O(pt-.31,pt+.31,L(re),L(Et),.13),.04,T),R(st,V,O(pt-.27,pt+.27,L(re+.01),L(Et-.01),.1),.046,z("#1d2a38")),R(st,V,O(pt+.4,pt+.47,L(.36),L(.5),.03,1),.05,z("#aeb6bf")),R(s,V,O(pt-.12,pt+.12,L(Ct+.025),L(Ct+.042),.02,1),.03,z("#d98a2b")),A(s,V,pt-.6,pt+.6,rt-.03,rt-.012,.07,z("#c7ccd2"))}A(s,V,t?m:g+M,x-M,.806,.811,.008,D);let Tt=Y[0][1]+.35,wt=Y[1][0]-.35,It=5;for(let pt=0;pt<=It;pt++){let Ft=Vt(Tt,wt,pt/It);A(s,V,Ft-.012,Ft+.012,.02,C+.03,.006,D)}if(A(s,V,Tt,wt,C+.028,C+.033,.006,D),e)for(let pt of[0,2,3]){let Ft=Vt(Tt,wt,pt/It)+.3,re=Vt(Tt,wt,(pt+1)/It)-.3;A(s,V,Ft,re,.045,C-.012,.008,z("#2a3139"));for(let Et=0;Et<5;Et++)A(s,V,Ft+.06,re-.06,.052+Et*.018,.058+Et*.018,.016,z("#79828d"))}for(let[pt,Ft]of Y)for(let[re,Et]of[[pt,1],[Ft,-1]]){let Dt=Nt(b(C-.02),.97),W=.2,pe=et;R(n,V,Et>0?[[re,pe],[re,pe-W],[re+W*.3,pe-W*.3],[re+W,pe]]:[[re,pe],[re-W,pe],[re-W*.3,pe-W*.3],[re,pe-W]],0,Dt)}}let at=z("#a7aeb8"),Ut=xi+Qi,q=z("#2c333c");for(let V of t?[1,7.5]:[-7.5,0,7.5]){let st=V-1.6,rt=V+1.6,Ct=Ut-.3,Tt=Ut+.14,wt=(Et,Dt,W)=>[Et,Dt,W],It=1.12,pt=.94,Ft=.18,re=Nt(at,1.1);if(n.quad(wt(-pt,Tt,rt-Ft),wt(pt,Tt,rt-Ft),wt(pt,Tt,st+Ft),wt(-pt,Tt,st+Ft),re),n.quad(wt(It,Ct,rt),wt(It,Ct,st),wt(pt,Tt,st+Ft),wt(pt,Tt,rt-Ft),at),n.quad(wt(-It,Ct,st),wt(-It,Ct,rt),wt(-pt,Tt,rt-Ft),wt(-pt,Tt,st+Ft),at),n.quad(wt(-It,Ct,rt),wt(It,Ct,rt),wt(pt,Tt,rt-Ft),wt(-pt,Tt,rt-Ft),at),n.quad(wt(It,Ct,st),wt(-It,Ct,st),wt(-pt,Tt,st+Ft),wt(pt,Tt,st+Ft),at),e)for(let Et of[-.72,.72]){Bn(s,0,V+Et,Tt-.02,Tt+.035,.5,18,Nt(at,.8),Nt(at,.8)),Bn(s,0,V+Et,Tt,Tt+.04,.43,18,q);for(let Dt=0;Dt<3;Dt++){let W=Dt*1.047,pe=Math.sin(W)*.43,Ee=Math.cos(W)*.43,me=.022;s.up([-Ee-pe*me,Tt+.05,V+Et-pe+Ee*me],[-Ee+pe*me,Tt+.05,V+Et-pe-Ee*me],[Ee+pe*me,Tt+.05,V+Et+pe-Ee*me],[Ee-pe*me,Tt+.05,V+Et+pe+Ee*me],z("#8d96a1"))}Bn(s,0,V+Et,Tt,Tt+.06,.1,10,at)}}for(let V of[-1.22,1.22])s.box(ot,V-.05,V+.05,L(yc(.94)>1.2?.955:.93)-.02,L(.965),t?m+.6:g+.6,x-.6,Nt(at,.82));if(t){s.box(ot,-.05,.05,Ut-.05,Ut+.3,m+.5,m+.75,q);for(let V of[-.16,.16])Ln(s,V-.05,V+.05,Ut+.03,m-.1,.06,8,z("#c7ccd2"))}{let V=Y[0][1]+.4,st=Y[1][0]-.4,rt=(V+st)/2;for(let[Ct,Tt,wt,It]of[[V,rt-1.4,1.22,.2],[rt-1.1,rt+.9,1.1,.28],[rt+1.2,st,1.22,.18]])s.box(ot,-wt,wt,It,xi+.04,Ct,Tt,q);if(e)for(let Ct of[1,-1])Ln(s,Ct>0?.5:-1.16,Ct>0?1.16:-.5,.3,rt+1.05,.12,10,z("#6c7682"))}for(let V of t?[x-1.1]:[g+1.1,x-1.1])s.box(ot,-.35,.35,.62,.95,V-.6,V+.6,q);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:d,name:f,bg:$,dz:it}}function f_(i){let t=new Le,e=z("#2b3138"),n=z("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-oa/2-.04,a=oa/2+.04,l=(h,d)=>[yc(h)*d,1+(h*Qi+xi-1)*d],c=h=>{let d=r.map(f=>l(f,h));return[...d,...d.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let d=Vt(o,a,h/s),f=Vt(o,a,(h+1)/s),u=c(h%2?.93:.87),g=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],d],[u[x+1][0],u[x+1][1],d],[g[x+1][0],g[x+1][1],f],[g[x][0],g[x][1],f],h%2?e:n)}t.box(ot,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(ot,-.3,.3,.56,.92,-.1,.1,z("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let d=0;d<4;d++){let f=p=>.95-.28*Math.sin(p*Math.PI),u=d/4,g=(d+1)/4,x=Vt(o,a,u),m=Vt(o,a,g);qs(t,h-.03,h+.03,[[x,f(u)],[m,f(g)],[m,f(g)-.06],[x,f(u)-.06]],z("#1b2026"))}return t}function Sf(i,t,e){let n=[],s=[],r=[];for(let[a,l,c,h,d]of i){let f=m=>a*(e||yc((m-xi)/Qi)+t),[u,g]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,g,1,0],[f(d),d,g,1,1],[f(d),d,u,0,1]];for(let m of[0,1,2,0,2,3])n.push(x[m][0],x[m][1],x[m][2]),s.push(x[m][3],x[m][4]),r.push(a,0,0)}let o=new Hn;return o.setAttribute("position",new an(n,3)),o.setAttribute("normal",new an(r,3)),o.setAttribute("uv",new an(s,2)),o}function wf(i="#39424e",t=5.53){let e=new Le,n=z(i),s=xi+Qi,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,d,f)=>{let u=[a-f,l,c],g=[a+f,l,c],x=[a+f,h,d],m=[a-f,h,d];e.quad(u,g,x,m,n,[0,1,0]),e.quad(g,u,m,x,n,[0,1,0])};e.box(ot,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(ot,-.9,.9,t-.07,t,.02,.12,n),e.box(ot,-.9,.9,t-.07,t,.3,.4,n),e}var Ui=23,os=.64,Af=.45,Hs=20.6,Bh=1.62,ki=1.05,Br=2.95,rs=Ui/5.4,Or=.52*rs,ur=.46,kr=1.25;function Ge(i,t,e,n,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],d=s||[e,e,e,e];h>=0?i.squad(...t,...d,n):i.squad(t[3],t[2],t[1],t[0],d[3],d[2],d[1],d[0],n)}var Un=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],l=n[o],c=n[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?i.tri(r(a),r(l),r(c),s,[t,0,0]):i.tri(r(a),r(c),r(l),s,[t,0,0])}},ke=(i,t,e,n,s,r,o,a)=>Un(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),di=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let d=(c+h/r)*Math.PI/2;o.push([a+Math.cos(d)*s,l+Math.sin(d)*s])}return o},l0=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function Tf(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function ca(i,t,e,n,s=1){let r=z("#6A6561"),o=z("#1C1D21"),a=n?12:7,l=(h,d)=>e>0?[t+h*s,t+d*s]:[t-d*s,t-h*s],c=(h,d,f,u,g,x)=>{let[m,p]=l(f,u);for(let M=0;M<a;M++){let N=M/a*6.2832,T=(M+1)/a*6.2832,k=[Math.cos(N),Math.sin(N)],D=[Math.cos(T),Math.sin(T)];Ge(i,[[h+k[0]*g,d+k[1]*g,m],[h+k[0]*g,d+k[1]*g,p],[h+D[0]*g,d+D[1]*g,p],[h+D[0]*g,d+D[1]*g,m]],[k[0],k[1],0],x);let b=e>0?p:m;i.tri(...e>0?[[h,d,b],[h+k[0]*g,d+k[1]*g,b],[h+D[0]*g,d+D[1]*g,b]]:[[h,d,b],[h+D[0]*g,d+D[1]*g,b],[h+k[0]*g,d+k[1]*g,b]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,z("#A8ACB2")),c(h,1.08,.49,.55,.23,o);i.box(ot,-.16,.16,.94,1.16,...l(0,.42),o),i.box(ot,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(ot,h-.035,h+.035,.55,1,...l(.08,.16),o)}function d_(i,t,e,n){let s=new Le,r=new Le,o=new Le,a=new Le,l=new Le,c=new Le,h=[],d=i.k==="dd",f=i.k||"g",u=d?.95:ki,g=d?3.35:Br,x=q=>u+(1-q)*g,m=-Ui/2,p=Ui/2,M=Bh,N=(q,V=0)=>Ke(q*7+n*31,V+3),T=q=>z(q),k=T("#B9BCC1"),D=T("#15181d"),b=T("#2c3037"),C=T("#6a7078"),et=T("#0d131a"),$=T("#aab1b9"),Y=T(i.rail||"#D8DCE2"),G=i.g?Gh(i):null,X=T(i.door||i.g[Math.min(1,i.g.length-1)][1]),y=q=>q<.15?G?Kn(G(.02),k,.7):k:G?G(q):T(f==="icf"?q<.33?i.body:q<.64?i.band:i.body2:f==="lhb"?q<.71?i.body:i.low:f==="vis"&&q>.78&&q<.85?i.teal:i.body),I=i.four?[Or,Or+(Ui-2*Or)/3,Ui-Or-(Ui-2*Or)/3,Ui-Or].map(q=>m+q):[m+Or,p-Or],Z=kr-.06,R=x(d?.24:.2);{let q=new Set([.15,1,(u+g-Z)/g,(u+g-R)/g]);if(i.g){for(let[Tt]of i.g)q.add(Tt);for(let[Tt,wt]of i.bands||[])q.add(Tt),q.add(Tt+wt)}else for(let Tt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])q.add(Tt);let V=[...q].filter(Tt=>Tt>=.15&&Tt<=1).sort((Tt,wt)=>Tt-wt),st=[m,...I.flatMap(Tt=>[Tt-ur,Tt+ur]),p];for(let Tt of[1,-1])for(let wt=0;wt<V.length-1;wt++){let It=x(V[wt+1]),pt=x(V[wt]),Ft=(V[wt]+V[wt+1])/2,re=y(Ft);if(!(V[wt+1]-V[wt]<.001))for(let Et=0;Et<st.length-1;Et++)Et%2&&(It+pt)/2>Z&&(It+pt)/2<R||ke(s,Tt,M,st[Et],st[Et+1],It,pt,re)}let rt=t?9:5,Ct=[];for(let Tt=0;Tt<=rt*2;Tt++){let wt=Tt/(rt*2)*Math.PI,It=Math.sin(wt),pt=Math.cos(wt);Ct.push([[Math.sign(pt)*Math.pow(Math.abs(pt),.72)*M,x(.15)+Math.pow(It,.86)*g*.15],[pt*.9,It+.12]])}for(let Tt=0;Tt<Ct.length-1;Tt++){let[wt,It]=Ct[Tt],[pt,Ft]=Ct[Tt+1],re=y(.15-Math.sin((Tt+.5)/(rt*2)*Math.PI)*.15);Ge(s,[[wt[0],wt[1],m],[wt[0],wt[1],p],[pt[0],pt[1],p],[pt[0],pt[1],m]],[(It[0]+Ft[0])/2,(It[1]+Ft[1])/2,0],re,[[...It,0],[...It,0],[...Ft,0],[...Ft,0]]);for(let[Et,Dt]of[[m,-1],[p,1]])Ge(s,[[wt[0],wt[1],Et],[pt[0],pt[1],Et],[pt[0],u,Et],[wt[0],u,Et]],[0,0,Dt],Nt(y(.9),.85))}for(let Tt of[m+.02,p-.02])for(let wt of[-M,M])r.box(ot,wt-.03,wt+.03,u,x(.15),Tt-.05,Tt+.05,Nt(y(.3),.8));for(let Tt of[1,-1])r.box(ot,...Tt>0?[M-.02,M+.035]:[-M-.035,-M+.02],x(.15)-.03,x(.15)+.02,m,p,Nt(k,.75)),ke(r,Tt,M+.006,m,p,u,u+.05,b);Ge(s,[[-M,u,m],[M,u,m],[M,u,p],[-M,u,p]],[0,-1,0],D)}let O=(q,V,st=.004)=>{for(let rt of[1,-1])for(let Ct of[1,-1])Un(r,rt,M+st,q.map(([Tt,wt])=>[Ct*(Ui/2-Tt*rs),x(wt)]),T(V))};if(f==="lhb"&&(O([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let q of[0,.1])for(let V of[1,-1])Un(r,V,M+.005,[[.82+q,.88],[.87+q,.88],[1.02+q,.7],[.97+q,.7]].map(([st,rt])=>[p-st*rs,x(rt)]),T(i.body));if(f==="vis"&&(O([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),O([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),O([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),d)for(let q of[1,-1])Un(r,q,M+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([V,st])=>[p-V*rs,x(st)]),T(i.mid));if(d){let q=1.66*rs;r.box(ot,-M,M,.42,u,m+q,p-q,T(i.mid))}let A=0,L=[.98,.92,.76],B=[1,.82,.52],lt=(q,V,st,rt,Ct)=>{let Tt=A++,wt=x(rt),It=x(st),pt=q+V;for(let Ft of[1,-1]){let re=Tt*2+(Ft>0?1:0);if(Un(r,Ft,M+.008,di(q-.06,pt+.06,wt-.06,It+.06,Ct?.03:.12),Ct?$:C),Ct&&N(re,9)<.1){for(let Dt=0;Dt<6;Dt++)ke(r,Ft,M+.014,q,pt,Vt(wt,It,Dt/6)+.012,Vt(wt,It,(Dt+1)/6),T(Dt%2?"#86a9b5":"#A4CFDD"));continue}Un(o,Ft,M+.014,di(q,pt,wt,It,Ct?.02:.09),et);let Et=Ct?B:L;if(N(re,5)<.9&&Un(a,Ft,M+.018,di(q+.03,pt-.03,wt+.03,It-.03,.04),Nt(Et,.8)),t){let Dt=V>1.2?2:1;for(let W=0;W<Dt;W++)if(N(re,W)<.72){let pe=Vt(q,pt,(W+.5)/Dt)+(N(re,W+20)-.5)*.2,Ee=wt+.02,me=Nt(z(Jn[N(re,W+40)*Jn.length|0]),.55);Un(r,Ft,M+.021,di(pe-.19,pe+.19,Ee,Ee+.24,.07),me),Un(r,Ft,M+.021,di(pe-.095,pe+.095,Ee+.23,Ee+.45,.09,3),Nt(z(Ii[N(re,W+60)*Ii.length|0]),.65))}}if(Ct)for(let Dt=1;Dt<(t?6:3);Dt++){let W=Vt(wt,It,Dt/(t?6:3));ke(r,Ft,M+.028,q,pt,W-.011,W+.011,T("#c3cad1"))}else ke(o,Ft,M+.02,q+.05,q+.05,wt,It,et)}},St=(q,V,st,rt,Ct,Tt,wt)=>l0(q,V,st,rt).forEach(It=>lt(It,rt,Ct,Tt,wt)),it=ur+.28,Lt=I[0]+it,Rt=I[I.length-1]-it,Ot=q=>p-q*rs,Ht=q=>{for(let st of[1,-1]){let rt=x(.95),Ct=x(.2);ke(r,st,M+.006,q-1.12-.08,q+1.12+.08,rt-.04,Ct+.08,Nt(X,.5)),ke(r,st,M+.012,q-1.12,q+1.12,rt,Ct,Kn(X,[1,1,1],.12));for(let Tt=1;Tt<(t?11:5);Tt++){let wt=Vt(rt,Ct,Tt/(t?11:5));ke(r,st,M+.018,q-1.12,q+1.12,wt-.014,wt+.014,Nt(X,.6))}ke(r,st,M+.02,q-.02,q+.02,rt,Ct,D);for(let Tt of[-.2,.2])r.box(ot,...st>0?[M+.01,M+.06]:[-M-.06,-M-.01],1.95,2.3,q+Tt-.025,q+Tt+.025,T("#E4E6EA"));r.box(ot,...st>0?[M,M+.05]:[-M-.05,-M],Ct+.07,Ct+.12,q-1.12-1,q+1.12+1,C)}};if(i.van){let q=f==="icf"||f==="g",V=q?1:1.45;i.van===1?(Ht(Ot(1.95)),St(Lt,Ot(2.42),q?6:4,V,.34,.6,q&&f==="icf"),lt(Ot(1.42),.8,.34,.6,0)):(Ht(Ot(1.5)),Ht(Ot(3.9)),St(Ot(3.35),Ot(2.05),2,V,.34,.6,q))}else if(f==="icf")i.tin?St(Lt,Rt,9,1.28,.36,.61,0):I.slice(1).forEach((q,V)=>St(I[V]+it,q-it,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")St(Lt,Rt,i.n,i.w*rs,.31,.59,0);else if(f==="vis"){St(Lt+.6,Rt-.6,6,2.25,.2,.68,0);let q=Lt+.6,V=Rt-.6,st=6;for(let rt=0;rt<st;rt++){let Ct=Vt(q,V,rt/st)+.12,Tt=Vt(q,V,(rt+1)/st)-.12;for(let wt of[1,-1]){let It=(Ft,re,Et)=>[wt*Ft,re,Et],pt=x(0);Ge(o,[It(1.42,pt-.16,Ct),It(1.42,pt-.16,Tt),It(.18,pt+.035,Tt),It(.18,pt+.035,Ct)],[wt*.3,1,0],T("#2a5a68")),Ge(a,[It(1.4,pt-.13,Ct+.05),It(1.4,pt-.13,Tt-.05),It(.2,pt+.055,Tt-.05),It(.2,pt+.055,Ct+.05)],[wt*.3,1,0],[.6,.5,.34])}}}else d?(St(Lt+.4,Rt-.4,7,1.35,.2,.42,0),St(m+1.75*rs,p-1.75*rs,6,1.3,.7,.93,0)):St(Lt,Rt,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let at=T("#b9b3a4"),Ut=(q,V,st,rt,Ct)=>{let Tt=z(Jn[N(rt,71)*Jn.length|0]),wt=z(Ii[N(rt,72)*Ii.length|0]),It=kr;q.box(ot,V-.11,V+.11,It,It+.8,st-.15,st+.15,T("#2b3240")),q.box(ot,V-.13,V+.13,It+.78,It+1.38,st-.2,st+.2,Tt),q.box(ot,V-.1,V+.1,It+1.42,It+1.66,st-.095,st+.095,wt),q.box(ot,V-.11,V+.11,It+1.6,It+1.72,st-.105,st+.105,D),q.box(ot,...Ct>0?[V,V+.42]:[V-.42,V],It+1.1,It+1.2,st+.17,st+.26,wt)};if(I.forEach((q,V)=>{for(let st of[1,-1]){let rt=q-ur,Ct=q+ur,Tt=st*.55,wt=st*M,It=[st,0,0];Ge(r,[[Tt,Z,rt],[Tt,Z,Ct],[Tt,R,Ct],[Tt,R,rt]],It,at),Ge(a,[[Tt+st*.02,Z,rt],[Tt+st*.02,Z,Ct],[Tt+st*.02,R,Ct],[Tt+st*.02,R,rt]],It,[.62,.5,.32]),Ge(r,[[Tt,Z,rt],[wt,Z,rt],[wt,R,rt],[Tt,R,rt]],[0,0,1],Nt(at,.8)),Ge(r,[[Tt,Z,Ct],[wt,Z,Ct],[wt,R,Ct],[Tt,R,Ct]],[0,0,-1],Nt(at,.8)),Ge(r,[[Tt,Z,rt],[wt,Z,rt],[wt,Z,Ct],[Tt,Z,Ct]],[0,1,0],T("#6b655b")),Ge(r,[[Tt,R,rt],[wt,R,rt],[wt,R,Ct],[Tt,R,Ct]],[0,-1,0],Nt(at,.6));for(let pt of[-1,1])Bn(r,st*(M+.055),q+pt*(ur+.09),1.35,2.75,.02,t?6:4,Y);for(let[pt,Ft]of[[.98,0],[.68,-.06]])r.box(ot,...st>0?[M-.28+Ft,M+.02+Ft]:[-M-.02-Ft,-M+.28-Ft],pt-.03,pt,q-.42,q+.42,T("#9aa0a8"));for(let pt of[-.42,.42])r.box(ot,...st>0?[M-.1,M-.06]:[-M+.06,-M+.1],.66,u,q+pt-.02,q+pt+.02,b);i.four&&N(V*3+(st>0?1:0),77)<.5&&Ut(r,st*(M-.32),q+.2,V*3+(st>0?1:0),st)}}),!i.four){let q=(V,st,rt,Ct)=>{V.box({x:st,y:0,z:rt,rx:1,rz:0},-.025,.025,Z,R,0,ur*2,X);for(let Tt of[1,-1])ke(V,Tt,Ct*0+Tt*st+.03,rt+.22,rt+.7,2.3,2.95,C),ke(V,Tt,Tt*st+.034,rt+.26,rt+.66,2.34,2.91,et),ke(V,Tt,Tt*st+.034,rt+.78,rt+.85,1.95,2.2,T("#d8dce2"))};q(l,0,0,1);for(let V of I)q(r,M-.06,V-ur,1)}{let q=x(0);if(i.ac||f==="lhb"||f==="g")for(let V of[-Ui*.3,Ui*.3]){let st=V<0?1:-1;if(r.box(ot,-1,1,q-.1,q+.2,V-1.7,V+1.7,T("#a5aab1")),r.box(ot,-.8,.8,q+.2,q+.25,V-1.5,V+1.5,T("#8b9098")),t)for(let rt of[-.8,.8])Bn(r,0,V+rt,q+.25,q+.28,.48,14,b)}else if(f==="icf")for(let V=0;V<6;V++)for(let st of[-.62,.62]){let rt=Vt(m+2.4,p-2.4,V/5);r.box(ot,st-.16,st+.16,q-.14,q+.06,rt-.22,rt+.22,T("#8f949b"))}if(t&&f!=="vis")for(let V=1;V<9;V++){let st=Vt(m,p,V/9);r.box(ot,-.9,.9,q-.06,q+.012,st-.02,st+.02,Nt(k,.8))}}if(!d){let q=T("#4b4f57");if(r.box(ot,-1.2,1.2,.46,u,-4.2,-2.5,T("#5A5E66")),r.box(ot,-1.25,1.25,.38,u,-1.9,.5,q),t)for(let V=0;V<5;V++)for(let st of[1,-1])ke(r,st,1.255,-1.75+V*.46,-1.45+V*.46,.46,.95,T("#343840"));r.box(ot,-1.2,1.2,.5,u,1.3,2.7,T("#61656D")),Ln(r,-1.1,1.1,.72,3.7,.26,10,T("#6B7078"))}for(let q of[-.95,.95])r.box(ot,q-.06,q+.06,.9,u,m+.1,p-.1,b);ca(r,m,-1,t,.58),ca(r,p,1,t,.58);for(let[q,V]of[[m,-1],[p,1]]){let st=V>0?[q,q+.06]:[q-.06,q];r.box(ot,-.62,.62,kr-.1,3.3,...st,D)}if(e){r.box(ot,-.45,.45,kr,3.2,p+.05,p+.1,Nt(y(.9),.8));for(let q of[-1.2,1.2])r.box(ot,q-.14,q+.14,1.6,1.92,p,p+.09,D),c.box(ot,q-.09,q+.09,1.67,1.85,p+.09,p+.11,[1,1,1]);r.box(ot,-1.42,-.82,2.35,2.85,p+.01,p+.05,T("#F2C230"));for(let[q,V,st,rt]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(ot,q,V,st,rt,p+.05,p+.06,D);{let q=(V,st)=>[V,st,p+.06];Ge(r,[q(-1.1,2.78),q(-1.04,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],D),Ge(r,[q(-.92,2.78),q(-.86,2.78),q(-.96,2.42),q(-1,2.42)],[0,0,1],D)}}return!i.van&&!d&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:I,bg:[m+1.12*rs,p-1.12*rs],ny:[x(.268),x(.172)],dcol:X}}var h0=16.2,p_=1.28,Rh=5.2,Je=1.2,kh=1.02;function Ef(i,t,e,n,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],d=c[1]-l[1],f=Math.hypot(h,d)||1;return[h/f,-d/f]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),l=Math.cos(n[o]),c=Math.sin(n[o+1]),h=Math.cos(n[o+1]),d=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,g]=[e[f],e[f+1]],[x,m]=[r[f],r[f+1]],p=[(x[0]+m[0])/2,(x[1]+m[1])/2];Ge(i,[[l*u[1],t+a*u[1],u[0]],[l*g[1],t+a*g[1],g[0]],[h*g[1],t+c*g[1],g[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(d)*p[0],Math.sin(d)*p[0],p[1]],s(Math.sin(d),(u[0]+g[0])/2),[[l*x[0],a*x[0],x[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*x[0],c*x[0],x[1]]])}}}function na(i,t,e,n,s,r,o,a,l=a,c=.8){let h=[];for(let d=0;d<=o;d++){let f=d/o*Math.PI,u=Math.sin(f),g=Math.cos(f);h.push([Math.sign(g)*Math.pow(Math.abs(g),c)*t,e+Math.pow(u,.9)*n,g*.7,u+.15])}for(let d=0;d<o;d++){let f=h[d],u=h[d+1],g=[f[2],f[3],0],x=[u[2],u[3],0];Ge(i,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(g[0]+x[0])/2,(g[1]+x[1])/2,0],a,[g,g,x,x]);for(let[m,p]of[[s,-1],[r,1]])Ge(i,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,p],l)}}var Ch=(i,t,e,n,s,r,o,a,l,c)=>{let h=Math.hypot(r-n,o-s)||1,d=-(o-s)/h*a,f=(r-n)/h*a;qs(i,...t>0?[e,e+l]:[-e-l,-e],[[n+d,s+f],[r+d,o+f],[r-d,o-f],[n-d,s-f]],c)};function m_(i){let t=new Le,e=z("#54463f"),n=z("#8a7a70"),s=z("#1d1b1a"),r=z("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let l=(h,d)=>a>0?[h,d]:[-d,-h],c=(h,d,f,u)=>qs(t,...l(h,d),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,d([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,d([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,d([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),Ln(t,...l(1,1.24),Ys,h*kh,.15,o,e,n),Ln(t,...l(1.24,1.27),Ys,h*kh,.09,o,n,s)}for(let h of[-.26,0,.26])for(let d=0;d<(i?4:2);d++)Bn(t,a*1.12,h,.35+d*.08,.39+d*.08,.11,o,d%2?n:r)}t.box(ot,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(ot,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(ot,-.2,.2,.8,.95,-.2,.2,s),t}function g_(i,t,e){let n=new Le,s=new Le,r=new Le,o=new Le,a=new Le,l=[],c=y=>z(y),h=i.t,d=h0/2,f=.85,u=-d+f,g=d-f,x=1.52,m=g-u,p=h==="ds",M=c("#E9B622"),N=c("#33353B"),T=c(p?"#8E3A30":"#33353B"),k=c("#15181d"),D=t?14:8,b=[1,-1],C=y=>b.forEach(y),et=(y,I,Z,R=[-1.36,-.5,.5,1.36])=>{for(let O of R)s.box(ot,O-.025,O+.025,Je,Z,y-.025,y+.025,M);for(let O of[Vt(Je,Z,.5),Z])s.box(ot,R[0],R[R.length-1],O-.025,O+.025,y-.025,y+.025,M);C(O=>{for(let A of[Vt(Je,Z,.5),Z])s.box(ot,O*1.36-.025,O*1.36+.025,A-.025,A+.025,Math.min(y,I),Math.max(y,I),M)})},$=y=>{for(let I of[-1,1])et(I*(d-.12),I*(g+.06),y)};s.box(ot,-.34,.34,.86,Je,-d+.05,d-.05,N),C(y=>s.box(ot,...y>0?[1.28,1.46]:[-1.46,-1.28],.95,Je,-d+.08,d-.08,T));for(let y of[-1,1])s.box(ot,-1.46,1.46,.88,Je,...y>0?[d-.28,d-.02]:[-d+.02,-d+.28],T);s.box(ot,-1.4,1.4,Je-.05,Je,-d+.1,d-.1,Nt(T,.8));for(let y of[-Rh,Rh])s.box(ot,-1.3,1.3,.92,1.16,y-.22,y+.22,N);ca(s,-d,-1,t,1.15),ca(s,d,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(Ef(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:D+1},(y,I)=>I/D*6.2832),()=>c("#54504E")),s.box(ot,-.9,.9,.6,.95,1.1,1.35,N));{let y=h==="boxn"||h==="bcfc"?u+.5:m*.14,I=h==="boxn"||h==="bcfc"?1.45:.82,Z=.3,R=c(p?"#E0A820":"#B5382E");C(O=>{for(let A=0;A<10;A++){let L=A/10*6.2832,B=(A+1)/10*6.2832;Ch(s,O,1.56,y+Math.cos(L)*Z,I+Math.sin(L)*Z,y+Math.cos(B)*Z,I+Math.sin(B)*Z,.022,.04,R)}Ch(s,O,1.56,y-Z,I,y+Z,I,.018,.03,R),Ch(s,O,1.56,y,I-Z,y,I+Z,.018,.03,R),Ln(s,...O>0?[1.4,1.6]:[-1.6,-1.4],I,y,.04,6,N)})}let Y=(y,I,Z=x)=>{C(R=>ke(n,R,Z,u,g,Je,y,I));for(let[R,O]of[[u,-1],[g,1]])Ge(n,[[-Z,Je,R],[Z,Je,R],[Z,y,R],[-Z,y,R]],[0,0,O],Nt(I,.92))},G=(y,I,Z,R,O=.06,A=.055)=>C(L=>s.box(ot,...L>0?[x,x+A]:[-x-A,-x],I,Z,y-O,y+O,R)),X=(y,I,Z=.62)=>{l.push([0,y,y+Z*3.1,I,I+Z,"a"+i.i])};if(h==="bcn"){let y=c("#A63A32"),I=Nt(y,.66),Z=3.42,R=-1.3,O=1.3;Y(Z,y),na(n,x+.04,Z,.56,u-.05,g+.05,t?14:8,c("#A9ACB0"),Nt(y,.9),.6);for(let A=1;A<12;A++){let L=u+A*m/12;na(s,x+.05,Z+.012,.565,L-.025,L+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&C(A=>{for(let L=1;L<11;L++)ke(s,A,x+.004,u,g,Je+L*(Z-Je)/11-.008,Je+L*(Z-Je)/11+.008,Nt(y,.82))});for(let A=0;A<=5;A++)for(let L of[u+A*(R-u)/5,O+A*(g-O)/5])G(Ye(L,u+.06,g-.06),Je,Z,I);C(A=>{let L=(B,lt)=>A>0?[x+B,x+lt]:[-x-lt,-x-B];s.box(ot,...L(0,.06),Je+.06,Z-.08,R+.1,O-.1,Kn(y,[1,1,1],.05)),s.box(ot,...L(.02,.09),Z-.1,Z-.02,R-.5,O+.5,I),s.box(ot,...L(.02,.09),Je,Je+.07,R-.5,O+.5,I);for(let B of[-.012,0])ke(s,A,x+.064,B-.012,B+.014,Je+.07,Z-.1,I);ke(s,A,x+.064,R+.1,O-.1,2.28,2.32,I);for(let B of[-.22,.18])s.box(ot,...L(.06,.1),2,2.75,B-.02,B+.02,c("#D8C6B8")),s.box(ot,...L(.06,.1),2.3,2.36,B-.16,B+.16,c("#D8C6B8"));for(let B of[u+.2,g-1.05])ke(s,A,x+.065,B,B+.85,1.48,1.64,M)});for(let[A,L]of[[u,-1],[g,1]])for(let B of[-.75,0,.75])s.box(ot,B-.05,B+.05,Je,Z,...L>0?[A,A+.05]:[A-.05,A],I);$(2.95),X(u+1.35,2.42)}else if(h==="tank"){let Z=Math.asin(.15),R=[];{let Rt=t?14:8;for(let Ot=0;Ot<=Rt;Ot++)R.push(Z+Ot/Rt*(Math.PI-2*Z));R.push(Math.PI+Z);for(let Ot=1;Ot<=Rt;Ot++)R.push(Math.PI+Z+Ot/Rt*(Math.PI-2*Z));R.push(2*Math.PI+Z)}let O=c("#F3F1EC"),A=c("#E5641E"),L=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],B=Rt=>u-.05+Rt,lt=Rt=>g+.05-Rt;Ef(n,2.72,[...L.map(Rt=>[B(Rt[0]),Rt[1]*1.3/1.3]),...[...L].reverse().map(Rt=>[lt(Rt[0]),Rt[1]*1.3/1.3])],R,(Rt,Ot)=>Math.abs(Rt)<.14&&Math.abs(Ot)<g-.5?A:O);let St=Array.from({length:(t?24:14)+1},(Rt,Ot)=>Ot/(t?24:14)*6.2832);for(let Rt of[.16,.36,.64,.84]){let Ot=u+m*Rt;Ef(s,2.72,[[Ot-.07,1.3],[Ot-.065,1.3+.022],[Ot+.065,1.3+.022],[Ot+.07,1.3]],St,()=>c("#B9BCC1"))}for(let Rt of[.16,.84]){let Ot=u+m*Rt;C(Ht=>qs(s,...Ht>0?[.55,1.2]:[-1.2,-.55],[[Ot-.38,Je],[Ot+.38,Je],[Ot+.2,1.95],[Ot-.2,1.95]],c("#4A4D53")))}let it=2.72+1.3,Lt=c("#A6AAB0");Bn(s,0,0,it-.1,it+.28,.42,D,c("#C3C6CB"),c("#8E9298")),Bn(s,0,0,it+.2,it+.25,.5,D,c("#8E9298")),s.box(ot,-.5,.5,it-.02,it+.03,-3.6,3.6,c("#8f939a"));for(let Rt of[-.5,.5])for(let[Ot,Ht]of[[-3.6,-.7],[.7,3.6]]){for(let at of[.24,.45])s.box(ot,Rt-.018,Rt+.018,it+at-.018,it+at+.018,Ot,Ht,Lt);for(let at of[Ot,(Ot+Ht)/2,Ht])s.box(ot,Rt-.018,Rt+.018,it-.1,it+.45,at-.018,at+.018,Lt)}C(Rt=>{let Ot=Ht=>Rt>0?[1.4000000000000001+Ht,1.44+Ht]:[-1.44-Ht,-1.4000000000000001-Ht];for(let Ht of[-.22,.22])s.box(ot,...Ot(0),Je,2.72+.75,Ht-.02,Ht+.02,Lt);for(let Ht=0;Ht<9;Ht++)s.box(ot,...Ot(0),Je+.15+Ht*.26,Je+.18+Ht*.26,-.22,.22,Lt);for(let Ht of[-.22,.22]){let at=[[Rt*1.42,3.47],[Rt*.9359999999999999,3.838],[Rt*.5,it+.02]];for(let Ut=0;Ut<2;Ut++){let[q,V]=[at[Ut],at[Ut+1]];Ge(s,[[q[0],q[1],Ht-.02],[q[0],q[1],Ht+.02],[V[0],V[1],Ht+.02],[V[0],V[1],Ht-.02]],[Rt*.5,.8,0],Lt)}}}),$(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let I=Je+.02,Z=m/2-.04,R=1.22,O=t?24:10;for(let A=0;A<2;A++)for(let L=0;L<2;L++){let B=c(i.cs[A][L]),lt=Nt(B,.62),St=A?u:u+Z+.08,it=St+Z,Lt=I+L*2.6,Rt=Lt+2.6-.02,Ot=.05,Ht=[];for(let at=0;at<O;at++){let Ut=(it-St-.24)/O,q=St+.12+at*Ut;Ht.push([q,R],[q+Ut*.3,R],[q+Ut*.5,R-Ot],[q+Ut*.8,R-Ot])}if(Ht.push([it-.12,R]),C(at=>{for(let Ut=0;Ut<Ht.length-1;Ut++){let q=Ht[Ut],V=Ht[Ut+1],st=(q[1]-V[1])/Math.max(.001,V[0]-q[0]);Ge(n,[[at*q[1],Lt+.12,q[0]],[at*V[1],Lt+.12,V[0]],[at*V[1],Rt-.1,V[0]],[at*q[1],Rt-.1,q[0]]],[at,0,st],q[1]<R&&V[1]<R?Nt(B,.9):B)}for(let[Ut,q]of[[Lt,Lt+.13],[Rt-.11,Rt]])s.box(ot,...at>0?[R-.08,R+.012]:[-R-.012,-R+.08],Ut,q,St,it,lt);for(let Ut of[St,it-.13])s.box(ot,...at>0?[R-.1,R+.014]:[-R-.014,-R+.1],Lt,Rt,Ut,Ut+.13,lt);for(let Ut of[St-.005,it-.165])for(let q of[Lt-.005,Rt-.1])s.box(ot,...at>0?[R-.12,R+.022]:[-R-.022,-R+.12],q,q+.11,Ut,Ut+.17,k)}),n.box(ot,-R+.05,R-.05,Rt-.05,Rt-.015,St+.02,it-.02,B),t)for(let at=1;at<14;at++){let Ut=Vt(St,it,at/14);s.box(ot,-R+.12,R-.12,Rt-.02,Rt+.006,Ut-.07,Ut+.07,Nt(B,.86))}for(let[at,Ut]of[[St,-1],[it,1]]){Ge(n,[[-R+.05,Lt,at+Ut*-.03],[R-.05,Lt,at+Ut*-.03],[R-.05,Rt,at+Ut*-.03],[-R+.05,Rt,at+Ut*-.03]],[0,0,Ut],Nt(B,.92));for(let q of[[Lt,Lt+.13],[Rt-.11,Rt]])s.box(ot,-R,R,...q,...Ut>0?[at-.04,at]:[at,at+.04],lt);if(Ut>0){s.box(ot,-.02,.02,Lt+.13,Rt-.1,at-.03,at-.01,k);for(let q of[-.85,-.35,.35,.85])s.box(ot,q-.025,q+.025,Lt+.1,Rt-.08,at-.02,at+.035,c("#b9bec6"))}}i.nm[A][L]&&l.push([0,St+.5,St+.5+Z*.62,Lt+1,Lt+1.75,"n"+i.nm[A][L]+(i.dk[A][L]?1:0),R+.02])}for(let A=0;A<7;A++){let L=Vt(u+.1,g-.1,A/6);C(B=>s.box(ot,...B>0?[1.2,1.5]:[-1.5,-1.2],Je-.14,Je+.06,L-.1,L+.1,M))}for(let A of[-1,1])et(A*(d-.12),A*(g+.1),2.3)}else if(h==="boxn"){let y=c("#4A7296"),I=Kn(y,[1,1,1],.12),Z=Nt(y,.66),R=3.62,O=2.12,A=1.5,L=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);C(Ot=>ke(n,Ot,A,u,g,O,R,y));for(let[Ot,Ht]of[[u,-1],[g,1]])Ge(n,[[-A,O,Ot],[A,O,Ot],[A,R,Ot],[-A,R,Ot]],[0,0,Ht],Nt(y,.94));C(Ot=>{ke(s,Ot,A+.004,u,g,O-.02,O+.1,Z);for(let Ht=0;Ht<6;Ht++){let at=u+Ht*m/6,Ut=at+m/6;Ch(s,Ot,A,...Ht%2?[at,R-.1,Ut,O+.12]:[at,O+.12,Ut,R-.1],.085,.055,I)}for(let Ht=0;Ht<=6;Ht++){let at=Ye(u+Ht*m/6,u+.09,g-.09);s.box(ot,...Ot>0?[A,A+.1]:[-A-.1,-A],O-.05,R,at-.09,at+.09,Z)}s.box(ot,...Ot>0?[A-.08,A+.12]:[-A-.12,-A+.08],R-.05,R+.07,u-.08,g+.08,I);for(let Ht of[u+.15,g-.95])ke(s,Ot,A+.06,Ht,Ht+.8,2.52,2.66,M)});for(let[Ot,Ht]of[[u,-1],[g,1]]){s.box(ot,-A-.1,A+.1,R-.05,R+.07,Ot-.08,Ot+.08,I);for(let at of[-.9,0,.9])s.box(ot,at-.06,at+.06,O,R,...Ht>0?[Ot,Ot+.07]:[Ot-.07,Ot],Z)}let B=.62,lt=.5,St=.95,it=Nt(y,.72),Lt=[-3.08,0,3.08],Rt=[u+.2,-1.54,1.54,g-.2];Lt.forEach((Ot,Ht)=>{let at=Rt[Ht],Ut=Rt[Ht+1];C(q=>Ge(n,[[q*A,O,at],[q*A,O,Ut],[q*St,B,Ot+lt],[q*St,B,Ot-lt]],[q,-.3,0],it)),Ge(n,[[-A,O,at],[A,O,at],[St,B,Ot-lt],[-St,B,Ot-lt]],[0,-.3,-1],Nt(it,.85)),Ge(n,[[-A,O,Ut],[A,O,Ut],[St,B,Ot+lt],[-St,B,Ot+lt]],[0,-.3,1],Nt(it,.85)),s.box(ot,-St-.1,St+.1,B-.2,B+.08,Ot-lt-.06,Ot+lt+.06,c("#6A5B52")),C(q=>Ln(s,...q>0?[St+.08,St+.22]:[-St-.22,-St-.08],B-.06,Ot,.13,D,c("#A89A8E")))});for(let[Ot,Ht]of[[u,-1],[g,1]])for(let at of[-1.3,1.3])qs(s,at-.05,at+.05,[[Ot-.04,Je],[Ot+.04,Je],[Ot+.04,O],[Ot-.04,O]],Z);{let Ot=t?54:24,Ht=t?10:6,at=(q,V)=>{let st=q/Ot,rt=V/Ht*2-1,Ct=Math.min(1,Math.min(st,1-st)*14);return R-.1+(.1+.34*Math.abs(Math.sin(st*Math.PI*3))*(1-rt*rt*.75)+.16*Ke(q*31+V,i.i*7+3)*(1-rt*rt*.4))*Ct},Ut=(q,V)=>[(V/Ht*2-1)*(A-.06),at(q,V),Vt(u+.06,g-.06,q/Ot)];for(let q=0;q<Ot;q++)for(let V=0;V<Ht;V++){let st=L[Math.floor(Ke(q*7+V,i.i)*3)],rt=Ut(q,V),Ct=Ut(q,V+1),Tt=Ut(q+1,V+1),wt=Ut(q+1,V);n.up(rt,Ct,Tt,wt,st)}}$(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+i.i,A+.012])}else if(h==="acr"){let y=c("#2E5A8A"),I=c("#1E3E66"),Z=c("#244A74"),R=3.95;Y(R,y),na(n,x+.02,R,.3,u,g,t?10:6,Nt(y,1.1),y,.6);for(let O=0;O<=14;O++)G(Ye(u+O*m/14,u+.06,g-.06),Je,R,Z,.05);C(O=>{let A=O>0?[x,x+.075]:[-x-.075,-x];s.box(ot,...A,2.5,2.66,u,g,I),s.box(ot,...A,R-.12,R,u,g,I);for(let L=0;L<14;L++)for(let[B,lt]of[[1.72,2.36],[2.95,3.62]]){if(L>0&&L<3&&B>2)continue;let St=u+L*m/14+.12,it=u+(L+1)*m/14-.12,Lt=t?4:2;for(let Rt=0;Rt<Lt;Rt++)ke(s,O,x+.006,St,it,Vt(B,lt,Rt/Lt),Vt(B,lt,(Rt+.55)/Lt),k)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+i.i]);for(let[O,A]of[[u,-1],[g,1]]){s.box(ot,-.02,.02,Je,R,...A>0?[O,O+.03]:[O-.03,O],k);for(let L of[-.7,.7])s.box(ot,L-.03,L+.03,Je+.1,R-.1,...A>0?[O,O+.07]:[O-.07,O],c("#9fb3c8"))}$(2.3)}else if(h==="bcfc"){let y=c("#8E9298"),I=c("#74787E"),Z=3.3,R=2.05;C(B=>ke(n,B,x,u,g,R,Z,y));for(let[B,lt]of[[u,-1],[g,1]])Ge(n,[[-x,R,B],[x,R,B],[x,Z,B],[-x,Z,B]],[0,0,lt],Nt(y,.92));na(n,x,Z,.6,u,g,t?14:8,Kn(y,[1,1,1],.12),Nt(y,.92),.75);for(let B=0;B<=8;B++)G(Ye(u+B*m/8,u+.06,g-.06),R,Z,I);let O=[-3.3,0,3.3],A=[u+.2,-1.65,1.65,g-.2],L=.66;O.forEach((B,lt)=>{let St=A[lt],it=A[lt+1],Lt=Nt(y,.8);C(Rt=>Ge(n,[[Rt*x,R,St],[Rt*x,R,it],[Rt*.8,L,B+.35],[Rt*.8,L,B-.35]],[Rt,-.3,0],Lt)),Ge(n,[[-x,R,St],[x,R,St],[.8,L,B-.35],[-.8,L,B-.35]],[0,-.3,-1],Nt(Lt,.85)),Ge(n,[[-x,R,it],[x,R,it],[.8,L,B+.35],[-.8,L,B+.35]],[0,-.3,1],Nt(Lt,.85)),Ln(s,-1.1,1.1,L-.04,B,.14,D,c("#55585F")),Bn(s,0,B,Z+.52,Z+.72,.34,D,c("#6f737a"),c("#5b5f66"))}),s.box(ot,-.75,-.45,Z+.58,Z+.62,u+.2,g-.2,c("#5b5f66")),s.box(ot,.45,.75,Z+.58,Z+.62,u+.2,g-.2,c("#5b5f66"));for(let[B,lt]of[[u,-1],[g,1]])for(let St of[-1.3,1.3])qs(s,St-.05,St+.05,[[B-.04,Je],[B+.04,Je],[B+.04,R],[B-.04,R]],I);$(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let y=c("#8E3A26"),I=c("#6E2A1A"),Z=3.5;Y(Z,y),na(n,x+.02,Z,.48,u-.03,g+.03,t?14:8,c("#8d9096"),Nt(y,.9),.65),C(R=>{let O=(A,L)=>R>0?[x+A,x+L]:[-x-L,-x-A];ke(s,R,x+.004,u,g,3.16,3.3,c("#F2C230"));for(let A of[.3,.7]){let L=u+m*A;s.box(ot,...O(0,.05),Je+.05,3.02,L-1.2,L+1.2,I),s.box(ot,...O(.02,.08),3.02,3.1,L-1.9,L+1.9,Nt(I,.8)),ke(s,R,x+.055,L-.015,L+.015,Je+.08,3,k);for(let B of[-.15,.15])s.box(ot,...O(.05,.09),1.95,2.5,L+B-.02,L+B+.02,c("#D8C6B8"));if(t)for(let B=1;B<8;B++)for(let lt of[-1.15,.05])ke(s,R,x+.054,L+lt,L+lt+1.1,Je+.05+B*.23,Je+.066+B*.23,Nt(I,.8))}for(let A of[.06,.5,.94]){let L=u+m*A;for(let B=0;B<4;B++)ke(s,R,x+.006,L-.35,L+.35,2.75+B*.09,2.8+B*.09,k)}});for(let[R,O]of[[u,-1],[g,1]])for(let A of[-.75,0,.75])s.box(ot,A-.05,A+.05,Je,Z,...O>0?[R,R+.05]:[R-.05,R],I);$(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let y=c("#A63A32"),I=d-3.05,Z=3.5,R=[[-I+.75,-I+2],[I-2,I-.75]];C(O=>ke(n,O,x,-I,I,Je,Z,y));for(let O of[-1,1])Ge(n,[[-x,Je,O*I],[x,Je,O*I],[x,Z,O*I],[-x,Z,O*I]],[0,0,O],Nt(y,.92));na(n,x+.12,Z,.42,-d+.05,d-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),Ge(n,[[-x-.1,Z,-d+.06],[x+.1,Z,-d+.06],[x+.1,Z,d-.06],[-x-.1,Z,d-.06]],[0,-1,0],c("#d9d5c8")),Bn(s,.5,I-1,Z+.3,Z+.8,.1,8,c("#3E4046"));for(let O=0;O<=9;O++)G(Ye(-I+O*2*I/9,-I+.05,I-.05),Je,Z,Nt(y,.8),.03,.02);C(O=>{ke(s,O,x+.03,-I,I,1.62,1.74,M);for(let[A,L]of R)Un(s,O,x+.032,di(A-.07,L+.07,2.18,3.17,.06),c("#E8E4D8")),Un(r,O,x+.038,di(A,L,2.25,3.1,.05),c("#0d131a")),Un(o,O,x+.044,di(A+.03,L-.03,2.28,3.07,.05),Nt([1,.83,.52],.75));s.box(ot,...O>0?[x+.02,x+.05]:[-x-.05,-x-.02],Je+.04,3.22,-.6,.6,Nt(y,.76)),Un(r,O,x+.056,di(-.34,.34,2.45,3.05,.05),c("#0d131a")),Un(o,O,x+.062,di(-.31,.31,2.48,3.02,.05),Nt([1,.83,.52],.75));for(let A of[-.72,.72])Bn(s,O*(x+.07),A,1.4,2.9,.02,5,M);for(let A of[.5,.82])s.box(ot,...O>0?[1.2,1.58]:[-1.58,-1.2],A-.03,A,-.6,.6,c("#7C7F85"))});for(let O of[-1,1]){s.box(ot,-.42,.42,Je,3.2,...O>0?[I,I+.03]:[-I-.03,-I],Nt(y,.76));{let L=O*(I+.035);Ge(r,[[-.25,2.4,L],[.25,2.4,L],[.25,3,L],[-.25,3,L]],[0,0,O],c("#0d131a")),Ge(o,[[-.23,2.42,L+O*.006],[.23,2.42,L+O*.006],[.23,2.98,L+O*.006],[-.23,2.98,L+O*.006]],[0,0,O],[.8,.66,.42])}let A=O*(d-.14);for(let L of[-1.42,1.42])s.box(ot,L-.035,L+.035,Je,Z+.02,A-.035,A+.035,M);for(let L of[-.95,-.48,0,.48,.95])s.box(ot,L-.02,L+.02,Je,2.25,A-.02,A+.02,M);for(let L of[1.75,2.25])s.box(ot,-1.42,1.42,L-.025,L+.025,A-.025,A+.025,M);C(L=>{for(let B of[1.75,2.25])s.box(ot,L*1.42-.025,L*1.42+.025,B-.025,B+.025,Math.min(A,O*(I+.9)),Math.max(A,O*(I+.9)),M);for(let B=0;B<3;B++){let lt=Vt(A,O*(I+.9),(B+1)/3);s.box(ot,L*1.42-.02,L*1.42+.02,Je,2.25,lt-.02,lt+.02,M)}})}{let O=0;fr(s,{x:.75,y:Je,z:d-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][O++%6])}if(e){let O=d;s.box(ot,-.14,.14,2.36,2.68,O-.12,O-.02,k),a.box(ot,-.1,.1,2.42,2.62,O-.02,O,[1,1,1]);for(let A of[-1.25,1.25])s.box(ot,A-.12,A+.12,1.34,1.6,O-.08,O,k),a.box(ot,A-.08,A+.08,1.39,1.55,O,O+.02,[1,1,1]);s.box(ot,.5,1.1,2.42,2.92,O-.1,O-.06,c("#F2C230"));for(let[A,L,B,lt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(ot,A,L,B,lt,O-.06,O-.05,k);{let A=(L,B)=>[L,B,O-.05];Ge(s,[A(.8,2.84),A(.86,2.84),A(.94,2.5),A(.9,2.5)],[0,0,1],k),Ge(s,[A(.98,2.84),A(1.04,2.84),A(.94,2.5),A(.9,2.5)],[0,0,1],k)}}l.push([0,-I+2.15,-I+3.6,2,2.4,"g"]),l.push([0,I-3.35,I-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-Rh,Rh],mk:l.map(y=>[y[1],y[2],y[3],y[4],y[5],y[6]||x+.06])}}function x_(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,d)=>{h&&t.set("n"+h+(r.dk[c][d]?1:0),[h,null,r.dk[c][d]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=As(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,d]]of t){let f=o%4*256,u=Math.floor(o/4)*96;n.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,d&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=d,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let g=(x,m,p,M)=>{r.font=`${M} ${p}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,m,246)};c?(g(l,u+32,54,700),g(c,u+76,32,600)):g(l,u+50,d?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function __(i,t){let e=[],n=[],s=[];for(let[o,a,l,c,h,d]of i){let f=t.get(h);if(f)for(let u of[1,-1]){let[g,x]=u>0?[a,o]:[o,a],m=[[l,g,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,g,f[0],f[3]]];for(let p of[0,1,2,0,2,3])e.push(u*d,m[p][0],m[p][1]),n.push(u,0,0),s.push(m[p][2],m[p][3])}}if(!e.length)return null;let r=new Hn;return r.setAttribute("position",new an(e,3)),r.setAttribute("normal",new an(n,3)),r.setAttribute("uv",new an(s,2)),r}function y_(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(u,g,x)=>[u,g,u,g,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let u=Gh(e),g=z("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,m,p])=>a(x,x+m,p)),base:x=>x<.15?Kn(g,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:z(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let c=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(z),h=t?null:[e.top,e.top2,e.low,e.low2].map(z),d=t?z(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?d:Kn(c[0],z("#c3c9d1"),.5):s==="split"&&u<.6?d:u<.6?Kn(c[0],c[1],u/.6):Kn(c[1],c[2],(u-.6)/.4):u=>u<.15?Kn(z(e.roof),h[0],u<.1?0:.35):u<.62?Kn(h[0],h[1],u/.62):Kn(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function v_(i,t,e,n,s){let r=new Le,o=new Le,a=new Le,l=new Le,c=new Le,h=new Le,d=new Le,f=new Le,u=i.L,g=Bh,x=Br,m=ki,p=at=>m+(1-at)*x,M=-u/2,N=u/2,T=t<0?M+i.NZ:M,k=t>0?N-i.NZ:N,D=i.d.map(at=>M+u*at),b=i.DH,C=(at,Ut=0)=>Ke(at*7+s*31,Ut+3),et=z("#15181d"),$=z("#2c3037"),Y=z("#5d646e"),G=z("#0d131a"),X=kr-.06,y=p(i.me?.13:.19),I=at=>1-(at-m)/x,Z=(at,Ut)=>Vt(at[0],at[2],(Ut-M)/u),R=(at,Ut)=>Vt(at[1],at[3],(Ut-M)/u),O=(at,Ut,q,V,st)=>{for(let rt of i.st)Un(at,Ut,q,[[V,p(R(rt,V))],[st,p(R(rt,st))],[st,p(Z(rt,st))],[V,p(Z(rt,V))]],z(rt[4]))},A=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((at,Ut)=>at-Ut);{let at=[...A,I(X),I(y)].filter(q=>q>=.15).sort((q,V)=>q-V),Ut=[T,...D.flatMap(q=>[q-b,q+b]),k];for(let q of[1,-1]){for(let V=0;V<at.length-1;V++){let st=p(at[V+1]),rt=p(at[V]);if(!(rt-st<.004))for(let Ct=0;Ct<Ut.length-1;Ct++)Ct%2&&(st+rt)/2>X&&(st+rt)/2<y||ke(r,q,g,Ut[Ct],Ut[Ct+1],st,rt,i.base((at[V]+at[V+1])/2))}for(let V=0;V<Ut.length-1;V+=2)O(o,q,g+.004,Ut[V],Ut[V+1]);ke(o,q,g+.006,T,k,m,m+.07,$),o.box(ot,...q>0?[g-.02,g+.035]:[-g-.035,-g+.02],p(.15)-.025,p(.15)+.02,T,k,Nt(i.base(.1),.75))}Ge(r,[[-g,m,M],[g,m,M],[g,m,N],[-g,m,N]],[0,-1,0],et)}let L=e?9:5,B=[],lt=t>0?N:M,St=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(at=>[Z(at,lt),R(at,lt)])])].filter(at=>at>=.15).sort((at,Ut)=>Ut-at);for(let at of St)B.push([g,p(at),1,0,at]);for(let at=1;at<L*2;at++){let Ut=at/(L*2)*Math.PI,q=Math.sin(Ut),V=Math.cos(Ut);B.push([Math.sign(V)*Math.pow(Math.abs(V),.72)*g,p(.15)+Math.pow(q,.86)*x*.15,V*.9,q+.12,.15-q*.15])}for(let at of[...St].reverse())B.push([-g,p(at),-1,0,at]);for(let at=0;at<B.length-1;at++){let Ut=B[at],q=B[at+1],V=(Ut[4]+q[4])/2;V<.15&&Ge(r,[[Ut[0],Ut[1],T],[Ut[0],Ut[1],k],[q[0],q[1],k],[q[0],q[1],T]],[Ut[2]+q[2],Ut[3]+q[3],0],i.base(V),[[Ut[2],Ut[3],0],[Ut[2],Ut[3],0],[q[2],q[3],0],[q[2],q[3],0]]);for(let[st,rt]of[[M,-1],[N,1]])rt!==t&&Ge(r,[[Ut[0],Ut[1],st],[q[0],q[1],st],[q[0],m,st],[Ut[0],m,st]],[0,0,rt],Nt(i.base(.9),.8))}if(t){let at=t<0?T:k,Ut=t<0?M:N,q=Et=>(Et-m)/x,V=Et=>{for(let Dt of i.st)if(Et>=Z(Dt,Ut)&&Et<R(Dt,Ut))return z(Dt[4]);return i.base(Et)},st=e?8:4,rt=(Et,Dt)=>{let W=1-Math.cos(Dt*Math.PI/2),pe=Math.sin(Dt*Math.PI/2);return[Et[0]*(1-i.tp*W),m+(Et[1]-m)*(1-.035*W*q(Et[1])),at+t*(i.NZ*pe-i.lean*q(Et[1])*pe*pe)]},Ct=(Et,Dt)=>{let W=Math.sin(Dt*Math.PI/2);return[Et[2]*(1-W*.8),Et[3]*(1-W*.8)+W*.15,t*W]},Tt=z(i.face);for(let Et=0;Et<st;Et++)for(let Dt=0;Dt<B.length-1;Dt++){let W=B[Dt],pe=B[Dt+1],Ee=Et/st,me=(Et+1)/st,ae=(W[4]+pe[4])/2,He=i.me&&ae>.06&&ae<.56&&Ee>=.24||i.cf&&ae>.13&&Ee>=.24?Tt:V(ae);Ge(r,[rt(W,Ee),rt(W,me),rt(pe,me),rt(pe,Ee)],[W[2]+pe[2],W[3]+pe[3],t*(Ee+me)*.6],He,[Ct(W,Ee),Ct(W,me),Ct(pe,me),Ct(pe,Ee)])}let wt=B.length-1,It=[0,.12,t];for(let Et=0;Et<wt/2-.5;Et++){let Dt=B[Et],W=B[Et+1],pe=B[wt-Et-1],Ee=B[wt-Et],me=(Dt[4]+W[4])/2;Ge(r,[rt(Dt,1),rt(W,1),rt(pe,1),rt(Ee,1)],It,i.me?me<.56?Tt:V(me):i.cf&&me>.13?Tt:V(me))}let pt=(Et,Dt,W=.012)=>{let pe=rt([Et/(1-i.tp),p(Dt)],1);return[pe[0],pe[1],pe[2]+t*W]},Ft=(Et,Dt,W,pe,Ee,me,ae)=>{for(let He of Dt<0&&W>0?[0]:[1,-1]){let ge=He||1;Ge(Et,[pt(ge*Dt,Ee,me),pt(ge*W,Ee,me),pt(ge*W,pe,me),pt(ge*Dt,pe,me)],It,ae)}},re=(Et,Dt,W,pe,Ee,me)=>{for(let ae of[1,-1]){let He=[],ge=e?14:8;for(let J=0;J<ge;J++){let w=J/ge*6.2832;He.push(pt(ae*Dt+Math.cos(w)*pe,W+Math.sin(w)*pe/x,Ee))}let Ce=pt(ae*Dt,W,Ee);for(let J=0;J<ge;J++){let w=He[J],gt=He[(J+1)%ge];Ge(Et,[Ce,w,gt,gt],It,me)}}};if(i.me)Ft(a,-1.16,1.16,.2,.53,.014,G),Ft(o,-.012,.012,.2,.53,.02,Y),Ft(o,-1.1,1.1,.905,.915,.012,Y),Ft(a,.62,1.2,.6,.68,.014,G),Ft(d,.7,1.12,.615,.64,.03,[1,1,1]),Ft(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(ot,-.28,.28,.62,.98,...t<0?[M-.28,M+.4]:[N-.4,N+.28],$),Ft(o,.2,.215,.3,.52,.03,$);else{Ft(o,.04,1.34,.225,.545,.01,Y),Ft(a,.08,1.3,.24,.53,.018,G),Ft(o,.5,.52,.36,.53,.03,$),Ft(o,-.02,.02,.2,.93,.014,Nt(i.base(.8),.6)),re(o,1.02,.735,.2,.014,$),re(d,1.02,.735,.15,.03,[1,1,1]),re(f,1.02,.86,.085,.03,[1,1,1]),re(o,.55,.8,.1,.02,z("#2a2d34")),Ft(o,.25,.42,.78,.83,.016,et);let Et=t<0?M:N;ca(o,Et,t,e,.7);for(let Dt of[1,-1])o.box(ot,Dt*1.1-.5,Dt*1.1+.5,.35,.95,...t<0?[Et-.02,Et+.1]:[Et-.1,Et+.02],$);for(let Dt of[1,-1]){let W=t<0?T+.12:k-1.3,pe=W+1.18;ke(o,Dt,g+.006,W-.05,pe+.05,p(.55),p(.215),Y),ke(a,Dt,g+.012,W,pe,p(.535),p(.23),G),ke(o,Dt,g+.02,W+.57,W+.62,p(.535),p(.23),Y)}}i.led={e:t,P:[pt(-t*.74,.205,.03),pt(t*.74,.205,.03),pt(t*.74,.145,.03),pt(-t*.74,.145,.03)]},i.me&&(i.led.P=[pt(-t*.7,.185,.03),pt(t*.7,.185,.03),pt(t*.7,.12,.03),pt(-t*.7,.12,.03)]),Ft(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,et)}let it=t?i.led.P:null,Lt=0,Rt=(at,Ut,q,V,st)=>{let rt=Lt++,Ct=p(V),Tt=p(q);for(let wt of[1,-1]){let It=rt*2+(wt>0?1:0);if(Un(o,wt,g+.008,di(at-.06,Ut+.06,Ct-.06,Tt+.06,st===2?.03:.13),Y),Un(a,wt,g+.014,di(at,Ut,Ct,Tt,st===2?.02:.1),G),C(It,5)<.94&&Un(l,wt,g+.018,di(at+.03,Ut-.03,Ct+.03,Tt-.03,.05),Nt(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let Ft=Math.max(1,Math.round((Ut-at)/.62));for(let re=0;re<Ft;re++)if(C(It,re)<.8){let Et=Vt(at,Ut,(re+.5)/Ft)+(C(It,re+20)-.5)*.16,Dt=C(It,re+30)<(i.me?.55:.35)?.2:0,W=Ct+.02;Un(o,wt,g+.021,di(Et-.17,Et+.17,W,W+.24+Dt,.07),Nt(z(Jn[C(It,re+40)*Jn.length|0]),.55)),Un(o,wt,g+.021,di(Et-.09,Et+.09,W+.23+Dt,W+.44+Dt,.085,3),Nt(z(Ii[C(It,re+60)*Ii.length|0]),.65))}}let pt=z("#cfd5db");if(st===2)for(let Ft of[.34,.67])ke(o,wt,g+.028,at,Ut,Vt(Ct,Tt,Ft)-.018,Vt(Ct,Tt,Ft)+.018,pt);if(st){let Ft=(at+Ut)/2;ke(o,wt,g+.028,Ft-.02,Ft+.02,Ct,Tt,pt)}}};{let at=[M+(t<0?i.me?3:99:.12),...D.flatMap(Ut=>[Ut-b-.12,Ut+b+.12]),N-(t>0?i.me?3:99:.12)];for(let Ut=0;Ut<at.length;Ut+=2){let q=at[Ut],V=at[Ut+1];if(i.me)V-q>.9&&Rt(q+.2,V-.2,.18,.56,0);else if(V>q){let st=Ut===0||Ut===at.length-2?2:3,rt=1.6;for(let Ct of l0(q,V,st,rt))Rt(Ct,Ct+rt,.245,.525,i.ac?1:2)}}}let Ot=z(i.me?"#d8dbde":"#c9c4b4"),Ht=(at,Ut,q,V)=>{let st=kr;o.box(ot,at-.11,at+.11,st,st+.8,Ut-.15,Ut+.15,z("#2b3240")),o.box(ot,at-.13,at+.13,st+.78,st+1.38,Ut-.2,Ut+.2,z(Jn[C(q,71)*Jn.length|0])),o.box(ot,at-.1,at+.1,st+1.42,st+1.66,Ut-.095,Ut+.095,z(Ii[C(q,72)*Ii.length|0])),o.box(ot,at-.11,at+.11,st+1.6,st+1.72,Ut-.105,Ut+.105,et)};if(D.forEach((at,Ut)=>{for(let q of[1,-1]){let V=at-b,st=at+b,rt=q*.5,Ct=q*g,Tt=[q,0,0];if(Ge(o,[[rt,X,V],[rt,X,st],[rt,y,st],[rt,y,V]],Tt,Ot),Ge(l,[[rt+q*.02,X,V],[rt+q*.02,X,st],[rt+q*.02,y,st],[rt+q*.02,y,V]],Tt,i.ac?[.72,.7,.62]:[.62,.52,.34]),Ge(o,[[rt,X,V],[Ct,X,V],[Ct,y,V],[rt,y,V]],[0,0,1],Nt(Ot,.8)),Ge(o,[[rt,X,st],[Ct,X,st],[Ct,y,st],[rt,y,st]],[0,0,-1],Nt(Ot,.8)),Ge(o,[[rt,X,V],[Ct,X,V],[Ct,X,st],[rt,X,st]],[0,1,0],z("#6b655b")),Ge(o,[[rt,y,V],[Ct,y,V],[Ct,y,st],[rt,y,st]],[0,-1,0],Nt(Ot,.6)),Bn(o,q*1.05,at,kr,y,.022,5,z("#e3b93a")),i.ac)for(let wt of[-1,1]){let It=q>0?o:wt<0?c:h,pt=Math.min(at,at+wt*b),Ft=Math.max(at,at+wt*b),re=g+.03;if(i.me)for(let Et=0;Et<A.length-1;Et++){let Dt=Math.max(p(A[Et+1]),X-.03),W=Math.min(p(A[Et]),y+.03);W>Dt&&ke(It,q,re,pt,Ft,Dt,W,i.base((A[Et]+A[Et+1])/2))}else ke(It,q,re,pt,Ft,X-.03,y+.03,z(i.door));i.me&&ke(It,q,re,pt,Ft,y-.05,y+.03,i.base(.2)),O(It,q,re+.004,pt,Ft),ke(It,q,re+.008,wt<0?Ft-.025:pt,wt<0?Ft:pt+.025,X,y,et);for(let Et of[pt,Ft])ke(It,q,re+.006,Et-.012,Et+.012,X-.03,y+.03,Y);Un(It,q,re+.008,di(pt+.13,Ft-.13,p(.55),p(.2),.1),Y),Un(It,q,re+.012,di(pt+.17,Ft-.17,p(.54),p(.212),.08),G)}else{for(let wt of[V,st])ke(o,q,g+.01,wt-.07,wt+.07,X-.05,y+.07,z(i.door));ke(o,q,g+.01,V,st,y,y+.07,z(i.door)),ke(o,q,g+.012,V,st,X-.06,X,z("#aeb4bb"));for(let[wt,It]of[[-.5,.8],[.5,.8],[0,.45]])C(Ut*9+wt*4,q+5)<It&&Ht(q*(g-.3+(wt?0:-.4)),at+wt,Ut*9+wt*4+q,q)}}}),i.ac)for(let at of D)for(let Ut of[1,-1])o.box(ot,...Ut>0?[g,g+.06]:[-g-.06,-g],y+.04,y+.1,at-b*2,at+b*2,Y);{let at=p(0),Ut=z("#a5aab1");if(i.ac){for(let V of[-u*.28,u*.28])if(o.box(ot,-1,1,at-.12,at+.2,V-1.6,V+1.6,Ut),o.box(ot,-.8,.8,at+.2,at+.25,V-1.4,V+1.4,z("#8b9098")),e)for(let st of[-.75,.75])Bn(o,0,V+st,at+.25,at+.28,.46,14,$)}else for(let V=0;V<7;V++)if(!(n&&Math.abs(V-3)<2))for(let st of[-.6,.6])o.box(ot,st-.16,st+.16,at-.14,at+.07,Vt(M+2.2,N-2.2,V/6)-.2,Vt(M+2.2,N-2.2,V/6)+.2,Ut);for(let V of[-1.05,1.05])o.box(ot,V-.04,V+.04,at-.17,at-.05,T+.4,k-.4,Nt(Ut,.8));if(i.dz&&t){o.box(ot,-.7,.7,at-.1,at+.22,-1.6,1.6,z("#5b6068"));for(let V of[-.8,.8])Bn(o,0,V,at+.2,at+.42,.2,e?12:7,z("#3a3d43"),et)}let q=i.me?[M+3.9,N-3.9]:[M+3.3,N-3.3];for(let[V,st,rt,Ct,Tt]of[[q[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,q[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(ot,-rt,rt,Ct,m,V,st,z(Tt)),e)for(let wt of[1,-1])for(let It=V+.25;It<st-.4;It+=.5)ke(o,wt,rt+.005,It,It+.3,Ct+.12,.94,Nt(z(Tt),.72));for(let V of[-.95,.95])o.box(ot,V-.06,V+.06,.9,m,T+.1,k-.1,$);for(let V of[-1,1])V!==t&&o.box(ot,-.2,.2,.6,.92,...V<0?[M-.34,M+.6]:[N-.6,N+.34],$);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:d,tail:f,bg:q,DC:D,ledP:it}}}function e0(i){let t=new Le,e=z("#2B2D33"),n=z("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=Vt(-os/2,os/2,r/s),a=Vt(-os/2,os/2,(r+1)/s),l=r%2?1.46:1.37;t.box(ot,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function n0(i,t,e,n,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let d=a(Ye(c-.01,-1,1),h),f=a(Ye(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),g=a(c,Math.min(1,h+.01)),x=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],m=[u[0]-g[0],u[1]-g[1],u[2]-g[2]],p=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]],M=Math.hypot(...p)||1;return p=p.map(N=>N/M),p[2]>0?p.map(N=>-N):p};return{at:a,N:l,wf:o,shell(c,h,d,f,u){let g=[];for(let x=0;x<=d;x++)g.push(Math.sin((x/d-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let m=h[x],p=h[x+1],M=f((m+p)/2);for(let N=0;N<d;N++)Ge(c,[a(g[N],m),a(g[N+1],m),a(g[N+1],p),a(g[N],p)],[0,.05,-1],M,[l(g[N],m),l(g[N+1],m),l(g[N+1],p),l(g[N],p)]);for(let N of[1,-1]){let T=a(N,m),k=a(N,p),D=m<.1?.6:0;Ge(c,[T,k,[k[0],k[1],u],[T[0],T[1],u]],[N,D,0],M)}}for(let x=0;x<d;x++){let m=a(g[x],0),p=a(g[x+1],0);c.up(m,p,[p[0],p[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,d,f,u=5,g=3){let x=(m,p)=>{let M=Vt(Vt(h[0][0],h[1][0],m),Vt(h[3][0],h[2][0],m),p),N=Vt(Vt(h[0][1],h[1][1],m),Vt(h[3][1],h[2][1],m),p),T=a(M,N),k=l(M,N);return[[T[0]+k[0]*d,T[1]+k[1]*d,T[2]+k[2]*d],k]};for(let m=0;m<u;m++)for(let p=0;p<g;p++){let M=x(m/u,p/g),N=x((m+1)/u,p/g),T=x((m+1)/u,(p+1)/g),k=x(m/u,(p+1)/g);Ge(c,[M[0],N[0],T[0],k[0]],M[1],f,[M[1],N[1],T[1],k[1]])}}}}var i0=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return Vt(i[e][1],i[e+1][1],Ye((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function M_(i,t){let e=new Le,n=new Le,s=new Le,r=new Le,o=new Le,a=new Le,l=new Le,c=Hs/2-.55,h=1.55,d=C=>ki+(1-C)*Br,f=C=>z(C),u=f("#15181d"),g=f("#33353b"),x=f("#0d141c"),m=f(i.rail),p=f("#50565f"),M=f("#9aa0a8"),N=i.k==="hood",T=i.k==="dual",k=[1,1,1],D=(C,et=-1)=>{let $=-c,Y=f("#2b2e34");for(let[G,X]of[[-1.4,0],[0,1.4]]){let y=G<0?[G,X]:[G,X];Ge(C,[[y[0],.95,$+(G<0?.1:-.12)],[y[1],.95,$+(G<0?-.12:.1)],[y[1],.28,$+(G<0?-.3:.02)],[y[0],.28,$+(G<0?.02:-.3)]],[0,0,-1],Y);for(let I=0;I<4;I++){let Z=(I+.5)/4,R=Vt(y[0],y[1],Z),O=$+(G<0?Vt(.08,-.16,Z):Vt(-.16,.08,Z))-.06;C.box(ot,R-.05,R+.05,.34,.9,O-.03,O,m)}}C.box(ot,-1.45,1.45,.94,1.06,$-.02,$+.4,g),ca(C,$,-1,t)},b=(C,et,$,Y,G,X,y,I,Z)=>{let R=d(y),O=d(X);ke(C,et,$+.004,Y-.05,G+.05,R-.05,O+.05,Nt(p,.8)),ke(C,et,$+.009,Y,G,R,O,Z?f("#33363B"):u);for(let A=0;A<I;A++)if(Z){let L=Vt(Y,G,(A+.5)/I),B=(G-Y)/I*.28;ke(C,et,$+.02,L-B,L+B,R,O,f("#85888C"))}else{let L=Vt(R,O,(A+.5)/I),B=(O-R)/I*.28;ke(C,et,$+.02,Y,G,L-B,L+B,f("#6d7279"))}};if(!N&&!T){let C=i.k==="aero",et=C?y=>1.77*Math.pow(Ye((.7-y)/.7),1.9):i0([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),$=n0(c,h,d,et,C?1.15:.42,C?2.5:4.5),Y=i.lou,G=y=>y<.035?f("#A9ADB3"):f(Y?y<.6?i.body:y<.69?i.s1:y<.74?i.body:i.low:y<.58?i.body:y<.66?i.s1:y<.72?i.s2:i.low),X=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];$.shell(e,X,t?22:12,G,0);for(let y of[1,-1]){let I=(Z,R)=>[y*Z,R];$.sheet(n,[I(.05,.1),I(C?.74:.86,.1),I(C?.8:.9,.41),I(.05,.41)],.012,u),$.sheet(s,[I(.075,.12),I(C?.71:.83,.12),I(C?.77:.87,.39),I(.075,.39)],.022,x),$.sheet(n,[I(.3,.4),I(.33,.4),I(.5,.17),I(.48,.17)],.05,f("#20242b"),1,3),$.sheet(n,[I(.52,.6),I(.82,.6),I(.82,.7),I(.52,.7)],.015,u,3,2),$.sheet(r,[I(.69,.615),I(.79,.615),I(.79,.685),I(.69,.685)],.03,k,2,2),$.sheet(o,[I(.55,.615),I(.65,.615),I(.65,.685),I(.55,.685)],.03,k,2,2),$.sheet(n,[I(.3,.8),I(.9,.8),I(.9,.82),I(.3,.82)],.04,m,4,1)}$.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let y of[-.2,.03])$.sheet(r,[[y,.48],[y+.17,.48],[y+.17,.56],[y,.56]],.03,k,2,2);for(let y of[1,-1]){let I=A=>-(c-A*Br),Z=h;Un(n,y,Z+.004,(C?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([A,L])=>[I(A),d(L)]),p),Un(s,y,Z+.01,(C?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([A,L])=>[I(A),d(L)]),x);let R=I(.92),O=I(.68);for(let A of[[R-.02,R],[O,O+.02]])ke(n,y,Z+.005,A[0]+.02-.02,A[1]+.01,d(.95),d(.09),p);ke(n,y,Z+.005,O,R,d(.095),d(.085),p),ke(s,y,Z+.01,O-.12-.46+0,O-.12,d(.36),d(.14),x);for(let A of[O+.09,R-.09-0])Bn(n,y*(Z+.06),A+(A===O+.09,0),1.15,2.85,.02,5,m);for(let A of[.5,.78])n.box(ot,...y>0?[1.2,1.6]:[-1.6,-1.2],A-.03,A,R,O,f("#7C7F85"));if(Y)for(let A of[1.6,2.05,2.5])b(n,y,Z,I(A)+0,I(A)+1.05,.2,.51,t?7:4,0);else b(n,y,Z,-5.4,-2.1,.17,.48,t?16:8,1),C||b(n,y,Z,-1.55,-.75,.27,.39,4,0);ke(n,y,Z+.003,-c+3.2,0,d(.972),d(.96),p)}{let y=d(0);n.box(ot,-.95,.95,y-.02,y+.1,-6.6,-3.6,f("#8D9197")),n.box(ot,-.9,.9,y-.02,y+.22,-1.9,0,f("#7f848b")),n.box(ot,-.03,.03,y+.42,y+.47,-5.2,0,f("#4C4F55"));for(let I of[-5,-3.2,-1.4])Bn(n,0,I,y+.08,y+.43,.07,7,f("#7A3A2C"));Ln(n,.35,.4,y+.1,-6.9,.07,6,M);for(let I of[-.45,-.2])n.box(ot,I-.05,I+.05,y,y+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(ot,-1.3,1.3,.42,ki,-2.9,-1.7,f("#57534F")),n.box(ot,-1.35,1.35,.36,ki,-1.4,0,f("#6A6561")),D(n),Ge(e,[[-h,ki,-c+.3],[h,ki,-c+.3],[h,ki,0],[-h,ki,0]],[0,-1,0],u);for(let y of[e,n,s])Tf(y)}else{let C=f(i.body),et=f(i.deck),$=d(.86),Y=(X,y,I,Z,R=.95)=>{n.box(ot,X-.02,X+.02,$+R-.04,$+R,y,I,m),n.box(ot,X-.015,X+.015,$+R*.5,$+R*.5+.03,y,I,m);for(let O=0;O<=Z;O++){let A=Vt(y,I,O/Z);n.box(ot,X-.02,X+.02,$,$+R,A-.02,A+.02,m)}},G=(X,y,I,Z,R,O=1)=>{let L=[[X,$],[X,Vt($,y,.22)],[X,d(.6)],[X,d(.51)],[X,d(.36)],[X,d(.34)],[X,y-.28],[X-.084,y-.084],[X-.28,y],[0,y]].filter((B,lt,St)=>!lt||B[1]>=St[lt-1][1]);for(let B of[1,-1])for(let lt=0;lt<L.length-1;lt++){let St=L[lt],it=L[lt+1],Lt=[(it[1]-St[1])*B,St[0]-it[0],0],Rt=Math.hypot(Lt[0],Lt[1])||1;if(!(Rt<.001)&&(Ge(e,[[B*St[0],St[1],I],[B*it[0],it[1],I],[B*it[0],it[1],Z],[B*St[0],St[1],Z]],Lt.map(Ot=>Ot/Rt),R(1-((St[1]+it[1])/2-ki)/Br)),O))for(let[Ot,Ht]of[[I,-1],[Z,1]])Ge(e,[[B*St[0],St[1],Ot],[B*it[0],it[1],Ot],[0,it[1],Ot],[0,St[1],Ot]],[0,0,Ht],R(1-((St[1]+it[1])/2-ki)/Br))}};e.box(ot,-1.52,1.52,ki-.08,$,-c,c,et);for(let X of[1,-1])ke(n,X,1.525,-c,c,$-.05,$-.02,f("#d9dce0"));Ln(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(ot,-1.2,1.2,.28,ki-.1,-1.1,1.1,f("#4E4A48")),Ln(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let X of[1,-1])for(let y of[1,-1])for(let I=0;I<3;I++)n.box(ot,...X>0?[1.25,1.56]:[-1.56,-1.25],.42+I*.24,.45+I*.24,y*(c-.45)-.28,y*(c-.45)+.28,m);{let X=new Le;D(X),Tf(X);for(let y of["p","n","c"])for(let I of X[y])n[y].push(I)}if(T){let X=B=>f(B<.34?i.body:B<.51?i.w:B<.64?i.ye:i.body),y=B=>f(B<.54?i.cab:B<.67?i.ye:i.body),I=-c+3.35,Z=new Le,R=new Le,O=new Le,A=n0(c-.12,1.5,d,i0([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);G(1.18,d(.05),I,-I,X,0),A.shell(Z,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,y,I),Ge(Z,[[-1.5,$,I],[1.5,$,I],[1.5,d(.03),I],[-1.5,d(.03),I]],[0,0,1],f(i.cab));for(let B of[1,-1]){let lt=(it,Lt)=>[B*it,Lt],St=it=>-(c-it*Br);A.sheet(R,[lt(.05,.13),lt(.82,.13),lt(.86,.43),lt(.05,.43)],.012,u),A.sheet(O,[lt(.08,.15),lt(.79,.15),lt(.83,.41),lt(.08,.41)],.022,x),A.sheet(R,[lt(.3,.42),lt(.33,.42),lt(.5,.2),lt(.48,.2)],.05,u,1,3),A.sheet(R,[lt(.5,.69),lt(.82,.69),lt(.82,.78),lt(.5,.78)],.015,u,3,2),A.sheet(r,[lt(.68,.7),lt(.8,.7),lt(.8,.77),lt(.68,.77)],.03,k,2,2),A.sheet(o,[lt(.53,.7),lt(.64,.7),lt(.64,.77),lt(.53,.77)],.03,k,2,2);for(let[it,Lt]of[[.4,.6],[.68,.92]])ke(R,B,1.505,St(Lt)-.04-0,St(it)+.04-0,d(.44),d(.14),p),ke(O,B,1.512,St(Lt),St(it),d(.42),d(.16),x)}A.sheet(R,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let B of[-.19,.03])A.sheet(r,[[B,.57],[B+.16,.57],[B+.16,.65],[B,.65]],.03,k,2,2);for(let[B,lt]of[[Z,e],[R,n],[O,s]]){Tf(B);for(let St of["p","n","c"])for(let it of B[St])lt[St].push(it)}for(let B of[-1.46,1.46])Y(B,I+.1,-I-.1,t?11:7);for(let B of[1,-1]){b(n,B,1.18,-I-3.6,-I-.4,.18,.72,t?16:8,1);for(let lt=0;lt<=6;lt++){let St=Vt(I+.4,-I-4.1,lt/6);if(ke(n,B,1.186,St-.012,St+.012,$,d(.14),p),lt<6&&t)for(let it=0;it<5;it++)ke(n,B,1.187,St+.25,St+.95,d(.3+it*.04),d(.315+it*.04),Nt(C,.55))}}let L=d(.05);for(let B of[-3.4,-1.9,3.6])Bn(n,0,B,L-.02,L+.12,.55,t?14:8,Nt(C,.75),u);n.box(ot,-.25,.25,L,L+.34,.3,1.2,f("#3E4046"))}else{let X=A=>f(A>=.36&&A<.6?i.band:i.body),y=-c+1.35,I=y+1.35,Z=I+2.1,R=c-1.35;G(1.05,d(.1),y,I+.1,X),G(1.15,d(.07),Z-.1,R,X);{let L=d(-.03),B=d(.12);for(let lt of[1,-1]){for(let[St,it]of[[.12,.36],[.36,.6],[.6,.86]])ke(e,lt,1.5,I,Z,d(it),d(St),X((St+it)/2));Ge(e,[[lt*1.5,B,I],[lt*1.5,B,Z],[lt*.9,L,Z],[lt*.9,L,I]],[lt*.6,.8,0],Nt(C,.75));for(let[St,it]of[[I+.18,I+.95],[I+1.12,I+1.9]])Un(n,lt,1.5+.006,di(St-.06,it+.06,2.6,3.45,.08),f("#E8E4D8")),Un(s,lt,1.5+.014,di(St,it,2.66,3.39,.06),x)}e.up([-.9,L,I],[.9,L,I],[.9,L,Z],[-.9,L,Z],Nt(C,.75));for(let[lt,St]of[[I,-1],[Z,1]]){for(let[it,Lt]of[[.12,.36],[.36,.6],[.6,.86]])Ge(e,[[-1.5,d(Lt),lt],[1.5,d(Lt),lt],[1.5,d(it),lt],[-1.5,d(it),lt]],[0,0,St],X((it+Lt)/2));Ge(e,[[-1.5,B,lt],[1.5,B,lt],[.9,L,lt],[-.9,L,lt]],[0,0,St],C);for(let it of[1,-1]){let Lt=(Ot,Ht)=>it>0?[Ot,Ht]:[-Ht,-Ot],Rt=St*.012;for(let[Ot,Ht,at,Ut]of[[.03,f("#E8E4D8"),n,0],[0,x,s,St*.008]]){let[q,V]=Lt(1.1-Ot,1.42+Ot);Ge(at,[[q,2.66-Ot,lt+Rt+Ut],[V,2.66-Ot,lt+Rt+Ut],[V,3.38+Ot,lt+Rt+Ut],[q,3.38+Ot,lt+Rt+Ut]],[0,0,St],Ht)}}}}for(let[A,L,B]of[[r,y,-1],[a,R,1]]){let lt=d(.16);n.box(ot,-.34,.34,lt-.16,lt+.16,...B<0?[L-.08,L]:[L,L+.08],u);for(let St of[-.16,.16])A.box(ot,St-.11,St+.11,lt-.11,lt+.11,...B<0?[L-.1,L-.08]:[L+.08,L+.1],k)}for(let A of[-.75,.75])o.box(ot,A-.08,A+.08,2,2.16,y-.04,y-.01,k);for(let A of[-1.46,1.46])Y(A,Z+.1,c-.1,t?9:6),Y(A,-c+.1,I-.1,2);for(let A of[-c+.08,c-.08])for(let L of[[-1.46,-.45],[.45,1.46]]){n.box(ot,L[0],L[1],$+.91,$+.95,A-.02,A+.02,m);for(let B of L)n.box(ot,B-.02,B+.02,$,$+.95,A-.02,A+.02,m)}for(let A of[1,-1]){b(n,A,1.15,R-3,R-.4,.2,.7,t?13:7,1);for(let L=0;L<=7;L++){let B=Vt(Z+.3,R-3.4,L/7);if(ke(n,A,1.156,B-.012,B+.012,$,d(.18),p),L<7&&t&&L%2===0)for(let lt=0;lt<6;lt++)ke(n,A,1.157,B+.2,B+.85,d(.26+lt*.045),d(.28+lt*.045),Nt(C,.5))}}let O=d(.07);for(let A of[R-1,R-2.5])Bn(n,0,A,O-.02,O+.1,.6,t?14:8,Nt(C,.75),u);n.box(ot,-.2,.2,O,O+.32,.6,1.4,f("#3E4046")),n.box(ot,-.5,.5,O-.02,O+.12,-1.6,-.4,Nt(C,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!N&&!T}}var aa=1.75,Cf=.54;function b_(i){let t=new Le,e=z("#4A4644"),n=z("#8a847e"),s=z("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];qs(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),qs(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),qs(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-aa,0,aa])t.box(ot,...a(1.02,1.22),Cf-.18,.78,l-.24,l+.24,z("#5d5854")),Ln(t,...a(1.22,1.27),Cf,l,.13,r,n,s);for(let l of[-aa/2,aa/2])for(let c=0;c<(i?4:2);c++)Bn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?n:s);Ln(t,...a(1.16,1.3),.86,-2.15,.12,r,z("#33302E")),Ln(t,...a(1.16,1.3),.86,2.15,.12,r,z("#33302E"))}return t.box(ot,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function S_(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new Wo(t);return n.colorSpace=Mi,n.anisotropy=8,n}var mc=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Xs(i,t,e,n,s,r,o,a){let l=mc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,n+c[2]*s*h]});for(let[c,h,d]of mc.f)i.tri(l[c],l[h],l[d],Nt(o,.82+(mc.v[c][1]+mc.v[h][1]+mc.v[d][1])/3*.26))}function Ih(i,t,e,n,s,r,o,a,l=0,c=0){for(let d=0;d<5;d++){let f=d/5*6.2832,u=(d+1)/5*6.2832;i.quad([t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,n+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,n+c+Math.sin(u)*o],a)}}var Sn=(i,t)=>i[t()*i.length|0];function s0(i,t,e,n,s,r,o,a){let l=Nt(z(Sn(s.lf,o)),.85+o()*.35);if(r){let d=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,g=a?6:8,x=o()*6,m=[t+f,e+d,n+u];Ih(i,t,e,n,d,.2,.13,z("#8a7355"),f,u);for(let p=0;p<g;p++){let M=x+p/g*6.2832,N=Math.cos(M),T=Math.sin(M),k=2.6+o()*.9,D=[m[0]+N*k*.55,m[1]+.55,m[2]+T*k*.55],b=[m[0]+N*k,m[1]-.9-o()*.6,m[2]+T*k],C=.42,et=[D[0]-T*C,D[1]-.16,D[2]+N*C],$=[D[0]+T*C,D[1]-.16,D[2]-N*C],Y=Nt(l,.6);i.tri(m,et,D,l),i.tri(m,D,$,l),i.tri(et,b,D,l),i.tri(D,b,$,l),i.tri(m,D,et,Y),i.tri(m,$,D,Y),i.tri(et,D,b,Y),i.tri(D,$,b,Y)}return}if(s.pine||s.pop){let d=o();if(d<s.pine){let f=8+o()*9,u=f*.2,g=Nt(z(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;Ih(i,t,e,n,f*.25,.25,.2,z("#5a4433"));for(let m=0;m<3;m++){let p=e+f*(.16+m*.25),M=p+f*.36,N=u*(1-m*.26);for(let T=0;T<x;T++){let k=T/x*6.2832,D=(T+1)/x*6.2832;i.tri([t+Math.cos(D)*N,p,n+Math.sin(D)*N],[t+Math.cos(k)*N,p,n+Math.sin(k)*N],[t,M,n],Nt(g,1+m*.1))}}return}if(d<s.pine+s.pop){let f=10+o()*7;Ih(i,t,e,n,f*.4,.2,.14,z("#8d8573")),Xs(i,t,e+f*.55,n,f*.1,f*.46,Nt(z(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;Ih(i,t,e,n,h+.6,.22*c,.15*c,z("#6b5138")),Xs(i,t,e+h+1.5*c,n,2.3*c,1.9*c,l,o),a||Xs(i,t+(o()-.5)*2.2*c,e+h+2.5*c,n+(o()-.5)*2.2*c,1.5*c,1.3*c,Nt(l,1.12),o)}var w_=(i,t,e,n,s,r)=>Xs(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,Nt(z(Sn(s.lf,r)),.9),r),u0=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],A_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],T_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function Ws(i,t,e,n,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(d,f)=>Pn(t,e,d,f);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function E_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,l=a?o*1.9:o,c=z(Sn(u0,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,z(Sn(A_,n)),c):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,Nt(c,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,z("#23272d")));for(let h=0;h<(a?2:1);h++)for(let d of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&Ws(t,e,d*(s/2+.03),d,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function R_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,l=z(Sn(T_,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,Nt(l,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,Nt(l,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,Nt(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,z(Sn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),d=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let g of[1,-1])for(let x=0;x<c;x++)if(n()<.78){let m=-r/2+(x+.22)*r/c;Ws(t,e,g*(s/2+.04),g,u,u+1.35,m,m+r/c*.56,d())}for(let g=0;g<h;g++)if(n()<.75){let x=-s/2+(g+.22)*s/h,m=x+s/h*.56,p=d(),M=[p,.8*p,.5*p],N=r/2+.04;t.quad(Pn(e,x,u,N),Pn(e,m,u,N),Pn(e,m,u+1.35,N),Pn(e,x,u+1.35,N),M),t.quad(Pn(e,m,u,-N),Pn(e,x,u,-N),Pn(e,x,u+1.35,-N),Pn(e,m,u+1.35,-N),M)}}}var Ph=(i,t,e,n,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,d=(c+1)/a*6.2832;i.tri(Pn(t,e+Math.cos(d)*s,r,n+Math.sin(d)*s),Pn(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),Pn(t,e,o,n),l)}},Lh={cow(i,t,e,n){n=z(n||Sn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=Nt(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=z("#b58a55"),s=Nt(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),Ph(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e){let n=.7+e()*2.2;Xs(i,t.x,t.y+n*.2,t.z,n*(1+e()*.5),n*.75,Nt(z("#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=z("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,d)=>Pn(t,Math.cos(c)*h,d,Math.sin(c)*h);i.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n),t.c.T.push([t,e()*2])},rotor(i){let t=z("#eef1f3");for(let e=0;e<3;e++){let n=e*2.0944,s=Math.cos(n),r=Math.sin(n),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?i.tri(l[0],l[c+1],l[c],t):i.tri(l[0],l[c],l[c+1],t)}}},temple(i,t,e){let n=z(Sn(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,Nt(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,Nt(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,z("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,z("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,z("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,z("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,z(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,z("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,z("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,z("#e0b23a"))},dome(i,t,e){let n=z("#f6f4ee"),s=(r,o,a)=>Pn(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,Nt(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=z(a>2?"#e5b73b":"#f6f4ee");Xs(i,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),Ph(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,z("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,z("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,z("#e8731f"))},church(i,t,e){let n=z("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,z("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),Ph(i,t,0,-9,2.7,12,17,4,z("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=z("#f6f1e7"),n=Nt(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;i.box(t,o-a/2,o+a/2,c,l+6,-s,s,z("#a9a08f")),i.box(t,-s,s,c,l+6,o-a/2,o+a/2,z("#a9a08f"))}let r=(o,a,l,c,h)=>{let d=l*.92,f=c;for(let u=1;u<=8;u++){let g=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((g-.25)/.75,2)))*1.04),m=c+l*2*g;for(let p=0;p<h;p++){let M=p/h*6.2832,N=(p+1)/h*6.2832,T=(D,b,C)=>Pn(t,o+Math.cos(D)*b,C,a+Math.sin(D)*b),k=D=>[Math.cos(D)*.8,.5,Math.sin(D)*.8];i.squad(T(M,d,f),T(M,x,m),T(N,x,m),T(N,d,f),k(M),k(M),k(N),k(N),e)}d=x,f=m}Ph(i,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,z("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,d=(f,u,g)=>Pn(t,o+Math.cos(f)*u,g,a+Math.sin(f)*u);i.quad(d(c,2.6,6),d(c,1.9,44),d(h,1.9,44),d(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function r0(i,t,e){let n=e(),s=z(Sn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=z("#15181c"),o=z("#27313d");if(n<.34){let a=z("#e9c21d"),l=z("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,z("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var Jn=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ii=["#8a5a3a","#a06c48","#6f4730"];function fr(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,z(Sn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,z(Sn(Jn,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,z(Sn(Ii,e)),z("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,z(Sn(["#2f4a6a","#7a3434","#333333"],e)))}function As(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Wo(n);return s.colorSpace=Mi,s}var C_=()=>{let i=As(256,256,t=>{let e=Oh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Uo,i},o0=(i,t)=>As(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",zr(e,i.toUpperCase(),384,50,710,58),zr(e,t,384,98,600,32)}),I_=(i,t)=>As(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),P_=()=>{let i=As(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=jo,i},zh='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',zr=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${zh}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},L_=(i,t)=>As(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(zr(e,t,224,40,420,52),zr(e,i.toUpperCase(),224,94,420,46)):zr(e,i.toUpperCase(),224,66,420,60)}),D_=(i,t)=>As(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${zh}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),N_=()=>As(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),lo={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},U_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],zi=(i,t,e,n,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],d=n[1]-t[1],f=n[2]-t[2],u=s[0]-t[0],g=s[1]-t[1],x=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[d*x-f*g,f*u-h*x,h*g-d*u]:[l*f-c*d,c*h-a*f,a*d-l*h];m[0]*(t[0]+n[0]-2*o[0])+m[1]*(t[1]+n[1]-2*o[1])+m[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},If=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],d=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],g=s[2]-t[2],x=h*g-d*u,m=d*f-c*g,p=c*u-h*f,M=Math.hypot(x,m,p)||1,N=[t,e,n,s],T=[[r,o],[a,o],[a,l],[r,l]];for(let k of[0,1,2,0,2,3])this.p.push(...N[k]),this.n.push(x/M,m/M,p/M),this.u.push(...T[k])}get empty(){return!this.p.length}geo(){let t=new Hn;return t.setAttribute("position",new an(this.p,3)),t.setAttribute("normal",new an(this.n,3)),t.setAttribute("uv",new an(this.u,2)),t}};function F_(i,t=.27){let e=new Le,n=z("#17181b"),s=z("#b8bec6"),r=z("#50565e");Ln(e,-t/2,t/2,0,0,.5,i,n,z("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Ln(e,...a(t/2,t/2+.012),0,0,.31,i,s,s),Ln(e,...a(t/2+.012,t/2+.02),0,0,.2,i,r,r),Ln(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(ot,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var ia={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},O_="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",Dh=i=>{let t=z(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},B_=(i,t)=>"#"+new qe(i).multiplyScalar(t).getHexString();function k_(i,t,e,n,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,d=l-c,f=p=>l-p*d,u=(p,M,N,T,k)=>{i.fillStyle=k;let D=n(p),b=n(M);i.fillRect(Math.min(D,b),s(T),Math.abs(b-D),s(N)-s(T))},g=(p,M,N,T,k,D,b,C)=>{let et=Y=>n(a*(1-Y)),$=Y=>s(f(Y));i.fillStyle=C,i.beginPath(),i.moveTo(et(0),$(p)),i.bezierCurveTo(et(N[0]),$(N[1]),et(T[0]),$(T[1]),et(k[0]),$(k[1])),i.bezierCurveTo(et(D[0]),$(D[1]),et(b[0]),$(b[1]),et(0),$(M)),i.closePath(),i.fill()},x=t.wy[0],m=Dh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(O_,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),g(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),g(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),g(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),g(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),g(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),g(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let p=Dh(o[0])>.75;u(0,a,c,l,o[0]),p?g(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,B_(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,p?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),g(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let p=c+(x-c)*.62,M=o[2]||o[1];u(0,a,c,p,M),u(0,a,p,p+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&g(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(p-c)*.55,Math.min(.32,(p-c)*.55),t.ax[1]-t.ax[0]-1.2,Dh(M)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let p of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(p),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var z_=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=As(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,d)=>{o.save(),o.beginPath(),o.rect(0,d*s,n,s),o.clip();let f=n/i.L,u=s/(i.H-i.y0),g=p=>h>0?n-p*f:p*f,x=p=>d*s+(i.H-p)*u;k_(o,i,t,g,x,(p,M,N,T,k,D)=>{if(!p)return;o.save(),o.translate(g(M),x(N)),o.scale(f/u,1),o.fillStyle=D;let b=T*u*1.1;do o.font=`800 ${b}px ${zh}`,b-=2;while(o.measureText(p).width*(f/u)>k*f&&b>8);o.fillText(p,0,0),o.restore()}),o.restore()});let a=s*2,l=n*.125,c=n/4;(t.signs||[]).forEach(([h,d,f,u=2],g)=>{f&&(o.fillStyle=f,o.fillRect(g*c,a,c,l)),o.save(),o.translate((g+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=d;let x=l*.68;do o.font=`800 ${x}px ${zh}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},dr=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function f0(i,t,e,n,s,r,o){let{W:a,H:l,y0:c,wy:h}=i,[d,f,u]=i.nose,g=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,m=Math.min(g-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),p=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,m],[a,g],[a-.04,g+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],M=p.length,N=[0,(c+l)/2,0],T=-e/2,k=(Y,G)=>{let X=Y<0?d:.22,y=Y<0?u:.14,I=G*Math.PI/2,Z=y*(1-Math.cos(I)),R=X*Math.sin(I),O=Y<0?f:.06;return p.map(([A,L])=>{let B=yn(x-.05,l,L);return[A*(a-Z)/a,L>g?L-Z*.55:L<c+.1?L+Z*.15:L,Y*(e/2-X+R*(1-O*B))]})},D=Y=>[-Y[0],Y[1],Y[2]],b=[0,.4,.7,.88,1],C=(Y,G)=>(G<0?n:r)(Y);for(let Y of[-1,1]){let G=k(Y,0);for(let X=1;X<b.length;X++){let y=k(Y,b[X]);for(let I=0;I<M-1;I++){let Z=(p[I][1]+p[I+1][1])/2,R=I===2&&X>(Y<0?1:3)&&!(Y>0&&i.truck),O=R?t.gk:I>=5?s:C(Z,Y),A=R?t.gls:t.body;zi(A,G[I],y[I],y[I+1],G[I+1],O,N),zi(A,D(G[I]),D(y[I]),D(y[I+1]),D(G[I+1]),O,N)}G=y}for(let X=0;X<M-1;X++){let y=(p[X][1]+p[X+1][1])/2,I=X===2&&!(Y>0&&i.truck);zi(I?t.gls:t.body,G[X],G[X+1],D(G[X+1]),D(G[X]),I?t.gk:X>=5?s:C(y,Y),[0,G[X][1],0])}}t.front=Y=>T+d*f*yn(x-.05,l,Y);let et=k(-1,0),$=k(1,0);for(let Y=o?4:0;Y<M-1;Y++){let G=Y>=5?s:n((p[Y][1]+p[Y+1][1])/2);zi(t.body,et[Y],$[Y],$[Y+1],et[Y+1],G,N),zi(t.body,D(et[Y]),D($[Y]),D($[Y+1]),D(et[Y+1]),G,N)}if(zi(t.body,et[0],$[0],D($[0]),D(et[0]),z("#15181c"),N),o){let Y=T+d,G=e/2-.22,X=I=>1-.4*(l-I)/(l-c),y=I=>(I-T)/e;t.tx.add([a,c,G],[a,c,Y],[a,g,Y],[a,g,G],[1-y(G),.6,1-y(Y),X(g)]),t.tx.add([-a,c,Y],[-a,c,G],[-a,g,G],[-a,g,Y],[y(Y),.2,y(G),X(g)-.4])}}var Nh=()=>({body:new Le,det:new Le,gls:new Le,glow:new Le,lamp:new Le,tail:new Le,amb:new Le,tx:new If,gk:z("#1d2833")}),_c=(i,t,e,n,s,r,o,a)=>{let l=[t*e,r,n],c=[t*e,r,s],h=[t*e,o,s],d=[t*e,o,n];t>0?i.quad(c,l,d,h,a):i.quad(l,c,h,d,a)};function d0(i,t,e,n){let{W:s,H:r,y0:o}=t,a=i.det,l=z("#1a1d22"),c=z("#b9c0c8"),h=-e/2,d=i.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(ot,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||z("#2a2e34"));for(let x of[1,-1]){let m=(M,N)=>x>0?[M,N]:[-N,-M];a.box(ot,...m(s-.56,s-.2),f-.02,f+.2,d(f)-.03,d(f)+.2,c),i.lamp.box(ot,...m(s-.53,s-.35),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]),i.amb.box(ot,...m(s-.32,s-.23),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]);let p=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(ot,...m(s-.08,s+.28),p,p+.04,h+.12,h+.17,l),a.box(ot,...m(s+.14,s+.32),p-(u?.02:.42),p+(u?.2:.03),h+.1,h+.2,l)}a.box(ot,-.42,.42,f+.02,f+.17,d(f)-.02,d(f)+.1,l);for(let x=0;x<3;x++)a.box(ot,-.4,.4,f+.04+x*.045,f+.055+x*.045,d(f)-.03,d(f),c);a.box(ot,-.26,.26,o-.02,o+.1,h-.105,h-.08,z("#f2c230"));let g=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let m=d(g)-.02,p=d(g+.55)-.02;a.quad([x,g+.02,m],[x-.03,g+.02,m],[x+.3,g+.55,p],[x+.33,g+.55,p],l)}}function Uh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];i.det.box(ot,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,z("#2a1416")),i.tail.box(ot,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(ot,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(ot,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,z("#2a2e34"))}function G_(i,t){let e=Nh(),{L:n,W:s,H:r,y0:o,wy:a}=i,l=t.kind,c=t.cl,h=-n/2,d=z("#12161b"),f=z("#263544"),u=z(c[0]),g=Oh(91+n*10|0),x=e.det,m=a[0],p=z(c[1]||c[0]),M=z(c[2]||c[1]||c[0]),N=l==="ord"?G=>G<m-.3?u:p:i.st?G=>G<m-.35?M:u:()=>u,T=l==="ord"||l==="ecity"?p:Nt(u,Dh(c[0])>.6?.97:1.12);f0(i,e,n,N,T,N,!0),d0(e,i,n);let k=[a].concat(i.wy2?[i.wy2]:[]),D=(i.w[1]-i.w[0])/i.n,b=!!i.wy2,C=t.ac||b;for(let G of[1,-1])for(let[X,y]of k){let I=(L,B,lt,St,it,Lt,Rt)=>_c(L,G,B,h+lt,h+St,it,Lt,Rt),Z=(L,B)=>G<0&&i.dr.find(lt=>B>lt[0]-.02&&L<lt[1]+.02),R=(L,B)=>{if(i.strip||I(x,s+.006,L-.04,B+.04,X-.05,y+.05,d),I(e.gls,s+.012,L,B,X,y,Nt(f,.85+g()*.4)),I(e.glow,s+.024,L,B,X,y,Nt([1,.82,.52],.45+g()*.45)),!b&&g()<.8){let lt=Vt(L,B,.35+g()*.3),St=Nt(z(Sn(Ii,g)),.62),it=Nt(z(Sn(Jn,g)),.5),Lt=X+(y-X)*.42;I(x,s+.016,lt-.2,lt+.2,X,Lt-.02,it),I(x,s+.016,lt-.1,lt+.1,Lt,Lt+.25,St),I(x,s+.018,lt-.11,lt+.11,Lt+.17,Lt+.27,Nt(d,1.3))}if(C){let lt=Nt(z(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);I(x,s+.02,L,L+(B-L)*.16,X,y,lt),I(x,s+.02,B-(B-L)*.16,B,X,y,lt)}if(i.bars){I(x,s+.02,(L+B)/2-.02,(L+B)/2+.02,X,y,z("#b9c0c8"));for(let lt of[.22,.4])I(x,s+.02,L,B,X+(y-X)*lt,X+(y-X)*lt+.025,z("#b9c0c8"))}};if(i.strip)for(let[L,B]of G>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((lt,St)=>[lt[1],i.dr[St+1]?i.dr[St+1][0]:i.w[1]])))B-L>.05&&I(x,s+.006,L,B,X-.07,y+.07,d);for(let L=0;L<i.n;L++){let B=i.w[0]+L*D+.05,lt=i.w[0]+(L+1)*D-.05,St=Z(B,lt);St?St[0]-B>.35?R(B,St[0]-.06):lt-St[1]>.35&&R(St[1]+.06,lt):R(B,lt)}let O=i.nose[0]*.8,A=(G<0?i.dr[0][0]:i.w[0])-.08;A-O>.4&&X===m&&(I(x,s+.01,O,A,X-.05,y+.05,d),I(e.gls,s+.016,O+.05,A-.05,X,y,f))}let et=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[G,X]of i.dr){let y=h+G,I=h+X,Z=(L,B,lt,St,it,Lt,Rt)=>_c(L,-1,B,lt,St,it,Lt,Rt),R=X-G,O=Math.max(1,Math.round((i.fl-o)/.28));Z(x,s+.026,y-.05,I+.05,o-.02,et+.05,z("#31363d")),Z(x,s+.029,y,I,o,et,z("#0b0d10"));for(let L=0;L<O;L++)Z(x,s+.031,y,I,o+L*(i.fl-o)/O+.2,o+L*(i.fl-o)/O+.25,z("#9aa1a9"));Z(e.glow,s+.033,y,I,o,et,[.5,.42,.28]);let A=(L,B)=>{let lt=new Le,St=l==="ord"||i.van?i.st?M:u:d,it=i.van||i.bars?m:.75,Lt=(Rt,Ot,Ht,at,Ut,q,V)=>lt.box(ot,Ht,at,Rt,Ot,B>0?Ut:-q,B>0?q:-Ut,V);return Lt(o+.02,et,-.025,.025,0,L,St),Lt(it+.05,et-.1,-.035,-.025,.09,L-.09,f),Lt(o+.14,Math.max(o+.3,it-.12),-.035,-.025,.09,L-.09,i.van||i.bars?Nt(St,.85):f),Lt(it-.02,it+.4,-.07,-.035,L-.12,L-.09,z("#f2c230")),lt};R>1.05?e.doors.push([y,A(R/2-.01,1),1],[I,A(R/2-.01,-1),-1]):e.doors.push([y,A(R,1),1])}e.gate=i.dr.map(([G,X])=>h+(G+X)/2);let $=(G,X,y,I,Z)=>x.box(ot,-G,G,r-.02,r+X,h+y,h+I,Z),Y=z("#8b929b");if(i.carrier||i.rack){let G=n*(i.carrier?.42:i.van?.4:.24),X=n-.35,y=s-.14,I=i.carrier?.32:.26,Z=i.carrier?Y:d;for(let A of[.1,I]){for(let L of[1,-1])x.box(ot,L*y-.02,L*y+.02,r+A-.04,r+A,h+G,h+X,Z);for(let L of[G,X])x.box(ot,-y,y,r+A-.04,r+A,h+L-.02,h+L+.02,Z)}for(let A=G;A<=X+.01;A+=(X-G)/6){for(let L of[1,-1])x.box(ot,L*y-.02,L*y+.02,r-.08,r+I,h+A-.02,h+A+.02,Z);x.box(ot,-y,y,r+.06,r+.1,h+A-.03,h+A+.03,Z)}let R=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let A=G+.2;A<X-.7;){let L=.5+g()*.5;if(g()<(i.carrier?.45:.8)){let B=-y+.12+g()*.5;x.box(ot,B,Math.min(y-.08,B+.6+g()*.6),r+.1,r+.32+g()*.34,h+A,Math.min(h+X-.05,h+A+L),z(Sn(R,g)))}A+=L+.08}let O=n/2+.05;for(let A of[.35,.75])x.box(ot,A-.02,A+.02,o+.6,r+.1,O-.02,O+.03,Z);for(let A=o+.75;A<r;A+=.32)x.box(ot,.35,.75,A,A+.035,O-.01,O+.03,Z)}if(i.tanks){for(let G of[-.75,-.25,.25,.75])x.box(ot,G-.2,G+.2,r,r+.32,-2.4,2,Nt(z("#d3d8dd"),G>0?1:.95));x.box(ot,-1,1,r-.02,r+.12,-2.6,2.2,Y)}if(i.pod){let G=z(i.pod);$(s-.2,.34,n*.18,n*.46,G),$(s-.2,.34,n*.5,n*.76,G);for(let X of[1,-1])for(let y of[.2,.52])for(let I=0;I<4;I++)_c(x,X,s-.19,h+n*y+I*.7,h+n*y+I*.7+.5,r+.08,r+.26,d)}else t.ac&&!i.van&&($(s-.35,.24,n*.4,n*.66,Nt(T,.94)),$(s-.5,.1,n*.12,n*.2,Nt(T,.9)));if(i.bull){for(let G of[-.5,0,.5])x.box(ot,G-.03,G+.03,o-.1,o+.75,h-.2,h-.14,d);for(let G of[.1,.45,.75])x.box(ot,-s+.2,s-.2,o+G-.03,o+G+.03,h-.2,h-.14,d)}i.batt&&x.box(ot,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,z("#39424d")),Uh(e,i,n/2,o+.25);{let G=n/2+.012,X=s-.42;x.quad([-X,m+.05,G],[X,m+.05,G],[X,a[1],G],[-X,a[1],G],d),e.gls.quad([-X+.06,m+.1,G+.006],[X-.06,m+.1,G+.006],[X-.06,a[1]-.05,G+.006],[-X+.06,a[1]-.05,G+.006],f),e.tx.add([-.3,o+.7,G+.01],[.3,o+.7,G+.01],[.3,o+.88,G+.01],[-.3,o+.88,G+.01],dr(0))}if(!i.van){let G=r-.36,X=r-.1,y=e.front,I=Math.min(.95,s-.35),Z=y(G)-.04,R=(O,A,L,B,lt,St)=>O.quad([A,L,lt],[-A,L,lt],[-A,B,lt],[A,B,lt],St);x.box(ot,-I-.06,I+.06,G-.03,X+.03,Z+.004,Z+.5,d),e.led=[[I,G,Z],[-I,G,Z],[-I,X,Z],[I,X,Z]]}return e.wh=i.ax.map((G,X)=>({z:h+G,x:s-.15,dual:i.dual[X]})),[{o:e,L:n,off:0,h:n*.28}]}function V_(i,t,e){let{L:n,W:s,H:r,y0:o,cab:a}=i,l=t.kind,c=t.cl,h=!!i.tr,d=h?6.1:n,f=z("#1b1e23"),u=z("#3a3f47"),g=z("#b9c0c8"),x=z(c[2]||"#f28c28"),m=-d/2,p=Nh(),M=Nh(),N=m+a/2;f0(i,M,a,()=>x,Nt(x,1.05),()=>Nt(x,.85),!1),d0(M,i,a,l==="truck"?z("#c0392b"):null);for(let Y of["body","det","gls","glow","lamp","tail","amb"]){let G=M[Y],X=p[Y];for(let y=0;y<G.p.length;y+=3)X.p.push(G.p[y],G.p[y+1],G.p[y+2]+N);for(let y of G.n)X.n.push(y);for(let y of G.c)X.c.push(y)}let T=p.det;for(let Y of[1,-1]){let G=(X,y,I,Z,R,O,A)=>_c(X,Y,y,I,Z,R,O,A);G(T,s+.008,m+.42,m+a-.4,i.wy[0]-.05,i.wy[1]+.05,f),G(p.gls,s+.014,m+.48,m+a-.46,i.wy[0],i.wy[1],z("#2b3b4a"));for(let X of[m+.4,m+a-.4])G(T,s+.008,X,X+.03,o+.1,i.wy[1],Nt(x,.6));T.box(ot,...Y>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,g),G(T,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?z("#f2c230"):Nt(x,.75))}for(let Y of[-.45,.45])T.box(ot,Y-.07,Y+.07,.72,.95,m+.6,d/2-.1,u);if(T.box(ot,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,g),T.box(ot,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),p.wh=i.ax.map((Y,G)=>({z:m+Y,x:s-.14,dual:i.dual[G]})),l==="truck"){let Y=m+a+.12,G=n/2,X=1.02,y=2.75,I=7,Z=(G-Y)/I,R=z(c[0]),O=z("#f2c230"),A=z("#c0392b");T.box(ot,-s,s,X-.14,X,Y,G,z("#2a7a3a")),p.body.box(ot,-s+.03,s-.03,X,y,Y,G,R);for(let B of[1,-1]){let lt=(St,it)=>B>0?[s-.03+St,s-.03+it]:[-s+.03-it,-s+.03-St];for(let St=0;St<=I;St++){let it=Y+St*Z;T.box(ot,...lt(0,.05),X,y+.04,Math.max(Y,it-.05),Math.min(G,it+.05),O)}for(let St of[X+.02,X+.58,X+1.14,y-.06])T.box(ot,...lt(0,.045),St,St+.08,Y,G,St>y-.1?A:O);for(let St=0;St<I;St++)for(let it=0;it<3;it++){let Lt=Y+(St+.5)*Z,Rt=X+.36+it*.56,Ot=.16,Ht=B*(s-.012);zi(T,[Ht,Rt-Ot,Lt],[Ht,Rt,Lt+Ot],[Ht,Rt+Ot,Lt],[Ht,Rt,Lt-Ot],(St+it)%2?O:A,[0,Rt,Lt])}}let L=z(t.load||"#66793a");for(let B=0;B<6;B++){let St=Vt(Y+.06,G-.1,B/6),it=Vt(Y+.06,G-.1,(B+1)/6),Lt=Rt=>.62*Math.sqrt(Ye(Math.min(Rt,1-Rt)*4.8+.15));for(let Rt=0;Rt<9;Rt++){let Ot=V=>{let st=Math.PI*V/9;return[-Math.cos(st)*(s-.02),Math.pow(Math.sin(st),.6)]},Ht=Ot(Rt),at=Ot(Rt+1),Ut=Lt(B/6),q=Lt((B+1)/6);zi(p.body,[Ht[0],y+Ht[1]*Ut,St],[at[0],y+at[1]*Ut,St],[at[0],y+at[1]*q,it],[Ht[0],y+Ht[1]*q,it],Nt(L,.9+.16*((B+Rt)%2)),[0,1.5,(St+it)/2])}}for(let B of[Y+.06,G-.1])p.body.box(ot,-s+.1,s-.1,y-.1,y+.22,B-.02,B+.02,Nt(L,.85));return T.box(ot,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,A),p.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],dr(1)),T.box(ot,-s+.02,s-.02,X+.05,y,G-.02,G+.03,O),T.box(ot,-s+.12,s-.12,X+.62,y-.1,G+.03,G+.04,R),p.tx.add([-s+.15,X+.14,G+.045],[s-.15,X+.14,G+.045],[s-.15,X+.56,G+.045],[-s+.15,X+.56,G+.045],dr(0)),p.tx.add([-.7,X+1.02,G+.045],[.7,X+1.02,G+.045],[.7,X+1.42,G+.045],[-.7,X+1.42,G+.045],dr(2)),Uh(p,{...i,y0:.72},G,.56,1.1),[{o:p,L:d,off:0,h:2.6}]}T.box(ot,-.5,.5,.95,1.12,m+3.9,m+5.1,f),T.box(ot,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,Nt(x,1.02)),Uh(p,{...i,y0:.72},d/2,.6,1.1);let k=Nh(),D=k.det,b=i.tr,C=-b/2,et=b/2;for(let Y of[-.5,.5])D.box(ot,Y-.09,Y+.09,.98,1.24,C+.2,et-.05,u);let $=i.tx.map(Y=>C+Y);for(let Y of[1,-1]){let G=(X,y)=>Y>0?[X,y]:[-y,-X];for(let X of[.62,.85])D.box(ot,...G(s-.085,s-.035),X,X+.08,C+3.4,$[0]-.75,g);D.box(ot,...G(.64,.76),.2,1,C+2.6,C+2.75,u);for(let X of $)D.box(ot,...G(s-.42,s),1.1,1.14,X-.6,X+.6,f)}if(l==="cont"){let Y=z(c[0]),G=1.28,X=3.98,y=1.22,I=(R,O,A)=>R>0?[y+O,y+A]:[-y-A,-y-O];k.body.box(ot,-y,y,G,X,C,et,Y,Nt(Y,1.12));let Z=e?46:24;for(let R of[1,-1]){for(let L=0;L<Z;L++){let B=C+.25+(L+.5)*(b-.5)/Z;_c(D,R,y+.02,B-.06,B+.06,G+.14,X-.14,Nt(Y,.82))}for(let L of[C,et-.16])D.box(ot,...I(R,0,.03),G,X,L,L+.16,Nt(Y,.7));for(let L of[G,X-.13])D.box(ot,...I(R,0,.03),L,L+.13,C,et,Nt(Y,.7));let O=R>0?[1.9,-4.6]:[-4.6,1.9],A=R>0?[-1,-4.2]:[-4.2,-1];k.tx.add([R*(y+.034),2.75,O[0]],[R*(y+.034),2.75,O[1]],[R*(y+.034),3.6,O[1]],[R*(y+.034),3.6,O[0]],dr(1)),k.tx.add([R*(y+.034),2.15,A[0]],[R*(y+.034),2.15,A[1]],[R*(y+.034),2.5,A[1]],[R*(y+.034),2.5,A[0]],dr(2))}for(let R of[-.8,-.25,.25,.8])D.box(ot,R-.02,R+.02,G+.1,X-.1,et+.01,et+.05,g);D.box(ot,-.01,.01,G,X,et,et+.015,f)}else{let Y=e?24:14,G=t.lpg?1.15:.98,X=t.lpg?1.15:1.22,y=1.32+G,I=z(c[0]),Z=z(c[1]),R=[[C,.02],[C+.06,.62],[C+.22,.88],[C+.5,1],[et-.5,1],[et-.22,.88],[et-.06,.62],[et,.02]];for(let O=0;O<R.length-1;O++)for(let A=0;A<Y;A++){let L=(it,Lt)=>{let Rt=it/Y*6.2832;return[Math.sin(Rt)*X*R[Lt][1],y+Math.cos(Rt)*G*R[Lt][1],R[Lt][0]]},B=it=>{let Lt=it/Y*6.2832,Rt=O<3?-.6:O>3?.6:0,Ot=1-Math.abs(Rt)*.4;return[Math.sin(Lt)*Ot,Math.cos(Lt)*Ot,Rt]},lt=Math.cos((A+.5)/Y*6.2832),St=lt<.02&&lt>-.4?Z:I;k.body.squad(L(A,O),L(A,O+1),L(A+1,O+1),L(A+1,O),B(A),B(A),B(A+1),B(A+1),St)}for(let O of[1,-1]){let A=O*(X+.02),L=O>0?[2.6,-2.6]:[-2.6,2.6],B=O>0?[et-.9,et-1.9]:[et-1.9,et-.9];k.tx.add([A*.99,y+.1,L[0]],[A*.99,y+.1,L[1]],[A*.93,y+.5,L[1]],[A*.93,y+.5,L[0]],dr(1)),k.tx.add([A,y-.38,B[0]],[A,y-.38,B[1]],[A,y+.02,B[1]],[A,y+.02,B[0]],dr(2))}for(let O=0;O<5;O++){let A=C+1+O*(b-2)/4;D.box(ot,-.8,.8,1.2,1.5,A-.08,A+.08,u)}if(!t.lpg){D.box(ot,-.3,.3,y+G-.02,y+G+.05,C+.6,et-.6,g);for(let O=0;O<4;O++)Bn(D,0,C+1.6+O*(b-3.2)/3,y+G,y+G+.16,.24,12,g,g)}for(let O of[-.22,.22])D.box(ot,O-.02,O+.02,1.2,y+G,et+.02,et+.06,g);for(let O=1.35;O<y+G;O+=.3)D.box(ot,-.22,.22,O,O+.03,et+.02,et+.06,g)}return Uh(k,{...i,y0:.72},et,.6,1.15),k.tx.add([-.3,.9,et+.065],[.3,.9,et+.065],[.3,1.08,et+.065],[-.3,1.08,et+.065],dr(0)),k.wh=$.map(Y=>({z:Y,x:s-.14,dual:1})),[{o:p,L:d,off:n/2-d/2,h:1.6},{o:k,L:b,off:-n/2+b/2,h:3.4}]}function gc(i,t,e,n){let s=z("#15181c"),r=z("#27313d"),o=(f,u,g)=>{for(let x of f)for(let m of[g,-g])i.box(t,x-u,x+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=z(Sn(a,e)),c=(f,u,g)=>{for(let x of[u,-u])i.box(t,f-.02,f+.02,g,g+.14,x-.1,x+.1,z("#d8322b"))};if(n==="auto"){let f=z("#e9c21d"),u=z("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,u),i.box(t,-1.2,.75,1,1.72,-.6,.6,f),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])i.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,z(Sn(Jn,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,z(Sn(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,z("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,z(Sn(Jn,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,z("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let f=n==="jeep",u=f?.25:0,g=f?2.15:1.95;i.box(t,-g,g,.3+u*.3,.9+u,-.82,.82,l);let x=[[-g+.15,.9+u],[g-.95,.9+u],[g-1.55,1.45+u*1.4],[-g+(f?.2:.7),1.45+u*1.4]],m=(M,N)=>Pn(t,x[M][0],x[M][1],N*(M<2?.76:.66)),p=Pn(t,0,1.1,0);return zi(i,m(0,1),m(1,1),m(2,1),m(3,1),r,p),zi(i,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,p),zi(i,m(1,-1),m(1,1),m(2,1),m(2,-1),r,p),zi(i,m(0,-1),m(0,1),m(3,1),m(3,-1),r,p),zi(i,m(3,-1),m(3,1),m(2,1),m(2,-1),l,p),o([-g+.7,g-.75],f?.36:.31,.76),c(-g-.01,.62,.62+u),[g+.01,.6,.62+u]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let f=Sn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,z(f[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,z(f[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)i.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,z(f[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=z(Sn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),d=z(Sn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,g=(f+1)/8*6.2832,x=(m,p)=>Pn(t,p,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);zi(i,x(u,-4),x(g,-4),x(g,1.4),x(u,1.4),Nt(z("#d9dde2"),.9+.1*(f%2)),Pn(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,z("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,Nt(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,d),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var Fh=55,a0=i=>i<0||Ke(i,44)<.15?null:{s:(i+.15+Ke(i,41)*.6)*Fh,l:Ke(i,42)<.6},sa=(i,t="#0b6b3a",e=512,n=192)=>As(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>zr(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),H_=(i,t,e)=>As(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",zr(n,i,48,66,86,20),zr(n,String(t),48,102,80,36)}),W_=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
.r3-c{flex:none;display:grid;grid-template-columns:repeat(8,66px);gap:2px}.r3 .r3-c button{min-height:44px;padding:0;border-radius:12px;background:transparent;font-weight:600;font-size:13px;color:rgba(255,255,255,.88)}.r3 .r3-c button:hover{background:rgba(255,255,255,.1)}.r3 .r3-c button[aria-pressed=true]{background:#fff;color:#10172e}
.r3-x{right:calc(14px + env(safe-area-inset-right));top:calc(74px + env(safe-area-inset-top));width:290px;max-width:calc(100% - 28px);box-sizing:border-box;border-radius:16px;padding:12px 14px;font-size:13px;font-variant-numeric:tabular-nums}.r3-x[hidden]{display:none}.r3-x p{margin:0 0 8px;line-height:1.4;color:#ffd88a;font-weight:600}.r3-x p:empty{display:none}
.r3-k{display:flex;align-items:center;gap:10px;margin-bottom:8px;color:rgba(255,255,255,.88)}.r3-k span{flex:1}.r3-k div{text-align:right}.r3-k small{display:block;font-size:12px;color:rgba(255,255,255,.8)}.r3-k b{font-size:16px}
.r3 .r3-m{flex:none;width:58px;height:32px;stroke-width:9;stroke:rgba(255,255,255,.22)}.r3 .r3-m [data-g]{stroke:#ffd88a}.r3 .r3-m line{stroke:#fff;stroke-width:4;transform-origin:60px 60px}.r3 .r3-m circle{fill:#fff;stroke:none}
.r3-e{display:flex;justify-content:space-between;gap:12px;margin-top:2px;color:rgba(255,255,255,.88)}.r3-e span:empty{display:none}
.r3 .r3-x button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;margin-top:10px;padding:0 12px;border-radius:12px;background:rgba(255,255,255,.1);font-weight:600;font-size:13px}.r3 .r3-x button:hover{background:rgba(255,255,255,.18)}.r3-x button svg{width:16px;height:16px}
.r3-p{transition:opacity .2s,visibility .2s}.r3.z .r3-p{opacity:0;visibility:hidden}
.r3-h{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 14px;border-radius:12px;background:rgba(9,14,32,.68);font-size:13px;font-weight:600;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s}.r3-h.y{opacity:1}
.r3-l{position:absolute;inset:0;display:grid;place-items:center;background:#0b1026;transition:opacity .45s;font-weight:600}.r3-l.x{opacity:0;pointer-events:none}
@media (max-width:1020px){.r3-c{grid-template-columns:repeat(4,66px)}}
@media (max-width:700px){.r3-b{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;padding:11px 6px 6px}.r3-v{min-width:84px;padding-left:8px}.r3-v b{font-size:26px}.r3-c{grid-column:1/-1;grid-template-columns:repeat(4,1fr)}.r3-n{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:baseline;gap:10px;padding-right:8px}.r3-n small{flex:none}.r3-t{max-width:calc(100% - 184px);box-sizing:border-box}.r3-d span{display:none}.r3 .r3-d button{padding:0;width:44px;justify-content:center}}
@media (max-height:480px){.r3-x{top:calc(70px + env(safe-area-inset-top));padding:8px 12px}.r3-x .r3-k{display:none}.r3 .r3-x button{margin-top:6px}}
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,c0=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],X_={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},q_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',Y_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Z_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',J_=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Eb(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${W_}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${J_(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${c0.map(([v,_,E])=>`<button type="button" data-c="${v}" aria-pressed="${!v}" title="${E}">${_}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=v=>n.querySelector(v),r=s("canvas"),o;try{o=new wh({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(v){throw n.remove(),v}let a=i.hsr||null,l=i.road||null,c=i.metro||a?10.4:0,h=l?45:i.metro?62:130,d=l?-.3:-.9-c,f=l?U_:a_,u=i.unit?y_(i.unit):null;u&&(u.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,x=e.saver?720:1200,m=e.saver?360:600;l&&(l.K=ia[l.kind]||ia.ord,l.truck=!!l.K.truck,l.city=/city/.test(l.kind)),l_(a&&a.nose,a&&!a.semi,a&&a.dd),o.outputColorSpace=Mi,o.shadowMap.enabled=!e.saver,o.shadowMap.type=no;let p=new ka,M=new Ei(50,1,.3,4200);p.fog=new Ba("#bcd3e6",220,e.saver?680:1080);let N=new Ja("#dcebff","#8b8468",1.5),T=new tc("#fff2dc",2.6),k=new Ka("#fff3d6",0,220,.27,1,1);if(p.add(N,T,T.target,k,k.target),!e.saver){let v=e.phone?1024:2048;T.castShadow=!0,T.shadow.mapSize.set(v,v),T.shadow.bias=-6e-4,T.shadow.normalBias=.06,T.shadow.camera.near=10,T.shadow.camera.far=700}let D={top:{value:new qe},hor:{value:new qe},sunC:{value:new qe},sd:{value:new zt(0,1,0)},md:{value:new zt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},b=new fn(new Ya(3800,32,20),new Ji({uniforms:D,side:bi,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));b.renderOrder=-10,b.frustumCulled=!1,p.add(b);let C=(()=>{let v=Oh(11),_=[];for(let S=0;S<900;S++){let yt=v()*6.2832,mt=.06+v()*.94,kt=Math.sqrt(1-mt*mt);_.push(Math.cos(yt)*kt*3600,mt*3600,Math.sin(yt)*kt*3600)}let E=new Hn;E.setAttribute("position",new an(_,3));let P=new Ho(E,new eo({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return P.renderOrder=-9,P.frustumCulled=!1,P})();p.add(C);let et=(()=>{let v=new Hn,_=180,E=[],P=[];for(let yt=0;yt<=_;yt++){let mt=yt/_*6.2832;if(E.push(Math.sin(mt)*1500,-1,Math.cos(mt)*1500,Math.sin(mt)*1500,.2+ea(Math.cos(mt)*5+20,Math.sin(mt)*5+20),Math.cos(mt)*1500),yt<_){let kt=yt*2;P.push(kt,kt+1,kt+2,kt+1,kt+3,kt+2)}}v.setAttribute("position",new an(E,3)),v.setIndex(P);let S=new fn(v,new jn({color:"#88aaaa",fog:!1,side:Oi,depthWrite:!1}));return S.frustumCulled=!1,S.renderOrder=-8,S})(),$=(()=>{let v=et.geometry.attributes.position.array,_=[],E=[],P=180;for(let mt=0;mt<=P;mt++){let kt=v[mt*6],H=v[mt*6+2],ut=v[mt*6+4],bt=.6+.07*pr(mt*1.3,5);if(_.push(kt*.999,Math.min(ut,bt),H*.999,kt*.999,Math.max(ut,bt*0+Math.min(ut,bt)),H*.999),mt<P){let ie=mt*2;E.push(ie,ie+1,ie+2,ie+1,ie+3,ie+2)}}let S=new Hn;S.setAttribute("position",new an(_,3)),S.setIndex(E);let yt=new fn(S,new jn({color:"#ffffff",fog:!1,side:Oi,depthWrite:!1}));return yt.frustumCulled=!1,yt.renderOrder=-7,yt.visible=!1,yt})();p.add(et,$);let Y=C_(),G=N_(),X=new $i({vertexColors:!0}),y=new jn({vertexColors:!0}),I=new $i({map:Y}),Z=new Go({color:"#3a4048"}),R=new ar({vertexColors:!0,roughness:.42,metalness:.08}),O=new jn({vertexColors:!0,transparent:!0,blending:Nr,depthWrite:!1,fog:!1}),A=new ar({vertexColors:!0,roughness:.07,metalness:.35}),L=new jn({color:"#ffffff"}),B=new jn({color:"#4a1a1c"}),lt=new eo({map:G,color:"#ffe3a8",size:5,transparent:!0,blending:Nr,depthWrite:!1}),St=new jn({color:"#ffca7a",transparent:!0,opacity:0,blending:Nr,depthWrite:!1}),it=new jn({color:"#ffffff"}),Lt=new jn({vertexColors:!0,side:Oi}),Rt=new jn({color:"#ff3333"}),Ot=new jn({color:"#ff3333"}),Ht=new jn({color:"#b0641c"}),at=[];if(Y.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let v=P_();R.envMap=A.envMap=v,R.roughness=.34}let Ut=[[-1e9,"nh2"]],q=null,V="",st="",rt=1e3,Ct=[],Tt=[],wt=[],It=[],pt=[],Ft=[],re=0;function Et(){st=t.key,Dn=-1,Xe={i:-1,ti:-1e3,T:0},rt=1e3*Math.min(1,(a?320:l?95:150)/(t.tot/Math.max(.01,t.Lh||1))),Ct=t.st.map(E=>({s:E[2]*rt,en:E[0],mr:E[1],tag:E[3]})),l&&(Ut=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(E=>[E[0]*rt,lo[E[1]]?E[1]:"nh2"]),Ut[0][0]=-1e9,Me=NaN),Tt=t.rg.map(E=>[E[0]*rt,Ki[r_[E[1]]||E[1]]||Ki.plains]);let v=E=>Ct.reduce((P,S)=>Math.abs(S.s-E)<Math.abs(P-E)?S.s:P,-1e9),_=E=>{let P=v((E[0]+E[1])/2);return P<E[0]+(E[1]-E[0])/2?E[0]=Math.max(E[0],P+h+(l?75:190)):E[1]=Math.min(E[1],P-h-(l?75:190)),E};if(l){let E=(t.rx||[]).map(P=>{let S=/tunnel|uwt/.test(P[2]),yt=(P[0]+P[1])/2*rt,mt=Ye((P[1]-P[0])*rt,S?170:P[2]==="bridge"?60:130,S||P[2]==="elev"?9e3:700);return[S,P,_([yt-mt/2,yt+mt/2])]}).filter(P=>P[2][1]-P[2][0]>50);It=E.filter(P=>P[0]).map(([,P,S])=>[S[0],S[1],(P[3]||"").split(" \xB7 ")[0],P[1]-P[0]]),wt=E.filter(P=>!P[0]).map(([,P,S])=>{let yt=P[2]==="bridge"||/river|creek|sea|setu|lake/i.test(P[3]||"");return[S[0],S[1],yt?11:8,yt?"c":"f",P[3]||"",yt?50:110]}).sort((P,S)=>P[0]-S[0]),wt=wt.filter((P,S)=>!It.some(yt=>yt[1]>P[0]-P[5]-40&&yt[0]<P[1]+P[5]+40)&&!(S&&wt[S-1][1]+wt[S-1][5]+P[5]+10>P[0])),pt=[]}else It=(t.tn||[]).map(E=>{let P=(E[0]+E[1])/2*rt,S=Math.max(170,(E[1]-E[0])*rt);return _([P-S/2,P+S/2,E[2],E[1]-E[0]])}).filter(E=>E[1]-E[0]>120),wt=(t.br||[]).filter(E=>!c||E[2]).map(E=>{let P=E[3]||"",S=P&&P!=="Chenab Bridge",yt=E[2]?P?S?"v":"a":"r":"m",mt=yt==="m"?Ye(E[1]*2e3,24,60):S?E[1]*2e3:Ye(E[1]*1e3,160,900);return _([E[0]*rt-mt/2,E[0]*rt+mt/2,{m:5,r:15,v:P==="Panval viaduct"?60:38,a:130}[yt],yt,P,yt==="m"?14:yt==="r"?70:yt==="v"?90:220])}).filter(E=>E[1]-E[0]>20&&!It.some(P=>P[1]>E[0]-E[5]-30&&P[0]<E[1]+E[5]+30)).sort((E,P)=>E[0]-P[0]),pt=(t.gt||[]).map(E=>E*rt).filter(E=>Math.abs(v(E)-E)>h+120&&!It.some(P=>E>P[0]-90&&E<P[1]+90)&&!wt.some(P=>E>P[0]-P[5]-30&&E<P[1]+P[5]+30));t.rg.forEach((E,P)=>{let S=E[0]*rt,yt=(P+1<t.rg.length?t.rg[P+1][0]:t.tot)*rt;if(!(yt-S<500)){if(E[1]==="subsea"){let mt=_([S+150,yt-150,"Undersea tunnel",(yt-S)/rt]);mt[1]-mt[0]>200&&It.push(mt)}else if(E[1]==="ocean"){let mt=_([S+120,yt-120,15,"o","Sea bridge",90]);mt[1]-mt[0]>200&&(wt=wt.filter(kt=>kt[1]<mt[0]-160||kt[0]>mt[1]+160),wt.push(mt),pt=pt.filter(kt=>kt<mt[0]-150||kt>mt[1]+150))}}}),It=It.filter(E=>!wt.some(P=>P[3]==="o"&&E[1]>P[0]-140&&E[0]<P[1]+140)),Ft=[],pe=null,t.st.forEach((E,P)=>{E[0]==="Agra"&&Ft.push([E[2]*rt+700,-330,"taj"],[E[2]*rt-900,-330,"taj"])}),re=Ke(t.st.length,Math.round(t.tot*10))*1e6|0;{let E=t.st[t.st.length-1];L.map&&L.map.dispose(),L.map=L_(E[0],E[1]),L.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(E=>`<u style="left:${(E[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),V=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=V}let Dt=v=>{let _=0;for(;_<Tt.length-1&&Tt[_+1][0]<=v;)_++;let E=Tt[_][1],P=Tt[_+1],S=Tt[_-1],yt=280;return P&&P[0]-v<yt?[E,P[1],.5*(1-(P[0]-v)/yt)]:S&&v-Tt[_][0]<yt?[E,S[1],.5*(1-(v-Tt[_][0])/yt)]:[E,E,0]},W=(v,_)=>Vt(v[0][_],v[1][_],v[2]),pe=null,Ee=[],me=[],ae=[],He=v=>{let _=Math.floor(v/100);if(_!==pe){pe=_;let E=_*100-240,P=E+580;Ee=It.filter(S=>S[1]>E&&S[0]<P),me=wt.filter(S=>S[1]+S[5]>E&&S[0]-S[5]<P),ae=pt.filter(S=>S>E&&S<P)}},ge=v=>{He(v);let _=0;for(let E of me)_=Math.max(_,yn(E[0]-E[5],E[0]+E[5]*.12,v)*(1-yn(E[1]-E[5]*.12,E[1]+E[5],v)));return _},Ce=(v,_=0)=>{for(let E of It)if(v>E[0]-_&&v<E[1]+_)return E;return null},J=(v,_)=>{let E=1-Math.abs(2*pr(v,_)-1),P=1-Math.abs(2*pr(v*2.1+9,_*2.1+4)-1);return Math.pow(E*.68+P*.32,1.6)};function w(v,_,E){E=E||Dt(v),He(v);let P=Math.abs(_),S=W(E,"r"),yt=W(E,"l"),mt=W(E,"sea"),kt=W(E,"mt"),H=W(E,"tc"),ut=W(E,"lag"),bt=d,ie=0,Yt=null;l&&(Yt=qt(v),ie=1-yn(60,130,Qt(v)[0]));let te=l?Yt.XR+2+6*ie:13,ee=l?Vt(14,40,ie)-Math.min(0,Yt.XL+6):31;if(_>te?bt+=yn(te,(S>40?190:130)+te-13,_)*S*(.25+1.1*ea(v/210,_/170+3)):_<-ee&&(bt+=yn(ee,yt<0?170:150,P)*yt*(.25+1.1*ea(v/230+40,_/180))),P>330&&(bt+=yn(330,820,P)*W(E,"far")*ea(v/420+9,_/400)*(_>0?1-mt:1)),kt&&P>95&&(bt+=yn(95,560,P)*kt*J(v/560+(_<0?31:0),_/430+(_<0?17:0))*(_>0?1-mt:1)),H&&bt>12){let le=bt/42,ue=Math.floor(le);bt=Vt(bt,(ue+yn(.45,.95,le-ue))*42,H)}if(mt&&_>32){let le=l?_-Math.max(0,Yt.XR-22):_;bt=Vt(bt,-6-c,yn(34,60+14*pr(v/70,5),le)*mt)}if(ut&&_<-36&&(bt=Vt(bt,-4.5-c,yn(38,52+10*pr(v/60,8),P)*(1-yn(150,175+30*pr(v/90,3),P))*ut)),!(mt>.3&&_>30))for(let le of ae){let ue=(1-yn(7,34,Math.abs(v-le)))*(1-yn(70,170,P));ue&&(bt=Vt(bt,-.9-c,ue))}if(me.length){let le=ge(v);if(le){let ue=15,Ae=0;for(let Be of me)v>Be[0]-Be[5]&&v<Be[1]+Be[5]&&(ue=Be[2],Ae=Be[3]==="o");bt=Vt(bt,-ue+(P>300&&!Ae?6:0)+(ue>20?P*.12*(.4+ea(v/90,_/90)):0),le)}}for(let le of Ee){let ue=Math.max(le[0]-v,v-le[1]);if(ue>130)continue;let Ae=1-.55*yn(60,330,P),Be=ue<=0?17+Math.min(70,-ue*.3)*(.45+ea(v/90,_/90)):17,ln=ue<=0?1:1-yn(0,130,ue),mn=Vt(bt,Math.max(bt,Be*Ae),ln);if(l){let kn=Yt.XL-2.5,zn=Yt.XR+2.5;bt=ue<=0?mn:_<kn?Vt(bt,mn,Ye((kn-_)/7)):_>zn?Vt(bt,mn,Ye((_-zn)/7)):bt}else bt=ue<=0?mn:_<-6.4?Vt(bt,mn,Ye((-6.4-_)/7.6)):_>11.2?Vt(bt,mn,Ye((_-11.2)/6.8)):bt}return bt}let gt=new Map,he=null;function tt(v,_,E,P){let S=ra(_),yt=Math.hypot(1,S);return[co(_)-v.cx+E/yt,P,-(_-v.s0)+E*S/yt]}function Zt(v,_,E,P,S=0){let yt=tt(v,_,E,P),mt=Math.atan2(ra(_),1)+S;return{c:v,x:yt[0],y:yt[1],z:yt[2],rx:Math.cos(mt),rz:Math.sin(mt)}}function jt(v,_,E,P,S,yt,mt,kt=15){let H=Math.max(1,Math.ceil((P-E)/kt));for(let ut=0;ut<H;ut++){let bt=Vt(E,P,ut/H),ie=Vt(E,P,(ut+1)/H);v.quad(tt(_,ie,...S),tt(_,ie,...yt),tt(_,bt,...yt),tt(_,bt,...S),mt)}}let ne=z("#8d959e"),oe=v=>{let _=v.n*v.w-v.w/2,E=_+v.m;return[-v.w/2,_,E,E+v.n*v.w,v.l,v.w]},Me=NaN,ct=null;function qt(v){if(v===Me)return ct;let _=0;for(;_<Ut.length-1&&Ut[_+1][0]<=v;)_++;let E=lo[Ut[_][1]],P=Ut[_+1],S=Ut[_-1],yt=E,mt=0;P&&P[0]-v<40?(yt=lo[P[1]],mt=.5*(1-(P[0]-v)/40)):S&&v-Ut[_][0]<40&&(yt=lo[S[1]],mt=.5*(1-(v-Ut[_][0])/40));let kt=oe(E),H=mt?oe(yt):kt,ut=kt.map((bt,ie)=>Vt(bt,H[ie],mt));return Me=v,ct={L:ut[0],OR:ut[1],OL:ut[2],OE:ut[3],sh:ut[4],w:ut[5],A:E,ty:Ut[_][1],XL:ut[0]-ut[4],XR:ut[3]+ut[4],t:mt}}let Qt=v=>{let _=1e9,E=null;for(let P of Ct){let S=Math.abs(P.s-v);S<_&&(_=S,E=P)}return[_,E]},_e=v=>/toll/i.test(v.en)||!l.city&&/check ?naka/i.test(v.en)?"toll":l.truck?"truck":v.tag||/mall|dhaba|food/i.test(v.en)?"food":"bus";function ve(v,_,E,P,S,yt,mt,kt,H,ut,bt,ie,Yt){let te=!e.saver,ee=(U,Q,vt,_t,K,dt=_,ft=E,nt=P,Mt=15)=>{let xt=Math.max(1,Math.ceil((ft-dt)/Mt)),ce=(se,At)=>typeof se=="function"?se(At):se;for(let se=0;se<xt;se++){let At=Vt(dt,ft,se/xt),Wt=Vt(dt,ft,(se+1)/xt),Xt=qt(At),Pt=qt(Wt),$t=tt(v,Wt,ce(Q,Pt),ce(_t,Pt)),Te=tt(v,Wt,ce(U,Pt),ce(vt,Pt)),Re=tt(v,At,ce(U,Xt),ce(vt,Xt)),We=tt(v,At,ce(Q,Xt),ce(_t,Xt));nt.quad($t,Te,Re,We,typeof K=="function"?K(qt((At+Wt)/2),(At+Wt)/2):K)}},le=(U,Q,vt,_t,K,dt,ft)=>ee(U,Q,vt,vt,_t,K,dt,ft),ue=(U,Q,vt,_t,K,dt,ft,nt,Mt,xt=P)=>xt.box(Zt(v,U,Q,0),vt,_t,K,dt,ft,nt,Mt),Ae=(U,Q,vt,_t,K,dt,ft)=>{ie(U);let nt=ie(new $i({map:U,emissive:"#ffffff",emissiveMap:U,emissiveIntensity:0})),Mt=new fn(ie(new Zi(Q,vt)),nt),xt=Zt(v,_t,K,0);return at.push(nt),Mt.rotation.y=ft-Math.atan2(xt.rz,xt.rx),Mt.position.set(xt.x,dt,xt.z),v.g.add(Mt),Mt},Be=(U,Q,vt,_t=8)=>{let K=Zt(v,U,Q,0),dt=z("#8a929b");P.box(K,-.08,.08,0,_t,-.08,.08,dt),P.box(K,vt>0?0:-2.2,vt>0?2.2:0,_t-.1,_t+.02,-.05,.05,dt),S.box(K,vt>0?1.4:-2.3,vt>0?2.3:-1.4,_t-.2,_t-.1,-.16,.16,[1,.9,.68]),mt.push(...tt(v,U,Q+vt*1.85,_t-.3))},ln=(U,Q,vt=0)=>{for(let _t=Math.ceil((_-vt)/U)*U+vt;_t<E;_t+=U)Q(_t,qt(_t))},mn=(U,Q=0)=>Ce(U,Q),kn=U=>ge(U)>.02,zn=U=>kt.find(Q=>Math.abs(Q.s-U)<h+12),Gn=z("#e9e6dc"),li=z("#eeb82e"),Cn=z("#c4c0b8"),Is=z("#22252a"),Yn=z("#9aa2ab"),_o=z("#6f8f46");le(U=>U.XL,U=>U.L,-.025,U=>z(U.A.sh)),le(U=>U.OE,U=>U.XR,-.025,U=>z(U.A.sh));let qn=(U,Q)=>Nt(z(U.A.c),.95+Ke(Math.round(Q),3)*.1);le(U=>U.L,U=>U.OR,0,qn),le(U=>U.OL,U=>U.OE,0,qn),ee(U=>U.XL-1.5,U=>U.XL,-.4,-.025,U=>Nt(z(U.A.sh),.85)),ee(U=>U.XR,U=>U.XR+1.5,-.025,-.4,U=>Nt(z(U.A.sh),.85));for(let U=0;U<oi;U++){let Q=_+U*15,vt=Q+15,_t=qt(Q+7.5),K=_t.A,dt=.03;if(!K.ln)continue;let ft=(nt,Mt,xt)=>le(ce=>nt(ce)-Mt/2,ce=>nt(ce)+Mt/2,dt,xt,Q,vt);K.ln>1&&(ft(nt=>nt.L+.14,.12,Gn),ft(nt=>nt.OE-.14,.12,Gn)),K.m&&(ft(nt=>nt.OR-.14,.12,li),ft(nt=>nt.OL+.14,.12,li)),K.ln===3&&(ft(nt=>nt.OR-.1,.1,li),ft(nt=>nt.OR+.1,.1,li))}ln(9,(U,Q)=>{if(!Q.A.ln||Q.t>.3)return;let vt=_t=>P.up(tt(v,U,_t-.07,.03),tt(v,U,_t+.07,.03),tt(v,U+3,_t+.07,.03),tt(v,U+3,_t-.07,.03),Gn);!Q.A.m&&Q.A.ln!==3&&vt(Q.OR);for(let _t=1;_t<Q.A.n;_t++)vt(Q.L+_t*Q.w),vt(Q.OL+_t*Q.w)});for(let U=0;U<oi;U++){let Q=_+U*15,vt=Q+15,_t=qt(Q+7.5),K=_t.A;if(_t.OL-_t.OR<.7)continue;let dt=(Mt,xt,ce,se)=>le(Mt,xt,ce,se,Q,vt),ft=Mt=>Mt.OR,nt=Mt=>Mt.OL;if(K.rail){if(dt(ft,nt,.02,Nt(z(K.sh),.95)),K===lo.nh8){let Mt=xt=>(xt.OR+xt.OL)/2;ee(xt=>Mt(xt)-.3,xt=>Mt(xt)-.12,0,.9,Cn,Q,vt),ee(xt=>Mt(xt)+.12,xt=>Mt(xt)+.3,.9,0,Cn,Q,vt),dt(xt=>Mt(xt)-.12,xt=>Mt(xt)+.12,.9,Nt(Cn,1.05))}}else ee(ft,ft,0,.24,Cn,Q,vt),ee(nt,nt,.24,0,Cn,Q,vt),dt(ft,xt=>xt.OR+.25,.24,Cn),dt(xt=>xt.OL-.25,nt,.24,Cn),dt(xt=>xt.OR+.25,xt=>xt.OL-.25,.24,K.m>2?_o:Nt(Cn,.9))}kt.some(U=>_e(U)==="toll")||ln(5,(U,Q)=>{let vt=Q.OL-Q.OR,_t=(Q.OR+Q.OL)/2;if(!(vt<.7||mn(U,4)||kn(U)&&vt>2)){if(vt>2&&!Q.A.rail){if(H()<.9){let K=tt(v,U+H()*2,_t+(H()-.5)*.8,.75);Xs(P,...K,.8+H()*.4,.6+H()*.35,Nt(z(Sn(ut.lf,H)),.95+H()*.2),H),H()<.5&&Xs(P,K[0]+.3,K[1]+.45,K[2],.38,.25,z(Sn(["#d9487d","#e8e4da","#e07a3a"],H)),H)}}else if(vt<2){for(let K=0;K<4;K++){let dt=Zt(v,U+K*1.25,_t,.24);P.box(dt,-.03,.03,0,.95,-.03,.03,z("#2f7a4a"))}ee(K=>(K.OR+K.OL)/2-.02,K=>(K.OR+K.OL)/2-.02,1,1.08,z("#2f7a4a"),U,U+5),ee(K=>(K.OR+K.OL)/2+.02,K=>(K.OR+K.OL)/2+.02,1.08,1,z("#2f7a4a"),U,U+5)}}});let j=(U,Q,vt,_t)=>{ee(K=>U(K)+(Q>0?.05:-.05),K=>U(K)+(Q>0?.05:-.05),...Q>0?[.78,.48]:[.48,.78],Yn,vt,_t),ee(K=>U(K)-(Q>0?.03:-.03),K=>U(K)-(Q>0?.03:-.03),...Q>0?[.48,.78]:[.78,.48],Nt(Yn,.75),vt,_t)};for(let U=0;U<oi;U++){let Q=_+U*15,vt=Q+15,_t=Q+7.5,K=qt(_t);if(!K.A.rail||mn(_t,12)||kn(_t))continue;let dt=[];zn(_t)||dt.push([ft=>ft.XL-.3,1],[ft=>ft.XR+.3,-1]),K.ty==="acx"&&dt.push([ft=>ft.OR+.6,-1],[ft=>ft.OL-.6,1]);for(let[ft,nt]of dt){j(ft,nt,Q,vt);for(let Mt=0;Mt<(te?4:2);Mt++)ue(Q+2+Mt*3.75,ft(K),-.05,.05,-.3,.8,-.05,.05,Nt(Yn,.7))}}for(let U=0;U<oi;U++){let Q=_+U*15,vt=Q+15,_t=Q+7.5,K=qt(_t);if(!(mn(_t,10)||kn(_t))){if(K.ty==="city"){let dt=z("#b4aca0");zn(_t)||le(ft=>ft.XL-13.5,ft=>ft.XL-3,-.06,Nt(z("#9d968a"),1),Q,vt);for(let ft of[1,0]){if(ft&&zn(_t))continue;let nt=ft?xt=>xt.XL-3:xt=>xt.XR,Mt=ft?xt=>xt.XL:xt=>xt.XR+3;le(nt,Mt,.17,dt,Q,vt),ee(ft?Mt:nt,ft?Mt:nt,...ft?[.17,-.02]:[-.02,.17],Cn,Q,vt),ee(ft?nt:Mt,ft?nt:Mt,...ft?[-.4,.17]:[.17,-.4],Cn,Q,vt);for(let xt=0;xt<(te?8:0);xt++){let ce=Q+xt*1.875,se=ft?At=>At.XL+.005:At=>At.XR-.005;ee(se,se,...ft?[.17,-.02]:[-.02,.17],xt%2?Is:li,ce,ce+1.875),le(ft?At=>At.XL-.28:At=>At.XR,ft?At=>At.XL:At=>At.XR+.28,.18,xt%2?Is:li,ce,ce+1.875)}}}else if(K.ty==="ghat"&&!zn(_t))for(let dt=0;dt<6;dt++)for(let ft of W(bt,"l")<0?[K.XL-.35]:[K.XL-.35,K.XR+.35])ue(Q+1.25+dt*2.5,ft,-.2,.2,-.5,.72,-.85,.85,dt&1?Gn:Is)}}for(let U=Math.floor(_/Fh);U*Fh<E;U++){let Q=a0(U);if(!Q||Q.s<_||Q.s>=E)continue;let vt=qt(Q.s);if(vt.ty!=="city"||mn(Q.s,10)||kn(Q.s)||Q.l&&Ct.some(ft=>Math.abs(ft.s-Q.s)<h+16)||Ct.some(ft=>_e(ft)==="toll"&&Math.abs(ft.s-Q.s)<70))continue;let _t=Zt(v,Q.s,Q.l?vt.XL-2.45:vt.XR+2.45,.17),K=z(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][U&3]),dt=z("#f4efe2");P.box(_t,-.42,.42,.45,.95,-.95,.95,K),P.box(_t,-.48,.48,.95,1,-1.02,1.02,z("#c9cdd2"));for(let ft of[-.65,.65])P.box(_t,-.5,.5,0,.5,ft-.05,ft+.05,z("#22252a"));for(let ft of[-.95,.95])P.box(_t,-.03,.03,1,2.15,ft-.03,ft+.03,Yn);for(let ft=0;ft<4;ft++)P.box(_t,-.75,.75,2.15,2.22,-1.15+ft*.575,-.575+ft*.575,ft&1?dt:K);for(let[ft,nt,Mt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])P.box(_t,-.2,.2,1,1+nt,ft-.2,ft+.2,z(Mt));te&&(S.box(_t,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),mt.push(...tt(v,Q.s,Q.l?vt.XL-2.45:vt.XR+2.45,2.2)))}for(let U of["city","nh6","nh8"])ln(lo[U].lamp,(Q,vt)=>{if(vt.ty!==U||mn(Q,4)||vt.OL-vt.OR<.7||kt.some(K=>_e(K)==="toll"&&Math.abs(K.s-Q)<30))return;let _t=(vt.OR+vt.OL)/2;Be(Q,_t,-1,U==="city"?8:10),Be(Q,_t,1,U==="city"?8:10)});ln(45,(U,Q)=>{if(!Q.A.pole||mn(U,20)||kn(U)||mn(U+45,20))return;let vt=Q.XR+4.2,_t=w(U,vt),K=z("#9c968a"),dt=qt(U+45),ft=dt.XR+4.2,nt=w(U+45,ft);if(ue(U,vt,-.11,.11,_t-.5,_t+8,-.11,.11,K),ue(U,vt,-.9,.9,_t+7.4,_t+7.52,-.05,.05,K),!kn(U+45)&&dt.A.pole)for(let Mt of[-.8,0,.8])for(let xt=0;xt<4;xt++){let ce=se=>tt(v,U+45*se,Vt(vt,ft,se)+Mt,Vt(_t,nt,se)+7.6-2.4*se*(1-se));yt.push(...ce(xt/4),...ce((xt+1)/4))}}),ut.tr>6&&ln(17,(U,Q)=>{if(!/state|nh2|pukka|single/.test(Q.ty)||mn(U,12)||kn(U)||zn(U)||H()<.35)return;let vt=Q.XR+2+H()*1.2,_t=tt(v,U+H()*5,vt,w(U,vt)-.1);if(s0(P,..._t,ut,H()<ut.palm*.4,H,!1),!ut.pine)for(let[K,dt]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])P.box({...ot,x:_t[0],y:_t[1],z:_t[2]},-.27,.27,K+.1,K+.5,-.27,.27,z(dt))});let Kt=U=>Ct.find(Q=>Q.s>U+60)||Ct[Ct.length-1];ln(rt*(rt>400?1:Math.ceil(700/rt)),(U,Q)=>{if(U<rt*.5||mn(U,6)||kn(U)||zn(U))return;let vt=Kt(U),_t=Q.XL-(Q.ty==="city"?3.4:1.1),K=/nh|acx/.test(Q.ty)?"#f2c230":Q.ty==="pukka"||Q.ty==="single"?"#ff8a1a":"#2e9d4a";ue(U,_t,-.32,.32,-.5,.92,-.14,.14,Gn),ue(U,_t,-.33,.33,.62,.93,-.145,.145,z(K)),Ae(H_(vt.en,Math.max(1,Math.round((vt.s-U)/rt)),K),.64,.86,U-.16,_t,.47,0)}),ln(3600,(U,Q)=>{if(mn(U,60)||mn(U+120,60)||kn(U)||zn(U))return;let vt=Ct.indexOf(Kt(U)),_t=Ct.slice(vt,vt+2).map(K=>K.en+"   "+Math.max(1,Math.round((K.s-U)/rt)));if(Q.A.n>1){let K=z("#5c7a68"),dt=Q.XL-.9,ft=(Q.OR+Q.OL)/2,nt=6.1;for(let se of[dt,ft])ue(U,se,-.16,.16,-.5,nt+2.3,-.16,.16,K);for(let se of[nt+.2,nt+1.9])ee(()=>dt,()=>ft,se,se,K,U-.1,U+.1);let Mt=Zt(v,U,0,0);for(let se of[nt,nt+1.9])P.box(Mt,dt,ft,se,se+.16,-.12,.12,K);let xt=(dt+ft)/2,ce=Math.min(7,(ft-dt)*.75);P.box(Mt,xt-ce/2-.05,xt+ce/2+.05,nt-.1,nt+2.35,-.1,.14,K),Ae(sa(_t,"#0b6b3a",768,256),ce,2.4,U-.16,xt,nt+1.12,0)}else{let K=Q.XL-2;for(let dt of[-1.1,1.1])ue(U,K+dt,-.05,.05,-.5,3.3,-.05,.05,Yn);ue(U,K,-1.45,1.45,1.95,3.3,.02,.06,Yn),Ae(sa(_t,"#0b6b3a",512,224),2.8,1.26,U,K,2.63,0)}},2100);for(let U of wt){let Q=U[5],vt=Math.max(U[0]-Q,_),_t=Math.min(U[1]+Q,E);if(_t<=vt)continue;let K=Mt=>Mt.XL-.1,dt=Mt=>Mt.XR+.1,ft=U[3]==="f",nt=(Mt,xt)=>{ee(Mt,Mt,...xt>0?[.95,-.03]:[-.03,.95],Cn,vt,_t);let ce=se=>Mt(se)-xt*.28;ee(ce,ce,...xt>0?[-1.5,.95]:[.95,-1.5],Nt(Cn,.93),vt,_t),le(xt>0?ce:Mt,xt>0?Mt:ce,.95,Nt(Cn,1.06),vt,_t)};nt(K,1),nt(dt,-1),ee(Mt=>dt(Mt)+.28,Mt=>K(Mt)-.28,-1.5,-1.5,Nt(Cn,.6),vt,_t);for(let Mt=Math.ceil(vt/6)*6;Mt<_t;Mt+=6){let xt=qt(Mt),ce=Math.min(w(Mt,xt.XL-1),w(Mt,xt.XR+1));if(ce>-3.4){let se=At=>At;for(let[At,Wt]of[[xt.XL-.38,-1],[xt.XR+.38,1]]){let Xt=qt(Math.min(_t,Mt+6)),Pt=Wt<0?Xt.XL-.38:Xt.XR+.38;ee(()=>se(At),()=>se(At),...Wt<0?[-4,-1.4]:[-1.4,-4],Nt(Cn,.88),Mt,Math.min(_t,Mt+6),P,6)}}else if(Math.round(Mt/6)%5===0){let se=(xt.XL+xt.XR)/2,At=(xt.XR-xt.XL)/2,Wt=At>9?3:2;for(let Xt=0;Xt<Wt;Xt++)ue(Mt,se+(Xt-(Wt-1)/2)*At*.75,-.8,.8,ce-2,-2.4,-.8,.8,Nt(Cn,.92));ue(Mt,se,-At,At,-2.4,-1.5,-1.1,1.1,Cn)}}for(let Mt=Math.ceil(vt/30)*30;Mt<_t;Mt+=30)!/city|nh6|nh8/.test(qt(Mt).ty)&&U[1]-U[0]>90&&Be(Mt+15,qt(Mt+15).XL-.24,1,8);if(ft){let Mt=(U[0]+U[1])/2;if(Mt>=_&&Mt<E&&!/sea|metro/i.test(U[4]||"")){let xt=w(Mt,0)+.1,ce=z("#45454b");for(let se=-170;se<170;se+=34)P.up(tt(v,Mt-5,se,w(Mt-5,se)+.12),tt(v,Mt-5,se+34,w(Mt-5,se+34)+.12),tt(v,Mt+5,se+34,w(Mt+5,se+34)+.12),tt(v,Mt+5,se,w(Mt+5,se)+.12),ce);for(let se=0;se<7;se++){let At=-70+H()*150,Wt=H()<.5;gc(P,Zt(v,Mt+(Wt?2.4:-2.4),At,w(Mt,At)+.14,Wt?0:Math.PI),H,Sn(["car","auto","scoot","van","bus"],H))}}}}for(let U of Yt){let Q=qt((U[0]+U[1])/2),vt=Q.OL-Q.OR>2,_t=vt?[[Q.XL-.5,Q.OR+.6],[Q.OL-.6,Q.XR+.5]]:[[Q.XL-.5,Q.XR+.5]],K=Math.max(U[0],_),dt=Math.min(U[1],E),ft=4,nt=new Le,Mt=0,xt=_t.map(([se,At])=>{let Wt=(se+At)/2,Xt=(At-se)/2,Pt=Math.min(3.6,Xt*.62),$t=[[se,-.4],[se,1.5],[se,ft]];for(let Te=1;Te<10;Te++){let Re=Math.PI*(1-Te/10);$t.push([Wt+Xt*Math.cos(Re),ft+Pt*Math.sin(Re)])}return $t.push([At,ft],[At,1.5],[At,-.4]),Mt=Math.max(Mt,ft+Pt),$t}),ce=Mt+1.6;if(dt>K){let se=Math.max(1,Math.ceil((dt-K)/6));xt.forEach((At,Wt)=>{let Xt=At[0][0],Pt=At[At.length-1][0];for(let $t=0;$t<se;$t++){let Te=Vt(K,dt,$t/se),Re=Vt(K,dt,($t+1)/se),We=(Te+Re)/2,ze=Math.abs((We%18+18)%18-9)/9,on=Math.max(0,1-Math.min(We-U[0],U[1]-We)/40);for(let Oe=0;Oe<At.length-1;Oe++){let Tn=At[Oe],je=At[Oe+1],ni=(Tn[1]+je[1])/2,Pi=.24+.5*(1-ze)*Math.max(.35,1-Math.abs(ni-4.2)/6)+on*.3;nt.quad(tt(v,Te,...Tn),tt(v,Te,...je),tt(v,Re,...je),tt(v,Re,...Tn),Nt(ni<2.2?Kn([.82,.78,.66],[.8,.84,.88],on):Kn([.6,.55,.46],[.75,.8,.85],on),Pi*(.94+.1*Ke(Math.round(We),Oe))))}nt.up(tt(v,Te,Xt,.015),tt(v,Te,Pt,.015),tt(v,Re,Pt,.015),tt(v,Re,Xt,.015),Nt([.34,.33,.32],.35+.45*(1-ze)+on*.4));for(let Oe of Wt?[Q.OL+.14,Q.OE-.14]:[Q.L+.14,vt?Q.OR-.14:Q.OE-.14])nt.up(tt(v,Te,Oe-.06,.04),tt(v,Te,Oe+.06,.04),tt(v,Re,Oe+.06,.04),tt(v,Re,Oe-.06,.04),[.5,.48,.42])}for(let $t=1;$t<Q.A.n;$t++)for(let Te of vt?[(Wt?Q.OL:Q.L)+$t*Q.w]:[Q.L+$t*Q.w,Q.OL+$t*Q.w])for(let Re=Math.ceil(K/9)*9;Re<dt;Re+=9)nt.up(tt(v,Re,Te-.07,.04),tt(v,Re,Te+.07,.04),tt(v,Re+3,Te+.07,.04),tt(v,Re+3,Te-.07,.04),[.5,.48,.42]);for(let $t=Math.ceil(K/18)*18;$t<dt;$t+=18)for(let Te of[Xt+.12,Pt-.12])nt.box(Zt(v,$t,Te,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),v.g.add(new fn(ie(nt.geo()),Lt))}for(let[se,At]of[[U[0],-1],[U[1],1]]){if(se<_||se>=E)continue;let Wt=Oe=>Nt(z("#b0a898"),.92+Ke(Oe,3)*.16),Xt=se+At*.35,Pt=(Oe,Tn,je=Xt)=>tt(v,je,Oe,Tn),$t=(Oe,Tn)=>P.quad(...At<0?Oe:[...Oe].reverse(),Tn),Te=Q.XL-10,Re=Q.XR+10;xt.forEach(Oe=>{let Tn=(Oe[0][0]+Oe[Oe.length-1][0])/2;for(let je=0;je<Oe.length-1;je++){let ni=Oe[je],Pi=Oe[je+1];Math.abs(ni[0]-Pi[0])>.01&&$t([Pt(...ni),Pt(...Pi),Pt(Pi[0],ce),Pt(ni[0],ce)],Wt(je));let $r=vi=>{let Li=vi[0]-Tn,ps=Math.max(0,vi[1]-ft),td=Math.hypot(Li,ps)||1;return[vi[0]+Li/td*.5,vi[1]+ps/td*.5]},Ks=se+At*.6;$t([Pt(...ni,Ks),Pt(...Pi,Ks),Pt(...$r(Pi),Ks),Pt(...$r(ni),Ks)],je&1?Gn:Is);let ba=[Pt(...ni,se),Pt(...Pi,se),Pt(...Pi,Ks),Pt(...ni,Ks)];P.quad(...At<0?ba:ba.reverse(),Nt(Cn,.7))}});let We=[Te,..._t.flat(),Re];for(let Oe=0;Oe<We.length;Oe+=2)for(let Tn=-.5;Tn<ce;Tn+=(ce+.5)/5)for(let je=0;je<3;je++)$t([Pt(Vt(We[Oe],We[Oe+1],je/3),Tn),Pt(Vt(We[Oe],We[Oe+1],(je+1)/3),Tn),Pt(Vt(We[Oe],We[Oe+1],(je+1)/3),Tn+(ce+.5)/5),Pt(Vt(We[Oe],We[Oe+1],je/3),Tn+(ce+.5)/5)],Wt(je*7+Math.round(Tn*9)+Oe));let ze=Zt(v,se,(Te+Re)/2,0),on=(Re-Te)/2;P.box(ze,-on-.6,on+.6,ce,ce+.8,...At<0?[-.6,.9]:[-.9,.6],Cn),$t([Pt(Te,ce+.7),Pt(Re,ce+.7),Pt(Re,18.4),Pt(Te,18.4)],z("#6b5f52")),U[2]&&Ae(o0(U[2],U[3]>=1?U[3].toFixed(1)+" km":Math.round(U[3]*100)*10+" m"),7.5,1.25,se+At*.66,vt?(_t[0][0]+_t[0][1])/2:(Te+Re)/2,ce-.75,At<0?0:Math.PI)}}for(let U of kt){let Q=_e(U),vt=Math.max(U.s-h,_),_t=Math.min(U.s+h,E),K=qt(U.s),dt=At=>At>=_&&At<E,ft=l.city||ut===Ki.city,nt=z("#c9c2b4"),Mt=z("#b8312f"),xt=z("#efe6d0"),ce=z("#dfe6ea");if(Q==="toll"){let At=Zt(v,U.s,0,0);if(dt(U.s)){let Wt=K.XL-2.2,Xt=K.XR+2.2;P.box(At,Wt,Xt,5.5,6.9,-7,7,ce),P.box(At,Wt-.1,Xt+.1,5.9,6.5,-7.1,7.1,z("#1f5fa8"));for(let $t=Wt+2;$t<Xt-1;$t+=4)S.box(At,$t-.8,$t+.8,5.42,5.5,-4,4,[1,.96,.85]),mt.push(...tt(v,U.s,$t,5.3));let Pt=[];for(let $t=0;$t<=K.A.n;$t++)Pt.push($t?K.L+$t*K.w:K.L-.35);for(let $t=0;$t<=K.A.n;$t++)Pt.push($t<K.A.n?K.OL+$t*K.w:K.OE+.35);for(let $t of Pt)P.box(At,$t-.2,$t+.2,0,.26,-9,9,li),P.box(At,$t-.18,$t+.18,0,5.5,-5.2,-4.9,Yn),P.box(At,$t-.18,$t+.18,0,5.5,4.9,5.2,Yn),P.box(At,$t-.2,$t+.2,.26,2.5,-1.1,1.1,ce),Ws(S,At,$t+.22,1,1.2,2.1,-.8,.8,1),Ws(S,At,$t-.22,-1,1.2,2.1,-.8,.8,1),P.box(At,$t-.06,$t+.06,.2,1.2,-2.6,-2.45,li),P.box(At,$t-.05,$t+.05,1.1,4,-2.56,-2.48,Mt),S.box(At,$t-.16,$t+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);Ae(sa([U.mr&&U.mr!==U.en?U.mr:U.en,U.en===U.mr?"TOLL PLAZA":U.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Xt-Wt)*.6),1.2,U.s-7.15,(K.XL+K.OR)/2+1,6.2,0),P.box(Zt(v,U.s-4,Wt-9,0),-3.5,3.5,-.4,3.4,-7,7,xt)}continue}if(_t>vt&&(le(Q==="bus"&&ft?-9:-40,Wt=>Wt.XL,Wt=>Q==="bus"&&ft?-.02:-.05,z(Q==="bus"?"#8e8c86":"#a3988a"),vt,_t),Q==="bus"&&(le(-8.6,-1.95,.16,nt,vt,_t),ee(-1.95,-1.95,.16,-.03,Nt(nt,.8),vt,_t),le(-2.15,-1.95,.17,li,vt,_t),ee(-8.6,-8.6,-.05,.16,Nt(nt,.8),vt,_t))),Q==="bus"){let At=rn/2-1.6;for(let Xt=0;Xt<(ft?2:3);Xt++){let Pt=U.s+At-16+Xt*8;if(!dt(Pt))continue;let $t=Zt(v,Pt,0,.16),Te=ft?ce:Mt;P.box($t,-8.3,-3.5,2.95,3.1,-4,4,Te),P.box($t,-3.56,-3.44,2.75,3.15,-4,4,ft?z("#1f6fb2"):xt);for(let Re of[-3.6,3.6])P.box($t,-7.95,-7.8,0,3,Re-.06,Re+.06,Yn);P.box($t,-7.95,-7.85,ft?1.9:0,ft?2.95:2.2,-4,4,ft?ce:xt),P.box($t,-7.6,-7.1,.4,.48,-2.8,2.8,z("#8a5a35"));for(let Re of[-2.4,2.4])P.box($t,-7.4,-7.3,0,.4,Re-.05,Re+.05,Yn);S.box($t,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),mt.push(...tt(v,Pt,-5.9,2.9)),Xt===0&&P.box($t,-7.7,-4.6,.3,2.4,4.02,4.12,Yn)}if((Xt=>!!dt(Xt))(U.s+At-22.5)){let Xt=U.s+At-22.5,Pt=-6;for(let $t of[-2,2])ue(Xt,Pt+$t,-.06,.06,0,3.9,-.06,.06,Yn);ue(Xt,Pt,-2.3,2.3,2.5,3.95,.02,.08,Mt),Ae(sa([U.mr||U.en,...U.mr&&U.mr!==U.en?[U.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Xt,Pt,3.22,0);{let $t=v.g.children[v.g.children.length-1].clone(),Te=Zt(v,Xt+.1,Pt,0);$t.rotation.y+=Math.PI,$t.position.set(Te.x,3.22,Te.z),v.g.add($t)}}if(!ft&&dt(U.s)){let Xt=Zt(v,U.s-2,-27,-.1);P.box(Xt,-5,5,0,4.6,-15,15,xt),P.box(Xt,-5.4,9,4.6,4.95,-15.6,15.6,Mt);for(let Pt=-13;Pt<=13;Pt+=5.2)P.box(Xt,8,8.3,0,4.6,Pt-.15,Pt+.15,xt),Ws(S,Xt,5.04,1,1,3,Pt-1.6,Pt+1.6,H()<.8?1:.35);S.box(Xt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),Ae(sa([(U.mr||U.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,U.s-2,-17.9,5.7,Math.PI/2),P.box(Xt,8.8,9,5.05,6.35,-6.6,6.6,Mt);for(let Pt=0;Pt<3;Pt++){let $t=U.s+[-27,24,31][Pt];dt($t)&&gc(P,Zt(v,$t,-16-Pt%2*2,-.04,Pt?-.35:.35),H,"bus")}}}else{if(dt(U.s)){let At=Zt(v,U.s,-30,-.1),Wt=z(Q==="truck"?"#d98a3a":"#e9d9b8"),Xt=Q==="food";P.box(At,-6,6,0,Xt?5.5:3.6,-13,13,Wt),P.box(At,-6.6,Xt?9:10.5,Xt?5.5:3.6,Xt?5.9:3.8,-13.8,13.8,z(Xt?"#c0392b":"#7d7468"));for(let Pt=-11;Pt<=11;Pt+=4.4)P.box(At,8.2,8.4,0,Xt?5.5:3.6,Pt-.1,Pt+.1,Yn),Ws(S,At,6.04,1,.6,Xt?3.4:2.5,Pt-1.6,Pt+1.6,1),Xt||(P.box(At,7,9.4,.7,.76,Pt-.5,Pt+.5,z("#8a5a35")),fr(P,Zt(v,U.s-Pt-1,-21.4,-.05,H()*6),H));for(let Pt=-12;Pt<=12;Pt+=1.2)S.box(At,10.4,10.5,Xt?5.2:3.4,Xt?5.32:3.52,Pt-.05,Pt+.05,Sn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],H));mt.push(...tt(v,U.s-8,-20,3.4),...tt(v,U.s+8,-20,3.4)),Ae(sa([U.mr&&U.mr!==U.en?U.mr:U.en,Q==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],Q==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,U.s,-19.2,Xt?7:4.9,Math.PI/2),P.box(At,10.5,10.7,Xt?5.9:3.8,Xt?8:5.9,-4.7,4.7,Yn)}for(let At=0;At<6;At++){let Wt=U.s-36+At*12+H()*4;dt(Wt)&&Math.abs(Wt-U.s)>5&&gc(P,Zt(v,Wt,-13.5-H()*2,-.03,(H()<.5?0:Math.PI)+.2),H,Sn(Q==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],H))}}let se=Q==="truck"?3:_t>vt?Math.round((_t-vt)/(ft?6:7)*(e.saver?.5:1)):0;for(let At=0;At<se;At++){let Wt=vt+H()*Math.max(0,_t-vt);if(Math.abs(Wt-U.s-rn*.3)<9&&Q==="bus"){fr(P,Zt(v,Wt,-6-H()*1.1,.16,H()*6.28),H);continue}fr(P,Zt(v,Wt,Q==="bus"?-4.6-H()*3:-11-H()*8,Q==="bus"?.16:-.04,H()*6.28),H)}}if(ut===Ki.city||ut.hs>1.5&&kt.length)for(let U of[1,0])for(let Q=_+6;Q<E-4;){let vt=8+H()*5,_t=Q+vt/2,K=qt(_t);if(Q+=vt+(H()<.25?6:.6),K.ty==="acx"||mn(_t,60)||kn(_t)||zn(_t)&&U||H()<.12)continue;let dt=1+(H()*(ut===Ki.city?4:2)|0),ft=3.5+dt*3.1-3.1,nt=8+H()*3,Mt=U?K.XL-(K.ty==="city"?13.5:15):K.XR+(K.ty==="city"?4.6:8),xt=Zt(v,_t,Mt,w(_t,Mt)),ce=U?-1:1,se=z(Sn(u0,H)),At=(Pt,$t)=>ce>0?[Pt,$t]:[-$t,-Pt];P.box(xt,...At(0,nt),-.5,ft+.4,-vt/2,vt/2,se,Nt(se,.8));let Wt=-ce,Xt=ce>0?-.03:.03;for(let Pt=-vt/2+.4,$t=0;Pt+3<vt/2+.2;Pt+=3.4,$t++)Ws(S,xt,Xt,Wt,.25,2.5,Pt,Pt+2.9,H()<.8?1:.2),P.box(xt,...At(-.9,0),2.75,2.85,Pt-.1,Pt+3,z(Sn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],H))),P.box(xt,...At(-.14,0),2.9,3.6,Pt,Pt+2.9,z(Sn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],H)));for(let Pt=1;Pt<dt;Pt++)for(let $t=-vt/2+1;$t<vt/2-1.4;$t+=2.6)Ws(S,xt,Xt,Wt,.9+Pt*3.1,2.3+Pt*3.1,$t,$t+1.3,H()<.6?1:.25);for(let Pt=1;Pt<dt;Pt++)H()<.6&&P.box(xt,...At(-.9,0),Pt*3.1+.35,Pt*3.1+.45,-vt/2+.6,vt/2-.6,Nt(se,.85))}}function Se(){let v=l.K,_=v.truck?V_(v,l,pi):G_(v,l),E=$e(z_(v,l,pi&&!e.phone)),P=$e(new ar({map:E,alphaTest:.45,roughness:.4,metalness:.05,envMap:R.envMap}));q=P;for(let S of _){let yt=S.o,mt=new si,kt=(ut,bt,ie)=>{let Yt=new fn($e(ut),bt);return Yt.castShadow=ie>0,Yt.receiveShadow=ie>=0,mt.add(Yt),Yt};for(let[ut,bt,ie]of[[yt.body,R,1],[yt.det,R,0],[yt.tx,P,1],[yt.gls,A,0],[yt.glow,O,-1],[yt.lamp,it,-1],[yt.tail,Ot,-1],[yt.amb,Ht,-1]])ut.empty||kt(ut.geo(),bt,ie);if(yt.led){let ut=new Hn,bt=[];for(let ie of[0,1,2,0,2,3])bt.push(...yt.led[ie]);ut.setAttribute("position",new an(bt,3)),ut.setAttribute("uv",new an([0,0,1,0,1,1,0,0,1,1,0,1],2)),kt(ut,L,-1)}let H={g:mt,off:S.off,h:S.h,leaf:[]};for(let[ut,bt,ie]of yt.doors||[]){let Yt=kt(bt.geo(),R,0);Yt.position.set(-v.W-.06,0,ut),Yt.userData.k=ie,H.leaf.push(Yt)}for(let ut of yt.gate||[])xr.push(H.off-ut);p.add(mt),Si.push(H);for(let ut of yt.wh)for(let bt of[1,-1])Zs.push({c:H,z:ut.z,x:bt*(ut.x-(ut.dual?.13:0)),r:v.r,w:ut.dual?1.9:1})}ls=new Bs($e(F_(pi?30:16).geo()),Hr,Zs.length),ls.frustumCulled=!1,ls.castShadow=!0,p.add(ls),_i.push(ls)}function Ve(v){let _={i:v,s0:v*Zn,cx:co(v*Zn),g:new si,own:[],T:[]},E=_.s0,P=E+Zn,S=new Le,yt=new Le,mt=[],kt=[],H=Oh(re+v*7919),ut=Dt(E+Zn/2),bt=H()<ut[2]?ut[1]:ut[0],ie=Ct.filter(j=>j.s+h+60>E&&j.s-h-60<P),Yt=j=>(_.own.push(j),j),te=z("#e2cf9c"),ee=z("#7d7866"),le=z("#6b5f52"),ue=z("#f3f7fb"),Ae=z("#8d8560"),Be=[];for(let j=0;j<=oi;j++)Be.push(E+Zn*j/oi);let ln=It.filter(j=>j[1]>E-40&&j[0]<P+40);for(let j of ln)for(let Kt of[j[0],j[1]])Kt>E+.1&&Kt<P-.1&&Be.push(Kt-.002,Kt+.002);Be.sort((j,Kt)=>j-Kt);let mn=Be.map(j=>{let Kt=Dt(j);return f.map(U=>tt(_,j,U,w(j,U,Kt)))});for(let j=0;j<Be.length-1;j++){if(Be[j+1]-Be[j]<.01)continue;let Kt=(Be[j]+Be[j+1])/2,U=Be[j+1]-Be[j],Q=Math.min(oi-1,Math.floor((Kt-E)/Zn*oi)),vt=Dt(Kt),_t=ge(Kt),K=_t>.15&&me.some(nt=>(nt[2]>20||nt[3]==="f")&&Kt>nt[0]-nt[5]&&Kt<nt[1]+nt[5]),dt=W(vt,"sea"),ft=W(vt,"lag");for(let nt=0;nt<f.length-1;nt++){let Mt=(f[nt]+f[nt+1])/2,xt=mn[j][nt],ce=mn[j][nt+1],se=mn[j+1][nt+1],At=mn[j+1][nt],Wt=Ke(v*oi+Q,nt+50)<vt[2]?vt[1]:vt[0],Xt=Wt.fld&&Math.abs(Mt)>28&&Ke(Math.floor(Kt/45),nt*3+1)<Wt.fld?Ke(Math.floor(Kt/60),nt+9):Ke(v*oi+Q,nt),Pt=(xt[1]+ce[1]+se[1]+At[1])/4,$t=Math.max(Math.abs(xt[1]-ce[1])/(f[nt+1]-f[nt]),Math.abs(xt[1]-At[1])/U),Te=Nt(z(Wt.g[Xt*Wt.g.length|0]),.93+Ke(v*oi+Q,nt+7)*.14);(!Wt.fld||Wt.mt>300)&&(Te=Kn(Te,z(Wt.g[0]),.82)),dt>.5&&Mt>28&&Pt<-1.3-c?Te=Nt(te,.95+Ke(Q,nt)*.08):ft>.5&&Mt<-30&&Pt<-2-c||_t>.15&&!K?Te=Ae:$t>.95?Te=Kn(Wt.mt>200||Wt.tc?le:ee,Te,.15+Ke(Q+v*oi,nt)*.35):Mt>-14&&Mt<18&&Pt<2&&(Te=Nt(Te,.9)),Wt.sn&&Pt>Wt.sn*(.8+.4*Ke(v*oi+Q,nt+3))&&(Te=$t>1.3?Kn(Te,ue,.45):Nt(ue,.93+Ke(Q,nt)*.07)),S.up(xt,ce,se,At,Te)}}if(W(ut,"sea")>.05){for(let j=0;j<oi;j++)for(let[Kt,U]of[[38,80],[80,200],[200,420],[420,900]]){let Q=E+Zn*j/oi,vt=Q+Zn/oi;S.up(tt(_,Q,Kt,-2.5-c),tt(_,Q,U,-2.5-c),tt(_,vt,U,-2.5-c),tt(_,vt,Kt,-2.5-c),Nt(z(Kt<50?"#58b3b4":Kt<120?"#2f93a8":"#1f7596"),.94+Ke(v*oi+j,Kt)*.13))}if(H()<.45){let j=Zt(_,E+H()*Zn,170+H()*260,-2.5-c,H()*6),Kt=[Pn(j,0,1.2,-2.5),Pn(j,0,1.2,3),Pn(j,0,8,0)],U=z("#f5f0e4");S.box(j,-1.1,1.1,0,1,-4,4,z(Sn(["#b8433a","#2f5f8f","#e0a63a"],H))),S.tri(Kt[0],Kt[1],Kt[2],U),S.tri(Kt[1],Kt[0],Kt[2],U)}}if(W(ut,"vr")&&(v%7+7)%7===3){let j=Zt(_,E+40,330,-2.5-c),Kt=z("#6e6157");for(let Q=0;Q<7;Q++){let vt=Pn(j,(H()-.5)*70,0,(H()-.5)*60);Xs(S,vt[0],vt[1],vt[2],16+H()*12,6+H()*4,Kt,H)}Lh.temple(S,{...j,y:j.y+7},H);let U={...Pn(j,30,0,10)};S.box(j,24,34,0,14,-5,5,z("#9a8f82")),S.box(j,27,31,14,38,-2,2,z("#8e8070"));{let Q=Pn(j,29,40,0);Xs(S,...Q,2.2,2.6,z("#8e8070"),H)}}if(W(ut,"lag")>.05){for(let j=0;j<oi;j+=2){let Kt=E+Zn*j/oi,U=Kt+Zn/oi*2;S.up(tt(_,Kt,-230,-2.1-c),tt(_,Kt,-34,-2.1-c),tt(_,U,-34,-2.1-c),tt(_,U,-230,-2.1-c),Nt(z("#5d9a96"),.94+Ke(v,j)*.12))}if(H()<.35){let j=Zt(_,E+H()*Zn,-80-H()*50,-2.1-c,H()*.6),Kt=z("#8a6a45");S.box(j,-2,2,0,1,-8,8,z("#4a3524")),S.box(j,-1.7,1.7,1,2.6,-5.5,6,Kt),S.gable(j,-2.1,2.1,2.6,1,-6,6.5,z("#b08d5c"),Kt)}}for(let j of wt){let Kt=j[5],U=j[2],Q=j[3],vt=Math.max(j[0]-Kt,E),_t=Math.min(j[1]+Kt,P);if(_t<=vt)continue;if(Q!=="f")if(U<20)for(let[xt,ce]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])S.up(tt(_,vt,xt,-U*.8),tt(_,vt,ce,-U*.8),tt(_,_t,ce,-U*.8),tt(_,_t,xt,-U*.8),Nt(z("#3f86a0"),.95+Ke(v,xt)*.1));else{let xt=(j[0]+j[1])/2,ce=Math.min(16,(j[1]-j[0])*.16);for(let se=0;se<2;se++){let At=Math.max(vt,xt-ce+se*ce),Wt=Math.min(_t,xt+se*ce);if(Wt>At)for(let[Xt,Pt]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])S.up(tt(_,At,Xt,-U+Math.max(Math.abs(Xt),0)*.11+1.4),tt(_,At,Pt,-U+Math.abs(Pt)*.11+1.4),tt(_,Wt,Pt,-U+Math.abs(Pt)*.11+1.4),tt(_,Wt,Xt,-U+Math.abs(Xt)*.11+1.4),Nt(z("#6fa9b4"),.95+se*.06))}}if(c||l)continue;let K=Q==="m"?4:30,dt=Math.max(j[0]-K,E),ft=Math.min(j[1]+K,P),nt=z(Q==="a"?"#8f9aa4":"#6f7c8a"),Mt=z("#bdb6a8");if(!(ft<=dt))if(Q==="v"){let xt=(ce,se,At,Wt,Xt)=>{jt(S,_,dt,ft,[se,At],[se,Wt],Xt),jt(S,_,dt,ft,[ce,Wt],[ce,At],Xt),jt(S,_,dt,ft,[se,Wt],[ce,Wt],Nt(Xt,1.08))};if(xt(-3.6,-3.3,-1.1,.5,Mt),xt(8,8.3,-1.1,.5,Mt),jt(S,_,dt,ft,[8,-.95],[-3.3,-.95],Nt(Mt,.8)),j[2]>50){jt(S,_,dt,ft,[8.3,-3.4],[8.3,-1.1],Mt),jt(S,_,dt,ft,[-3.6,-1.1],[-3.6,-3.4],Mt),jt(S,_,dt,ft,[-3.6,-3.4],[8.3,-3.4],Nt(Mt,.7));for(let ce=Math.ceil((dt-j[0])/40)*40+j[0];ce<ft;ce+=40){let se=w(ce,2,0);if(se>-6)continue;let At=Zt(_,ce,2.35,0);for(let Wt=0;Wt<4;Wt++){let Xt=Vt(se-2,-3.4,Wt/4),Pt=Vt(se-2,-3.4,(Wt+1)/4),$t=3.6-Wt*.45;S.box(At,-$t,$t,Xt,Pt,-$t*.55,$t*.55,Mt)}}}else for(let At=Math.floor((dt-j[0])/16)*16+j[0];At<ft;At+=16)for(let Wt=0;Wt<8;Wt++){let Xt=At+16*Wt/8,Pt=At+16*(Wt+1)/8;if(Xt<dt-.01||Xt>=ft)continue;let $t=Oe=>{let Tn=Ye((Oe*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-Tn*Tn))},Te=Math.min(w(Xt,0),w(Pt,0))-2,Re=Wt===0||Wt===7,We=Re?Math.min(Te,-4):$t(Wt/8),ze=Re?Math.min(Te,-4):$t((Wt+1)/8),on=Nt(z("#8d7f6d"),.92+Ke(Math.round(Xt),Wt)*.14);if(S.quad(tt(_,Xt,8.3,We),tt(_,Pt,8.3,ze),tt(_,Pt,8.3,-1.1),tt(_,Xt,8.3,-1.1),on),S.quad(tt(_,Pt,-3.6,ze),tt(_,Xt,-3.6,We),tt(_,Xt,-3.6,-1.1),tt(_,Pt,-3.6,-1.1),on),!Re)S.quad(tt(_,Xt,-3.6,We),tt(_,Pt,-3.6,ze),tt(_,Pt,8.3,ze),tt(_,Xt,8.3,We),Nt(on,.75));else{let Oe=Wt?Xt:Pt,Tn=Wt?1:-1,je=[tt(_,Oe,-3.6,Te),tt(_,Oe,8.3,Te),tt(_,Oe,8.3,$t(Wt?Wt/8:1/8)),tt(_,Oe,-3.6,$t(Wt?Wt/8:1/8))];S.quad(...Wt?je:je.reverse(),Nt(on,.8))}}}else{for(let xt of[0,4.7])jt(S,_,dt,ft,[xt+2,-2.6],[xt+2,-.3],nt),jt(S,_,dt,ft,[xt-2,-.3],[xt-2,-2.6],nt),jt(S,_,dt,ft,[xt-2,-2.6],[xt+2,-2.6],nt);for(let xt of[-2.6,7.3])jt(S,_,dt,ft,[xt+.06,.75],[xt-.06,.75],z("#c7ced6")),jt(S,_,dt,ft,[xt+.05,.65],[xt+.05,.75],nt),jt(S,_,dt,ft,[xt-.05,.75],[xt-.05,.65],nt);if(Q==="m")for(let xt of[j[0]+1,(j[0]+j[1])/2,j[1]-1])xt>=E&&xt<P&&S.box(Zt(_,xt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,z("#b9b2a4"));else if(Q==="r"||Q==="o")for(let xt=Math.ceil(dt/30)*30;xt<ft;xt+=30)S.box(Zt(_,xt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,z("#b9b2a4"));else{let xt=(j[0]+j[1])/2,ce=(j[1]-j[0])*.36,se=At=>-4-(U-26)*Math.pow(Math.min(1,Math.abs(At-xt)/ce),2);for(let At=Math.max(E,Math.ceil((xt-ce)/10)*10);At<Math.min(P,xt+ce);At+=10)for(let Wt of[-3,7.7]){let Xt=Math.min(At+10,xt+ce),Pt=tt(_,At,Wt,se(At)),$t=tt(_,Xt,Wt,se(Xt)),Te=1.6,Re=Oe=>[Oe[0],Oe[1]+Te,Oe[2]],We=Oe=>[Oe[0],Oe[1]-Te,Oe[2]],ze=.9,on=(Oe,Tn)=>[Oe[0]+Tn,Oe[1],Oe[2]];S.quad(on(We(Pt),ze),on(We($t),ze),on(Re($t),ze),on(Re(Pt),ze),nt),S.quad(on(We($t),-ze),on(We(Pt),-ze),on(Re(Pt),-ze),on(Re($t),-ze),nt),S.up(on(Re(Pt),-ze),on(Re(Pt),ze),on(Re($t),ze),on(Re($t),-ze),Nt(nt,1.1)),S.quad(on(We(Pt),-ze),on(We($t),-ze),on(We($t),ze),on(We(Pt),ze),Nt(nt,.7))}for(let At=Math.ceil(dt/30)*30;At<ft;At+=30){let Wt=Math.abs(At-xt)<ce,Xt=Wt?se(At):w(At,2,0)-2;if(Xt<-3.5)for(let Pt of[-3,7.7])S.box(Zt(_,At,Pt,0),-.7,.7,Xt,-2.6,-.7,.7,nt);Wt&&Xt<-6&&S.box(Zt(_,At,2.35,0),-5.3,5.3,Xt-.5,Xt+.5,-.5,.5,nt)}}if(Q==="r"&&j[1]-j[0]>=160){let xt=j[0]-5,ce=j[1]+5,se=Math.max(xt,E),At=Math.min(ce,P),Wt=Ts?9.4:8.6;if(At>se)for(let Xt of[-2.9,7.6])jt(S,_,se,At,[Xt+.2,Wt],[Xt-.2,Wt],nt),jt(S,_,se,At,[Xt+.2,Wt-.45],[Xt+.2,Wt],nt),jt(S,_,se,At,[Xt-.2,Wt],[Xt-.2,Wt-.45],nt),jt(S,_,se,At,[Xt-.2,Wt-.45],[Xt+.2,Wt-.45],nt);for(let Xt=xt,Pt=0;Xt<=ce+.1;Xt+=10,Pt++)if(!(Xt<E||Xt>=P)){for(let $t of[-2.9,7.6])if(S.box(Zt(_,Xt,$t,0),-.14,.14,-.6,Wt,-.16,.16,nt),Xt+10<=ce+.1)for(let Te of[1,-1]){let Re=Pt%2?[-.3,Wt-.2]:[Wt-.2,-.3],We=tt(_,Xt,$t,Re[0]),ze=tt(_,Xt+10,$t,Re[1]),on=.17,Oe=[[We[0],We[1]-on,We[2]],[ze[0],ze[1]-on,ze[2]],[ze[0],ze[1]+on,ze[2]],[We[0],We[1]+on,We[2]]];S.quad(...Te>0?Oe:Oe.reverse(),nt)}S.box(Zt(_,Xt,2.35,0),-5.2,5.2,Wt-.5,Wt-.1,-.12,.12,nt)}}else if(Q==="m")for(let xt=Math.ceil(dt/5)*5;xt<ft;xt+=5)for(let ce of[-2.6,7.3])S.box(Zt(_,xt,ce,0),-.05,.05,-.4,.75,-.05,.05,nt)}}for(let j of l?[]:ln){let Kt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let _t=1;_t<10;_t++){let K=Math.PI*(1-_t/10);Kt.push([2.35+5.85*Math.cos(K),3.8+5*Math.sin(K)])}Kt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let U=Math.max(j[0],E),Q=Math.min(j[1],P),vt=new Le;if(Q>U){let _t=Math.max(1,Math.ceil((Q-U)/6));for(let K=0;K<_t;K++){let dt=Vt(U,Q,K/_t),ft=Vt(U,Q,(K+1)/_t),nt=(dt+ft)/2,Mt=Math.abs((nt%24+24)%24-12)/12,xt=Math.min(nt-j[0],j[1]-nt),ce=Math.max(0,1-xt/40);for(let se=0;se<Kt.length-1;se++){let At=Kt[se],Wt=Kt[se+1],Xt=1-Math.abs((At[1]+Wt[1])/2-4.4)/6,Pt=.16+.5*(1-Mt)*Math.max(.25,Xt)+ce*.3;vt.quad(tt(_,dt,...At),tt(_,dt,...Wt),tt(_,ft,...Wt),tt(_,ft,...At),Nt(Kn([.62,.55,.44],[.75,.8,.85],ce),Pt*(.94+.1*Ke(Math.round(nt),se))))}vt.up(tt(_,dt,-3.5,-.9),tt(_,dt,8.2,-.9),tt(_,ft,8.2,-.9),tt(_,ft,-3.5,-.9),Nt([.4,.36,.3],.3+.4*(1-Mt)+ce*.4))}for(let[K,dt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(K<0?1:-1)>0?jt(vt,_,U,Q,[K,dt+.1],[K,dt],[.05,.05,.06]):jt(vt,_,U,Q,[K,dt],[K,dt+.1],[.05,.05,.06]);for(let K=Math.ceil(U/24)*24;K<Q;K+=24)for(let[dt,ft]of[[-3.4,.14],[7.96,.14]])vt.box(Zt(_,K,dt,0),0,ft,4.3,4.5,-.7,.7,[1,.9,.66]);_.g.add(new fn(Yt(vt.geo()),Lt))}for(let[_t,K]of[[j[0],-1],[j[1],1]]){if(_t<E||_t>=P)continue;let dt=At=>Nt(z("#a2988a"),.9+Ke(At,3)*.2),ft=_t+K*.35,nt=(At,Wt,Xt=ft)=>tt(_,Xt,At,Wt),Mt=(At,Wt)=>S.quad(...K<0?At:[...At].reverse(),Wt),xt=12.2;for(let At=0;At<Kt.length-1;At++){let Wt=Kt[At],Xt=Kt[At+1];Math.abs(Wt[0]-Xt[0])>.01&&Mt([nt(...Wt),nt(...Xt),nt(Xt[0],xt),nt(Wt[0],xt)].map((Re,We)=>Re),dt(At));let Pt=Re=>{let We=Re[0]-2.35,ze=Math.max(0,Re[1]-3.8),on=Math.hypot(We,ze)||1;return[Re[0]+We/on*.9,Re[1]+ze/on*.9]},$t=_t+K*.6;Mt([nt(...Wt,$t),nt(...Xt,$t),nt(...Pt(Xt),$t),nt(...Pt(Wt),$t)],Nt(z("#c9c0b0"),At%2?1:.9));let Te=[nt(...Wt,_t),nt(...Xt,_t),nt(...Xt,$t),nt(...Wt,$t)];S.quad(...K<0?Te:Te.reverse(),Nt(z("#8d8474"),.8))}if(c)for(let At=0;At<7;At++)for(let Wt=0;Wt<6;Wt++){let Xt=Vt(-14.5,18.5,Wt/6),Pt=Vt(-14.5,18.5,(Wt+1)/6),$t=Vt(-2-c,-1.2,At/7),Te=Vt(-2-c,-1.2,(At+1)/7);Mt([nt(Xt,$t),nt(Pt,$t),nt(Pt,Te),nt(Xt,Te)],dt(Wt*5+At*3))}for(let[At,Wt]of[[-14.5,-3.5],[8.2,18.5]])for(let Xt=-1.2;Xt<xt;Xt+=1.675)for(let Pt=0;Pt<4;Pt++)Mt([nt(Vt(At,Wt,Pt/4),Xt),nt(Vt(At,Wt,(Pt+1)/4),Xt),nt(Vt(At,Wt,(Pt+1)/4),Xt+1.675),nt(Vt(At,Wt,Pt/4),Xt+1.675)],dt(Pt*7+Math.round(Xt*9)));let ce=Zt(_,_t,2.35,0),se=K<0?[-.4,.9]:[-.9,.4];if(S.box(ce,-17.2,16.6,xt,xt+.8,...K<0?[-.6,.9]:[-.9,.6],z("#bdb4a4")),S.box(ce,-14,14,xt+.8,xt+2.6,...K<0?[-.1,.9]:[-.9,.1],z("#9a9082")),Mt([nt(-14.5,xt+.7),nt(18.5,xt+.7),nt(18.5,18),nt(-14.5,18)].map((At,Wt)=>At),le),j[2]){let At=Yt(o0(j[2],j[3]>=1?j[3].toFixed(1)+" km":Math.round(j[3]*1e3/10)*10+" m")),Wt=Yt(new $i({map:At,emissive:"#ffffff",emissiveMap:At,emissiveIntensity:0})),Xt=Yt(new Zi(9,1.5)),Pt=new fn(Xt,Wt),$t=tt(_,_t+K*.72,2.35,10.95);at.push(Wt),Pt.position.set(...$t),Pt.rotation.y=-Math.atan2(ce.rz,ce.rx)+(K<0?0:Math.PI),_.g.add(Pt)}}}for(let j of pt){if(j<E||j>=P)continue;let Kt=z("#4b4b50"),U=K=>w(j,K)+.08,Q=[-260,-170,-100,-60,-30,-14,-6.4];for(let K=0;K<Q.length-1;K++)S.up(tt(_,j-3.2,Q[K],U(Q[K])),tt(_,j-3.2,Q[K+1],U(Q[K+1])),tt(_,j+3.2,Q[K+1],U(Q[K+1])),tt(_,j+3.2,Q[K],U(Q[K])),Kt);let vt=[11.2,18,30,60,100,170,260];for(let K=0;K<(W(Dt(j),"sea")>.3?1:vt.length-1);K++)S.up(tt(_,j-3.2,vt[K],U(vt[K])),tt(_,j-3.2,vt[K+1],U(vt[K+1])),tt(_,j+3.2,vt[K+1],U(vt[K+1])),tt(_,j+3.2,vt[K],U(vt[K])),Kt);for(let[K,dt,ft,nt]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])S.up(tt(_,j-3.2,K,ft),tt(_,j-3.2,dt,nt),tt(_,j+3.2,dt,nt),tt(_,j+3.2,K,ft),z("#5a5752"));for(let[K,dt]of[[-5.2,1],[10,-1]]){let ft=Zt(_,j,K,-.8);S.box(ft,-.25,.25,0,1.2,dt*4-.25,dt*4+.25,z("#d8d4c8"));for(let nt=0;nt<8;nt++)S.box(ft,-.05,.05,1,1.12,dt*4-(dt>0?(nt+1)*1.02:-nt*1.02),dt*4-(dt>0?nt*1.02:-(nt+1)*1.02),z(nt%2?"#f4f2ec":"#c62828"));S.box(ft,-.06,.06,0,3,dt*-4.6-.06,dt*-4.6+.06,ne);for(let nt of[-.3,.3])S.box(ft,-.16,.16,2.5,2.8,dt*-4.6+nt-.14,dt*-4.6+nt+.14,z("#e8382c"))}let _t=Zt(_,j+9,-11,-.9);S.box(_t,-1.8,1.8,0,2.9,-1.8,1.8,z("#e8dfc8")),S.gable(_t,-2.2,2.2,2.9,1.1,-2.2,2.2,z("#9a4a2a"),z("#e8dfc8")),Ws(yt,_t,1.84,1,1.1,2.1,-1.2,-.1,1),fr(S,Zt(_,j+5.5,-7.6,-.85),H);for(let[K,dt]of W(Dt(j),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let ft=K;for(let nt=0,Mt=2+H()*3|0;nt<Mt;nt++){let xt=ft+dt*2.4,ce=Zt(_,j+(dt<0?1.5:-1.5),xt,U(xt),dt<0?0:Math.PI);r0(S,ce,H),ft+=dt*7}for(let nt=0;nt<3;nt++)fr(S,Zt(_,j+(H()-.5)*5,K+dt*(H()*1.2-.8),U(K)-.05,H()*6),H)}}if(!c&&!l){let j=[],Kt=[],U=[],vt=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let dt of[0,4.7])for(let ft=0;ft<8;ft++){let nt=E+Zn*ft/8,Mt=nt+Zn/8;for(let xt=0;xt<3;xt++){let ce=vt[xt],se=vt[xt+1];for(let[At,Wt]of[[nt,ce],[nt,se],[Mt,se],[nt,ce],[Mt,se],[Mt,ce]])j.push(...tt(_,At,dt+Wt[0],Wt[1])),Kt.push(xt===0?-.5:xt===2?.5:0,xt===1?1:.86,0),U.push(Wt[2],(At-E)/2.4)}}let _t=Yt(new Hn);_t.setAttribute("position",new an(j,3)),_t.setAttribute("normal",new an(Kt,3)),_t.setAttribute("uv",new an(U,2));let K=new fn(_t,I);K.receiveShadow=!0,_.g.add(K)}let kn=z("#9aa0a6"),zn=z("#6e5a4a"),Gn=z("#8d959e"),li=z("#7a3b2c");for(let j of l?[]:[-.84,.84,3.86,5.54])jt(S,_,E,P,[j+.04,0],[j-.04,0],kn),jt(S,_,E,P,[j+.04,-.17],[j+.04,0],zn),jt(S,_,E,P,[j-.04,0],[j-.04,-.17],zn);for(let j of l?[]:[E+30,E+90]){if(Ce(j,3)||c&&Ct.some(U=>Math.abs(U.s-j)<h+4))continue;let Kt=Ct.some(U=>Math.abs(U.s-j)<h+8);for(let[U,Q]of[[Kt?-9.3:-3.3,0],[Kt?13.6:8,4.7]]){let vt=Zt(_,j,U,0),_t=Math.sign(Q-U),K=Math.abs(Q-U),dt=(ft,nt)=>S.box(vt,_t>0?.1:-K-.2,_t>0?K+.2:-.1,ft,ft+nt,-.04,.04,Gn);S.box(vt,-.13,.13,-1.4,gr+.8,-.13,.13,Gn),dt(gr-.05,.08),dt(Vr+.32,.06),S.box(vt,_t>0?.2:-.65,_t>0?.65:-.2,gr-.16,gr+.14,-.09,.09,li)}}for(let j of l?[]:[0,4.7])for(let Kt of[E+30,E+90])for(let U=0;U<6;U++){let Q=U/6,vt=(U+1)/6,_t=Kt+60*Q,K=Kt+60*vt,dt=nt=>gr-4*nt*(1-nt)*1.05,ft=(Q+vt)/2;mt.push(...tt(_,_t,j,dt(Q)),...tt(_,K,j,dt(vt)),...tt(_,_t,j,Vr),...tt(_,K,j,Vr),...tt(_,(_t+K)/2,j,dt(ft)),...tt(_,(_t+K)/2,j,Vr))}if(c){let j=z("#cfcabf"),Kt=Nt(j,.72),U=-.9-c,Q=z("#45454b"),vt=K=>ge(K)>.02;jt(S,_,E,P,[7.9,-.28],[-3.2,-.28],Nt(j,.8));for(let[K,dt,ft,nt]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])jt(S,_,E,P,[dt,ft],[dt,nt],j),jt(S,_,E,P,[K,nt],[K,ft],j),jt(S,_,E,P,[dt,nt],[K,nt],Nt(j,1.07));jt(S,_,E,P,[8.2,-1.45],[8.2,-1.1],j),jt(S,_,E,P,[-3.5,-1.1],[-3.5,-1.45],j),jt(S,_,E,P,[5,-3.1],[8.2,-1.45],Kt),jt(S,_,E,P,[-3.5,-1.45],[-.3,-3.1],Kt),jt(S,_,E,P,[-.3,-3.1],[5,-3.1],Nt(Kt,.85));for(let K of[-.84,.84,3.86,5.54])for(let dt=E;dt<P;dt+=3)S.box(Zt(_,dt+1.5,K,0),-.3,.3,-.3,-.16,-1.05,1.05,Nt(j,.7));for(let K=Math.ceil(E/30)*30;K<P;K+=30){let dt=Zt(_,K,2.35,0),ft=vt(K)?w(K,2.35)-2:U-.4;for(let nt=0;nt<2;nt++){let Mt=nt?.85:1.25,xt=nt?1.45:1.1;S.box(dt,-xt,xt,ft,-4.5,-Mt,Mt,j)}for(let nt=0;nt<3;nt++){let Mt=1.7+nt*.85;S.box(dt,-Mt,Mt,-4.5+nt*.48,-4.02+nt*.48,-1.25,1.25,Nt(j,.97+nt*.03))}S.box(dt,-1.15,1.15,U,U+1.1,-1.35,1.35,z("#e5c33c"))}let _t=(K,dt,ft,nt)=>jt(S,_,E,P,[dt,U+ft],[K,U+ft],nt,15);if(a)!Ce(E+Zn/2,40)&&ge(E+Zn/2)<.02&&ge(E)<.02&&ge(P)<.02&&_t(-9.2,-5.4,.1,z("#a3967c"));else{for(let[K,dt]of[[-9.6,.6],[4.1,14.3]])_t(K,dt,.1,Q);_t(.6,4.1,.3,z("#8f9a6a"));for(let K of[.6,4.1])jt(S,_,E,P,K<2?[K,U+.3]:[K,U+.1],K<2?[K,U+.1]:[K,U+.3],z("#d9d4c6"),15);for(let[K,dt]of[[-12.6,-9.6],[14.3,17.3]]){_t(K,dt,.26,z("#b9b1a1"));let ft=K<0?dt:K;jt(S,_,E,P,K<0?[ft,U+.1]:[ft,U+.26],K<0?[ft,U+.26]:[ft,U+.1],z("#d9d4c6"),15)}for(let K=Math.ceil(E/8)*8;K<P;K+=8)for(let dt of[-6.2,-2.8,7.5,10.9])S.up(tt(_,K,dt-.08,U+.13),tt(_,K,dt+.08,U+.13),tt(_,K+3,dt+.08,U+.13),tt(_,K+3,dt-.08,U+.13),z("#ece8da"));for(let[K,dt]of[[-11.2,1],[15.9,-1]])for(let ft=Math.ceil(E/40)*40;ft<P;ft+=40){let nt=Zt(_,ft+10,K,U+.2);S.box(nt,-.08,.08,0,7,-.08,.08,z("#7d858e")),S.box(nt,dt>0?0:-2.4,dt>0?2.4:0,6.9,7.02,-.05,.05,z("#7d858e")),yt.box(nt,dt>0?1.5:-2.5,dt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),kt.push(...tt(_,ft+10,K+dt*2,U+7))}for(let K=0;K<(e.saver?2:6);K++){let dt=H()<.5?-10.2-H()*2:14.8+H()*2;fr(S,Zt(_,E+H()*Zn,dt,U+.26,H()*6.28),H)}}for(let K of ie){let dt=K.s-h,ft=K.s+h,nt=Math.max(dt,E),Mt=Math.min(ft,P),xt=z("#d3cfc6"),ce=z("#aab0b7"),se=z(a?a.line:(u&&u.c||["#2A7AD0"])[0]),At=z("#e9ecef"),Wt=z("#c9d0d6"),Xt=z("#8a929b");if(Mt>nt){for(let[$t,Te,Re]of[[-9.2,-1.78,1],[6.48,13.9,0]]){jt(S,_,nt,Mt,[Te,.82],[$t,.82],xt),jt(S,_,nt,Mt,[Te,-1.2],[Te,.82],ce),jt(S,_,nt,Mt,[$t,.82],[$t,-1.2],ce);let We=Re?Te-.75:$t+.6;jt(S,_,nt,Mt,[We+.18,.835],[We,.835],z("#f2c230"));let ze=Re?$t:Te,on=Re?-1:1,Oe=(je,ni,Pi)=>{jt(S,_,nt,Mt,[ze+.07,je],[ze+.07,ni],Pi),jt(S,_,nt,Mt,[ze-.07,ni],[ze-.07,je],Pi)};Oe(.82,1.9,At),Oe(1.9,2.1,se),Oe(4.5,4.75,se),jt(yt,_,nt,Mt,[ze+.03,2.1],[ze+.03,4.5],[.5,.62,.7]),jt(yt,_,nt,Mt,[ze-.03,4.5],[ze-.03,2.1],[.5,.62,.7]);let Tn=[];for(let je=0;je<=7;je++){let ni=je/7;Tn.push([Re?Vt(ze-1.1,.2,ni):Vt(4.5,ze+1.1,ni),Re?4.55+4.3*Math.sin(ni*1.45):4.55+4.3*Math.sin((1-ni)*1.45)])}for(let je=0;je<7;je++)jt(S,_,nt,Mt,Tn[je+1],Tn[je],Nt(At,.94+je%2*.04)),jt(S,_,nt,Mt,[Tn[je][0],Tn[je][1]-.14],[Tn[je+1][0],Tn[je+1][1]-.14],Nt(Wt,.9));for(let je=Math.ceil(nt/12)*12;je<Mt;je+=12){let ni=Zt(_,je,ze,0);S.box(ni,-.14,.14,-1.2,4.8,-.14,.14,Xt);for(let $r=0;$r<7;$r++){let Ks=Tn[$r],ba=Tn[$r+1],vi=tt(_,je,Ks[0],Ks[1]-.4),Li=tt(_,je,ba[0],ba[1]-.4),ps=.07;S.quad([vi[0],vi[1],vi[2]+ps],[Li[0],Li[1],Li[2]+ps],[Li[0],Li[1]+.3,Li[2]+ps],[vi[0],vi[1]+.3,vi[2]+ps],Xt),S.quad([Li[0],Li[1],Li[2]-ps],[vi[0],vi[1],vi[2]-ps],[vi[0],vi[1]+.3,vi[2]-ps],[Li[0],Li[1]+.3,Li[2]-ps],Xt)}let Pi=Re?ze+3:ze-3;yt.box(Zt(_,je+4,Pi,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),kt.push(...tt(_,je+4,Pi,5.5)),Math.round(je/12)%3===1&&S.box(Zt(_,je+6,Re?ze+1.1:ze-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,se)}}jt(S,_,nt,Mt,[13.9,-5.6],[13.9,-1.2],xt),jt(S,_,nt,Mt,[-9.2,-1.2],[-9.2,-5.6],xt),jt(S,_,nt,Mt,[-9.2,-5.6],[13.9,-5.6],Nt(xt,.6)),jt(S,_,nt,Mt,[13.97,-1.6],[13.97,-1.2],se),jt(S,_,nt,Mt,[-9.27,-1.2],[-9.27,-1.6],se);for(let[$t,Te]of[[-9.2,-1],[13.9,1]]){for(let Re=Math.ceil(nt/5)*5;Re<Mt-4;Re+=5){let We=tt(_,Re+.4,$t+Te*.04,-4.7),ze=tt(_,Re+4.4,$t+Te*.04,-4.7),on=[We,ze,[ze[0],-2.1,ze[2]],[We[0],-2.1,We[2]]];yt.quad(...Te>0?on:on.reverse(),[.86,.8,.62])}for(let Re=Math.ceil(nt/24)*24;Re<Mt;Re+=24)S.box(Zt(_,Re,$t-Te*1.1,0),-.55,.55,U,-5.6,-.55,.55,j)}let Pt=Math.round((Mt-nt)/5*(e.saver?.5:1));for(let $t=0;$t<Pt;$t++){let Te=nt+H()*(Mt-nt),Re=H()<.65?-7-H()*1.8:8.2+H()*5;fr(S,Zt(_,Te,Re,.82,H()*6.28),H)}}for(let[Pt,$t]of[[dt,-1],[ft,1]])if(Pt>=E&&Pt<P){let Te=Zt(_,Pt,2.35,0);for(let[Re,We]of[[-11.55,-4.2],[4.2,11.55]])S.box(Te,Re,We,-5.6,.82,-.12,.12,xt);S.box(Te,-11.55,11.55,-5.6,-3.1,-.12,.12,xt)}for(let[Pt,$t]of[[-9.2,-1],[13.9,1]])for(let Te=0;Te<12;Te++){let Re=K.s-10-Te*1.5;if(Re<E||Re>=P)continue;let We=Vt(-4.6,U,Te/12),ze=Zt(_,Re,Pt+$t*1.5,0);S.box(ze,-1.3,1.3,We-.7,We,-.8,.8,ce);for(let on of[-1.3,1.3])S.box(ze,on-.05,on+.05,We,We+1.1,-.8,.8,se);Te%3===0&&S.box(ze,-1.5,1.5,We+2.6,We+2.75,-2.4,2.4,At)}}}l&&ve(_,E,P,S,yt,mt,kt,ie,H,bt,ut,Yt,ln);for(let j of l?[]:ie){if(!c){let U=Math.max(j.s-h,E),Q=Math.min(j.s+h,P);if(Q>U){let vt=z("#c9c2b4"),_t=z("#9d968a"),K=z("#5b7f9d"),dt=z("#dfe6ea");for(let[nt,Mt,xt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){jt(S,_,U,Q,[Mt,.82],[nt,.82],vt),jt(S,_,U,Q,[Mt,-1],[Mt,.82],_t),jt(S,_,U,Q,[nt,.82],[nt,-1],_t);{let Pt=xt?Mt-.75:nt+.6;jt(S,_,U,Q,[Pt+.16,.835],[Pt,.835],z("#f2c230"))}let ce=xt?nt-.4:nt+.75,se=xt?Mt-.75:Mt+.4,At=(ce+se)/2,Wt=Math.max(U,j.s-95),Xt=Math.min(Q,j.s+95);Xt>Wt&&(jt(S,_,Wt,Xt,[se,4.75],[At,5.25],K),jt(S,_,Wt,Xt,[At,5.25],[ce,4.75],K),jt(S,_,Wt,Xt,[At,5.13],[se,4.63],dt),jt(S,_,Wt,Xt,[ce,4.63],[At,5.13],dt),jt(S,_,Wt,Xt,[se+.01,4.5],[se+.01,4.78],dt),jt(S,_,Wt,Xt,[ce-.01,4.78],[ce-.01,4.5],dt));for(let Pt=Math.ceil(U/15)*15;Pt<Q;Pt+=15)if(Math.abs(Pt-j.s)<96){let $t=Zt(_,Pt,At,.82);S.box($t,-.14,.14,0,4.3,-.14,.14,dt),S.box($t,-2.6,2.6,3.75,3.87,-.06,.06,dt),yt.box($t,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),kt.push(...tt(_,Pt,At-1.3,4.3)),Math.round(Pt/15)%2&&S.box(Zt(_,Pt+6,At,.82),-.35,.35,.05,.5,-1.2,1.2,z("#3f6f8f"))}else if(!xt||Pt<j.s||Pt>j.s+120){let $t=Zt(_,Pt,(nt+Mt)/2,.82);S.box($t,-.07,.07,0,4.6,-.07,.07,Gn),yt.box($t,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),kt.push(...tt(_,Pt,(nt+Mt)/2,5.2))}}let ft=Math.round((Q-U)/5*(e.saver?.5:1));for(let nt=0;nt<ft;nt++){let Mt=U+H()*(Q-U),xt=H()<.72?-3.1-H()*5:7.9+H()*5;(xt>0||Mt<j.s+84)&&fr(S,Zt(_,Mt,xt<0?Math.min(xt,-7.2):xt,.82,H()*6.28),H)}}if(j.s>=E&&j.s<P){let vt=bt===Ki.city,_t=Zt(_,j.s-18,-17.5,-.9),K=z(vt?"#e9d9b8":"#f0e4c8"),dt=vt?11:6,ft=vt?34:20;S.box(_t,-5.5,5.5,0,dt,-ft,ft,K),S.gable(_t,-6.4,6.4,dt,3,-ft-1,ft+1,z("#a6492f"),K),S.box(_t,5.5,6.6,dt*.45,dt*.45+.3,-ft,ft,z("#5b7f9d"));for(let nt=-ft+2;nt<ft-2;nt+=4)for(let Mt=1.2;Mt<dt-1.5;Mt+=3.6)Ws(yt,_t,5.54,1,Mt,Mt+1.9,nt,nt+1.7,H()<.8?1:.3)}}let Kt=(c?[[j.s-34,-8.7,1],[j.s-34,13.4,-1],[j.s+20,-8.7,1],[j.s+20,13.4,-1]]:[[j.s-88,-8.9,1],[j.s-88,13.4,-1],[j.s-20,13.4,-1],[j.s+46,-8.9,1],[j.s+46,13.4,-1],[j.s-122,-5.8,0],[j.s+126,-5.8,0]]).filter(U=>U[0]>=E&&U[0]<P);if(Kt.length){let U=Yt(I_(j.en,j.mr)),Q=Yt(new $i({map:U,emissive:"#ffffff",emissiveMap:U,emissiveIntensity:0})),vt=Yt(new Zi(4.6,1.44));at.push(Q);for(let[_t,K,dt]of Kt){let ft=Zt(_,_t,K,.82);for(let nt of[0,Math.PI]){let Mt=new fn(vt,Q);Mt.rotation.y=dt*Math.PI/2-Math.atan2(ft.rz,ft.rx)+nt,Mt.position.set(ft.x+Math.sin(Mt.rotation.y)*.02,2.95,ft.z+Math.cos(Mt.rotation.y)*.02),_.g.add(Mt)}for(let nt of[-2.1,2.1])dt?S.box(ft,-.06,.06,0,2.8,nt-.06,nt+.06,Gn):S.box(ft,nt-.06,nt+.06,0,2.8,-.16,-.05,Gn)}}}let Cn=W(ut,"sea")>.1,Is=(j,Kt,U)=>{if(ge(j)>.02&&!(Math.abs(Kt)>40&&me.some(Q=>Q[3]==="f"||Q[2]>20&&Math.abs(j-(Q[0]+Q[1])/2)>26))||ae.some(Q=>Math.abs(Q-j)<9+U)||bt.lag&&Kt<-32&&Kt>-190)return!1;if(l){let Q=qt(j);return Kt>-43-U&&Kt<Q.XR+16+U&&ie.some(vt=>Math.abs(vt.s-j)<h+25)?!1:Kt<-16-U-(Q.ty==="city"&&U>3?16:0)||Kt>Q.XR+3+U+(Q.ty==="city"&&U>3?14:0)}return Kt>-34-U&&Kt<20+U&&ie.some(Q=>Math.abs(Q.s-j)<h+25)?!1:Kt<-33-U||Kt>14.5+U},Yn=(j,Kt)=>{for(let U=0;U<6;U++){let Q=E+H()*Zn,vt=H(),_t=l?H()<.5?-(16.1+j+vt*vt*Kt):qt(Q).XR+3.1+j+vt*vt*(Cn?16:Kt):H()<.5?-(33.1+j+vt*vt*Kt):14.6+j+vt*vt*(Cn?16:Kt);if(Is(Q,_t,j))return[Q,_t]}return null},_o=Math.round(W(ut,"tr")*g*(ie.length?.7:1));for(let j=0;j<_o;j++){let Kt=Yn(1.5,bt.tr>100?330:260);if(Kt){let U=w(...Kt);if(bt.sn&&U>bt.sn*.8)continue;s0(S,...tt(_,Kt[0],Kt[1],U-.15),bt,H()<bt.palm,H,Math.abs(Kt[1])>90)}}for(let j=0;j<26*g;j++){let Kt=Yn(0,50);Kt&&w_(S,...tt(_,Kt[0],Kt[1],w(...Kt)-.1),bt,H)}for(let j=0;j<70*g;j++){let Kt=E+H()*Zn,U=l?H()<.6?qt(Kt).XL-1.6-(qt(Kt).ty==="city"?3:0)-H()*14:qt(Kt).XR+1.6+(qt(Kt).ty==="city"?3:0)+H()*6:H()<.75?-6.6-H()*24:11.4+H()*5;if(ge(Kt)>.02||Ce(Kt,1)||ae.some(ft=>Math.abs(ft-Kt)<5)||ie.some(ft=>Math.abs(ft.s-Kt)<h+25))continue;let[Q,vt,_t]=tt(_,Kt,U,w(Kt,U)-.05),K=Nt(z(Sn(bt.lf,H)),1+H()*.5),dt=.3+H()*.5;for(let ft=0;ft<3;ft++){let nt=H()*6.28,Mt=Math.cos(nt)*.35,xt=Math.sin(nt)*.35,ce=[Q+Mt*1.4,vt+dt,_t+xt*1.4];S.tri([Q-xt*.4,vt,_t+Mt*.4],[Q+xt*.4,vt,_t-Mt*.4],ce,K,[0,1,0]),S.tri([Q+xt*.4,vt,_t-Mt*.4],[Q-xt*.4,vt,_t+Mt*.4],ce,K,[0,1,0])}}for(let j=0,Kt=bt.hs*(.5+H());j<Kt;j++){let U=Yn(6,120);U&&E_(S,yt,Zt(_,U[0],U[1],w(...U),(H()-.5)*.9+(H()<.5?0:1.57)),H)}for(let[j,Kt,U]of bt.ex||[])for(let Q=0,vt=Kt*(.4+1.2*H())+H()|0;Q<vt;Q++){let _t=j==="turbine",K=Yn(j==="rock"||j==="cow"||j==="camel"?1:j==="gopuram"||j==="dome"?14:_t?120:9,_t?240:j==="cow"?28:j==="rock"?70:60);if(!K)continue;let dt=w(...K);Math.abs(dt-w(K[0],K[1]+3))>2.4&&j!=="rock"||Lh[j](S,Zt(_,K[0],K[1],dt,_t?(H()-.5)*.5:j==="cow"||j==="camel"||j==="rock"?H()*6.28:H()<.5?0:1.57),H,U)}for(let j of Ft)j[0]>=E&&j[0]<P&&Lh[j[2]](S,Zt(_,j[0],j[1],w(j[0],j[1])-1),H);if(H()<W(ut,"wf")&&!ie.length){let j=E+20+H()*80;if(!ge(j)&&!Ce(j,40)){let Kt=[200,170,145,120,100,86,74,62,52,42,34],U=w(j,200),Q=1.6+H()*1.6;for(let vt=0;vt<Kt.length-1;vt++){let _t=w(j,Kt[vt])+.5,K=w(j,Kt[vt+1])+.5;_t-K>1.5&&S.up(tt(_,j-Q,Kt[vt],_t),tt(_,j+Q,Kt[vt],_t),tt(_,j+Q*1.2,Kt[vt+1],K),tt(_,j-Q*1.2,Kt[vt+1],K),Nt([.86,.93,.97],.9+H()*.12))}}}for(let j=0;j<bt.tw*(e.saver?.5:1);j++){let Kt=Yn(12,260);Kt&&R_(S,yt,Zt(_,Kt[0],Kt[1],w(...Kt),(H()-.5)*.3),H)}if(bt===Ki.city&&!c&&!l&&!ie.length&&!wt.some(j=>j[1]+80>E&&j[0]-80<P))for(let j of[-31,13.2]){let Kt=z("#b3a994");jt(S,_,E,P,[j+.12,-1],[j+.12,1.1],Kt,30),jt(S,_,E,P,[j-.12,1.1],[j-.12,-1],Kt,30),jt(S,_,E,P,[j+.12,1.1],[j-.12,1.1],Nt(Kt,1.1),30)}_.T=_.T.map(([j,Kt])=>{if(!he){let Q=new Le;Lh.rotor(Q),_i.push(he=Q.geo())}let U=new fn(he,X);return U.castShadow=!0,U.position.set(j.x,j.y+63,j.z),U.rotation.y=-Math.atan2(j.rz,j.rx),U.userData.a=Kt,_.g.add(U),U});{let j=new fn(Yt(S.geo()),X);j.castShadow=j.receiveShadow=!0,_.g.add(j)}yt.empty||_.g.add(new fn(Yt(yt.geo()),y));let qn=(j,Kt,U)=>{let Q=Yt(new Hn);Q.setAttribute("position",new an(j,3)),_.g.add(new Kt(Q,U))};qn(mt,Vo,Z),kt.length&&!e.saver&&qn(kt,Ho,lt),p.add(_.g),gt.set(v,_)}function sn(v){p.remove(v.g);for(let _ of v.own){_.dispose();let E=at.indexOf(_);E>=0&&at.splice(E,1)}gt.delete(v.i)}function xe(v,_){let E=Math.floor((v-m)/Zn),P=Math.floor((v+x)/Zn),S=Math.floor(v/Zn);for(let yt of[...gt.values()])(yt.i<E-1||yt.i>P+1)&&sn(yt);for(let yt=0,mt=0;yt<=P-S&&mt<_;yt++)for(let kt of yt?[S+yt,S-yt]:[S])kt>=E&&kt<=P&&!gt.has(kt)&&mt<_&&(Ve(kt),mt++)}let fe=i.rake||null,Qe=u?u.L:0,be=u?u.n:fe?fe.cars.length+1:8,vn=fe&&fe.goods?h0:Ui,Fn=fe&&fe.goods?p_:os,as=fe&&fe.goods?.64:Af,Gr=fe&&fe.dual?Hs*2+.02:Hs,Ts=fe&&fe.dual,Vr=Ts?7.03:5.53,gr=Ts?8.2:7.1,rn=l?(ia[l.kind]||ia.ord).L:u?be*Qe+(be-1)*os:fe?Gr+as-Fn+(be-1)*(vn+Fn)+(fe.rear?Af+Hs:0):be*mr+(be-1)*oa,cs=l?(ia[l.kind]||ia.ord).fl:fe||u?kr:1.1,la=l?.85:u?1.9:fe?{hood:3.5,dual:2.25}[fe.eng.k]||2.45:fi?xi+Qi*.2:1.7,Si=[],_i=[],$e=v=>(_i.push(v),v),ha=null,ls=null,Zs=[],vc=0,pi=!e.saver,hs=[],xr=[],Hr=new ar({vertexColors:!0,roughness:.6,metalness:.2}),ua=fe||u||l?[1,1,1]:Gh(i.livery)(1-.285),Mc=ua[0]*.3+ua[1]*.59+ua[2]*.11,F=!fe&&!u&&!l&&(a?!!a.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),ht=new ar({map:fe?$e(fe.goods?(ha=x_(fe.cars)).t:S_(fe.name)):F?$e(D_(Mc>.35?"#10204a":"#f6f8fb",a&&a.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(l)Se();else if(u)Jt();else if(fe)Bt();else{let v=mt=>{let kt=(H,ut,bt)=>H.empty?null:[$e(H.geo()),ut,bt];return{m:[kt(mt.body,R,1),kt(mt.det,R,0),kt(mt.gls,A,0),kt(mt.glow,O,-1),mt.led.length?[$e(Sf(mt.led,.024)),L,-1]:null,F&&mt.name.length?[$e(Sf([1,-1].map(H=>[H,mt.name[0][0],mt.name[0][1],xi+.24*Qi,xi+.33*Qi]),.012)),ht,-1]:null].filter(Boolean),r:$e(mt.doorR.geo()),l:$e(mt.doorL.geo()),h:mt.lamp.empty?null:$e(mt.lamp.geo()),t:mt.tail.empty?null:$e(mt.tail.geo()),bg:mt.bg,dz:mt.dz}},_=v(t0(i.livery,!0,pi)),E=v(t0(i.livery,!1,pi)),P=$e(wf().geo()),S=$e(f_(pi).geo()),yt=$e(new Zi(3.2,mr-2));yt.rotateX(-Math.PI/2);for(let mt=0;mt<be;mt++){let kt=mt===be-1,H=mt===0||kt?_:E,ut=new si,bt=new si,ie=(le,ue,Ae)=>{let Be=new fn(le,ue);return Be.castShadow=Ae>0,Be.receiveShadow=Ae>=0,bt.add(Be),Be};for(let le of H.m)ie(...le);let Yt=ie(H.r,R,1),te=ie(H.l,R,1);if(H.h&&ie(H.h,mt?Rt:it,-1),H.t&&ie(H.t,mt?Rt:B,-1),(mt===2||mt===5)&&ie(P,R,1),kt&&(bt.rotation.y=Math.PI),ut.add(bt),!kt){let le=new fn(S,R);le.castShadow=le.receiveShadow=!0,le.position.z=mr/2+oa/2,ut.add(le)}for(let le of[-3.5,3.5]){let ue=new fn(yt,St);ue.position.set(le,-.12,0),ut.add(ue)}p.add(ut);let ee={g:ut,d:kt?Yt:te,off:rn/2-mr/2-mt*(mr+oa)};Si.push(ee);for(let le of H.bg)hs.push({c:ee,z:kt?-le:le,ax:[-ws,ws],k:1});for(let le of H.dz)xr.push(ee.off-(kt?-le:le))}}function Jt(){let v=u,_={},E=$e(e0(pi).geo()),P=$e(wf("#8a3a30").geo()),S=$e(new Zi(3.2,Qe-2)),yt=be-1;S.rotateX(-Math.PI/2);for(let mt=0;mt<be;mt++){let kt=mt===0?-1:mt===yt?1:0,H=v.dz?!1:v.me?mt===1||be>3&&mt===be-2:mt%3===1,ut=kt+"|"+(H?1:0)+"|"+(kt?0:mt%2),bt=new si,ie=(ee,le,ue)=>{let Ae=new fn(ee,le);return Ae.castShadow=ue>0,Ae.receiveShadow=ue>=0,bt.add(Ae),Ae},Yt=_[ut]||(_[ut]=(()=>{let ee=v_(v,kt,pi,H,mt+2),le=ue=>ue.empty?null:$e(ue.geo());return{...ee,G:[[le(ee.body),R,1],[le(ee.det),R,0],[le(ee.gls),A,0],[le(ee.glow),O,-1],[le(ee.lamp),kt<0?it:B,-1],[le(ee.tail),kt>0?Rt:B,-1]].filter(ue=>ue[0]),A:le(ee.lA),B2:le(ee.lB)}})());for(let ee of Yt.G)ie(...ee);if(Yt.ledP){let ee=new Hn,le=[];for(let ue of[0,1,2,0,2,3])le.push(...Yt.ledP[ue]);ee.setAttribute("position",new an(le,3)),ee.setAttribute("uv",new an([0,0,1,0,1,1,0,0,1,1,0,1],2)),ie($e(ee),L,-1)}H&&ie(P,R,1),mt<yt&&(ie(E,R,1).position.z=Qe/2+os/2);for(let ee of[-3.5,3.5])ie(S,St,-1).position.set(ee,-.12,0);let te={g:bt,off:rn/2-Qe/2-mt*(Qe+os),sl:Yt.A?[ie(Yt.A,R,0),ie(Yt.B2,R,0)]:null};p.add(bt),Si.push(te);for(let ee of Yt.bg)hs.push({c:te,z:ee,ax:[-ws,ws],k:1});for(let ee of Yt.DC)xr.push(te.off-ee)}}function Bt(){let v={},_=$e(new Zi(3.2,Ui-2)),E=$e(e0(pi).geo()),P=(kt,H,ut,bt)=>{let ie=new fn(H,ut);return ie.castShadow=bt>0,ie.receiveShadow=bt>=0,kt.add(ie),ie},S=(kt,H,ut)=>{for(let[bt,ie,Yt]of ut)if(bt&&!bt.empty){let te=H+ut.indexOf(ut.find(ee=>ee[0]===bt));P(kt,v[te]||(v[te]=$e(bt.geo())),ie,Yt)}};_.rotateX(-Math.PI/2);let yt=M_(fe.eng,pi);for(let kt of fe.rear?[0,1]:Ts?[0,2]:[0]){let H=new si,ut=H;if(kt===1&&(H.rotation.y=Math.PI),S(ut,"e",[[yt.body,R,1],[yt.det,R,1],[yt.gls,A,0],[yt.lamp,kt?B:it,-1],[yt.tail,kt===1?Rt:B,-1],[yt.lampB,B,-1]]),yt.elec){let Yt=$e(wf("#b8362a",Vr).geo()),te=P(ut,Yt,R,1);te.position.z=Hs/2-4.2;{let ee=new Le,le=z("#b8362a"),ue=ki+Br;ee.box(ot,-.75,.75,ue-.05,ue+.2,-.9,.9,le);for(let Ae of[-.45,.45])ee.box(ot,Ae-.05,Ae+.05,ue+.24,ue+.32,-.8,.75,le),ee.box(ot,Ae-.03,Ae+.03,ue+.34,ue+.4,-.75,.4,le);for(let Ae of[-.15,.15])ee.box(ot,-.9,.9,ue+.42,ue+.48,Ae-.05,Ae+.05,le);P(ut,$e(ee.geo()),R,1).position.z=-Hs/2+4.2}}let bt=new si;bt.add(H),p.add(bt);let ie={g:bt,off:kt===1?Hs/2-rn/2:rn/2-Hs/2-(kt?Hs+.02:0),h:8};Si.push(ie);for(let Yt of yt.bg)hs.push({c:ie,z:Yt,ax:[-aa,0,aa],k:Cf/Ys,e:1})}if(fe.goods){fe.cars.forEach((kt,H)=>{let ut=g_(kt,pi,H===fe.cars.length-1),bt=new si,ie=__(ut.mk,ha.at);S(bt,"w"+H,[[ut.body,R,1],[ut.det,R,1],[ut.gls,A,0],[ut.glow,O,-1],[ut.tail,Rt,-1]]),ie&&P(bt,$e(ie),ht,-1);let Yt={g:bt,off:rn/2-Gr-as-vn/2-H*(vn+Fn)};p.add(bt),Si.push(Yt);for(let te of ut.bg)hs.push({c:Yt,z:te,ax:[-kh,kh],k:1})});return}let mt={};fe.cars.forEach((kt,H)=>{let ut=H===fe.cars.length-1,bt=ut&&!fe.rear,ie=H%2,Yt=kt.id+(bt?"L":"")+(kt.van?"":ie),te=mt[Yt]||(mt[Yt]=d_(kt,pi,bt,H+3)),ee=new si;if(S(ee,"c"+Yt,[[te.body,R,1],[te.det,R,0],[te.gls,A,0],[te.glow,O,-1],[te.tail,Rt,-1]]),te.name.length){let ue="n"+te.ny;P(ee,v[ue]||(v[ue]=$e(Sf([1,-1].map(Ae=>[Ae,...te.name[0],...te.ny]),0,Bh+.02))),ht,-1)}ut||(P(ee,E,R,1).position.z=Ui/2+os/2);for(let ue of[-3.5,3.5])P(ee,_,St,-1).position.set(ue,-.12,0);let le={g:ee,off:rn/2-Hs-Af-Ui/2-H*(Ui+os),leaf:[]};if(te.leaf){let ue="l"+Yt;v[ue]=v[ue]||$e(te.leaf.geo());for(let Ae of te.DD){let Be=P(ee,v[ue],R,0);Be.position.set(-Bh+.06,0,Ae-ur),le.leaf.push(Be)}}p.add(ee),Si.push(le);for(let ue of te.bg)hs.push({c:le,z:ue,ax:[-ws,ws],k:1});for(let ue of te.DD)xr.push(le.off-ue)})}let Gt=new Bs($e((fe&&fe.goods?m_:u_)(pi).geo()),Hr,Math.max(1,hs.filter(v=>!v.e).length)),we=fe?new Bs($e(b_(pi).geo()),Hr,fe.rear||Ts?4:2):null,De=new Bs($e(h_(pi?28:14).geo()),Hr,Math.max(1,hs.reduce((v,_)=>v+_.ax.length,0))),de=new bn,ye=new bn,Fe=0;for(let v of[Gt,De,we])v&&(v.frustumCulled=!1,v.receiveShadow=!0,p.add(v),_i.push(v));l&&(Gt.visible=De.visible=!1),_i.push(Hr,ht,A,L,B,Ot,Ht);let en=()=>{let v=t&&(t.halt>=0||t.red||t.kmh<ts*3.6/(rt/1e3)-4);Ot.color.set(v?"#ff2a20":"#7a1512")};function dn(v){v>0&&v<20&&(Fe=(Fe+Math.min(v/Ys,.42))%6.2832);let _=0,E=0,P=0;if(ls){vc+=Ye(v,-.2,.2),Zs.forEach((S,yt)=>{let mt=S.c.g.rotation.y,kt=Math.sin(mt),H=Math.cos(mt),ut=S.c.g.position;ye.makeRotationX(-(vc/S.r)%6.2832).scale({x:S.w,y:S.r*2,z:S.r*2}),de.makeRotationY(mt).setPosition(ut.x+H*S.x+kt*S.z,S.r,ut.z-kt*S.x+H*S.z).multiply(ye),ls.setMatrixAt(yt,de)}),ls.instanceMatrix.needsUpdate=!0;return}for(let S of hs){let yt=S.c.g.rotation.y,mt=Math.sin(yt),kt=Math.cos(yt),H=S.c.g.position;de.makeRotationY(yt).setPosition(H.x+mt*S.z,0,H.z+kt*S.z),S.e?we.setMatrixAt(P++,de):Gt.setMatrixAt(E++,de),ye.makeRotationX(-Fe),S.k!==1&&ye.scale({x:1,y:S.k,z:S.k});for(let ut of S.ax){let bt=S.z+ut;de.makeRotationY(yt).setPosition(H.x+mt*bt,Ys*S.k,H.z+kt*bt).multiply(ye),De.setMatrixAt(_++,de)}}we&&(we.instanceMatrix.needsUpdate=!0),Gt.instanceMatrix.needsUpdate=De.instanceMatrix.needsUpdate=!0}let Ne=3.4,cn=[],Nn=()=>Math.max(1,cn.length);{let v=e.saver?2:1;for(let _=0;_<xr.length;_+=v)for(let E=0;E<7;E++)cn.push([_,E])}let wn=v=>{let _=new Le;return v(_),$e(_.geo())},An=[1,1,1],ai=new $i({vertexColors:!0}),Pe=(v,_)=>{let E=new Bs(v,ai,_);return E.frustumCulled=!1,E.castShadow=!e.saver,E.visible=!1,E.setColorAt(0,new qe),p.add(E),_i.push(E),E},$n=Pe(wn(v=>{v.box(ot,-.2,.2,.8,1.4,-.12,.12,An),v.box(ot,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),Nn()),pn=Pe(wn(v=>{Bn(v,0,0,1.46,1.66,.105,8,An),Bn(v,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),Nn()),Fi=Pe(wn(v=>v.box(ot,-.075,.075,-.8,.02,-.085,.085,An)),Nn()*2),Wn=Pe(wn(v=>{v.box(ot,-.05,.05,-.56,0,-.06,.06,An)}),Nn()*2),Es=Pe(wn(v=>{v.box(ot,-.17,.17,.1,.62,-.11,.11,An),v.box(ot,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),Nn()),us=[$n,pn,Fi,Wn,Es];_i.push(ai);let wi=l?.16:.82,Xe={i:-1,ti:-1e3,T:0},En=new bn,ti=new bn().makeScale(0,0,0),Dn=-1;function ei(v){if(t.halt>=0||t.done){let H=t.done?t.st.length-1:t.halt,ut=t.done?1e3:t.wait?t.wait*3600:60;Xe.i!==H||!Xe.in?Xe={i:H,ti:t.done?ts>1?0:1e3:ut-t.left*3600,T:ut,in:1}:Xe.ti=t.done?Xe.ti+v:ut-t.left*3600}else{Xe.in=0;let H=-1,ut=520;Ct.forEach((bt,ie)=>{let Yt=Math.abs(bt.s-Ue);Yt<ut&&(!t.stops||t.stops[ie])&&(ut=Yt,H=ie)}),H!==Xe.i?Xe={i:H,ti:H>=0&&Ct[H].s<Ue-2?1e3:-1e3,T:60}:Xe.ti>-999&&(Xe.ti+=v)}let _=cn.length>0&&Xe.i>=0&&Math.abs(Ct[Xe.i].s-Ue)<520&&gn!==3&&!(l&&_e(Ct[Xe.i])==="toll");for(let H of us)H.visible=_;if(!_)return;let E=Xe.i,P=Ct[E].s,S=Xe.ti,yt=Dn!==E,mt=new qe,kt=H=>{let ut=z(H);return mt.setRGB(ut[0],ut[1],ut[2])};cn.forEach(([H,ut],bt)=>{let ie=qn=>Ke(E*131+H*17+ut*5,qn),Yt=E===0?0:1+Math.floor(Ke(E*7+H,3)*3),te=E===Ct.length-1?0:1+Math.floor(Ke(E*5+H,8)*4),ee=ut<3,le=ee?ut:ut-3,ue=Ye((Xe.T-Ne-4)/(1+Yt+te*1.1+1),.25,1),Ae=pc(P,xr[H]),Be=Ke(E,H)<.5?1:-1;if(yt){$n.setColorAt(bt,kt(Jn[ie(1)*Jn.length|0])),pn.setColorAt(bt,kt(Ii[ie(2)*Ii.length|0]));let qn=kt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][ie(3)*4|0]);Fi.setColorAt(bt*2,qn),Fi.setColorAt(bt*2+1,qn);let j=kt(Jn[ie(1)*Jn.length|0]).multiplyScalar(.88);Wn.setColorAt(bt*2,j),Wn.setColorAt(bt*2+1,j),Es.setColorAt(bt,kt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][ie(4)*4|0]))}let ln=qn=>{if(ee){if(le>=Yt)return null;let K=qn-Ne-.3-le*ue;if(K<0)return null;let dt=P-(l?14:18)+(ie(5)-.5)*9,ft=-3.7-ie(6)*.6,nt=1.15+ie(7)*.4;if(K<1){let Xt=K;return[Ae+(ie(8)-.5)*.3,Vt(-1,-2.7,Xt),Xt<.42?cs:wi]}let Mt=2.2/nt,xt=K-1;if(xt<Mt){let Xt=xt/Mt;return[Vt(Ae,Ae+Math.sign(dt-Ae)*1.4,Xt),Vt(-2.7,ft,Xt),wi]}let ce=Ae+Math.sign(dt-Ae)*1.4,se=Math.abs(dt-ce),At=(xt-Mt)*nt;if(At<se)return[ce+Math.sign(dt-ce)*At,ft,wi];let Wt=At-se;return Wt<5?[dt,ft-Wt,wi]:null}if(le>=te)return null;let j=(qn-Ne-.3-(Yt+.4)*ue)/(1.1*ue),Kt=j<=0?0:Math.floor(j)+yn(0,.5,j%1),U=K=>[Ae+Be*(.75+K*.68),-2.75-K%2*.1,wi],Q=le-Math.min(Kt,le);if(j>le){let K=j-le;if(K>=1)return null;let dt=U(0);return K<.45?[Vt(dt[0],Ae,K/.45),Vt(dt[1],-2.45,K/.45),wi]:[Ae,Vt(-2.45,-.9,(K-.45)/.55),K>.62?cs:wi]}let vt=yn(-3,2.2,qn),_t=U(Q);return[Vt(Ae+(ie(9)-.5)*5,_t[0],vt),Vt(-3.1-ie(10)*1.5,_t[1],vt),wi]},mn=ln(S);if(!mn||Math.abs(mn[0]-Ue)>420){for(let qn of[$n,pn,Es])qn.setMatrixAt(bt,ti);for(let qn of[Fi,Wn])qn.setMatrixAt(bt*2,ti),qn.setMatrixAt(bt*2+1,ti);return}let kn=ln(S+.12),zn=hn(mn[0],mn[1],mn[2]+Si[0].g.position.y*0),Gn=kn&&hn(kn[0],kn[1],0),li=Gn?Math.hypot(Gn.x-zn.x,Gn.z-zn.z)/.12:1,Cn=li>.15,Is=.9+ie(11)*.16,Yn=Gn&&Cn?Math.atan2(Gn.x-zn.x,Gn.z-zn.z):Math.PI/2+(S<-2?(ie(12)-.5)*2.4:0),_o=Cn?Math.sin(Vi*7.5+bt)*.5:0;de.makeRotationY(Yn).scale({x:Is,y:Is,z:Is}).setPosition(zn.x,zn.y,zn.z),$n.setMatrixAt(bt,de),pn.setMatrixAt(bt,de);for(let qn of[0,1]){let j=qn?-1:1;ye.makeRotationX(_o*j).setPosition(j*.1,.8,0),En.multiplyMatrices(de,ye),Fi.setMatrixAt(bt*2+qn,En),ye.makeRotationX(-_o*j*.8).setPosition(j*.255,1.37,0),En.multiplyMatrices(de,ye),Wn.setMatrixAt(bt*2+qn,En)}ie(13)<.5?(ye.makeTranslation(.36,0,Cn?-.25:0),En.multiplyMatrices(de,ye),Es.setMatrixAt(bt,En)):Es.setMatrixAt(bt,ti)}),Dn=E;for(let H of us)H.instanceMatrix.needsUpdate=!0,yt&&(H.instanceColor.needsUpdate=!0)}let Gi=l?e.saver?12:30:0,ho=l?e.saver?8:16:0,uo=Math.max(1,Gi+ho),bc=l?Pe($n.geometry,uo):null,Sc=l?Pe(pn.geometry,uo):null,wc=l?Pe(Fi.geometry,uo*2):null,fa=l?Pe(Wn.geometry,uo*2):null,da=l?Pe(wn(v=>{v.box(ot,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),v.box(ot,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),uo):null,Vh=[bc,Sc,wc,fa,da],Pf=!1,Lf=(v,_)=>!(qt(v).ty!=="city"||Ce(v,10)||ge(v)>.02);function p0(){let v=gn!==3||e.saver===!1;for(let H of Vh)H.visible=v;if(!v)return;let _=new qe,E=H=>{let ut=z(H);return _.setRGB(ut[0],ut[1],ut[2])},P=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],S=H=>{for(let ut of[bc,Sc,da])ut.setMatrixAt(H,ti);for(let ut of[wc,fa])ut.setMatrixAt(H*2,ti),ut.setMatrixAt(H*2+1,ti)},yt=(H,ut,bt,ie,Yt,te,ee)=>{let le=hn(ut,bt,ie),ue=.9+Ke(H,61)*.16,Ae=te>2,Be=Ae?11:7.2,ln=te?Math.sin(Vi*Be+H*1.7)*(Ae?.95:.5):0,mn=Ae?Math.abs(Math.sin(Vi*Be+H*1.7))*.09:0,kn=ra(ut);de.makeRotationY(Yt==null?0:Yt+Math.atan2(kn,-1)-Math.PI).scale({x:ue,y:ue,z:ue}).setPosition(le.x,le.y+mn,le.z),bc.setMatrixAt(H,de),Sc.setMatrixAt(H,de);let zn=ee?yn(-.2,.7,Math.sin(Vi*1.5+H*2.3)):0;for(let Gn of[0,1]){let li=Gn?-1:1;if(ye.makeRotationX(ln*li).setPosition(li*.1,.8,0),En.multiplyMatrices(de,ye),wc.setMatrixAt(H*2+Gn,En),ee&&!Gn){let Cn=-.95-zn*1.15;ye.makeRotationX(Cn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),En.multiplyMatrices(de,ye),fa.setMatrixAt(H*2,En),ye.makeTranslation(.2,1.36-Math.cos(Cn)*.4+.03,.03-Math.sin(Cn)*.4),En.multiplyMatrices(de,ye),da.setMatrixAt(H,En)}else ye.makeRotationX(Ae?-.9-ln*li*.8:ee?-.75:-ln*li*.8).setPosition(li*.255,1.37,0),En.multiplyMatrices(de,ye),fa.setMatrixAt(H*2+Gn,En)}ee||da.setMatrixAt(H,ti)};if(!Pf){Pf=!0;for(let H=0;H<uo;H++){let ut=bt=>Ke(H*97+31,bt);bc.setColorAt(H,E(Jn[ut(1)*Jn.length|0])),Sc.setColorAt(H,E(Ii[ut(2)*Ii.length|0])),da.setColorAt(H,_.setRGB(1,1,1));for(let bt of[0,1])wc.setColorAt(H*2+bt,E(P[ut(3)*4|0])),fa.setColorAt(H*2+bt,E(Jn[ut(1)*Jn.length|0]).multiplyScalar(.88))}for(let H of Vh)H.instanceColor.needsUpdate=!0}let mt=210;for(let H=0;H<Gi;H++){let ut=ln=>Ke(H*53+11,ln),bt=H%6===5,ie=H%6===2,Yt=ut(1)<.5?1:-1,te=bt?2.7+ut(2)*.8:1.05+ut(2)*.5,ee=Ue-70+((ut(3)*mt+Yt*te*Vi-Ue)%mt+mt)%mt,le=ut(4)<.55;if(!Lf(ee)){S(H);continue}let ue=qt(ee),Ae=le?ue.XL-.5-ut(5)*.85:ue.XR+.5+ut(5)*.85,Be=.17;if(le){let ln=0;for(let mn of Ct)_e(mn)==="bus"&&(ln=Math.max(ln,yn(h+16,h,Math.abs(mn.s-ee))));ln>0&&(Ae=Vt(Ae,-8.3,ln),Ae<ue.XL-3&&(Be=ln>=1?.16:-.06))}yt(H,ee,Ae,Be,Yt>0?0:Math.PI,te,ie)}let kt=Math.round(Ue/Fh);for(let H=0;H<ho/4;H++){let ut=kt-1+H,bt=a0(ut),ie=(ut%4+4)%4;for(let Yt=0;Yt<4;Yt++){let te=Gi+(ie*4+Yt)%ho;if(!bt||!Lf(bt.s)||bt.l&&Ct.some(Be=>Math.abs(Be.s-bt.s)<h+16)||Ct.some(Be=>_e(Be)==="toll"&&Math.abs(Be.s-bt.s)<70)){S(te);continue}let ee=qt(bt.s),le=bt.l?-1:1,ue=bt.l?ee.XL:ee.XR,Ae=bt.l?Math.PI/2:-Math.PI/2;Yt===0?yt(te,bt.s,ue+le*3.35,0,-Ae,0,1):yt(te,bt.s+(Yt-2)*.95,ue+le*(1.55+Ke(ut,Yt+50)*.25),.17,Ae+(Yt-2)*.45*le,0,1)}}for(let H of Vh)H.instanceMatrix.needsUpdate=!0}let Ac=[],m0=7;if(l){let v=new $i({vertexColors:!0});_i.push(v);let _={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},E=e.saver?8:22,P=l.kind==="city"||l.kind==="ecity";for(let S=0;S<E+3;S++){let yt=0,mt=()=>Ke(S*13+7+m0,++yt),kt=S>=E?_.x:P?_.city:S%3?_.x:_.v,H=kt[S%8],ut=new Le,bt=gc(ut,{...ot},mt,H),ie=new si,Yt=new fn($e(ut.geo()),v),te=new Le,ee=new Le;Yt.castShadow=!0,ie.add(Yt);for(let Ae of bt[1]?[bt[1],-bt[1]]:[0])te.box(ot,bt[0],bt[0]+.03,bt[2],bt[2]+.14,Ae-.12,Ae+.12,[1,1,1]);ie.add(new fn($e(te.geo()),it)),p.add(ie);let le=S>=E,ue=le||S%5>2;Ac.push({m:ie,ty:H,own:le?S-E+1:0,fw:ue,j:S%3+(S%7===3?1:0),v:(ue?1:-1)*((H==="auto"||H==="scoot"?9:H==="truck"||H==="bus"?13:18)+Ke(S,4)*5),q:Ke(S,9)*700,gap:0})}}else if(i.metro){let v=new $i({vertexColors:!0}),_=E=>{let P=0;return()=>Ke(E*13+7,++P)};_i.push(v);for(let E=0;E<(e.saver?8:18);E++){let P=new Le;r0(P,{...ot},_(E));let S=new fn($e(P.geo()),v),yt=E%2===0;S.castShadow=!0,p.add(S),Ac.push({m:S,x:(yt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(E>>1)%3],v:(yt?1:-1)*(8+Ke(E,4)*6),q:Ke(E,9)*640})}}function g0(v){let _=fo&&t.jam,E=t.halt>=0||t.done||ts<1.5;for(let P of Ac){let S,yt;if(P.own){if(_){P.m.visible=!1,P.gap=420,P.back=220;continue}P.own===3&&(P.back=Math.max(0,(P.back||0)-5*v));let H=[0,62,128,-70][P.own]+18*Math.sin(Vi*.045+P.own*2);P.own<3?(P.gap=Ye(P.gap+(E?10:-3)*v,0,420),S=rn/2+H+P.gap):S=-rn/2+H-(P.back||0),yt=0;let ut=qt(Ue+S);if(P.gap>300||P.own===3&&Zr()>.2||ut.A===lo.kaccha){P.m.visible=!1;continue}}else{if(P.q+=P.v*v,S=((P.q-Ue)%700+700)%700-240,_&&(S>_.x*rt-8&&S<Wr+30||S<8-_.y*rt&&S>-Xr-30||!P.fw&&Ue+S>_.a*rt-40&&Ue+S<_.b*rt+Wr)?P.hid=1:Math.abs(S)>200&&(P.hid=0),P.hid){P.m.visible=!1;continue}let H=qt(Ue+S),ut=H.A.n;if(/auto|scoot/.test(P.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(H.ty)||P.fw&&(ut<2||H.t>.2)||!P.fw&&P.j>=ut){P.m.visible=!1;continue}yt=P.fw?H.L+H.w*(1.5+P.j%(ut-1)):H.OL+H.w*(ut-1-P.j+.5)}let mt=hn(Ue+S,yt,0),kt=hn(Ue+S+4,yt,0);P.m.visible=!0,P.m.position.copy(mt),P.m.rotation.y=Math.atan2(-(kt.z-mt.z),kt.x-mt.x)+(P.fw?0:Math.PI)}}let Js=[],Wr=e.saver?95:190,Xr=e.saver?45:85,Hh=e.saver?14:28,fo=null,Wh=null,Xh=0,qh=0;if(l){let v=new $i({vertexColors:!0});_i.push(v),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((_,E)=>{let P=0,S=new Le,yt=new Le,mt=gc(S,{...ot},()=>++P<4?(E*.381+P*.13+.07)%1:Ke(E*29+5,P),_);for(let bt of mt[1]?[mt[1],-mt[1]]:[0])yt.box(ot,mt[0],mt[0]+.03,mt[2],mt[2]+.14,bt-.12,bt+.12,[1,1,1]);let kt=$e(S.geo());kt.computeBoundingBox();let H=(bt,ie)=>{let Yt=new Bs(bt,ie,Hh);return Yt.frustumCulled=!1,Yt.visible=!1,p.add(Yt),_i.push(Yt),Yt},ut=H(kt,v);ut.castShadow=!e.saver,Js.push({ty:_,m:ut,l:H($e(yt.geo()),it),a:kt.boundingBox.min.x,e:kt.boundingBox.max.x})})}function x0(v){Wh=v,fo=[],Xh=qh=0;let _=0,E=/acx|nh8/.test(qt(Ue).ty),P=Js.map(()=>0),S=Wr+Xr,yt=()=>Ke(v*7+13,++_);for(let mt=0;mt<(e.saver?4:8);mt++){let kt=mt%2===0,H=mt>>1,ut=kt&&H===0;for(let bt of ut?[1,-1]:[0]){let ie=ut?rn/2+3.2:0,Yt=ut?bt>0?Wr:Xr:S;for(let te=0;te<60;te++){let ee=-1;for(let Ae=0;Ae<12;Ae++){let Be=yt()*Js.length|0,ln=Js[Be];if(!(P[Be]>=(/bus|truck/.test(ln.ty)?Hh*.3:Hh)||E&&/auto|scoot/.test(ln.ty)||ut&&bt<0&&te===0&&/bus|truck/.test(ln.ty))){ee=Be;break}}if(ee<0)break;let le=Js[ee],ue=le.e-le.a;if(ie+ue>Yt)break;P[ee]++,fo.push({v:ee,fw:kt,j:H,own:ut?bt:0,p:ie+ue/2,sh:(yt()-.5)*.35,c:(le.a+le.e)/2}),ie+=ue+1.3+yt()*1.9}}}}function _0(v){let _=t.jam;if(!(!!_&&t.halt<0&&!t.done)){if(fo){fo=null,Wh=null;for(let ut of Js)ut.m.visible=ut.l.visible=!1}return}Wh!==_.id&&x0(_.id);let P=_.x*rt,S=_.y*rt,yt=_.a*rt,mt=_.b*rt,kt=Wr+Xr,H=Js.map(()=>0);Xh+=Math.sin(Vi*.17)*1.1*v,qh+=(ts+2.2+Math.sin(Vi*.4))*v;for(let ut of fo){let bt;if(ut.own)bt=ut.own*(ut.p+.45*(1+Math.sin(Vi*.5-ut.p*.09)))+(ut.own>0?P:-S);else if(ut.fw){let ln=((ut.p+Xh*(ut.j&1?1:-1))%kt+kt)%kt-Xr;bt=ln>=0?ln+P:ln-S}else if(bt=((ut.p-qh)%kt+kt)%kt-Xr,Ue+bt<yt-25||Ue+bt>mt+Wr*.8)continue;if(bt>Wr+25||bt<-Xr-25)continue;let ie=qt(Ue+bt);if(ut.j>=ie.A.n||ie.t>.5)continue;let Yt=(ut.own?0:ut.fw?ie.L+ie.w*(ut.j+.5):ie.OL+ie.w*(ie.A.n-1-ut.j+.5))+ut.sh,te=ut.fw?1:-1,ee=hn(Ue+bt,Yt,0),le=hn(Ue+bt+4,Yt,0),ue=Js[ut.v],Ae=H[ut.v]++,Be=Math.atan2(-(le.z-ee.z),le.x-ee.x)+(ut.fw?0:Math.PI);de.makeRotationY(Be).setPosition(ee.x-Math.cos(Be)*ut.c,ee.y,ee.z+Math.sin(Be)*ut.c),ue.m.setMatrixAt(Ae,de),ue.l.setMatrixAt(Ae,de)}Js.forEach((ut,bt)=>{ut.m.count=ut.l.count=H[bt],ut.m.visible=ut.l.visible=H[bt]>0,ut.m.instanceMatrix.needsUpdate=ut.l.instanceMatrix.needsUpdate=!0})}let _r=new si,pa=null,Df=!1,Yh=["#ff3b30","#2ee36a"].map(v=>$e(new jn({color:v})));if(l){let v=new Le,_=z("#39414b");for(let E of[-2.9])v.box(ot,E-.07,E+.07,-.3,5.6,-.07,.07,_),v.box(ot,E,.9,5.4,5.52,-.05,.05,_);for(let[E,P]of[[-2.9,3.1],[.6,5]])v.box(ot,E-.2,E+.2,P-.5,P+.55,-.14,.1,z("#15181c"));_r.add(new fn($e(v.geo()),X));for(let[E,P]of[[0,.28],[1,-.28]])for(let[S,yt]of[[-2.9,3.1],[.6,5]]){let mt=new Le;Bn(mt,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let kt=$e(mt.geo());kt.rotateX(Math.PI/2);let H=new fn(kt,Yh[E]);H.position.set(S,yt+P,.11),H.userData.i=E,_r.add(H)}_r.visible=!1,p.add(_r)}function y0(){let v=!!t.red;if(v&&!Df&&(pa=pc(Ue,rn/2+Ye(ts*1.9,5,34))),Df=v,_r.visible=pa!=null&&pa>Ue-120,!_r.visible)return;let _=hn(pa,0,0),E=hn(pa+2,0,0);_r.position.copy(_),_r.rotation.y=Math.atan2(_.x-E.x,_.z-E.z),Yh[0].color.set(v?"#ff3b30":"#3a1210"),Yh[1].color.set(v?"#0d3318":"#2ee36a")}function v0(v){for(let _ of Ac){_.q+=_.v*v;let E=((_.q-Ue)%640+640)%640-260,P=hn(Ue+E,_.x,-.8-c),S=hn(Ue+E+4,_.x,0);_.m.position.copy(P),_.m.rotation.y=Math.atan2(-(S.z-P.z),S.x-P.x)+(_.v<0?Math.PI:0)}}let Rs=new fn($e(new Zi(l?4.5:9,l?4.5:9)),$e(new jn({map:G,color:"#fff1cf",transparent:!0,opacity:0,blending:Nr,depthWrite:!1})));p.add(Rs);let Ue=0,ts=0,po=0,gn=0,fs=1,ma=null,yi="auto",Rn=null,$s=0,Tc=0,Zh=0,Ec=!1,Nf=0,Vi=0,ga=0,xa=0,Uf=0,qr=!0,Ff=-1,Of=0,mo=0,Bf=0,Rc=0,Yr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];l&&(Yr[0].d=rn*1.15+6,Yr[3].d=95,Yr[4].d=rn*1.1+5);let js=Yr.map(v=>({...v})),hn=(v,_,E)=>{let P=ra(v),S=Math.hypot(1,P);return new zt(co(v)-co(Ue)+_/S,E,-(v-Ue)+_*P/S)},Zr=()=>{let v=1e9;for(let _ of Ct)(!l||_e(_)!=="toll")&&(v=Math.min(v,Math.abs(_.s-Ue)));return l?1-yn(45,130,v):1-yn(120,340,v)},M0=v=>{let _=1e9;for(let E of Ct)(!l||_e(E)==="bus")&&(_=Math.min(_,Math.abs(E.s-v)));return _<h-4?1:0},_a=v=>{let _=Ce(v,12);return _?yn(-12,6,Math.min(v-_[0],_[1]-v)):0},Jh=0,kf=l?l.K.H+.3:Ts?6.45:4.35,Jr=l||fe&&fe.goods?Si[0]:Si[Math.min(2,Si.length-1)],zf=l?l.K.W:fe&&fe.goods?1.5:1.6,es=l?l.K.truck?l.K.ey:(l.K.wy[0]+l.K.wy[1])/2+.1:cs+1.28,Cc=l?l.K.truck?-Jr.off*0-(l.K.tr?6.1:rn)/2+1.15:-rn*.12:fe&&fe.goods?-5:2.2,Cs=0,ya=new jn({vertexColors:!0}),Hi=new si;_i.push(ya);{let v=new Le,_=z(l?"#cfc9bd":"#dcd8cc"),E=z("#3a3f47"),P=z(l?"#8a3b34":"#2f5f86"),S=zf,yt=[-.95,.75],mt=es-.42,kt=es+.42,H=(Yt,te,ee,le,ue)=>v.box(ot,S-.07,S,ee,le,Yt,te,ue);H(-2.6,2.4,es-1.4,mt,_),H(-2.6,2.4,kt,es+1.1,_),H(-1.12,yt[0],mt,kt,_),H(yt[1],2.4,mt,kt,_),H(-2.6,-2.45,mt,kt,_),v.box(ot,S-.14,S,mt-.05,mt,-2.6,2.4,Nt(_,.8));for(let[Yt,te]of[[yt[0]-.04,yt[0]],[yt[1],yt[1]+.04]])v.box(ot,S-.1,S,mt,kt,Yt,te,E);if(v.box(ot,S-.1,S,kt,kt+.04,yt[0],yt[1],E),l?l.K.bars:fe&&!fe.goods&&fe.cars.some(Yt=>/sl|gs|mail|icf/i.test(Yt.id||"")))for(let Yt of[.2,.4])v.box(ot,S-.06,S-.045,mt+Yt,mt+Yt+.018,yt[0],yt[1],z("#aab2ba"));else(!l||!l.truck)&&v.box(ot,S-.12,S-.07,mt,kt+.1,yt[1]-.2,yt[1]+.1,Nt(P,.8));!(l&&l.truck)&&!(fe&&fe.goods)&&(v.box(ot,S-1.05,S-.16,es-1.1,es-.08,-1.2,-1.08,P),v.box(ot,S-.95,S-.28,es-.08,es+.08,-1.2,-1.09,Nt(P,1.15)),v.box(ot,S-.16,S-.1,es-.62,es-.56,-.9,.3,E));let bt=new fn($e(v.geo()),ya),ie=new fn(bt.geometry,ya);ie.scale.x=-1,ie.material=$e(new jn({vertexColors:!0,side:2})),Hi.add(bt,ie),Hi.visible=!1,p.add(Hi)}let yr=null;function b0(v){return(yr===null||v-yr>rn+30+ts*1.2||yr-v>320)&&(yr=v+Ye(ts*4.5,12,150)),yr}function S0(v){let _=w0(v);if(v===0||v===4){let E=_.p,P=Ue-E.z,S=E.x-hn(P,0,0).x,yt=(1-yn(1.5,2.6,Math.abs(S)))*(1-yn(rn/2+.5,rn/2+4,Math.abs(P-Ue)));yt>0&&E.y<kf+.9&&(_a(P)>.5?E.x+=(S<0?-1:1)*Math.max(0,2.4-Math.abs(S))*yt:E.y=Vt(E.y,kf+.9,yt))}return _}function w0(v){let _=A0(v===3&&Jh?0:v),E=Ue-_.p.z,P=v===1||v===5||v===7?0:_a(E);if(c&&(v===0||v===4&&js[4].d<60)){let kt=Ct.reduce((bt,ie)=>Math.min(bt,Math.abs(ie.s-E)),1e9),H=1-yn(h+16,h+50,kt),ut=hn(E,0,0);H&&(_.p.x=Vt(_.p.x,ut.x+Ye(_.p.x-ut.x,-7.6,12.2),H),_.p.y=Vt(_.p.y,Ye(_.p.y,2,4.3),H))}if(!P)return _;let S=_.p,yt=hn(E,0,0),mt=S.x-yt.x;if(l&&v!==2){let kt=qt(E),H=kt.OL-kt.OR>2?kt.OR+.2:kt.XR-.2;return S.x=Vt(S.x,yt.x+Ye(mt,kt.XL+.2,H),P),S.y=Vt(S.y,Ye(S.y,.9,4.4),P),_}if(v===2){let kt=hn(E-6,-2.55,2.7),H=hn(E+30,-1.7,2.2);return S.lerp(kt,P),_.t.lerp(H,P),_.f=Vt(_.f,62,P),_}return S.x=Vt(S.x,yt.x+Ye(mt,-2.5,6.8),P),S.y=Vt(S.y,Ye(S.y,.9,5.6),P),_}function A0(v){let _=pc(Ue,rn/2),E=ga<xa,P=Zr(),S=js[v];if(v===0&&P>0&&S.yaw===Yr[0].yaw&&S.pit===Yr[0].pit&&(S={yaw:Vt(S.yaw,l?2.72:2.86,P),pit:Vt(S.pit,l?.13:.05,P),d:Vt(S.d,l?rn*1.1+6:27,P)}),v===5){let Yt=Jr.g,te=Yt.rotation.y,ee=Math.cos(te),le=Math.sin(te),ue=(ln,mn,kn)=>new zt(Yt.position.x+ee*ln+le*kn,mn,Yt.position.z-le*ln+ee*kn),Ae=.62+S.yaw*Cs*-1,Be=Cs*(zf-.62);return{p:ue(Be,es,Cc+.12),t:ue(Be+Cs*Math.cos(Ae)*20,es-1.1-S.pit*26,Cc+.12-Math.sin(Ae)*20),f:E?74:60}}if(v===6){let Yt=b0(_),te=M0(Yt),ee=l?te>.5?-2.75:qt(Yt).XL-2.4:c?-6:te>.5?-3.6:-6.4,le=hn(Yt,ee,0);le.y=l?te>.5?1.75:Math.max(1.5,w(Yt,ee)+1.6):c||te>.5?2.6:Math.max(1.5,w(Yt,ee)+1.7);let ue=_-Yt,Ae=Vt(_,_-rn,yn(-30,rn+30,ue)),Be=hn(Ae+S.yaw*-Math.max(8,Math.abs(Ae-Yt)),0,(l?1.3:1.9)-S.pit*14),ln=Math.hypot(Ae-Yt,6);return{p:le,t:Be,f:Ye(2*Math.atan((l?5:7)*S.d/ln)*57.3,20,E?80:66)}}if(v===7){if(l){let te=l.K;return{p:hn(Ue-rn*.1,-te.W-1.25,.62),t:hn(_-te.ax[0]+6+S.yaw*-9,-te.W+.5,.62-S.pit*9),f:E?74:60}}let Yt=Ue+Jr.off-(fe&&!fe.goods||u?11:8);return{p:hn(Yt,2.75,.72),t:hn(Yt+9+S.yaw*9,1.15,.55-S.pit*9),f:E?72:56}}if(l&&v===1){let Yt=hn(_-.45,.36,l.K.ey),te=hn(_+70,0,l.K.ey-2.4-S.pit*40),ee=Math.atan2(te.x-Yt.x,Yt.z-te.z)+S.yaw;return{p:Yt,t:new zt(Yt.x+Math.sin(ee)*70,te.y,Yt.z-Math.cos(ee)*70),f:E?74:60}}if(l&&v===2){let Yt=Math.max(2.5,(rn*.55+4.5)*S.d),te=Vt(1.2,2.3,Ye(S.d)),ee=hn(Ue,-Yt,te),le=hn(Ue+S.yaw*40,0,1.55-S.pit*14),ue=hn(_+3.4,-3.05,1.85),Ae=hn(_-5.5+S.yaw*12,-1.5,1.5-S.pit*8);return{p:ee.lerp(ue,P),t:le.lerp(Ae,P),f:Vt(E?72:56,E?76:64,P)}}if(v===1){let Yt=hn(_-.2,0,3.05),te=hn(_+70,0,2.2-S.pit*40),ee=Math.atan2(te.x-Yt.x,Yt.z-te.z)+S.yaw;return{p:Yt,t:new zt(Yt.x+Math.sin(ee)*70,te.y,Yt.z-Math.cos(ee)*70),f:E?72:58}}if(v===2){let Yt=1-P,te=Ye(S.d),ee=Ue+Vt(u?rn/2-Qe-os-3.4:fe?rn/2-Gr-Fn-vn-Fn-(fe.goods?2.9:1.12*rs)-1.5:rn/2-53,Vt(u?rn/2-Qe*1.5-os-(u.me?2:0):fe?rn/2-Gr-Fn*1.5-vn-1:rn/2-2*mr-1.5*oa-1,rn*(E?.36:.28),Yt),yn(.25,.9,S.d));return{p:hn(ee+Vt(2,Vt(-2.5,4,Yt),te),-Math.max(3.4,Vt(6.3,17,Yt)*S.d),Vt(1.5,Vt(2.75,3.3,Yt),te)),t:hn(ee+Vt(2,Vt(1.2,E?1:8,Yt),te)+S.yaw*40,0,Vt(1.2,1.9,te)-S.pit*14),f:E?Vt(74,66,Yt):Vt(66,52,Yt)}}let yt=v===4&&_a(_-10);yt>.01&&(S={...S,d:Vt(S.d,Math.min(S.d,26),yt)});let mt=v===3?hn(Ue+rn*.18,0,0):l?hn(v===4?Ue:_-Math.min(13,rn*.5),0,v===4?1.7:1.3):v===4?hn(Vt(_-10,Ue,yn(60,230,S.d)),0,1.9):hn(_-13,0,2.4),kt=Math.atan2(ra(_-13),1)+S.yaw+Math.PI,H=S.d*(E?v===3?1.25:1.12:1),ut=Math.cos(S.pit),bt=new zt(mt.x+Math.sin(kt)*ut*H,mt.y+Math.sin(S.pit)*H,mt.z-Math.cos(kt)*ut*H),ie=Ue-bt.z;if(bt.y=Math.max(bt.y,(v!==3&&Ce(ie,0)?-9:w(ie,bt.x+co(Ue)-co(ie)))+1.6,P>.5&&v===4?2.6:.75),v===0){mt.y+=1.2;let Yt=l?4:7;mt.x-=Math.sin(kt)*Yt*ut,mt.z+=Math.cos(kt)*Yt*ut}return mt.y-=H*(E?.12:.05),{p:bt,t:mt,f:E?60:48}}let go=new zt,Xn=new qe,$h=new qe;function T0(v){let _=t.T||{dl:1,gw:0,fr:.5},E=yi==="day"?1:yi==="night"?0:_.dl,P=yi==="auto"?_.gw*Math.min(1,_.dl*3+.25):0;if(Rn===null)Rn=E,$s=P;else{let kt=e.reduced?1:1-Math.exp(-v*2.2);Rn+=(E-Rn)*kt,$s+=(P-$s)*kt}let S=1-Rn,yt=(yi==="auto"?Ye(_.fr,.04,.96):.36)*Math.PI;D.top.value.set("#050a1f").lerp(Xn.set("#2f7fd0"),Rn).lerp(Xn.set("#4a5f9c"),$s*.6),D.hor.value.set("#1b2a4a").lerp(Xn.set("#c6dff0"),Rn).lerp(Xn.set("#f3b184"),$s*.75),D.sunC.value.set("#fff0d0").lerp(Xn.set("#ff9a4a"),$s).multiplyScalar(Rn),D.nt.value=S,D.tm.value=Vi,D.sd.value.set(-Math.cos(yt)*.9,Math.max(.06,Math.sin(yt)*.95),.42).normalize(),p.fog.color.copy(D.hor.value),et.material.color.copy(D.hor.value).lerp(Xn.set("#050a1f").lerp($h.set("#5f86a0"),Rn),.42);let mt=Rn>.5;T.color.set(mt?"#fff1da":"#9fb6ff").lerp(Xn.set("#ffb070"),$s*.7*Rn),T.intensity=mt?2.7*yn(.5,.9,Rn)+.05:.75*yn(.5,.1,Rn)+.05,T.target.position.copy(go),T.position.copy(go).addScaledVector(mt?D.sd.value:D.md.value,320),N.intensity=Vt(.55,1.55,Rn),N.color.set("#7f97d8").lerp(Xn.set("#dcecff"),Rn),N.groundColor.set("#1d2238").lerp(Xn.set("#8f8a68"),Rn);{let kt=Zr();N.intensity+=kt*(.35+.75*S),N.color.lerp(Xn.set("#ffe2b4"),kt*S*.6),N.groundColor.lerp(Xn.set("#a89a80"),kt*.5)}y.color.setRGB(Vt(1,.13,Rn),Vt(1,.2,Rn),Vt(1,.36,Rn)),O.color.setRGB(Vt(1,.03,Rn),Vt(1,.035,Rn),Vt(1,.045,Rn)),R.envMapIntensity=Vt(.04,.42,Rn)*(1-$s*.35),A.envMapIntensity=Vt(.05,.95,Rn)*(1-$s*.3),L.color.setScalar(Vt(1,.8,Rn)),St.opacity=.13*S;for(let kt of at)kt.emissiveIntensity=.55*S;Z.color.set("#59627a").lerp(Xn.set("#3a4048"),Rn),lt.opacity=.5*S,C.material.opacity=yn(.55,1,S),C.visible=S>.5,k.intensity=S*300,Rs.material.opacity=(.15+.75*S)*(fi?.5:1)}let ci=0;function E0(v){let _=_a(Ue-M.position.z);ci=qr?_:ci+(_-ci)*Math.min(1,v*5),$.material.color.copy(D.hor.value).lerp(Xn.set("#1d2740").lerp($h.set("#ffffff"),Rn),.7),!(ci<.01)&&(T.intensity*=1-ci,N.intensity=Vt(N.intensity,.85,ci),N.color.lerp(Xn.set("#ffe6bf"),ci),N.groundColor.lerp(Xn.set("#6a5c48"),ci),p.fog.color.lerp(Xn.set("#1c1915"),ci),O.color.lerp(Xn.setRGB(1,1,1),ci),R.envMapIntensity*=1-ci*.8,A.envMapIntensity*=1-ci*.85,St.opacity=Math.max(St.opacity,.13*ci),k.intensity=Math.max(k.intensity,240*ci),Rs.material.opacity=Math.max(Rs.material.opacity,.7*ci))}function Gf(){Bf=Ic?0:s(".r3-b").offsetHeight;let v=t,_=(H,ut)=>{let bt=s(H);bt.textContent!==ut&&(bt.textContent=ut)},E=H=>String(H).padStart(2,"0"),P,S;if(v.done)P="Arrived",S=v.st[v.st.length-1][0];else if(v.halt>=0){let H=Math.max(0,Math.round(v.left*3600));P="Stopped, leaves in "+(H>=3600?Math.floor(H/3600)+" h "+Math.floor(H%3600/60)+" min":Math.floor(H/60)+":"+E(H%60)),S=v.st[v.halt][0]}else{let H=Math.max(0,v.nx[2]-v.km);P=`Next stop in ${H<10?H.toFixed(1):Math.round(H)} km`,S=v.nx[0]}{let H=Ce(Ue+rn/2-20),ut=Ue+rn/2-20,bt=wt.find(Yt=>Yt[4]&&ut>Yt[0]&&ut<Yt[1]),ie=Yt=>Yt>=1?Yt.toFixed(1)+" km":Math.round(Yt*100)*10+" m";_("[data-rt]",H?(H[2]||"Tunnel")+", "+ie(H[3]):bt?bt[4]:V),_("[data-ld]",v.land||"")}_("[data-v]",String(Math.round(v.kmh))),_("[data-nl]",P),_("[data-nx]",S),_("[data-q]",(v.pct*100).toFixed(1)+"%");let yt=v.info||{},mt=yt.max||160,kt=Ye(v.kmh/mt);_("[data-a]",(yt.done||Math.round(v.km))+" km done"),_("[data-b]",(yt.left||Math.round(Math.max(0,v.tot-v.km)))+" km left"),jh(),_("[data-mx]","up to "+mt),s("[data-g]").setAttribute("stroke-dasharray",(kt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*kt-90).toFixed(1)}deg)`,_("[data-st]",yt.status||""),_("[data-tr]",yt.trip||""),_("[data-al]",yt.all||""),s("[data-f]").style.width=(v.km/v.tot*100).toFixed(3)+"%"}let va=i.details!=null?i.details:n.clientWidth>900,Ic=!1,Vf=0,Hf=v=>{Ic=v,n.classList.toggle("z",v);let _=s(".r3-h");clearTimeout(Vf),_.classList.toggle("y",v),v&&(r.focus({preventScroll:!0}),Vf=setTimeout(()=>_.classList.remove("y"),2200))},Wf=()=>{s("[data-dt]").hidden=!va,s("[data-i]").setAttribute("aria-pressed",va)},$_=()=>yi==="auto"?(t.T?t.T.dl:1)<.5:yi==="night",vr="auto",Wi=0,ds=0,j_=!1,R0=()=>vr==="auto"?t.wx||"clear":vr;function Xf(){let v=s("[data-wx]"),_={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[vr],E={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[vr];v.innerHTML=X_[vr]+`<span>${_}</span>`,v.title=vr==="auto"?"Weather of this ride today":"Weather: "+_.toLowerCase(),v.setAttribute("aria-label",`Weather: ${_.toLowerCase()}. Switch to ${E}`)}let C0=e.saver?450:e.phone?800:1500,Mr={cp:{value:new zt},of:{value:new zt},vl:{value:new zt},op:{value:0},sd:{value:0},c:{value:new qe}},qf=new Ji({uniforms:Mr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),Yf=(()=>{let v=new Hn,_=[],E=[];for(let S=0;S<C0;S++){let yt=Ke(S,1),mt=Ke(S,2),kt=Ke(S,3);_.push(yt,mt,kt,yt,mt,kt),E.push(0,1)}v.setAttribute("position",new an(_,3)),v.setAttribute("e",new an(E,1));let P=new Vo(v,qf);return P.frustumCulled=!1,P.visible=!1,p.add(P),_i.push(v,qf),P})();function I0(v){let _=qr||e.reduced?1:Math.min(1,v*.9),E=R0();Wi+=((E==="rain"?1:0)-Wi)*_,ds+=((E==="fog"?1:0)-ds)*_;let P=Math.max(Wi*.8,ds*.9);if(p.fog.near=Vt(220,ds>Wi?14:70,Math.max(Wi,ds)),p.fog.far=Vt(e.saver?680:1080,ds>Wi?230:560,Math.max(Wi,ds)),X.color.setScalar(1-.2*Wi),P<.01)return;Xn.set("#1a2233").lerp($h.set(ds>Wi?"#cfd6da":"#9aa7b0"),Rn),D.hor.value.lerp(Xn,P),D.top.value.lerp(Xn.multiplyScalar(ds>Wi?.97:.8),P),D.sunC.value.multiplyScalar(1-P),p.fog.color.copy(D.hor.value),et.material.color.lerp(D.hor.value,ds>Wi?.96*P:.75*P),T.intensity*=1-.85*P,N.intensity*=1-.08*P,N.color.lerp(Xn.set("#c4ccd4").multiplyScalar(Vt(.6,1,Rn)),P*.6),C.material.opacity*=1-P,A.envMapIntensity*=1-.5*P;let S=.35*P*Rn;O.color.lerp(Xn.setRGB(1,1,1),S),Rs.material.opacity=Math.max(Rs.material.opacity,.55*P)}function P0(){let v=Wi*(1-ci)*(1-_a(Ue-M.position.z));if(Yf.visible=v>.02,!Yf.visible)return;let _=Mr.vl.value.set(1.2,-11,Ye(ts,0,16)),E=Math.min(.1,Zf);Mr.of.value.addScaledVector(_,E);let P=Mr.of.value;P.set(P.x%34,P.y%20,P.z%34),Mr.cp.value.copy(M.position),Mr.op.value=.62*v,Mr.sd.value=gn===5?Cs:0,Mr.c.value.set("#7f8ca0").lerp(Xn.set("#e6eef4"),Rn)}let Zf=0;function jh(){let v=s("[data-dn]"),_=new Date,E=String(_.getHours()).padStart(2,"0")+":"+String(_.getMinutes()).padStart(2,"0"),P=yi+E;v.dataset.k!==P&&(v.dataset.k=P,v.innerHTML=(yi==="auto"?q_:yi==="day"?Y_:Z_)+`<span>${yi==="auto"?"Live "+E:yi==="day"?"Day":"Night"}</span>`,v.title=yi==="auto"?"Light follows the real time of day":yi==="day"?"Always day":"Always night",v.setAttribute("aria-label",yi==="auto"?`Light: live time, ${E}. Switch to day`:yi==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}function Jf(v){if(mo=3,v===5&&(gn===5||!Cs)&&(Cs=Cs?-Cs:W(Dt(Ue),"sea")>.4&&!(c&&!l)?1:-1),v===6&&(yr=null),v===gn){Object.assign(js[v],Yr[v]);return}ma={p:M.position.clone(),t:go.clone(),f:M.fov},fs=e.reduced?1:0,gn=v,v>4&&fs<1&&v!==6&&(fs=1),v===4&&Zr()>.5&&(js[4].yaw=2.86,js[4].pit=.06),n.querySelectorAll("[data-c]").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.c===v))}function L0(){let v=n.clientWidth,_=n.clientHeight,E=e.dpr();!v||!_||v===ga&&_===xa&&E===Uf||(ga=v,xa=_,Uf=E,o.setPixelRatio(E),o.setSize(v,_,!1),M.aspect=v/_)}function $f(v){if(Ec)return;Zh=requestAnimationFrame($f);let _=e.fps();if(!_||v-Tc<1e3/_-3)return;let E=Tc?Math.min(.5,(v-Tc)/1e3):0,P=Math.min(.1,E);Tc=v,Vi+=P;let S=i.get();if(!S){i.close();return}t=S,t.key!==st&&(Et(),qr=!0);let yt=t.km*rt;if(ts+=(t.kmh/3.6*(rt/1e3)-ts)*Math.min(1,P*4),qr||Math.abs(yt-Ue)>400){if(qr)for(let te of[...gt.values()])sn(te);Ue=yt,xe(Ue,99),s(".r3-l").classList.add("x"),qr=!1}else t.halt>=0||t.done?Ue+=(yt-Ue)*Math.min(1,P*3):(Ue+=ts*P,Ue+=(yt-Ue)*Math.min(1,P*1.5));xe(Ue,1),L0();for(let te of gt.values())te.g.position.set(te.cx-co(Ue),0,Ue-te.s0);po+=((t.halt>=0?t.doors:t.done&&Xe.in&&Xe.ti>2&&Xe.ti<60?1:0)-po)*Math.min(1,P*6);for(let te of Si){let ee=pc(Ue,te.off),le=te.h||8,ue=hn(ee+le,0,0),Ae=hn(ee-le,0,0);if(te.g.position.set((ue.x+Ae.x)/2,ts>1?Math.sin(Vi*6+te.off)*.012:0,(ue.z+Ae.z)/2),te.g.rotation.y=Math.atan2(Ae.x-ue.x,Ae.z-ue.z),te.sl)te.sl[0].position.z=-po*u.DH*.94,te.sl[1].position.z=po*u.DH*.94;else if(te.d)te.d.position.z=po*1.24;else if(te.leaf)for(let Be of te.leaf)Be.rotation.y=po*1.45*(Be.userData.k||1)}dn(Ue-Of),Of=Ue;for(let te of gt.values())for(let ee of te.T)ee.rotation.z=ee.userData.a+Vi*.2094;if(ei(E),i.metro&&v0(E),l&&(p0(),_0(E),g0(E),y0(),en()),gn===4&&(mo+=E,!e.reduced&&!br.size&&mo>(Zr()>.5?15:3))){let te=js[4],ee=Zr(),le=Math.min(1,E*1.2)*ee;te.yaw+=E*.16*yn(3,5,mo)*(1-ee)+(Math.round((te.yaw-2.86)/6.2832)*6.2832+2.86-te.yaw)*le,te.pit+=(.06-te.pit)*le}{let te=Ce(Ue+rn/2,0),ee=gn===3&&te&&Ue-rn/2>te[0]+10&&Ue+rn/2<te[1]-70?1:0;ee!==Jh&&(Jh=ee,fs=1)}let mt=S0(gn);if(fs<1&&ma){fs=Math.min(1,fs+E/1.3);let te=fs*fs*(3-2*fs);M.position.lerpVectors(ma.p,mt.p,te),go.lerpVectors(ma.t,mt.t,te),M.fov=Vt(ma.f,mt.f,te)}else M.position.copy(mt.p),go.copy(mt.t),M.fov=mt.f;Rc+=((gn===2?Zr()*yn(.25,.9,js[2].d)*Bf:0)-Rc)*(qr||e.reduced?1:Math.min(1,E*3)),M.lookAt(go),Rc>1?M.setViewOffset(ga,xa,0,Rc,ga,xa):(M.clearViewOffset(),M.updateProjectionMatrix()),b.position.set(M.position.x,0,M.position.z),C.position.copy(b.position),et.position.copy(b.position);let kt=Dt(Ue),H=(kt[0].sn?1-kt[2]:0)+(kt[1].sn?kt[2]:0);$.visible=H>.4,$.position.copy(M.position).setY(0);let ut=30+W(kt,"far")*1.5;if(et.scale.y=et.scale.y<5?ut:et.scale.y+(ut-et.scale.y)*Math.min(1,P*.4),$.scale.y=et.scale.y,T0(E),Zf=E,I0(E),E0(E),T.castShadow&&Ff!==gn){Ff=gn;let te=T.shadow.camera,ee=gn===3?210:75;te.left=te.bottom=-ee,te.right=te.top=ee,te.updateProjectionMatrix()}let bt=pc(Ue,rn/2),ie=hn(bt+.1,0,la),Yt=hn(bt+60,0,-1);if(k.position.copy(ie),k.target.position.copy(Yt),Rs.position.copy(ie),Rs.lookAt(M.position),Rs.visible=gn!==1&&M.position.clone().sub(ie).dot(Yt.sub(ie))>0,Si[0].g.visible=gn!==1||fs<.85,(Jr!==Si[0]||gn===5)&&(Jr.g.visible=gn!==5),Hi.visible=gn===5,gn===5){Hi.position.copy(Jr.g.position),Hi.rotation.y=Jr.g.rotation.y,Hi.position.x+=Math.sin(Hi.rotation.y)*Cc,Hi.position.z+=Math.cos(Hi.rotation.y)*Cc,Hi.children[0].visible=Cs>0,Hi.children[1].visible=Cs<0;let te=Vt(.34,.8,Rn)*(1-.35*ci);ya.color.setRGB(te,te*.97,te*.92),Hi.children[1].material.color.copy(ya.color)}(gn===5||gn===1)&&(Rs.visible=!1),P0(),o.render(p,M),v-Nf>120&&(Nf=v,Gf(),i.cam&&i.cam({mode:gn,deep:ci,rain:Wi*(1-ci),fog:ds,away:gn===6&&yr!=null?Math.max(0,Math.abs(Ue-yr)-rn/2):0}))}let br=new Map,Ma=0,xo=null,D0=()=>gn===0||gn===3||gn===4,jf=(v,_)=>{let E=js[gn];mo=0,D0()?(E.yaw+=v,E.pit=Ye(E.pit+_,gn===3?.2:gn===4?-.04:.03,1.5)):gn===5?(E.yaw=Ye(E.yaw-v*.5,-1.1,1.1),E.pit=Ye(E.pit-_*.4,-.3,.3)):(E.yaw=Ye(E.yaw-v*.5,-.9,.9),E.pit=Ye(E.pit-_*.4,-.16,.14))},Kh=v=>{let _=js[gn];mo=0,gn===0?_.d=Ye(_.d*v,9,90):gn===4?_.d=Ye(_.d*v,6.5,260):gn===6?_.d=Ye(_.d*v,.5,2):gn===2?_.d=Ye(_.d*v,.24,1.8):gn===3&&(_.d=Ye(_.d*v,l?35:70,330))};r.addEventListener("pointerdown",v=>{try{r.setPointerCapture(v.pointerId)}catch{}br.set(v.pointerId,[v.clientX,v.clientY]),Ma=0,xo=br.size===1&&v.button===0?[v.clientX,v.clientY,v.timeStamp]:null}),r.addEventListener("pointermove",v=>{let _=br.get(v.pointerId);if(!_)return;let E=v.clientX-_[0],P=v.clientY-_[1];if(br.set(v.pointerId,[v.clientX,v.clientY]),br.size===2){let[S,yt]=[...br.values()],mt=Math.hypot(S[0]-yt[0],S[1]-yt[1]);Ma&&Kh(Ma/mt),Ma=mt}else jf(E*.006,P*.005)});let Kf=v=>{br.delete(v.pointerId),Ma=0};r.addEventListener("pointerup",v=>{Kf(v),xo&&v.timeStamp-xo[2]<350&&Math.hypot(v.clientX-xo[0],v.clientY-xo[1])<8&&Hf(!Ic),xo=null}),r.addEventListener("pointercancel",Kf),r.addEventListener("wheel",v=>{v.preventDefault(),Kh(Math.exp(v.deltaY*.001))},{passive:!1}),n.addEventListener("click",v=>{let _=v.target.closest("button");_&&(_.dataset.c!=null?Jf(+_.dataset.c):_.hasAttribute("data-tt")?i.timetable():_.hasAttribute("data-i")?(va=!va,Wf(),i.onDetails&&i.onDetails(va)):_.hasAttribute("data-x")?i.close():_.hasAttribute("data-wx")?(vr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[vr],Xf()):_.hasAttribute("data-dn")&&(yi={auto:"day",day:"night",night:"auto"}[yi],jh()))});function Qf(v){if(document.querySelector("dialog[open]"))return;let _=document.activeElement,E={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[v.key];if(Ic&&(v.key==="Escape"||v.key==="Tab"))v.preventDefault(),Hf(!1);else if(v.key==="Escape")v.preventDefault(),i.close();else if(/^[1-8]$/.test(v.key))Jf(c0[+v.key-1][0]);else if(E&&_===r)v.preventDefault(),jf(...E);else if(_===r&&/^[+=-]$/.test(v.key))Kh(v.key==="-"?1.1:.9);else if(v.key==="Tab"){let P=[...n.querySelectorAll("button,canvas")],S=P.indexOf(_);v.preventDefault(),P[(S+(v.shiftKey?P.length-1:1)+P.length)%P.length].focus()}v.stopImmediatePropagation()}addEventListener("keydown",Qf,!0),r.addEventListener("webglcontextlost",v=>{v.preventDefault(),Ec||i.close("lost")}),Wf(),jh(),Et(),Xf(),Gf(),s("[data-x]").focus({preventScroll:!0});let N0=setTimeout(()=>{Zh=requestAnimationFrame($f)},60);return{el:n,close(){if(!Ec){Ec=!0,clearTimeout(N0),cancelAnimationFrame(Zh),removeEventListener("keydown",Qf,!0);for(let v of[...gt.values()])sn(v);for(let v of _i)v.dispose();for(let v of[b,C,et,$])v.geometry.dispose(),v.material.dispose();for(let v of[Lt,X,y,I,Z,R,O,lt,St,it,Rt,Y,G])v.dispose();T.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:gt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{Eb as open};
