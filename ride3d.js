/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 8ddd149ceb12. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var Yp=0,Nu=1,Zp=2;var Lo=1,Jp=2,Aa=3,co=0,Vi=1,Ki=2,Do=0,Ta=1,Lr=2,Uu=3,Fu=4,$p=5;var No=100,jp=101,Kp=102,Qp=103,t0=104,e0=200,n0=201,i0=202,s0=203,Ou=204,Bu=205,r0=206,o0=207,a0=208,c0=209,l0=210,h0=211,f0=212,u0=213,d0=214,eh=0,nh=1,ih=2,ua=3,sh=4,rh=5,oh=6,ah=7,Lh=0,p0=1,m0=2,hr=0,ku=1,zu=2,Gu=3,Vu=4,Hu=5,Wu=6,Xu=7;var qu=300,Uo=301,Ea=302,Ra=303,Dh=304,Co=1e3,rr=1001,ch=1002,Ni=1003,g0=1004;var Fc=1005;var $i=1006,Nh=1007;var Dr=1008;var rs=1009,Yu=1010,Zu=1011,Ca=1012,Uh=1013,Ys=1014,Ps=1015,Zs=1016,Fh=1017,Oh=1018,Fo=1020,Ju=35902,$u=35899,ju=1021,Ku=1022,Js=1023,Ir=1026,Nr=1027,Bh=1028,kh=1029,lo=1030,zh=1031;var Gh=1033,Oc=33776,Bc=33777,kc=33778,zc=33779,Vh=35840,Hh=35841,Wh=35842,Xh=35843,qh=36196,Yh=37492,Zh=37496,Jh=37488,$h=37489,Gc=37490,jh=37491,Kh=37808,Qh=37809,tf=37810,ef=37811,nf=37812,sf=37813,rf=37814,of=37815,af=37816,cf=37817,lf=37818,hf=37819,ff=37820,uf=37821,df=36492,pf=36494,mf=36495,gf=36283,xf=36284,Vc=36285,_f=36286;var uc=2300,lh=2301,Ql=2302,Au=2303,Tu=2400,Eu=2401,Ru=2402;var x0=3200;var Hc=0,_0=1,Ur="",zi="srgb",dc="srgb-linear",pc="linear",Vn="srgb";var th=7680;var y0=519,v0=512,M0=513,b0=514,Qu=515,S0=516,w0=517,td=518,ed=519,A0=35044;var nd="300 es",Rs=2e3,da=2001;function fm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function um(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){let n=mc("canvas");return n.style.display="block",n}var gp={},pa=null;function id(...n){let t="THREE."+n.shift();pa?pa("log",t,...n):console.log(t,...n)}function E0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function cn(...n){n=E0(n);let t="THREE."+n.shift();if(pa)pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pn(...n){n=E0(n);let t="THREE."+n.shift();if(pa)pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fc(...n){let t=n.join(" ");t in gp||(gp[t]=!0,cn(...n))}function R0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var C0={[eh]:eh,[ih]:oh,[sh]:sh,[ua]:rh,[nh]:nh,[oh]:ih,[ah]:ah,[rh]:ua},or=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,gc=180/Math.PI;function Wc(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xi[n&255]+Xi[n>>8&255]+Xi[n>>16&255]+Xi[n>>24&255]+"-"+Xi[t&255]+Xi[t>>8&255]+"-"+Xi[t>>16&15|64]+Xi[t>>24&255]+"-"+Xi[e&63|128]+Xi[e>>8&255]+"-"+Xi[e>>16&255]+Xi[e>>24&255]+Xi[i&255]+Xi[i>>8&255]+Xi[i>>16&255]+Xi[i>>24&255]).toLowerCase()}function Ln(n,t,e){return Math.max(t,Math.min(e,n))}function dm(n,t){return(n%t+t)%t}function iu(n,t,e){return(1-e)*n+e*t}function I0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pm(n,t){if(t.constructor===Float32Array)return n;let e=sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function mm(n,t){if(t.constructor===Float32Array)return n;let e=sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ld=class ld{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ln(this.x,t.x,e.x),this.y=Ln(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ln(this.x,t,e),this.y=Ln(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ln(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var En=ld,Cs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],u=r[o+1],d=r[o+2],_=r[o+3];if(p!==_||l!==f||c!==u||h!==d){let m=l*f+c*u+h*d+p*_;m<0&&(f=-f,u=-u,d=-d,_=-_,m=-m);let g=1-a;if(m<.9995){let C=Math.acos(m),O=Math.sin(C);g=Math.sin(g*C)/O,a=Math.sin(a*C)/O,l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+_*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+d*a,p=p*g+_*a;let C=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=C,c*=C,h*=C,p*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+l*u-c*f,t[e+1]=l*d+h*f+c*p-a*u,t[e+2]=c*d+h*u+a*f-l*p,t[e+3]=h*d-a*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),f=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"YXZ":this._x=f*h*p+c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"ZXY":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p-f*u*d;break;case"ZYX":this._x=f*h*p-c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p+f*u*d;break;case"YZX":this._x=f*h*p+c*u*d,this._y=c*u*p+f*h*d,this._z=c*h*d-f*u*p,this._w=c*h*p-f*u*d;break;case"XZY":this._x=f*h*p-c*u*d,this._y=c*u*p-f*h*d,this._z=c*h*d+f*u*p,this._w=c*h*p+f*u*d;break;default:cn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hd=class hd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ln(this.x,t.x,e.x),this.y=Ln(this.y,t.y,e.y),this.z=Ln(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ln(this.x,t,e),this.y=Ln(this.y,t,e),this.z=Ln(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ln(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hd.prototype.isVector3=!0;var Vt=hd,su=new Vt,xp=new Cs,fd=class fd{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],d=i[8],_=s[0],m=s[3],g=s[6],C=s[1],O=s[4],N=s[7],F=s[2],I=s[5],b=s[8];return r[0]=o*_+a*C+l*F,r[3]=o*m+a*O+l*I,r[6]=o*g+a*N+l*b,r[1]=c*_+h*C+p*F,r[4]=c*m+h*O+p*I,r[7]=c*g+h*N+p*b,r[2]=f*_+u*C+d*F,r[5]=f*m+u*O+d*I,r[8]=f*g+u*N+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*p+i*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=p*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return fc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return fc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fd.prototype.isMatrix3=!0;var gn=fd,ru=new gn,_p=new gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let n={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vn&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vn&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ur?pc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dc]:{primaries:t,whitePoint:i,transfer:pc,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zi},outputColorSpaceConfig:{drawingBufferColorSpace:zi}},[zi]:{primaries:t,whitePoint:i,transfer:Vn,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zi}}}),n}var In=gm();function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jo,hh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jo===void 0&&(jo=mc("canvas")),jo.width=t.width,jo.height=t.height;let s=jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cr(e[i]/255)*255):e[i]=Cr(e[i]);return{data:e,width:t.width,height:t.height}}else return cn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Wc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(cn("Texture: Unable to serialize Texture."),{})}var _m=0,au=new Vt,ji=class n extends or{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rr,s=rr,r=$i,o=Dr,a=Js,l=rs,c=n.DEFAULT_ANISOTROPY,h=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Wc(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new En(0,0),this.repeat=new En(1,1),this.center=new En(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){cn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){cn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Co:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case ch:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Co:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case ch:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ji.DEFAULT_IMAGE=null;ji.DEFAULT_MAPPING=qu;ji.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],d=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(c+1)/2,N=(u+1)/2,F=(g+1)/2,I=(h+f)/4,b=(p+_)/4,E=(d+m)/4;return O>N&&O>F?O<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(O),s=I/i,r=b/i):N>F?N<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(N),i=I/s,r=E/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=b/r,s=E/r),this.set(i,s,r,e),this}let C=Math.sqrt((m-d)*(m-d)+(p-_)*(p-_)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(m-d)/C,this.y=(p-_)/C,this.z=(f-h)/C,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ln(this.x,t.x,e.x),this.y=Ln(this.y,t.y,e.y),this.z=Ln(this.z,t.z,e.z),this.w=Ln(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ln(this.x,t,e),this.y=Ln(this.y,t,e),this.z=Ln(this.z,t,e),this.w=Ln(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ln(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var ii=ud,fh=class extends or{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ii(0,0,t,e),this.scissorTest=!1,this.viewport=new ii(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ji({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ma(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class extends fh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xc=class extends ji{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uh=class extends ji{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ph=class Ph{constructor(t,e,i,s,r,o,a,l,c,h,p,f,u,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,_,m)}set(t,e,i,s,r,o,a,l,c,h,p,f,u,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=u,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ph().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ko.setFromMatrixColumn(t,0).length(),r=1/Ko.setFromMatrixColumn(t,1).length(),o=1/Ko.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*p,d=a*h,_=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*p,d=c*h,_=c*p;e[0]=f+_*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*p,d=c*h,_=c*p;e[0]=f-_*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*p,d=a*h,_=a*p;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+_,e[1]=l*p,e[5]=_*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-f*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+d,e[10]=f-_*p}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+_,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=_*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,vm)}lookAt(t,e,i){let s=this.elements;return ds.subVectors(t,e),ds.lengthSq()===0&&(ds.z=1),ds.normalize(),Kr.crossVectors(i,ds),Kr.lengthSq()===0&&(Math.abs(i.z)===1?ds.x+=1e-4:ds.z+=1e-4,ds.normalize(),Kr.crossVectors(i,ds)),Kr.normalize(),Rl.crossVectors(ds,Kr),s[0]=Kr.x,s[4]=Rl.x,s[8]=ds.x,s[1]=Kr.y,s[5]=Rl.y,s[9]=ds.y,s[2]=Kr.z,s[6]=Rl.z,s[10]=ds.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],d=i[2],_=i[6],m=i[10],g=i[14],C=i[3],O=i[7],N=i[11],F=i[15],I=s[0],b=s[4],E=s[8],Q=s[12],Y=s[1],k=s[5],U=s[9],z=s[13],S=s[2],P=s[6],X=s[10],B=s[14],G=s[3],L=s[7],V=s[11],q=s[15];return r[0]=o*I+a*Y+l*S+c*G,r[4]=o*b+a*k+l*P+c*L,r[8]=o*E+a*U+l*X+c*V,r[12]=o*Q+a*z+l*B+c*q,r[1]=h*I+p*Y+f*S+u*G,r[5]=h*b+p*k+f*P+u*L,r[9]=h*E+p*U+f*X+u*V,r[13]=h*Q+p*z+f*B+u*q,r[2]=d*I+_*Y+m*S+g*G,r[6]=d*b+_*k+m*P+g*L,r[10]=d*E+_*U+m*X+g*V,r[14]=d*Q+_*z+m*B+g*q,r[3]=C*I+O*Y+N*S+F*G,r[7]=C*b+O*k+N*P+F*L,r[11]=C*E+O*U+N*X+F*V,r[15]=C*Q+O*z+N*B+F*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],d=t[3],_=t[7],m=t[11],g=t[15],C=l*u-c*f,O=a*u-c*p,N=a*f-l*p,F=o*u-c*h,I=o*f-l*h,b=o*p-a*h;return e*(_*C-m*O+g*N)-i*(d*C-m*F+g*I)+s*(d*O-_*F+g*b)-r*(d*N-_*I+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],d=t[12],_=t[13],m=t[14],g=t[15],C=e*a-i*o,O=e*l-s*o,N=e*c-r*o,F=i*l-s*a,I=i*c-r*a,b=s*c-r*l,E=h*_-p*d,Q=h*m-f*d,Y=h*g-u*d,k=p*m-f*_,U=p*g-u*_,z=f*g-u*m,S=C*z-O*U+N*k+F*Y-I*Q+b*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return t[0]=(a*z-l*U+c*k)*P,t[1]=(s*U-i*z-r*k)*P,t[2]=(_*b-m*I+g*F)*P,t[3]=(f*I-p*b-u*F)*P,t[4]=(l*Y-o*z-c*Q)*P,t[5]=(e*z-s*Y+r*Q)*P,t[6]=(m*N-d*b-g*O)*P,t[7]=(h*b-f*N+u*O)*P,t[8]=(o*U-a*Y+c*E)*P,t[9]=(i*Y-e*U-r*E)*P,t[10]=(d*I-_*N+g*C)*P,t[11]=(p*N-h*I-u*C)*P,t[12]=(a*Q-o*k-l*E)*P,t[13]=(e*k-i*Q+s*E)*P,t[14]=(_*O-d*F-m*C)*P,t[15]=(h*F-p*O+f*C)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,d=r*p,_=o*h,m=o*p,g=a*p,C=l*c,O=l*h,N=l*p,F=i.x,I=i.y,b=i.z;return s[0]=(1-(_+g))*F,s[1]=(u+N)*F,s[2]=(d-O)*F,s[3]=0,s[4]=(u-N)*I,s[5]=(1-(f+g))*I,s[6]=(m+C)*I,s[7]=0,s[8]=(d+O)*b,s[9]=(m-C)*b,s[10]=(1-(f+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ko.set(s[0],s[1],s[2]).length(),a=Ko.set(s[4],s[5],s[6]).length(),l=Ko.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zs.copy(this);let c=1/o,h=1/a,p=1/l;return zs.elements[0]*=c,zs.elements[1]*=c,zs.elements[2]*=c,zs.elements[4]*=h,zs.elements[5]*=h,zs.elements[6]*=h,zs.elements[8]*=p,zs.elements[9]*=p,zs.elements[10]*=p,e.setFromRotationMatrix(zs),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Rs,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===Rs)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===da)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Rs,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===Rs)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===da)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ph.prototype.isMatrix4=!0;var Rn=Ph,Ko=new Vt,zs=new Rn,ym=new Vt(0,0,0),vm=new Vt(1,1,1),Kr=new Vt,Rl=new Vt,ds=new Vt,vp=new Rn,Mp=new Cs,ar=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ln(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:cn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ar.DEFAULT_ORDER="XYZ";var _c=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,bp=new Vt,Qo=new Cs,wr=new Rn,Cl=new Vt,sc=new Vt,bm=new Vt,Sm=new Cs,Sp=new Vt(1,0,0),wp=new Vt(0,1,0),Ap=new Vt(0,0,1),Tp={type:"added"},wm={type:"removed"},ta={type:"childadded",child:null},cu={type:"childremoved",child:null},Si=class n extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Wc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Vt,e=new ar,i=new Cs,s=new Vt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rn},normalMatrix:{value:new gn}}),this.matrix=new Rn,this.matrixWorld=new Rn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qo.setFromAxisAngle(t,e),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(t,e){return Qo.setFromAxisAngle(t,e),this.quaternion.premultiply(Qo),this}rotateX(t){return this.rotateOnAxis(Sp,t)}rotateY(t){return this.rotateOnAxis(wp,t)}rotateZ(t){return this.rotateOnAxis(Ap,t)}translateOnAxis(t,e){return bp.copy(t).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sp,t)}translateY(t){return this.translateOnAxis(wp,t)}translateZ(t){return this.translateOnAxis(Ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cl.copy(t):Cl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(sc,Cl,this.up):wr.lookAt(Cl,sc,this.up),this.quaternion.setFromRotationMatrix(wr),s&&(wr.extractRotation(s.matrixWorld),Qo.setFromRotationMatrix(wr),this.quaternion.premultiply(Qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tp),ta.child=t,this.dispatchEvent(ta),ta.child=null):pn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),cu.child=t,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wr.multiply(t.parent.matrixWorld)),t.applyMatrix4(wr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tp),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Si.DEFAULT_UP=new Vt(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Vt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Vt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Vt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Vt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},Il={h:0,s:0,l:0};function lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var sn=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,In.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=In.workingColorSpace){return this.r=t,this.g=e,this.b=i,In.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=In.workingColorSpace){if(t=dm(t,1),e=Ln(e,0,1),i=Ln(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lu(o,r,t+1/3),this.g=lu(o,r,t),this.b=lu(o,r,t-1/3)}return In.colorSpaceToWorking(this,s),this}setStyle(t,e=zi){function i(r){r!==void 0&&parseFloat(r)<1&&cn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:cn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);cn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zi){let i=P0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):cn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zi){return In.workingToColorSpace(qi.copy(this),t),Math.round(Ln(qi.r*255,0,255))*65536+Math.round(Ln(qi.g*255,0,255))*256+Math.round(Ln(qi.b*255,0,255))}getHexString(t=zi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=In.workingColorSpace){In.workingToColorSpace(qi.copy(this),e);let i=qi.r,s=qi.g,r=qi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=In.workingColorSpace){return In.workingToColorSpace(qi.copy(this),e),t.r=qi.r,t.g=qi.g,t.b=qi.b,t}getStyle(t=zi){In.workingToColorSpace(qi.copy(this),t);let e=qi.r,i=qi.g,s=qi.b;return t!==zi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qr),this.setHSL(Qr.h+t,Qr.s+e,Qr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qr),t.getHSL(Il);let i=iu(Qr.h,Il.h,e),s=iu(Qr.s,Il.s,e),r=iu(Qr.l,Il.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qi=new sn;sn.NAMES=P0;var yc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new sn(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vc=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gs=new Vt,Ar=new Vt,hu=new Vt,Tr=new Vt,ea=new Vt,na=new Vt,Ep=new Vt,fu=new Vt,uu=new Vt,du=new Vt,pu=new ii,mu=new ii,gu=new ii,io=class n{constructor(t=new Vt,e=new Vt,i=new Vt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gs.subVectors(t,e),s.cross(Gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gs.subVectors(s,e),Ar.subVectors(i,e),hu.subVectors(t,e);let o=Gs.dot(Gs),a=Gs.dot(Ar),l=Gs.dot(hu),c=Ar.dot(Ar),h=Ar.dot(hu),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Tr)===null?!1:Tr.x>=0&&Tr.y>=0&&Tr.x+Tr.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tr.x),l.addScaledVector(o,Tr.y),l.addScaledVector(a,Tr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,i,s){return Gs.subVectors(i,e),Ar.subVectors(t,e),Gs.cross(Ar).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gs.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),Gs.cross(Ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ea.subVectors(s,i),na.subVectors(r,i),fu.subVectors(t,i);let l=ea.dot(fu),c=na.dot(fu);if(l<=0&&c<=0)return e.copy(i);uu.subVectors(t,s);let h=ea.dot(uu),p=na.dot(uu);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ea,o);du.subVectors(t,r);let u=ea.dot(du),d=na.dot(du);if(d>=0&&u<=d)return e.copy(r);let _=u*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(na,a);let m=h*d-u*p;if(m<=0&&p-h>=0&&u-d>=0)return Ep.subVectors(r,s),a=(p-h)/(p-h+(u-d)),e.copy(s).addScaledVector(Ep,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(ea,o).addScaledVector(na,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cr=class{constructor(t=new Vt(1/0,1/0,1/0),e=new Vt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vs):Vs.fromBufferAttribute(r,o),Vs.applyMatrix4(t.matrixWorld),this.expandByPoint(Vs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(t.matrixWorld),this.union(Pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vs),Vs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rc),Ll.subVectors(this.max,rc),ia.subVectors(t.a,rc),sa.subVectors(t.b,rc),ra.subVectors(t.c,rc),to.subVectors(sa,ia),eo.subVectors(ra,sa),Ao.subVectors(ia,ra);let e=[0,-to.z,to.y,0,-eo.z,eo.y,0,-Ao.z,Ao.y,to.z,0,-to.x,eo.z,0,-eo.x,Ao.z,0,-Ao.x,-to.y,to.x,0,-eo.y,eo.x,0,-Ao.y,Ao.x,0];return!xu(e,ia,sa,ra,Ll)||(e=[1,0,0,0,1,0,0,0,1],!xu(e,ia,sa,ra,Ll))?!1:(Dl.crossVectors(to,eo),e=[Dl.x,Dl.y,Dl.z],xu(e,ia,sa,ra,Ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Er=[new Vt,new Vt,new Vt,new Vt,new Vt,new Vt,new Vt,new Vt],Vs=new Vt,Pl=new cr,ia=new Vt,sa=new Vt,ra=new Vt,to=new Vt,eo=new Vt,Ao=new Vt,rc=new Vt,Ll=new Vt,Dl=new Vt,To=new Vt;function xu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){To.fromArray(n,r);let a=s.x*Math.abs(To.x)+s.y*Math.abs(To.y)+s.z*Math.abs(To.z),l=t.dot(To),c=e.dot(To),h=i.dot(To);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bi=new Vt,Nl=new En,Tm=0,Ws=class extends or{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=A0,this.updateRanges=[],this.gpuType=Ps,this.version=0,this._normalizationScale=t!==void 0?sd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nl.fromBufferAttribute(this,e),Nl.applyMatrix3(t),this.setXY(e,Nl.x,Nl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix3(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mm(t,this.array)}};var Mc=class extends Ws{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var bc=class extends Ws{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var dn=class extends Ws{constructor(t,e,i){super(new Float32Array(t),e,i)}},Em=new cr,oc=new Vt,_u=new Vt,lr=class{constructor(t=new Vt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Em.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oc.subVectors(t,this.center);let e=oc.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_u.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oc.copy(t.center).add(_u)),this.expandByPoint(oc.copy(t.center).sub(_u))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,Es=new Rn,yu=new Si,oa=new Vt,ps=new cr,ac=new cr,Di=new Vt,Zn=class n extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Wc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?bc:Mc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new gn().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Es.makeRotationFromQuaternion(t),this.applyMatrix4(Es),this}rotateX(t){return Es.makeRotationX(t),this.applyMatrix4(Es),this}rotateY(t){return Es.makeRotationY(t),this.applyMatrix4(Es),this}rotateZ(t){return Es.makeRotationZ(t),this.applyMatrix4(Es),this}translate(t,e,i){return Es.makeTranslation(t,e,i),this.applyMatrix4(Es),this}scale(t,e,i){return Es.makeScale(t,e,i),this.applyMatrix4(Es),this}lookAt(t){return yu.lookAt(t),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&cn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Vt(-1/0,-1/0,-1/0),new Vt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ps.setFromBufferAttribute(r),this.morphTargetsRelative?(Di.addVectors(this.boundingBox.min,ps.min),this.boundingBox.expandByPoint(Di),Di.addVectors(this.boundingBox.max,ps.max),this.boundingBox.expandByPoint(Di)):(this.boundingBox.expandByPoint(ps.min),this.boundingBox.expandByPoint(ps.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Vt,1/0);return}if(t){let i=this.boundingSphere.center;if(ps.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ac.setFromBufferAttribute(a),this.morphTargetsRelative?(Di.addVectors(ps.min,ac.min),ps.expandByPoint(Di),Di.addVectors(ps.max,ac.max),ps.expandByPoint(Di)):(ps.expandByPoint(ac.min),ps.expandByPoint(ac.max))}ps.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Di.fromBufferAttribute(a,c),l&&(oa.fromBufferAttribute(t,c),Di.add(oa)),s=Math.max(s,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ws(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let Q=0;Q<i.count;Q++)a[Q]=new Vt,l[Q]=new Vt;let h=new Vt,p=new Vt,f=new Vt,u=new En,d=new En,_=new En,m=new Vt,g=new Vt;function C(Q,Y,k){c[Q]=c[Y]=c[k]=1,h.fromBufferAttribute(i,Q),p.fromBufferAttribute(i,Y),f.fromBufferAttribute(i,k),u.fromBufferAttribute(r,Q),d.fromBufferAttribute(r,Y),_.fromBufferAttribute(r,k),p.sub(h),f.sub(h),d.sub(u),_.sub(u);let U=1/(d.x*_.y-_.x*d.y);isFinite(U)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(U),g.copy(f).multiplyScalar(d.x).addScaledVector(p,-_.x).multiplyScalar(U),a[Q].add(m),a[Y].add(m),a[k].add(m),l[Q].add(g),l[Y].add(g),l[k].add(g))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let Q=0,Y=O.length;Q<Y;++Q){let k=O[Q],U=k.start,z=k.count;for(let S=U,P=U+z;S<P;S+=3)C(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let N=new Vt,F=new Vt,I=new Vt,b=new Vt;function E(Q){I.fromBufferAttribute(s,Q),b.copy(I);let Y=a[Q];N.copy(Y),N.sub(I.multiplyScalar(I.dot(Y))).normalize(),F.crossVectors(b,Y);let U=F.dot(l[Q])<0?-1:1;o.setXYZW(Q,N.x,N.y,N.z,U)}for(let Q=0,Y=i.count;Q<Y;++Q)c[Q]&&E(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ws(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new Vt,r=new Vt,o=new Vt,a=new Vt,l=new Vt,c=new Vt,h=new Vt,p=new Vt;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)f[d++]=c[u++]}return new Ws(f,h,p)}if(this.index===null)return cn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vu=new Vt,Cm=new Vt,Im=new gn,Hs=class{constructor(t=new Vt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vu.subVectors(i,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Im.getNormalMatrix(t),s=this.coplanarPoint(vu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,Xs=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Wc(),this.name="",this.type="Material",this.blending=Ta,this.side=co,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Bu,this.blendEquation=No,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new sn(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=th,this.stencilZFail=th,this.stencilZPass=th,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){cn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){cn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new sn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new En().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new En().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rr=new Vt,Mu=new Vt,Ul=new Vt,Fl=new Vt,xa=class{constructor(t=new Vt,e=new Vt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rr.copy(this.origin).addScaledVector(this.direction,e),Rr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mu.copy(t).add(e).multiplyScalar(.5),Ul.copy(e).sub(t).normalize(),Fl.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ul),a=Fl.dot(this.direction),l=-Fl.dot(Ul),c=Fl.lengthSq(),h=Math.abs(1-o*o),p,f,u,d;if(h>0)if(p=o*l-a,f=o*a-l,d=r*h,p>=0)if(f>=-d)if(f<=d){let _=1/h;p*=_,f*=_,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-d?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=d?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Mu).addScaledVector(Ul,f),u}intersectSphere(t,e){if(t.radius<0)return null;Rr.subVectors(t.center,this.origin);let i=Rr.dot(this.direction),s=Rr.dot(Rr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,C=i.y-o.y,O=i.z-o.z,N=Math.abs(l),F=Math.abs(c),I=Math.abs(h),b,E,Q,Y,k,U,z,S,P,X,B,G;if(N>=F&&N>=I?(Q=l,U=p,P=d,G=g,l>=0?(b=c,E=h,Y=f,k=u,z=_,S=m,X=C,B=O):(b=h,E=c,Y=u,k=f,z=m,S=_,X=O,B=C)):F>=I?(Q=c,U=f,P=_,G=C,c>=0?(b=h,E=l,Y=u,k=p,z=m,S=d,X=O,B=g):(b=l,E=h,Y=p,k=u,z=d,S=m,X=g,B=O)):(Q=h,U=u,P=m,G=O,h>=0?(b=l,E=c,Y=p,k=f,z=d,S=_,X=g,B=C):(b=c,E=l,Y=f,k=p,z=_,S=d,X=C,B=g)),Q===0)return null;let L=b/Q,V=E/Q,q=1/Q,yt=Y-L*U,wt=k-V*U,ct=z-L*P,Rt=S-V*P,Mt=X-L*G,Pt=B-V*G,Ot=Mt*Rt-Pt*ct,ut=yt*Pt-wt*Mt,Ft=ct*wt-Rt*yt;if(s){if(Ot<0||ut<0||Ft<0)return null}else if((Ot<0||ut<0||Ft<0)&&(Ot>0||ut>0||Ft>0))return null;let Z=Ot+ut+Ft;if(Z===0)return null;let ft=q*(Ot*U+ut*P+Ft*G);return(Z>0?ft<0:ft>0)?null:this.at(ft/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new sn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new Rn,Eo=new xa,Ol=new lr,Cp=new Vt,Bl=new Vt,kl=new Vt,zl=new Vt,bu=new Vt,Gl=new Vt,Ip=new Vt,Vl=new Vt,wn=class extends Si{constructor(t=new Zn,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(bu.fromBufferAttribute(p,t),o?Gl.addScaledVector(bu,h):Gl.addScaledVector(bu.sub(e),h))}e.add(Gl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(r),Eo.copy(t.ray).recast(t.near),!(Ol.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Ol,Cp)===null||Eo.origin.distanceToSquared(Cp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),Eo.copy(t.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&Eo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],C=Math.max(m.start,u.start),O=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let N=C,F=O;N<F;N+=3){let I=a.getX(N),b=a.getX(N+1),E=a.getX(N+2);s=Hl(this,g,t,i,c,h,p,I,b,E),s&&(s.faceIndex=Math.floor(N/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=d,g=_;m<g;m+=3){let C=a.getX(m),O=a.getX(m+1),N=a.getX(m+2);s=Hl(this,o,t,i,c,h,p,C,O,N),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],C=Math.max(m.start,u.start),O=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let N=C,F=O;N<F;N+=3){let I=N,b=N+1,E=N+2;s=Hl(this,g,t,i,c,h,p,I,b,E),s&&(s.faceIndex=Math.floor(N/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=d,g=_;m<g;m+=3){let C=m,O=m+1,N=m+2;s=Hl(this,o,t,i,c,h,p,C,O,N),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Lm(n,t,e,i,s,r,o,a){let l;if(t.side===Vi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===co,a),l===null)return null;Vl.copy(a),Vl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vl);return c<e.near||c>e.far?null:{distance:c,point:Vl.clone(),object:n}}function Hl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Bl),n.getVertexPosition(l,kl),n.getVertexPosition(c,zl);let h=Lm(n,t,e,i,Bl,kl,zl,Ip);if(h){let p=new Vt;io.getBarycoord(Ip,Bl,kl,zl,p),s&&(h.uv=io.getInterpolatedAttribute(s,a,l,c,p,new En)),r&&(h.uv1=io.getInterpolatedAttribute(r,a,l,c,p,new En)),o&&(h.normal=io.getInterpolatedAttribute(o,a,l,c,p,new Vt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Vt,materialIndex:0};io.getNormal(Bl,kl,zl,f.normal),h.face=f,h.barycoord=p}return h}var Sc=class extends ji{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ni,h=Ni,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wc=class extends Ws{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},aa=new Rn,Pp=new Rn,Wl=[],Lp=new cr,Dm=new Rn,cc=new wn,lc=new lr,qs=class extends wn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,aa),Lp.copy(t.boundingBox).applyMatrix4(aa),this.boundingBox.union(Lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,aa),lc.copy(t.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(lc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(cc.geometry=this.geometry,cc.material=this.material,cc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(i),t.ray.intersectsSphere(lc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),Pp.multiplyMatrices(i,aa),cc.matrixWorld=Pp,cc.raycast(t,Wl);for(let o=0,a=Wl.length;o<a;o++){let l=Wl[o];l.instanceId=r,l.object=this,e.push(l)}Wl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(s*this.count),s,this.count,Bh,Ps));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ro=new lr,Nm=new En(.5,.5),Xl=new Vt,so=class{constructor(t=new Hs,e=new Hs,i=new Hs,s=new Hs,r=new Hs,o=new Hs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rs,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],d=r[8],_=r[9],m=r[10],g=r[11],C=r[12],O=r[13],N=r[14],F=r[15];if(s[0].setComponents(c-o,u-h,g-d,F-C).normalize(),s[1].setComponents(c+o,u+h,g+d,F+C).normalize(),s[2].setComponents(c+a,u+p,g+_,F+O).normalize(),s[3].setComponents(c-a,u-p,g-_,F-O).normalize(),i)s[4].setComponents(l,f,m,N).normalize(),s[5].setComponents(c-l,u-f,g-m,F-N).normalize();else if(s[4].setComponents(c-l,u-f,g-m,F-N).normalize(),e===Rs)s[5].setComponents(c+l,u+f,g+m,F+N).normalize();else if(e===da)s[5].setComponents(l,f,m,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ro)}intersectsSprite(t){Ro.center.set(0,0,0);let e=Nm.distanceTo(t.center);return Ro.radius=.7071067811865476+e,Ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ro)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xl.x=s.normal.x>0?t.max.x:t.min.x,Xl.y=s.normal.y>0?t.max.y:t.min.y,Xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dp=new Rn,dh=class n{constructor(){this.coordinateSystem=Rs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new so),i[s].setFromProjectionMatrix(Dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new so),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var _a=class extends Xs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new sn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ph=new Vt,mh=new Vt,Np=new Rn,hc=new xa,ql=new lr,Su=new Vt,Up=new Vt,gh=class extends Si{constructor(t=new Zn,e=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ph.fromBufferAttribute(e,s-1),mh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ph.distanceTo(mh);t.setAttribute("lineDistance",new dn(i,1))}else cn("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,t.ray.intersectsSphere(ql)===!1)return;Np.copy(s).invert(),hc.copy(t.ray).applyMatrix4(Np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=u,m=d-1;_<m;_+=c){let g=h.getX(_),C=h.getX(_+1),O=Yl(this,t,hc,l,g,C,_);O&&e.push(O)}if(this.isLineLoop){let _=h.getX(d-1),m=h.getX(u),g=Yl(this,t,hc,l,_,m,d-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=u,m=d-1;_<m;_+=c){let g=Yl(this,t,hc,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Yl(this,t,hc,l,d-1,u,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ph.fromBufferAttribute(a,s),mh.fromBufferAttribute(a,r),e.distanceSqToSegment(ph,mh,Su,Up)>i)return;Su.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Su);if(!(c<t.near||c>t.far))return{distance:c,point:Up.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Fp=new Vt,Op=new Vt,ya=class extends gh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Fp.fromBufferAttribute(e,s),Op.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fp.distanceTo(Op);t.setAttribute("lineDistance",new dn(i,1))}else cn("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Io=class extends Xs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new sn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bp=new Rn,Cu=new xa,Zl=new lr,Jl=new Vt,va=class extends Si{constructor(t=new Zn,e=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(s),Zl.radius+=r,t.ray.intersectsSphere(Zl)===!1)return;Bp.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=f,_=u;d<_;d++){let m=c.getX(d);Jl.fromBufferAttribute(p,m),kp(Jl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let d=f,_=u;d<_;d++)Jl.fromBufferAttribute(p,d),kp(Jl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kp(n,t,e,i,s,r,o){let a=Cu.distanceSqToPoint(n);if(a<e){let l=new Vt;Cu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ac=class extends ji{constructor(t=[],e=Uo,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Po=class extends ji{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pr=class extends ji{constructor(t,e,i=Ys,s,r,o,a=Ni,l=Ni,c,h=Ir,p=1){if(h!==Ir&&h!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tc=class extends Pr{constructor(t,e=Ys,i=Uo,s,r,o=Ni,a=Ni,l,c=Ir){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ec=class extends ji{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ma=class n extends Zn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(h,3)),this.setAttribute("uv",new dn(p,2));function d(_,m,g,C,O,N,F,I,b,E,Q){let Y=N/b,k=F/E,U=N/2,z=F/2,S=I/2,P=b+1,X=E+1,B=0,G=0,L=new Vt;for(let V=0;V<X;V++){let q=V*k-z;for(let yt=0;yt<P;yt++){let wt=yt*Y-U;L[_]=wt*C,L[m]=q*O,L[g]=S,c.push(L.x,L.y,L.z),L[_]=0,L[m]=0,L[g]=I>0?1:-1,h.push(L.x,L.y,L.z),p.push(yt/b),p.push(1-V/E),B+=1}}for(let V=0;V<E;V++)for(let q=0;q<b;q++){let yt=f+q+P*V,wt=f+q+P*(V+1),ct=f+(q+1)+P*(V+1),Rt=f+(q+1)+P*V;l.push(yt,wt,Rt),l.push(wt,ct,Rt),G+=6}a.addGroup(u,G,Q),u+=G,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rc=class n extends Zn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Vt,h=new En;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let u=i+p/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new dn(o,3)),this.setAttribute("normal",new dn(a,3)),this.setAttribute("uv",new dn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ss=class n extends Zn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,f=e/l,u=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let C=g*f-o;for(let O=0;O<c;O++){let N=O*p-r;d.push(N,-C,0),_.push(0,0,1),m.push(O/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<a;C++){let O=C+c*g,N=C+c*(g+1),F=C+1+c*(g+1),I=C+1+c*g;u.push(O,N,I),u.push(N,F,I)}this.setIndex(u),this.setAttribute("position",new dn(d,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cc=class n extends Zn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Vt,f=new Vt,u=[],d=[],_=[],m=[];for(let g=0;g<=i;g++){let C=[],O=g/i,N=o+O*a,F=t*Math.cos(N),I=Math.sqrt(t*t-F*F),b=0;g===0&&o===0?b=.5/e:g===i&&l===Math.PI&&(b=-.5/e);for(let E=0;E<=e;E++){let Q=E/e,Y=s+Q*r;p.x=-I*Math.cos(Y),p.y=F,p.z=I*Math.sin(Y),d.push(p.x,p.y,p.z),f.copy(p).normalize(),_.push(f.x,f.y,f.z),m.push(Q+b,1-O),C.push(c++)}h.push(C)}for(let g=0;g<i;g++)for(let C=0;C<e;C++){let O=h[g][C+1],N=h[g][C],F=h[g+1][C],I=h[g+1][C+1];(g!==0||o>0)&&u.push(O,N,I),(g!==i-1||l<Math.PI)&&u.push(N,F,I)}this.setIndex(u),this.setAttribute("position",new dn(d,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Oo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zp(s))s.isRenderTargetTexture?(cn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Yi(n){let t={};for(let e=0;e<n.length;e++){let i=Oo(n[e]);for(let s in i)t[s]=i[s]}return t}function zp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Um(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:In.workingColorSpace}var L0={clone:Oo,merge:Yi},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gs=class extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oo(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new sn().setHex(s.value);break;case"v2":this.uniforms[i].value=new En().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ii().fromArray(s.value);break;case"m3":this.uniforms[i].value=new gn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xh=class extends gs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Is=class extends Xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new sn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new En(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xs=class extends Xs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new sn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new En(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Lh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_h=class extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yh=class extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $l(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ro=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vh=class extends ro{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,a=2*e-i;break;case Ru:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,l=2*i-e;break;case Ru:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,C=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,O=(-1-u)*m+(1.5+u)*_+.5*d,N=u*m-u*_;for(let F=0;F!==a;++F)r[F]=g*o[h+F]+C*o[c+F]+O*o[l+F]+N*o[p+F];return r}},Mh=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},bh=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sh=class extends ro{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(i-e)/(s-e),_=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let _=o[c+d],m=o[l+d],g=u*f+d*2,C=p[g],O=p[g+1],N=t*f+d*2,F=h[N],I=h[N+1],b=km(i,e,C,F,s);r[d]=D0(b,_,O,I,m)}return r}};function D0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Bm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function km(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=D0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Bm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _s=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),$l(t.settings)&&(i.settings={inTangents:ca(t.settings.inTangents,Array),outTangents:ca(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case uc:e=this.InterpolantFactoryMethodDiscrete;break;case lh:e=this.InterpolantFactoryMethodLinear;break;case Ql:e=this.InterpolantFactoryMethodSmooth;break;case Au:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return cn("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return lh;case this.InterpolantFactoryMethodSmooth:return Ql;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;$l(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;$l(this.settings)&&(Vp(this.settings.inTangents,t),Vp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pn("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){pn("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pn("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&um(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pn("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ql,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,u=p+i;for(let d=0;d!==i;++d){let _=e[p+d];if(_!==e[f+d]||_!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,$l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Vp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}_s.prototype.ValueTypeName="";_s.prototype.TimeBufferType=Float32Array;_s.prototype.ValueBufferType=Float32Array;_s.prototype.DefaultInterpolation=lh;var oo=class extends _s{constructor(t,e,i){super(t,e,i)}};oo.prototype.ValueTypeName="bool";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=uc;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}};wh.prototype.ValueTypeName="color";var Ah=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}};Ah.prototype.ValueTypeName="number";var Th=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cs.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ic=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends _s{constructor(t,e,i){super(t,e,i)}};ao.prototype.ValueTypeName="string";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=uc;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}};Eh.prototype.ValueTypeName="vector";var Rh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},N0=new Rh,Ch=class{constructor(t){this.manager=t!==void 0?t:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends Si{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new sn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pc=class extends ba{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new sn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wu=new Rn,Hp=new Vt,Wp=new Vt,Lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new En(512,512),this.mapType=rs,this.map=null,this.mapPass=null,this.matrix=new Rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new En(1,1),this._viewportCount=1,this._viewports=[new ii(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hp),Wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(wu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===da||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jl=new Vt,Kl=new Cs,sr=new Vt,Dc=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rn,this.projectionMatrix=new Rn,this.projectionMatrixInverse=new Rn,this.coordinateSystem=Rs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jl,Kl,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Kl,sr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(jl,Kl,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Kl,sr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},no=new Vt,Xp=new En,qp=new En,Gi=class extends Dc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){no.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(no.x,no.y).multiplyScalar(-t/no.z),no.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(no.x,no.y).multiplyScalar(-t/no.z)}getViewSize(t,e){return this.getViewBounds(t,Xp,qp),e.subVectors(qp,Xp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Iu=class extends Lc{constructor(){super(new Gi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=gc*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Nc=class extends ba{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Uc=class extends Dc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pu=class extends Lc{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var la=-90,ha=1,wa=class extends Si{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gi(la,ha,t,e);s.layers=this.layers,this.add(s);let r=new Gi(la,ha,t,e);r.layers=this.layers,this.add(r);let o=new Gi(la,ha,t,e);o.layers=this.layers,this.add(o);let a=new Gi(la,ha,t,e);a.layers=this.layers,this.add(a);let l=new Gi(la,ha,t,e);l.layers=this.layers,this.add(l);let c=new Gi(la,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ih=class extends Gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var od="\\[\\]\\.:\\/",zm=new RegExp("["+od+"]","g"),ad="[^"+od+"]",Gm="[^"+od.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",ad),Hm=/(WCOD+)?/.source.replace("WCOD",Gm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),qm=new RegExp("^"+Vm+Hm+Wm+Xm+"$"),Ym=["material","materials","bones","map"],Lu=class{constructor(t,e,i){let s=i||Qn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){cn("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qn.Composite=Lu;Qn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qn.prototype.GetterByBindingType=[Qn.prototype._getValue_direct,Qn.prototype._getValue_array,Qn.prototype._getValue_arrayElement,Qn.prototype._getValue_toArray];Qn.prototype.SetterByBindingTypeAndVersioning=[[Qn.prototype._setValue_direct,Qn.prototype._setValue_direct_setNeedsUpdate,Qn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qn.prototype._setValue_array,Qn.prototype._setValue_array_setNeedsUpdate,Qn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qn.prototype._setValue_arrayElement,Qn.prototype._setValue_arrayElement_setNeedsUpdate,Qn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qn.prototype._setValue_fromArray,Qn.prototype._setValue_fromArray_setNeedsUpdate,Qn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var dd=class dd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};dd.prototype.isMatrix2=!0;var Du=dd;function cd(n,t,e,i){let s=Zm(i);switch(e){case ju:return n*t;case Bh:return n*t/s.components*s.byteLength;case kh:return n*t/s.components*s.byteLength;case lo:return n*t*2/s.components*s.byteLength;case zh:return n*t*2/s.components*s.byteLength;case Ku:return n*t*3/s.components*s.byteLength;case Js:return n*t*4/s.components*s.byteLength;case Gh:return n*t*4/s.components*s.byteLength;case Oc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kc:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:case Xh:return Math.max(n,16)*Math.max(t,8)/4;case Vh:case Wh:return Math.max(n,8)*Math.max(t,8)/2;case qh:case Yh:case Jh:case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zh:case Gc:case jh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ef:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case of:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case af:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ff:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case df:case pf:case mf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gf:case xf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vc:case _f:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(n){switch(n){case rs:case Yu:return{byteLength:1,components:1};case Ca:case Zu:case Zs:return{byteLength:2,components:1};case Fh:case Oh:return{byteLength:2,components:4};case Ys:case Uh:case Ps:return{byteLength:4,components:1};case Ju:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?cn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function n1(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $m(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<p.length;u++){let d=p[f],_=p[u];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++f,p[f]=_)}p.length=f+1;for(let u=0,d=p.length;u<d;u++){let _=p[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Zg=`uniform sampler2D dfgLUT;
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
}`,Jg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o2=`#if defined( USE_POINTS_UV )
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
#endif`,a2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h2=`#if defined( USE_MORPHCOLORS )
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
#endif`,f2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u2=`#ifdef USE_MORPHTARGETS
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
#endif`,d2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y2=`#ifdef USE_NORMALMAP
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
#endif`,v2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U2=`float getShadowMask() {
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
}`,F2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O2=`#ifdef USE_SKINNING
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
#endif`,B2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k2=`#ifdef USE_SKINNING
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
#endif`,z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W2=`#ifdef USE_TRANSMISSION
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
#endif`,X2=`#ifdef USE_TRANSMISSION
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j2=`uniform sampler2D t2D;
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`uniform float backgroundBlurriness;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,bx=`#define TOON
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
}`,Sx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,_n={alphahash_fragment:jm,alphahash_pars_fragment:Km,alphamap_fragment:Qm,alphamap_pars_fragment:tg,alphatest_fragment:eg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:ag,beginnormal_vertex:cg,bsdfs:lg,iridescence_fragment:hg,bumpmap_pars_fragment:fg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:yg,common:vg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Ag,colorspace_fragment:Tg,colorspace_pars_fragment:Eg,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Ig,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Vg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:zg,lights_pars_begin:Gg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Jg,lights_fragment_maps:$g,lights_fragment_end:jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:t2,logdepthbuf_pars_vertex:e2,logdepthbuf_vertex:n2,map_fragment:i2,map_pars_fragment:s2,map_particle_fragment:r2,map_particle_pars_fragment:o2,metalnessmap_fragment:a2,metalnessmap_pars_fragment:c2,morphinstance_vertex:l2,morphcolor_vertex:h2,morphnormal_vertex:f2,morphtarget_pars_vertex:u2,morphtarget_vertex:d2,normal_fragment_begin:p2,normal_fragment_maps:m2,normal_pars_fragment:g2,normal_pars_vertex:x2,normal_vertex:_2,normalmap_pars_fragment:y2,clearcoat_normal_fragment_begin:v2,clearcoat_normal_fragment_maps:M2,clearcoat_pars_fragment:b2,iridescence_pars_fragment:S2,opaque_fragment:w2,packing:A2,premultiplied_alpha_fragment:T2,project_vertex:E2,dithering_fragment:R2,dithering_pars_fragment:C2,roughnessmap_fragment:I2,roughnessmap_pars_fragment:P2,shadowmap_pars_fragment:L2,shadowmap_pars_vertex:D2,shadowmap_vertex:N2,shadowmask_pars_fragment:U2,skinbase_vertex:F2,skinning_pars_vertex:O2,skinning_vertex:B2,skinnormal_vertex:k2,specularmap_fragment:z2,specularmap_pars_fragment:G2,tonemapping_fragment:V2,tonemapping_pars_fragment:H2,transmission_fragment:W2,transmission_pars_fragment:X2,uv_pars_fragment:q2,uv_pars_vertex:Y2,uv_vertex:Z2,worldpos_vertex:J2,background_vert:$2,background_frag:j2,backgroundCube_vert:K2,backgroundCube_frag:Q2,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distance_vert:sx,distance_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:cx,linedashed_frag:lx,meshbasic_vert:hx,meshbasic_frag:fx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:xx,meshphong_vert:_x,meshphong_frag:yx,meshphysical_vert:vx,meshphysical_frag:Mx,meshtoon_vert:bx,meshtoon_frag:Sx,points_vert:wx,points_frag:Ax,shadow_vert:Tx,shadow_frag:Ex,sprite_vert:Rx,sprite_frag:Cx},Ve={common:{diffuse:{value:new sn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gn}},envmap:{envMap:{value:null},envMapRotation:{value:new gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gn},normalScale:{value:new En(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new sn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new sn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0},uvTransform:{value:new gn}},sprite:{diffuse:{value:new sn(16777215)},opacity:{value:1},center:{value:new En(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}}},ur={basic:{uniforms:Yi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_n.meshbasic_vert,fragmentShader:_n.meshbasic_frag},lambert:{uniforms:Yi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new sn(0)},envMapIntensity:{value:1}}]),vertexShader:_n.meshlambert_vert,fragmentShader:_n.meshlambert_frag},phong:{uniforms:Yi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new sn(0)},specular:{value:new sn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_n.meshphong_vert,fragmentShader:_n.meshphong_frag},standard:{uniforms:Yi([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new sn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag},toon:{uniforms:Yi([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new sn(0)}}]),vertexShader:_n.meshtoon_vert,fragmentShader:_n.meshtoon_frag},matcap:{uniforms:Yi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_n.meshmatcap_vert,fragmentShader:_n.meshmatcap_frag},points:{uniforms:Yi([Ve.points,Ve.fog]),vertexShader:_n.points_vert,fragmentShader:_n.points_frag},dashed:{uniforms:Yi([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_n.linedashed_vert,fragmentShader:_n.linedashed_frag},depth:{uniforms:Yi([Ve.common,Ve.displacementmap]),vertexShader:_n.depth_vert,fragmentShader:_n.depth_frag},normal:{uniforms:Yi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_n.meshnormal_vert,fragmentShader:_n.meshnormal_frag},sprite:{uniforms:Yi([Ve.sprite,Ve.fog]),vertexShader:_n.sprite_vert,fragmentShader:_n.sprite_frag},background:{uniforms:{uvTransform:{value:new gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_n.background_vert,fragmentShader:_n.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gn}},vertexShader:_n.backgroundCube_vert,fragmentShader:_n.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_n.cube_vert,fragmentShader:_n.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_n.equirect_vert,fragmentShader:_n.equirect_frag},distance:{uniforms:Yi([Ve.common,Ve.displacementmap,{referencePosition:{value:new Vt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_n.distance_vert,fragmentShader:_n.distance_frag},shadow:{uniforms:Yi([Ve.lights,Ve.fog,{color:{value:new sn(0)},opacity:{value:1}}]),vertexShader:_n.shadow_vert,fragmentShader:_n.shadow_frag}};ur.physical={uniforms:Yi([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gn},clearcoatNormalScale:{value:new En(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gn},sheen:{value:0},sheenColor:{value:new sn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gn},transmissionSamplerSize:{value:new En},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gn},attenuationDistance:{value:0},attenuationColor:{value:new sn(0)},specularColor:{value:new sn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gn},anisotropyVector:{value:new En},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gn}}]),vertexShader:_n.meshphysical_vert,fragmentShader:_n.meshphysical_frag};var yf={r:0,b:0,g:0},Ix=new Rn,i1=new gn;i1.set(-1,0,0,0,1,0,0,0,1);function Px(n,t,e,i,s,r){let o=new sn(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function u(C){let O=C.isScene===!0?C.background:null;if(O&&O.isTexture){let N=C.backgroundBlurriness>0;O=t.get(O,N)}return O}function d(C){let O=!1,N=u(C);N===null?m(o,a):N&&N.isColor&&(m(N,1),O=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?e.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(C,O){let N=u(O);N&&N.isCubeTexture?(c===void 0&&(c=new wn(new Ma(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:Oo(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,I,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=N,c.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(O.backgroundRotation)).transpose(),N.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(i1),c.material.toneMapped=In.getTransfer(N.colorSpace)!==Vn,(h!==N||p!==N.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=N,p=N.version,f=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):N&&N.isTexture&&(l===void 0&&(l=new wn(new ss(2,2),new gs({name:"BackgroundMaterial",uniforms:Oo(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:co,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=N,l.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,l.material.toneMapped=In.getTransfer(N.colorSpace)!==Vn,N.matrixAutoUpdate===!0&&N.updateMatrix(),l.material.uniforms.uvTransform.value.copy(N.matrix),(h!==N||p!==N.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=N,p=N.version,f=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function m(C,O){C.getRGB(yf,rd(n)),e.buffers.color.setClear(yf.r,yf.g,yf.b,O,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(C,O=1){o.set(C),a=O,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,m(o,a)},render:d,addToRenderList:_,dispose:g}}function Lx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(k,U,z,S,P){let X=!1,B=p(k,S,z,U);r!==B&&(r=B,c(r.object)),X=u(k,S,z,P),X&&d(k,S,z,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,N(k,U,z,S),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function p(k,U,z,S){let P=S.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let B=k.isInstancedMesh===!0?k.id:0,G=X[B];G===void 0&&(G={},X[B]=G);let L=G[z.id];L===void 0&&(L={},G[z.id]=L);let V=L[P];return V===void 0&&(V=f(l()),L[P]=V),V}function f(k){let U=[],z=[],S=[];for(let P=0;P<e;P++)U[P]=0,z[P]=0,S[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:S,object:k,attributes:{},index:null}}function u(k,U,z,S){let P=r.attributes,X=U.attributes,B=0,G=z.getAttributes();for(let L in G)if(G[L].location>=0){let q=P[L],yt=X[L];if(yt===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(yt=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(yt=k.instanceColor)),q===void 0||q.attribute!==yt||yt&&q.data!==yt.data)return!0;B++}return r.attributesNum!==B||r.index!==S}function d(k,U,z,S){let P={},X=U.attributes,B=0,G=z.getAttributes();for(let L in G)if(G[L].location>=0){let q=X[L];q===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(q=k.instanceColor));let yt={};yt.attribute=q,q&&q.data&&(yt.data=q.data),P[L]=yt,B++}r.attributes=P,r.attributesNum=B,r.index=S}function _(){let k=r.newAttributes;for(let U=0,z=k.length;U<z;U++)k[U]=0}function m(k){g(k,0)}function g(k,U){let z=r.newAttributes,S=r.enabledAttributes,P=r.attributeDivisors;z[k]=1,S[k]===0&&(n.enableVertexAttribArray(k),S[k]=1),P[k]!==U&&(n.vertexAttribDivisor(k,U),P[k]=U)}function C(){let k=r.newAttributes,U=r.enabledAttributes;for(let z=0,S=U.length;z<S;z++)U[z]!==k[z]&&(n.disableVertexAttribArray(z),U[z]=0)}function O(k,U,z,S,P,X,B){B===!0?n.vertexAttribIPointer(k,U,z,P,X):n.vertexAttribPointer(k,U,z,S,P,X)}function N(k,U,z,S){_();let P=S.attributes,X=z.getAttributes(),B=U.defaultAttributeValues;for(let G in X){let L=X[G];if(L.location>=0){let V=P[G];if(V===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(V=k.instanceColor)),V!==void 0){let q=V.normalized,yt=V.itemSize,wt=t.get(V);if(wt===void 0)continue;let ct=wt.buffer,Rt=wt.type,Mt=wt.bytesPerElement,Pt=Rt===n.INT||Rt===n.UNSIGNED_INT||V.gpuType===Uh;if(V.isInterleavedBufferAttribute){let Ot=V.data,ut=Ot.isInterleavedBuffer===!0?Ot.stride:Ot.itemSize,Ft=V.offset;if(Ot.isInstancedInterleavedBuffer||Ot.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)g(L.location+Z,Ot.meshPerAttribute);k.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let Z=0;Z<L.locationSize;Z++)m(L.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Z=0;Z<L.locationSize;Z++)O(L.location+Z,yt/L.locationSize,Rt,q,ut*Mt,(Ft+yt/L.locationSize*Z)*Mt,Pt)}else{if(V.isInstancedBufferAttribute){for(let Ot=0;Ot<L.locationSize;Ot++)g(L.location+Ot,V.meshPerAttribute);k.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ot=0;Ot<L.locationSize;Ot++)m(L.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Ot=0;Ot<L.locationSize;Ot++)O(L.location+Ot,yt/L.locationSize,Rt,q,yt*Mt,yt/L.locationSize*Ot*Mt,Pt)}}else if(B!==void 0){let q=B[G];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(L.location,q);break;case 3:n.vertexAttrib3fv(L.location,q);break;case 4:n.vertexAttrib4fv(L.location,q);break;default:n.vertexAttrib1fv(L.location,q)}}}}C()}function F(){Q();for(let k in i){let U=i[k];for(let z in U){let S=U[z];for(let P in S){let X=S[P];for(let B in X)h(X[B].object),delete X[B];delete S[P]}}delete i[k]}}function I(k){if(i[k.id]===void 0)return;let U=i[k.id];for(let z in U){let S=U[z];for(let P in S){let X=S[P];for(let B in X)h(X[B].object),delete X[B];delete S[P]}}delete i[k.id]}function b(k){for(let U in i){let z=i[U];for(let S in z){let P=z[S];if(P[k.id]===void 0)continue;let X=P[k.id];for(let B in X)h(X[B].object),delete X[B];delete P[k.id]}}}function E(k){for(let U in i){let z=i[U],S=k.isInstancedMesh===!0?k.id:0,P=z[S];if(P!==void 0){for(let X in P){let B=P[X];for(let G in B)h(B[G].object),delete B[G];delete P[X]}delete z[S],Object.keys(z).length===0&&delete i[U]}}}function Q(){Y(),o=!0,r!==s&&(r=s,c(r.object))}function Y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:Y,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:C}}function Dx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Nx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Js&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==rs&&b!==Ps&&!E&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(cn("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&cn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&cn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),O=n.getParameter(n.MAX_VARYING_VECTORS),N=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:C,maxVaryings:O,maxFragmentUniforms:N,maxSamples:F,samples:I}}function Ux(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hs,a=new gn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){let d=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let C=r?0:i,O=C*4,N=g.clippingState||null;l.value=N,N=h(d,f,O,u);for(let F=0;F!==O;++F)N[F]=e[F];g.clippingState=N,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,u,d){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let g=u+_*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<g)&&(m=new Float32Array(g));for(let O=0,N=u;O!==_;++O,N+=4)o.copy(p[O]).applyMatrix4(C,a),o.normal.toArray(m,N),m[N+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Yc=class extends ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ac(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ma(5,5,5),r=new gs({name:"CubemapFromEquirect",uniforms:Oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vi,blending:Do});r.uniforms.tEquirect.value=e;let o=new wn(s,r),a=e.minFilter;return e.minFilter===Dr&&(e.minFilter=$i),new wa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},U0=256,Fx=3,Ox=20,s1=256,r1=16,Bx=3,kx=new Vt,zx=new sn,Mf=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wa(1,10,null),this._boxMesh=new wn(new Ma(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=kx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(zx));let m=new wa(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(U0,I0(t))}_fromTexture(t,e){t.mapping===Uo||t.mapping===Ea?this._setSize(t.image.length===0?U0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=F0(t,!1,!1),i=Math.log2(t)-Fx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=F0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Uo||t.mapping===Ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=O0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Vx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/r1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Bx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(s1*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function F0(n,t,e){return new Yc(n,{minFilter:Dr,generateMipmaps:t,type:Zs,colorSpace:dc,depthBuffer:e})}function Zc(n,t,e){return new gs({name:n,uniforms:t,vertexShader:_n.cube_vert,fragmentShader:e,side:Vi,blending:Do,depthTest:!1,depthWrite:!1})}function Gx(){return Zc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s1}u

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
	`)}function Vx(){return Zc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r1}},`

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
	`)}function Hx(){return Zc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function O0(){return Zc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function B0(){return Zc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ra||u===Dh)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new Yc(d.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===Ra||u===Dh,_=u===Uo||u===Ea;if(d||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Mf(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let C=f.image;return d&&C&&C.height>0||_&&C&&l(C)?(i===null&&(i=new Mf(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Ra?f.mapping=Uo:u===Dh&&(f.mapping=Ea),f}function l(f){let u=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Xx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fc("WebGLRenderer: "+i+" extension not supported."),s}}}function qx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function p(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let C=_!==null?_.array.length:m.array.length/3-1,O=m.count>=65535?bc:Mc,N=new O(Math.ceil(C/3)*6,1),F=N.array;if(_!==null){let b=_.array;g=_.version;for(let E=0,Q=0;E<C;E+=3){let Y=b[E+0],k=b[E+1],U=b[E+2];F[Q++]=Y,F[Q++]=k,F[Q++]=k,F[Q++]=U,F[Q++]=U,F[Q++]=Y}}else{g=m.version;for(let b=0,E=0;b<C;b+=3){let Q=b+0,Y=b+1,k=b+2;F[E++]=Q,F[E++]=Y,F[E++]=Y,F[E++]=k,F[E++]=k,F[E++]=Q}}N.version=g;let I=r.get(d);I&&t.remove(I),r.set(d,N)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Yx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*o,u),e.update(f,i,u))}function h(p,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:pn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jx(n,t,e){let i=new WeakMap,s=new ii;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let Q=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",Q)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],O=0;u===!0&&(O=1),d===!0&&(O=2),_===!0&&(O=3);let N=a.attributes.position.count*O,F=1;N>t.maxTextureSize&&(F=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);let I=new Float32Array(N*F*4*p),b=new xc(I,N,F,p);b.type=Ps,b.needsUpdate=!0;let E=O*4;for(let Y=0;Y<p;Y++){let k=m[Y],U=g[Y],z=C[Y],S=N*F*4*Y;for(let P=0;P<k.count;P++){let X=P*E;u===!0&&(s.fromBufferAttribute(k,P),I[S+X+0]=s.x,I[S+X+1]=s.y,I[S+X+2]=s.z,I[S+X+3]=0),d===!0&&(s.fromBufferAttribute(U,P),I[S+X+4]=s.x,I[S+X+5]=s.y,I[S+X+6]=s.z,I[S+X+7]=0),_===!0&&(s.fromBufferAttribute(z,P),I[S+X+8]=s.x,I[S+X+9]=s.y,I[S+X+10]=s.z,I[S+X+11]=z.itemSize===4?s.w:1)}}f={count:p,texture:b,size:new En(N,F)},i.set(a,f),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function $x(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var jx={[ku]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Vu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Hu]:"CUSTOM_TONE_MAPPING"};function Kx(n,t,e,i,s,r){let o=new ms(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Zn;h.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dn([0,2,0,0,2,0],2));let p=new xh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wn(h,p),u=new Uc(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,C=null,O=[],N=!1;this.setSize=function(F,I){o.setSize(F,I),a!==null&&a.setSize(F,I),l!==null&&l.setSize(F,I);for(let b=0;b<O.length;b++){let E=O[b];E.setSize&&E.setSize(F,I)}},this.setEffects=function(F){O=F,N=O.length>0&&O[0].isRenderPass===!0;let I=o.width,b=o.height;O.length>0&&a===null&&(a=new ms(I,b,{type:Zs,depthBuffer:!1,stencilBuffer:!1}),l=new ms(I,b,{type:Zs,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&O.some(Q=>Q.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Pr(I,b),r===!0&&(c.format=Nr,c.type=Fo)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let Q=0;Q<O.length;Q++){let Y=O[Q];Y.setSize&&Y.setSize(I,b),E&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(c)}},this.begin=function(F,I){if(m||F.toneMapping===hr&&O.length===0)return!1;if(C=I,I!==null){let b=I.width,E=I.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return N===!1&&F.setRenderTarget(o),g=F.toneMapping,F.toneMapping=hr,!0},this.hasRenderPass=function(){return N},this.end=function(F,I){F.toneMapping=g,m=!0;let b=o,E=a;for(let Q=0;Q<O.length;Q++){let Y=O[Q];Y.enabled!==!1&&(Y.render(F,E,b,I),Y.needsSwap!==!1&&(b=E,E=E===a?l:a))}if(d!==F.outputColorSpace||_!==F.toneMapping){d=F.outputColorSpace,_=F.toneMapping,p.defines={},In.getTransfer(d)===Vn&&(p.defines.SRGB_TRANSFER="");let Q=jx[_];Q&&(p.defines[Q]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=b.texture,F.setRenderTarget(C),F.render(f,u),C=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var o1=new ji,a1=new Pr(1,1),c1=new Tc(1),l1=new xc,h1=new uh,f1=new Ac,k0=[],z0=[],G0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function Pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=k0[s];if(r===void 0&&(r=new Float32Array(s),k0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ei(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ri(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sf(n,t){let e=z0[t];e===void 0&&(e=new Int32Array(t),z0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ei(e,t))return;n.uniform2fv(this.addr,t),Ri(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ei(e,t))return;n.uniform3fv(this.addr,t),Ri(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ei(e,t))return;n.uniform4fv(this.addr,t),Ri(e,t)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ei(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ri(e,t)}else{if(Ei(e,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),Ri(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ei(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ri(e,t)}else{if(Ei(e,i))return;V0.set(i),n.uniformMatrix3fv(this.addr,!1,V0),Ri(e,i)}}function r_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ei(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ri(e,t)}else{if(Ei(e,i))return;G0.set(i),n.uniformMatrix4fv(this.addr,!1,G0),Ri(e,i)}}function o_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ei(e,t))return;n.uniform2iv(this.addr,t),Ri(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ei(e,t))return;n.uniform3iv(this.addr,t),Ri(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ei(e,t))return;n.uniform4iv(this.addr,t),Ri(e,t)}}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ei(e,t))return;n.uniform2uiv(this.addr,t),Ri(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ei(e,t))return;n.uniform3uiv(this.addr,t),Ri(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ei(e,t))return;n.uniform4uiv(this.addr,t),Ri(e,t)}}function wf(n){return n.version===0&&(n.compareFunction=ed,n.needsUpdate=!0),n}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wf(a1):r=o1,e.setTexture2D(t||r,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||h1,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wf(c1):r=f1,e.setTextureCube(t||r,s)}function x_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||l1,s)}function __(n){switch(n){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return f_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function y_(n,t){n.uniform1fv(this.addr,t)}function v_(n,t){let e=Pa(t,this.size,2);n.uniform2fv(this.addr,e)}function M_(n,t){let e=Pa(t,this.size,3);n.uniform3fv(this.addr,e)}function b_(n,t){let e=Pa(t,this.size,4);n.uniform4fv(this.addr,e)}function S_(n,t){let e=Pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function w_(n,t){let e=Pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function A_(n,t){let e=Pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T_(n,t){n.uniform1iv(this.addr,t)}function E_(n,t){n.uniform2iv(this.addr,t)}function R_(n,t){n.uniform3iv(this.addr,t)}function C_(n,t){n.uniform4iv(this.addr,t)}function I_(n,t){n.uniform1uiv(this.addr,t)}function P_(n,t){n.uniform2uiv(this.addr,t)}function L_(n,t){n.uniform3uiv(this.addr,t)}function D_(n,t){n.uniform4uiv(this.addr,t)}function N_(n,t,e){let i=this.cache,s=t.length,r=Sf(e,s);Ei(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=wf(a1):o=o1;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=Sf(e,s);Ei(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||h1,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=Sf(e,s);Ei(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=wf(c1):o=f1;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function O_(n,t,e){let i=this.cache,s=t.length,r=Sf(e,s);Ei(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||l1,r[o])}function B_(n){switch(n){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}var gd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},xd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}},_d=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},pd=/(\w+)(\])?(\[|\.)?/g;function W0(n,t){n.seq.push(t),n.map[t.id]=t}function k_(n,t,e){let i=n.name,s=i.length;for(pd.lastIndex=0;;){let r=pd.exec(i),o=pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){W0(e,c===void 0?new gd(a,n,t):new xd(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new _d(a),W0(e,p)),e=p}}}var Ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);k_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function X0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var z_=37297,G_=0;function V_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var q0=new gn;function H_(n){In._getMatrix(q0,In.workingColorSpace,n);let t=`mat3( ${q0.elements.map(e=>e.toFixed(4))} )`;switch(In.getTransfer(n)){case pc:return[t,"LinearTransferOETF"];case Vn:return[t,"sRGBTransferOETF"];default:return cn("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Y0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+V_(n.getShaderSource(t),a)}else return r}function W_(n,t){let e=H_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X_={[ku]:"Linear",[zu]:"Reinhard",[Gu]:"Cineon",[Vu]:"ACESFilmic",[Wu]:"AgX",[Xu]:"Neutral",[Hu]:"Custom"};function q_(n,t){let e=X_[t];return e===void 0?(cn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vf=new Vt;function Y_(){In.getLuminanceCoefficients(vf);let n=vf.x.toFixed(4),t=vf.y.toFixed(4),e=vf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qc).join(`
`)}function J_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qc(n){return n!==""}function Z0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function J0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(n){return n.replace(j_,K_)}function K_(n,t){let e=_n[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yd(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(n){return n.replace(Q_,ty)}function ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ey={[Lo]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function ny(n){return ey[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iy={[Ea]:"ENVMAP_MODE_REFRACTION"};function sy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ry={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function oy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ry[n.combine]||"ENVMAP_BLENDING_NONE"}function ay(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ny(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sy(e),p=oy(e),f=Z_(e),u=J_(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qc).join(`
`),m.length>0&&(m+=`
`)):(_=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qc).join(`
`),m=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hr?"#define TONE_MAPPING":"",e.toneMapping!==hr?_n.tonemapping_pars_fragment:"",e.toneMapping!==hr?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_n.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qc).join(`
`)),o=yd(o),o=Z0(o,e),o=J0(o,e),a=yd(a),a=Z0(a,e),a=J0(a,e),o=$0(o),a=$0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let C=g+_+o,O=g+m+a,N=X0(s,s.VERTEX_SHADER,C),F=X0(s,s.FRAGMENT_SHADER,O);s.attachShader(d,N),s.attachShader(d,F),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function I(Y){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(N)||"",z=s.getShaderInfoLog(F)||"",S=k.trim(),P=U.trim(),X=z.trim(),B=!0,G=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,N,F);else{let L=Y0(s,N,"vertex"),V=Y0(s,F,"fragment");pn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+Y.name+`
Material Type: `+Y.type+`

Program Info Log: `+S+`
`+L+`
`+V)}else S!==""?cn("WebGLProgram: Program Info Log:",S):(P===""||X==="")&&(G=!1);G&&(Y.diagnostics={runnable:B,programLog:S,vertexShader:{log:P,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(N),s.deleteShader(F),b=new Ia(s,d),E=$_(s,d)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(d,z_)),Q},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=N,this.fragmentShader=F,this}var cy=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Md(t),e.set(t,i)),i}},Md=class{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}};function ly(n){return n===lo||n===Gc||n===Vc}function hy(n,t,e,i,s,r){let o=new _c,a=new vd,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,E,Q,Y,k,U){let z=Y.fog,S=k.geometry,P=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Y.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,B=t.get(b.envMap||P,X),G=f[b.type],L=i.precision;b.precision!==null&&(L=i.getMaxPrecision(b.precision),L!==b.precision&&cn("WebGLProgram.getParameters:",b.precision,"not supported, using",L,"instead."));let V=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,q=V!==void 0?V.length:0,yt=0;S.morphAttributes.position!==void 0&&(yt=1),S.morphAttributes.normal!==void 0&&(yt=2),S.morphAttributes.color!==void 0&&(yt=3);let wt,ct,Rt,Mt;if(G){let Be=ur[G];wt=Be.vertexShader,ct=Be.fragmentShader}else{wt=b.vertexShader,ct=b.fragmentShader;let Be=a.getVertexShaderStage(b),kn=a.getFragmentShaderStage(b);a.update(b,Be,kn),Rt=Be.id,Mt=kn.id}let Pt=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),ut=k.isInstancedMesh===!0,Ft=k.isBatchedMesh===!0,Z=!!b.map,ft=!!b.matcap,Dt=!!B,at=Dt&&B.isPMREMTexture===!0,zt=!!b.aoMap,Gt=!!b.lightMap,Xt=!!b.bumpMap&&b.wireframe===!1,Wt=!!b.normalMap,Bt=!!b.displacementMap,Yt=!!b.emissiveMap,$t=!!b.metalnessMap,kt=!!b.roughnessMap,Ct=b.anisotropy>0,H=b.clearcoat>0,Ht=b.diffuseRoughness>0,ie=b.dispersion>0,me=b.retroreflectivity>0,re=b.iridescence>0,Se=b.sheen>0,ye=b.transmission>0,xe=Ct&&!!b.anisotropyMap,$=H&&!!b.clearcoatMap,D=H&&!!b.clearcoatNormalMap,Lt=H&&!!b.clearcoatRoughnessMap,ue=Ht&&!!b.diffuseRoughnessMap,te=re&&!!b.iridescenceMap,ve=re&&!!b.iridescenceThicknessMap,Me=Se&&!!b.sheenColorMap,ce=Se&&!!b.sheenRoughnessMap,he=!!b.specularMap,Ee=!!b.specularColorMap,mt=!!b.specularIntensityMap,de=ye&&!!b.transmissionMap,ae=ye&&!!b.thicknessMap,Le=!!b.gradientMap,Te=!!b.alphaMap,Ce=b.alphaTest>0,Xe=!!b.alphaHash,yn=!!b.extensions,we=hr;b.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(we=n.toneMapping);let en=at?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,vn={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:wt,fragmentShader:ct,defines:b.defines,customVertexShaderID:Rt,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:L,batching:Ft,batchingColor:Ft&&k._colorsTexture!==null,instancing:ut,instancingColor:ut&&k.instanceColor!==null,instancingMorph:ut&&k.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:In.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Z,matcap:ft,envMap:Dt,envMapMode:Dt&&B.mapping,envMapPMREM:at,envMapMaxLod:at?en.length-1:null,envMapSize:at?en[0].width:null,aoMap:zt,lightMap:Gt,bumpMap:Xt,normalMap:Wt,displacementMap:Bt,emissiveMap:Yt,normalMapObjectSpace:Wt&&b.normalMapType===_0,normalMapTangentSpace:Wt&&b.normalMapType===Hc,packedNormalMap:Wt&&b.normalMapType===Hc&&ly(b.normalMap.format),metalnessMap:$t,roughnessMap:kt,anisotropy:Ct,anisotropyMap:xe,clearcoat:H,clearcoatMap:$,clearcoatNormalMap:D,clearcoatRoughnessMap:Lt,diffuseRoughness:Ht,diffuseRoughnessMap:ue,dispersion:ie,retroreflection:me,iridescence:re,iridescenceMap:te,iridescenceThicknessMap:ve,sheen:Se,sheenColorMap:Me,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Ee,specularIntensityMap:mt,transmission:ye,transmissionMap:de,thicknessMap:ae,gradientMap:Le,opaque:b.transparent===!1&&b.blending===Ta&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Xe,combine:b.combine,mapUv:Z&&u(b.map.channel),aoMapUv:zt&&u(b.aoMap.channel),lightMapUv:Gt&&u(b.lightMap.channel),bumpMapUv:Xt&&u(b.bumpMap.channel),normalMapUv:Wt&&u(b.normalMap.channel),displacementMapUv:Bt&&u(b.displacementMap.channel),emissiveMapUv:Yt&&u(b.emissiveMap.channel),metalnessMapUv:$t&&u(b.metalnessMap.channel),roughnessMapUv:kt&&u(b.roughnessMap.channel),anisotropyMapUv:xe&&u(b.anisotropyMap.channel),clearcoatMapUv:$&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:D&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&u(b.sheenRoughnessMap.channel),specularMapUv:he&&u(b.specularMap.channel),specularColorMapUv:Ee&&u(b.specularColorMap.channel),specularIntensityMapUv:mt&&u(b.specularIntensityMap.channel),transmissionMapUv:de&&u(b.transmissionMap.channel),thicknessMapUv:ae&&u(b.thicknessMap.channel),alphaMapUv:Te&&u(b.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Wt||Ct),vertexNormals:!!S.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!S.attributes.uv&&(Z||Te),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||S.attributes.normal===void 0&&Wt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ot,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:yt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&Q.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:Z&&b.map.isVideoTexture===!0&&In.getTransfer(b.map.colorSpace)===Vn,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&In.getTransfer(b.emissiveMap.colorSpace)===Vn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ki,flipSided:b.side===Vi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:yn&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yn&&b.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vn.vertexUv1s=l.has(1),vn.vertexUv2s=l.has(2),vn.vertexUv3s=l.has(3),l.clear(),vn}function _(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let Q in b.defines)E.push(Q),E.push(b.defines[Q]);return b.isRawShaderMaterial===!1&&(m(E,b),g(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function m(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function g(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function C(b){let E=f[b.type],Q;if(E){let Y=ur[E];Q=L0.clone(Y.uniforms)}else Q=b.uniforms;return Q}function O(b,E){let Q=h.get(E);return Q!==void 0?++Q.usedTimes:(Q=new ay(n,E,b,s),c.push(Q),h.set(E,Q)),Q}function N(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function F(b){a.remove(b)}function I(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:C,acquireProgram:O,releaseProgram:N,releaseShaderCache:F,programs:c,dispose:I}}function fy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function K0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Q0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,_,m,g){let C=n[t];return C===void 0?(C={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},n[t]=C):(C.id=f.id,C.object=f,C.geometry=u,C.material=d,C.materialVariant=o(f),C.groupOrder=_,C.renderOrder=f.renderOrder,C.z=m,C.group=g),t++,C}function l(f,u,d,_,m,g,C){C.reversedDepth===!0&&(m=-m);let O=a(f,u,d,_,m,g);d.transmission>0?i.push(O):d.transparent===!0?s.push(O):e.push(O)}function c(f,u,d,_,m,g){let C=a(f,u,d,_,m,g);d.transmission>0?i.unshift(C):d.transparent===!0?s.unshift(C):e.unshift(C)}function h(f,u){e.length>1&&e.sort(f||uy),i.length>1&&i.sort(u||K0),s.length>1&&s.sort(u||K0)}function p(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function dy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Q0,n.set(i,[o])):s>=r.length?(o=new Q0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Vt,color:new sn};break;case"SpotLight":e={position:new Vt,direction:new Vt,color:new sn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Vt,color:new sn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Vt,skyColor:new sn,groundColor:new sn};break;case"RectAreaLight":e={color:new sn,position:new Vt,halfWidth:new Vt,halfHeight:new Vt};break}return n[t.id]=e,e}}}function my(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new En};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new En};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new En,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gy=0;function xy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _y(n){let t=new py,e=my(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Vt);let s=new Vt,r=new Rn,o=new Rn;function a(c){let h=0,p=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,d=0,_=0,m=0,g=0,C=0,O=0,N=0,F=0,I=0,b=0,E=0,Q=0,Y=0;c.sort(xy);for(let U=0,z=c.length;U<z;U++){let S=c[U],P=S.color,X=S.intensity,B=S.distance,G=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===lo?G=S.shadow.map.texture:G=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=P.r*X,p+=P.g*X,f+=P.b*X;else if(S.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(S.sh.coefficients[L],X);Y++}else if(S.isSunLight){let L=t.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let V=S.shadow,q=e.get(S);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[d]=q,i.sunShadowMap[d]=G;let yt=V.getViewportCount();for(let wt=0;wt<yt;wt++)i.sunShadowMatrix[_+wt]=V.getMatrix(wt),i.sunShadowCascade[_+wt]=V._cascadeData[wt];_+=yt,d++}i.sun[u]=L,u++}else if(S.isDirectionalLight){let L=t.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let V=S.shadow,q=e.get(S);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=S.shadow.matrix,F++}i.directional[m]=L,m++}else if(S.isSpotLight){let L=t.get(S);L.position.setFromMatrixPosition(S.matrixWorld),L.color.copy(P).multiplyScalar(X),L.distance=B,L.coneCos=Math.cos(S.angle),L.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),L.decay=S.decay,i.spot[C]=L;let V=S.shadow;if(S.map&&(i.spotLightMap[E]=S.map,E++,V.updateMatrices(S),S.castShadow&&Q++),i.spotLightMatrix[C]=V.matrix,S.castShadow){let q=e.get(S);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.spotShadow[C]=q,i.spotShadowMap[C]=G,b++}C++}else if(S.isRectAreaLight){let L=t.get(S);L.color.copy(P).multiplyScalar(X),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),i.rectArea[O]=L,O++}else if(S.isPointLight){let L=t.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),L.distance=S.distance,L.decay=S.decay,S.castShadow){let V=S.shadow,q=e.get(S);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=S.shadow.matrix,I++}i.point[g]=L,g++}else if(S.isHemisphereLight){let L=t.get(S);L.skyColor.copy(S.color).multiplyScalar(X),L.groundColor.copy(S.groundColor).multiplyScalar(X),i.hemi[N]=L,N++}}O>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let k=i.hash;(k.sunLength!==u||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==C||k.rectAreaLength!==O||k.hemiLength!==N||k.numSunShadows!==d||k.numDirectionalShadows!==F||k.numPointShadows!==I||k.numSpotShadows!==b||k.numSpotMaps!==E||k.numLightProbes!==Y)&&(i.sun.length=u,i.directional.length=m,i.spot.length=C,i.rectArea.length=O,i.point.length=g,i.hemi.length=N,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=F,i.directionalShadowMap.length=F,i.directionalShadowMatrix.length=F,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+E-Q,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=Q,i.numLightProbes=Y,k.sunLength=u,k.directionalLength=m,k.pointLength=g,k.spotLength=C,k.rectAreaLength=O,k.hemiLength=N,k.numSunShadows=d,k.numDirectionalShadows=F,k.numPointShadows=I,k.numSpotShadows=b,k.numSpotMaps=E,k.numLightProbes=Y,i.version=gy++)}function l(c,h){let p=0,f=0,u=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let C=0,O=c.length;C<O;C++){let N=c[C];if(N.isSunLight){let F=i.sun[p];F.direction.setFromMatrixPosition(N.matrixWorld),F.direction.transformDirection(g),p++}else if(N.isDirectionalLight){let F=i.directional[f];F.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(g),f++}else if(N.isSpotLight){let F=i.spot[d];F.position.setFromMatrixPosition(N.matrixWorld),F.position.applyMatrix4(g),F.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(g),d++}else if(N.isRectAreaLight){let F=i.rectArea[_];F.position.setFromMatrixPosition(N.matrixWorld),F.position.applyMatrix4(g),o.identity(),r.copy(N.matrixWorld),r.premultiply(g),o.extractRotation(r),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),_++}else if(N.isPointLight){let F=i.point[u];F.position.setFromMatrixPosition(N.matrixWorld),F.position.applyMatrix4(g),u++}else if(N.isHemisphereLight){let F=i.hemi[m];F.direction.setFromMatrixPosition(N.matrixWorld),F.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function t1(n){let t=new _y(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new t1(n),t.set(s,[a])):r>=o.length?(a=new t1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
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
}`,by=[new Vt(1,0,0),new Vt(-1,0,0),new Vt(0,1,0),new Vt(0,-1,0),new Vt(0,0,1),new Vt(0,0,-1)],Sy=[new Vt(0,-1,0),new Vt(0,-1,0),new Vt(0,0,1),new Vt(0,0,-1),new Vt(0,-1,0),new Vt(0,-1,0)],e1=new Rn,Xc=new Vt,md=new Vt;function wy(n,t,e){let i=new so,s=new En,r=new En,o=new ii,a=new _h,l=new yh,c={},h=e.maxTextureSize,p={[co]:Vi,[Vi]:co,[Ki]:Ki},f=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new En},radius:{value:4}},vertexShader:vy,fragmentShader:My}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new Zn;d.setAttribute("position",new Ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new wn(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let g=this.type;this.render=function(I,b,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;this.type===Jp&&(cn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let Q=n.getRenderTarget(),Y=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Do),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=g!==this.type;z&&b.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(P=>P.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,P=I.length;S<P;S++){let X=I[S],B=X.shadow;if(B===void 0){cn("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let G=B.getFrameExtents();s.multiply(G),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,B.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=L,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Aa){if(X.isPointLight){cn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ms(s.x,s.y,{format:lo,type:Zs,minFilter:$i,magFilter:$i,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Pr(s.x,s.y,Ps),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Ir,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ni,B.map.depthTexture.magFilter=Ni}else X.isPointLight?(B.map=new Yc(s.x),B.map.depthTexture=new Tc(s.x,Ys)):(B.map=new ms(s.x,s.y),B.map.depthTexture=new Pr(s.x,s.y,Ys)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Ir,this.type===Lo?(B.map.depthTexture.compareFunction=L?td:Qu,B.map.depthTexture.minFilter=$i,B.map.depthTexture.magFilter=$i):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ni,B.map.depthTexture.magFilter=Ni);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,E);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let yt=0;yt<V;yt++){let wt=B.getCamera(yt);if(X.isPointLight){let ct=B.camera,Rt=B.matrix,Mt=X.distance||ct.far;Mt!==ct.far&&(ct.far=Mt,ct.updateProjectionMatrix()),Xc.setFromMatrixPosition(X.matrixWorld),ct.position.copy(Xc),md.copy(ct.position),md.add(by[yt]),ct.up.copy(Sy[yt]),ct.lookAt(md),ct.updateMatrixWorld(),Rt.makeTranslation(-Xc.x,-Xc.y,-Xc.z),e1.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),B._frustum.setFromProjectionMatrix(e1,ct.coordinateSystem,ct.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(B.map),n.clear());let ct=B.getViewport(yt);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),U.viewport(o)}i=B.getFrustum(yt),N(b,E,wt,X,q,this.type)}B.isPointLightShadow!==!0&&this.type===Aa&&C(B,E),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(Q,Y,k)};function C(I,b){let E=t.update(_);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null?I.mapPass=new ms(s.x,s.y,{format:lo,type:Zs}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),f.uniforms.shadow_pass.value=I.map.depthTexture,f.uniforms.resolution.value.set(I.map.width,I.map.height),f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(b,null,E,f,_,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(b,null,E,u,_,null)}function O(I,b,E,Q){let Y=null,k=E.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(k!==void 0)Y=k;else if(Y=E.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=Y.uuid,z=b.uuid,S=c[U];S===void 0&&(S={},c[U]=S);let P=S[z];P===void 0&&(P=Y.clone(),S[z]=P,b.addEventListener("dispose",F)),Y=P}if(Y.visible=b.visible,Y.wireframe=b.wireframe,Q===Aa?Y.side=b.shadowSide!==null?b.shadowSide:b.side:Y.side=b.shadowSide!==null?b.shadowSide:p[b.side],Y.alphaMap=b.alphaMap,Y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,Y.map=b.map,Y.clipShadows=b.clipShadows,Y.clippingPlanes=b.clippingPlanes,Y.clipIntersection=b.clipIntersection,Y.displacementMap=b.displacementMap,Y.displacementScale=b.displacementScale,Y.displacementBias=b.displacementBias,Y.wireframeLinewidth=b.wireframeLinewidth,Y.linewidth=b.linewidth,E.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){let U=n.properties.get(Y);U.light=E}return Y}function N(I,b,E,Q,Y,k){if(I.visible===!1)return;if(I.layers.test(Y)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&k===Aa)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,I.matrixWorld);let S=t.update(I),P=I.material;if(Array.isArray(P)){let X=S.groups;for(let B=0,G=X.length;B<G;B++){let L=X[B],V=P[L.materialIndex];if(V&&V.visible){let q=O(I,V,Q,k);I.onBeforeShadow(n,I,b,E,S,q,L),n.renderBufferDirect(E,null,S,q,I,L),I.onAfterShadow(n,I,b,E,S,q,L)}}}else if(P.visible){let X=O(I,P,Q,k);I.onBeforeShadow(n,I,b,E,S,X,null),n.renderBufferDirect(E,null,S,X,I,null),I.onAfterShadow(n,I,b,E,S,X,null)}}let z=I.children;for(let S=0,P=z.length;S<P;S++)N(z[S],b,E,Q,Y,k)}function F(I){I.target.removeEventListener("dispose",F);for(let E in c){let Q=c[E],Y=I.target.uuid;Y in Q&&(Q[Y].dispose(),delete Q[Y])}}}function Ay(n,t){function e(){let mt=!1,de=new ii,ae=null,Le=new ii(0,0,0,0);return{setMask:function(Te){ae!==Te&&!mt&&(n.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){mt=Te},setClear:function(Te,Ce,Xe,yn,we){we===!0&&(Te*=yn,Ce*=yn,Xe*=yn),de.set(Te,Ce,Xe,yn),Le.equals(de)===!1&&(n.clearColor(Te,Ce,Xe,yn),Le.copy(de))},reset:function(){mt=!1,ae=null,Le.set(-1,0,0,0)}}}function i(){let mt=!1,de=!1,ae=null,Le=null,Te=null;return{setReversed:function(Ce){if(de!==Ce){let Xe=t.get("EXT_clip_control");Ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),de=Ce;let yn=Te;Te=null,this.setClear(yn)}},getReversed:function(){return de},setTest:function(Ce){Ce?Ot(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(Ce){ae!==Ce&&!mt&&(n.depthMask(Ce),ae=Ce)},setFunc:function(Ce){if(de&&(Ce=C0[Ce]),Le!==Ce){switch(Ce){case eh:n.depthFunc(n.NEVER);break;case nh:n.depthFunc(n.ALWAYS);break;case ih:n.depthFunc(n.LESS);break;case ua:n.depthFunc(n.LEQUAL);break;case sh:n.depthFunc(n.EQUAL);break;case rh:n.depthFunc(n.GEQUAL);break;case oh:n.depthFunc(n.GREATER);break;case ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=Ce}},setLocked:function(Ce){mt=Ce},setClear:function(Ce){Te!==Ce&&(Te=Ce,de&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){mt=!1,ae=null,Le=null,Te=null,de=!1}}}function s(){let mt=!1,de=null,ae=null,Le=null,Te=null,Ce=null,Xe=null,yn=null,we=null;return{setTest:function(en){mt||(en?Ot(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(en){de!==en&&!mt&&(n.stencilMask(en),de=en)},setFunc:function(en,vn,Be){(ae!==en||Le!==vn||Te!==Be)&&(n.stencilFunc(en,vn,Be),ae=en,Le=vn,Te=Be)},setOp:function(en,vn,Be){(Ce!==en||Xe!==vn||yn!==Be)&&(n.stencilOp(en,vn,Be),Ce=en,Xe=vn,yn=Be)},setLocked:function(en){mt=en},setClear:function(en){we!==en&&(n.clearStencil(en),we=en)},reset:function(){mt=!1,de=null,ae=null,Le=null,Te=null,Ce=null,Xe=null,yn=null,we=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,d=[],_=null,m=!1,g=null,C=null,O=null,N=null,F=null,I=null,b=null,E=new sn(0,0,0),Q=0,Y=!1,k=null,U=null,z=null,S=null,P=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=G>=1):L.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=G>=2);let V=null,q={},yt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),ct=new ii().fromArray(yt),Rt=new ii().fromArray(wt);function Mt(mt,de,ae,Le){let Te=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(mt,Ce),n.texParameteri(mt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(mt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<ae;Xe++)mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(de+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ce}let Pt={};Pt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ot(n.DEPTH_TEST),o.setFunc(ua),Xt(!1),Wt(Nu),Ot(n.CULL_FACE),zt(Do);function Ot(mt){h[mt]!==!0&&(n.enable(mt),h[mt]=!0)}function ut(mt){h[mt]!==!1&&(n.disable(mt),h[mt]=!1)}function Ft(mt,de){return f[mt]!==de?(n.bindFramebuffer(mt,de),f[mt]=de,mt===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=de),mt===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Z(mt,de){let ae=d,Le=!1;if(mt){ae=u.get(de),ae===void 0&&(ae=[],u.set(de,ae));let Te=mt.textures;if(ae.length!==Te.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Xe=Te.length;Ce<Xe;Ce++)ae[Ce]=n.COLOR_ATTACHMENT0+Ce;ae.length=Te.length,Le=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Le=!0);Le&&n.drawBuffers(ae)}function ft(mt){return _!==mt?(n.useProgram(mt),_=mt,!0):!1}let Dt={[No]:n.FUNC_ADD,[jp]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};Dt[Qp]=n.MIN,Dt[t0]=n.MAX;let at={[e0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[Ou]:n.SRC_ALPHA,[l0]:n.SRC_ALPHA_SATURATE,[a0]:n.DST_COLOR,[r0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[Bu]:n.ONE_MINUS_SRC_ALPHA,[c0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[f0]:n.ONE_MINUS_CONSTANT_COLOR,[u0]:n.CONSTANT_ALPHA,[d0]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(mt,de,ae,Le,Te,Ce,Xe,yn,we,en){if(mt===Do){m===!0&&(ut(n.BLEND),m=!1);return}if(m===!1&&(Ot(n.BLEND),m=!0),mt!==$p){if(mt!==g||en!==Y){if((C!==No||F!==No)&&(n.blendEquation(n.FUNC_ADD),C=No,F=No),en)switch(mt){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pn("WebGLState: Invalid blending: ",mt);break}else switch(mt){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uu:pn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:pn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pn("WebGLState: Invalid blending: ",mt);break}O=null,N=null,I=null,b=null,E.set(0,0,0),Q=0,g=mt,Y=en}return}Te=Te||de,Ce=Ce||ae,Xe=Xe||Le,(de!==C||Te!==F)&&(n.blendEquationSeparate(Dt[de],Dt[Te]),C=de,F=Te),(ae!==O||Le!==N||Ce!==I||Xe!==b)&&(n.blendFuncSeparate(at[ae],at[Le],at[Ce],at[Xe]),O=ae,N=Le,I=Ce,b=Xe),(yn.equals(E)===!1||we!==Q)&&(n.blendColor(yn.r,yn.g,yn.b,we),E.copy(yn),Q=we),g=mt,Y=!1}function Gt(mt,de){mt.side===Ki?ut(n.CULL_FACE):Ot(n.CULL_FACE);let ae=mt.side===Vi;de&&(ae=!ae),Xt(ae),mt.blending===Ta&&mt.transparent===!1?zt(Do):zt(mt.blending,mt.blendEquation,mt.blendSrc,mt.blendDst,mt.blendEquationAlpha,mt.blendSrcAlpha,mt.blendDstAlpha,mt.blendColor,mt.blendAlpha,mt.premultipliedAlpha),o.setFunc(mt.depthFunc),o.setTest(mt.depthTest),o.setMask(mt.depthWrite),r.setMask(mt.colorWrite);let Le=mt.stencilWrite;a.setTest(Le),Le&&(a.setMask(mt.stencilWriteMask),a.setFunc(mt.stencilFunc,mt.stencilRef,mt.stencilFuncMask),a.setOp(mt.stencilFail,mt.stencilZFail,mt.stencilZPass)),Yt(mt.polygonOffset,mt.polygonOffsetFactor,mt.polygonOffsetUnits),mt.alphaToCoverage===!0?Ot(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(mt){k!==mt&&(mt?n.frontFace(n.CW):n.frontFace(n.CCW),k=mt)}function Wt(mt){mt!==Yp?(Ot(n.CULL_FACE),mt!==U&&(mt===Nu?n.cullFace(n.BACK):mt===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),U=mt}function Bt(mt){mt!==z&&(B&&n.lineWidth(mt),z=mt)}function Yt(mt,de,ae){mt?(Ot(n.POLYGON_OFFSET_FILL),(S!==de||P!==ae)&&(S=de,P=ae,o.getReversed()&&(de=-de,ae=-ae),n.polygonOffset(de,ae))):ut(n.POLYGON_OFFSET_FILL)}function $t(mt){mt?Ot(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function kt(mt){mt===void 0&&(mt=n.TEXTURE0+X-1),V!==mt&&(n.activeTexture(mt),V=mt)}function Ct(mt,de,ae){ae===void 0&&(V===null?ae=n.TEXTURE0+X-1:ae=V);let Le=q[ae];Le===void 0&&(Le={type:void 0,texture:void 0},q[ae]=Le),(Le.type!==mt||Le.texture!==de)&&(V!==ae&&(n.activeTexture(ae),V=ae),n.bindTexture(mt,de||Pt[mt]),Le.type=mt,Le.texture=de)}function H(){let mt=q[V];mt!==void 0&&mt.type!==void 0&&(n.bindTexture(mt.type,null),mt.type=void 0,mt.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function me(){try{n.texSubImage2D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function re(){try{n.texSubImage3D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function ye(){try{n.compressedTexSubImage3D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function xe(){try{n.texStorage2D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function $(){try{n.texStorage3D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function D(){try{n.texImage2D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function Lt(){try{n.texImage3D(...arguments)}catch(mt){pn("WebGLState:",mt)}}function ue(mt){return p[mt]!==void 0?p[mt]:n.getParameter(mt)}function te(mt,de){p[mt]!==de&&(n.pixelStorei(mt,de),p[mt]=de)}function ve(mt){ct.equals(mt)===!1&&(n.scissor(mt.x,mt.y,mt.z,mt.w),ct.copy(mt))}function Me(mt){Rt.equals(mt)===!1&&(n.viewport(mt.x,mt.y,mt.z,mt.w),Rt.copy(mt))}function ce(mt,de){let ae=c.get(de);ae===void 0&&(ae=new WeakMap,c.set(de,ae));let Le=ae.get(mt);Le===void 0&&(Le=n.getUniformBlockIndex(de,mt.name),n.uniformBlockBinding(de,Le,Le),ae.set(mt,Le))}function he(mt,de,ae){let Te=c.get(de).get(mt);l[Te]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ae),l[Te]=ae)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},V=null,q={},f={},l={},u=new WeakMap,d=[],_=null,m=!1,g=null,C=null,O=null,N=null,F=null,I=null,b=null,E=new sn(0,0,0),Q=0,Y=!1,k=null,U=null,z=null,S=null,P=null,ct.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ot,disable:ut,bindFramebuffer:Ft,drawBuffers:Z,useProgram:ft,setBlending:zt,setMaterial:Gt,setFlipSided:Xt,setCullFace:Wt,setLineWidth:Bt,setPolygonOffset:Yt,setScissorTest:$t,activeTexture:kt,bindTexture:Ct,unbindTexture:H,compressedTexImage2D:Ht,compressedTexImage3D:ie,texImage2D:D,texImage3D:Lt,pixelStorei:te,getParameter:ue,updateUBOMapping:ce,uniformBlockBinding:he,texStorage2D:xe,texStorage3D:$,texSubImage2D:me,texSubImage3D:re,compressedTexSubImage2D:Se,compressedTexSubImage3D:ye,scissor:ve,viewport:Me,reset:Ee}}function Ty(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new En,h=new WeakMap,p=new Set,f,u=new WeakMap,d=new Set,_=new FinalizationRegistry($=>d.delete($)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g($,D){return m?new OffscreenCanvas($,D):mc("canvas")}function C($,D,Lt){let ue=1,te=xe($);if((te.width>Lt||te.height>Lt)&&(ue=Lt/Math.max(te.width,te.height)),ue<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){let ve=Math.floor(ue*te.width),Me=Math.floor(ue*te.height);f===void 0&&(f=g(ve,Me));let ce=D?g(ve,Me):f;return ce.width=ve,ce.height=Me,ce.getContext("2d").drawImage($,0,0,ve,Me),cn("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ve+"x"+Me+")."),ce}else return"data"in $&&cn("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),$;return $}function O($){return $.generateMipmaps}function N($){n.generateMipmap($)}function F($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I($,D,Lt,ue,te,ve=!1){if($!==null){if(n[$]!==void 0)return n[$];cn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let Me;ue&&(Me=t.get("EXT_texture_norm16"),Me||cn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=D;if(D===n.RED&&(Lt===n.FLOAT&&(ce=n.R32F),Lt===n.HALF_FLOAT&&(ce=n.R16F),Lt===n.UNSIGNED_BYTE&&(ce=n.R8),Lt===n.UNSIGNED_SHORT&&Me&&(ce=Me.R16_EXT),Lt===n.SHORT&&Me&&(ce=Me.R16_SNORM_EXT)),D===n.RED_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ce=n.R8UI),Lt===n.UNSIGNED_SHORT&&(ce=n.R16UI),Lt===n.UNSIGNED_INT&&(ce=n.R32UI),Lt===n.BYTE&&(ce=n.R8I),Lt===n.SHORT&&(ce=n.R16I),Lt===n.INT&&(ce=n.R32I)),D===n.RG&&(Lt===n.FLOAT&&(ce=n.RG32F),Lt===n.HALF_FLOAT&&(ce=n.RG16F),Lt===n.UNSIGNED_BYTE&&(ce=n.RG8),Lt===n.UNSIGNED_SHORT&&Me&&(ce=Me.RG16_EXT),Lt===n.SHORT&&Me&&(ce=Me.RG16_SNORM_EXT)),D===n.RG_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ce=n.RG8UI),Lt===n.UNSIGNED_SHORT&&(ce=n.RG16UI),Lt===n.UNSIGNED_INT&&(ce=n.RG32UI),Lt===n.BYTE&&(ce=n.RG8I),Lt===n.SHORT&&(ce=n.RG16I),Lt===n.INT&&(ce=n.RG32I)),D===n.RGB_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),Lt===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),Lt===n.UNSIGNED_INT&&(ce=n.RGB32UI),Lt===n.BYTE&&(ce=n.RGB8I),Lt===n.SHORT&&(ce=n.RGB16I),Lt===n.INT&&(ce=n.RGB32I)),D===n.RGBA_INTEGER&&(Lt===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),Lt===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),Lt===n.UNSIGNED_INT&&(ce=n.RGBA32UI),Lt===n.BYTE&&(ce=n.RGBA8I),Lt===n.SHORT&&(ce=n.RGBA16I),Lt===n.INT&&(ce=n.RGBA32I)),D===n.RGB&&(Lt===n.UNSIGNED_SHORT&&Me&&(ce=Me.RGB16_EXT),Lt===n.SHORT&&Me&&(ce=Me.RGB16_SNORM_EXT),Lt===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),Lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),D===n.RGBA){let he=ve?pc:In.getTransfer(te);Lt===n.FLOAT&&(ce=n.RGBA32F),Lt===n.HALF_FLOAT&&(ce=n.RGBA16F),Lt===n.UNSIGNED_BYTE&&(ce=he===Vn?n.SRGB8_ALPHA8:n.RGBA8),Lt===n.UNSIGNED_SHORT&&Me&&(ce=Me.RGBA16_EXT),Lt===n.SHORT&&Me&&(ce=Me.RGBA16_SNORM_EXT),Lt===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),Lt===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ce}function b($,D){let Lt;return $?D===null||D===Ys||D===Fo?Lt=n.DEPTH24_STENCIL8:D===Ps?Lt=n.DEPTH32F_STENCIL8:D===Ca&&(Lt=n.DEPTH24_STENCIL8,cn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Ys||D===Fo?Lt=n.DEPTH_COMPONENT24:D===Ps?Lt=n.DEPTH_COMPONENT32F:D===Ca&&(Lt=n.DEPTH_COMPONENT16),Lt}function E($,D){return O($)===!0||$.isFramebufferTexture&&$.minFilter!==Ni&&$.minFilter!==$i?Math.log2(Math.max(D.width,D.height))+1:$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?D.mipmaps.length:1}function Q($){let D=new WeakRef($);i.get($).__ref=D,d.add(D),_.register($,D,D)}function Y($){let D=i.get($).__ref;D!==void 0&&(d.delete(D),_.unregister(D))}function k($){z($.target)}function U($){S($.target)}function z($){$.removeEventListener("dispose",k),Y($),X($),$.isVideoTexture&&h.delete($),$.isHTMLTexture&&p.delete($)}function S($){$.removeEventListener("dispose",U),Y($),G($)}function P(){for(let $ of d){let D=$.deref();D!==void 0&&(D.isRenderTarget===!0?S(D):z(D))}d.clear(),p.clear()}function X($){let D=i.get($);if(D.__webglInit===void 0)return;let Lt=$.source,ue=u.get(Lt);if(ue){let te=ue[D.__cacheKey];te.usedTimes--,te.usedTimes===0&&B($),Object.keys(ue).length===0&&u.delete(Lt)}i.remove($)}function B($){let D=i.get($);n.deleteTexture(D.__webglTexture);let Lt=$.source,ue=u.get(Lt);delete ue[D.__cacheKey],o.memory.textures--}function G($){let D=i.get($);D.__depthDisposeCallback&&D.__depthDisposeCallback();let Lt=$.depthTexture;if(Lt&&Lt.renderTarget===$&&z(Lt),$.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(D.__webglFramebuffer[te]))for(let ve=0;ve<D.__webglFramebuffer[te].length;ve++)n.deleteFramebuffer(D.__webglFramebuffer[te][ve]);else n.deleteFramebuffer(D.__webglFramebuffer[te]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[te])}else{if(Array.isArray(D.__webglFramebuffer))for(let te=0;te<D.__webglFramebuffer.length;te++)n.deleteFramebuffer(D.__webglFramebuffer[te]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let te=0;te<D.__webglColorRenderbuffer.length;te++)D.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[te]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ue=$.textures;for(let te=0,ve=ue.length;te<ve;te++){let Me=i.get(ue[te]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(ue[te])}i.remove($)}let L=0;function V(){L=0}function q(){return L}function yt($){L=$}function wt(){let $=L;return $>=s.maxTextures&&cn("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,$}function ct($){let D=[];return D.push($.wrapS),D.push($.wrapT),D.push($.wrapR||0),D.push($.magFilter),D.push($.minFilter),D.push($.anisotropy),D.push($.internalFormat),D.push($.format),D.push($.type),D.push($.generateMipmaps),D.push($.mipmapsAutoUpdate),D.push($.premultiplyAlpha),D.push($.flipY),D.push($.unpackAlignment),D.push($.colorSpace),D.join()}function Rt($,D){let Lt=i.get($);if($.isVideoTexture&&Se($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&Lt.__version!==$.version){let ue=$.image;if(ue===null)cn("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)cn("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(Lt,$,D);return}}else $.isExternalTexture&&(Lt.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Lt.__webglTexture,n.TEXTURE0+D)}function Mt($,D){let Lt=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&Lt.__version!==$.version){Gt(Lt,$,D);return}else $.isExternalTexture&&(Lt.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Lt.__webglTexture,n.TEXTURE0+D)}function Pt($,D){let Lt=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&Lt.__version!==$.version){Gt(Lt,$,D);return}e.bindTexture(n.TEXTURE_3D,Lt.__webglTexture,n.TEXTURE0+D)}function Ot($,D){let Lt=i.get($);if($.version>0&&Lt.__version!==$.version){Xt(Lt,$,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Lt.__webglTexture,n.TEXTURE0+D)}let ut={[Co]:n.REPEAT,[rr]:n.CLAMP_TO_EDGE,[ch]:n.MIRRORED_REPEAT},Ft={[Ni]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[Fc]:n.NEAREST_MIPMAP_LINEAR,[$i]:n.LINEAR,[Nh]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},Z={[v0]:n.NEVER,[ed]:n.ALWAYS,[M0]:n.LESS,[Qu]:n.LEQUAL,[b0]:n.EQUAL,[td]:n.GEQUAL,[S0]:n.GREATER,[w0]:n.NOTEQUAL};function ft($,D){if(D.type===Ps&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===$i||D.magFilter===Nh||D.magFilter===Fc||D.magFilter===Dr||D.minFilter===$i||D.minFilter===Nh||D.minFilter===Fc||D.minFilter===Dr)&&cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri($,n.TEXTURE_WRAP_S,ut[D.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,ut[D.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,ut[D.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,Ft[D.magFilter]),n.texParameteri($,n.TEXTURE_MIN_FILTER,Ft[D.minFilter]),D.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,Z[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Ni||D.minFilter!==Fc&&D.minFilter!==Dr||D.type===Ps&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf($,Lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function Dt($,D){let Lt=!1;$.__webglInit===void 0&&($.__webglInit=!0,D.addEventListener("dispose",k),Q(D));let ue=D.source,te=u.get(ue);te===void 0&&(te={},u.set(ue,te));let ve=ct(D);if(ve!==$.__cacheKey){te[ve]===void 0&&(te[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Lt=!0),te[ve].usedTimes++;let Me=te[$.__cacheKey];Me!==void 0&&(te[$.__cacheKey].usedTimes--,Me.usedTimes===0&&B(D)),$.__cacheKey=ve,$.__webglTexture=te[ve].texture}return Lt}function at($,D,Lt){return Math.floor(Math.floor($/Lt)/D)}function zt($,D,Lt,ue){let ve=$.updateRanges;if(ve.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,Lt,ue,D.data);else{ve.sort((mt,de)=>mt.start-de.start);let Me=0;for(let mt=1;mt<ve.length;mt++){let de=ve[Me],ae=ve[mt],Le=de.start+de.count,Te=at(ae.start,D.width,4),Ce=at(de.start,D.width,4);ae.start<=Le+1&&Te===Ce&&at(ae.start+ae.count-1,D.width,4)===Te?de.count=Math.max(de.count,ae.start+ae.count-de.start):(++Me,ve[Me]=ae)}ve.length=Me+1;let ce=e.getParameter(n.UNPACK_ROW_LENGTH),he=e.getParameter(n.UNPACK_SKIP_PIXELS),Ee=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let mt=0,de=ve.length;mt<de;mt++){let ae=ve[mt],Le=Math.floor(ae.start/4),Te=Math.ceil(ae.count/4),Ce=Le%D.width,Xe=Math.floor(Le/D.width),yn=Te,we=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),e.texSubImage2D(n.TEXTURE_2D,0,Ce,Xe,yn,we,Lt,ue,D.data)}$.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ce),e.pixelStorei(n.UNPACK_SKIP_PIXELS,he),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Gt($,D,Lt){let ue=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ue=n.TEXTURE_3D);let te=Dt($,D),ve=D.source;e.bindTexture(ue,$.__webglTexture,n.TEXTURE0+Lt);let Me=i.get(ve);if(ve.version!==Me.__version||te===!0){if(e.activeTexture(n.TEXTURE0+Lt),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let we=In.getPrimaries(In.workingColorSpace),en=D.colorSpace===Ur?null:In.getPrimaries(D.colorSpace),vn=D.colorSpace===Ur||we===en?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vn)}e.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment);let he=C(D.image,!1,s.maxTextureSize);he=ye(D,he);let Ee=r.convert(D.format,D.colorSpace),mt=r.convert(D.type),de=I(D.internalFormat,Ee,mt,D.normalized,D.colorSpace,D.isVideoTexture);ft(ue,D);let ae,Le=D.mipmaps,Te=D.isVideoTexture!==!0,Ce=Me.__version===void 0||te===!0,Xe=ve.dataReady,yn=E(D,he);if(D.isDepthTexture)de=b(D.format===Nr,D.type),Ce&&(Te?e.texStorage2D(n.TEXTURE_2D,1,de,he.width,he.height):e.texImage2D(n.TEXTURE_2D,0,de,he.width,he.height,0,Ee,mt,null));else if(D.isDataTexture)if(Le.length>0){Te&&Ce&&e.texStorage2D(n.TEXTURE_2D,yn,de,Le[0].width,Le[0].height);for(let we=0,en=Le.length;we<en;we++)ae=Le[we],Te?Xe&&e.texSubImage2D(n.TEXTURE_2D,we,0,0,ae.width,ae.height,Ee,mt,ae.data):e.texImage2D(n.TEXTURE_2D,we,de,ae.width,ae.height,0,Ee,mt,ae.data);D.generateMipmaps=!1}else Te?(Ce&&e.texStorage2D(n.TEXTURE_2D,yn,de,he.width,he.height),Xe&&zt(D,he,Ee,mt)):e.texImage2D(n.TEXTURE_2D,0,de,he.width,he.height,0,Ee,mt,he.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Te&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yn,de,Le[0].width,Le[0].height,he.depth);for(let we=0,en=Le.length;we<en;we++)if(ae=Le[we],D.format!==Js)if(Ee!==null)if(Te){if(Xe)if(D.layerUpdates.size>0){let vn=cd(ae.width,ae.height,D.format,D.type);for(let Be of D.layerUpdates){let kn=ae.data.subarray(Be*vn/ae.data.BYTES_PER_ELEMENT,(Be+1)*vn/ae.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,Be,ae.width,ae.height,1,Ee,kn)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,he.depth,Ee,ae.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,de,ae.width,ae.height,he.depth,0,ae.data,0,0);else cn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Xe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,he.depth,Ee,mt,ae.data):e.texImage3D(n.TEXTURE_2D_ARRAY,we,de,ae.width,ae.height,he.depth,0,Ee,mt,ae.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Te&&Ce&&e.texStorage2D(n.TEXTURE_2D,yn,de,Le[0].width,Le[0].height);for(let we=0,en=Le.length;we<en;we++)ae=Le[we],D.format!==Js?Ee!==null?Te?Xe&&e.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,ae.width,ae.height,Ee,ae.data):e.compressedTexImage2D(n.TEXTURE_2D,we,de,ae.width,ae.height,0,ae.data):cn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Xe&&e.texSubImage2D(n.TEXTURE_2D,we,0,0,ae.width,ae.height,Ee,mt,ae.data):e.texImage2D(n.TEXTURE_2D,we,de,ae.width,ae.height,0,Ee,mt,ae.data)}else if(D.isDataArrayTexture)if(Te){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yn,de,he.width,he.height,he.depth),Xe)if(D.layerUpdates.size>0){let we=cd(he.width,he.height,D.format,D.type);for(let en of D.layerUpdates){let vn=he.data.subarray(en*we/he.data.BYTES_PER_ELEMENT,(en+1)*we/he.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,en,he.width,he.height,1,Ee,mt,vn)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,mt,he.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,de,he.width,he.height,he.depth,0,Ee,mt,he.data);else if(D.isData3DTexture)Te?(Ce&&e.texStorage3D(n.TEXTURE_3D,yn,de,he.width,he.height,he.depth),Xe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,mt,he.data)):e.texImage3D(n.TEXTURE_3D,0,de,he.width,he.height,he.depth,0,Ee,mt,he.data);else if(D.isFramebufferTexture){if(Ce)if(Te)e.texStorage2D(n.TEXTURE_2D,yn,de,he.width,he.height);else{let we=he.width,en=he.height;for(let vn=0;vn<yn;vn++)e.texImage2D(n.TEXTURE_2D,vn,de,we,en,0,Ee,mt,null),we>>=1,en>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in n){let we=n.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),he.parentNode!==we){we.appendChild(he),p.add(D),we.onpaint=en=>{let vn=en.changedElements;for(let Be of p)vn.includes(Be.image)&&(Be.needsUpdate=!0)},we.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,he);else{let vn=n.RGBA,Be=n.RGBA,kn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,vn,Be,kn,he)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Te&&Ce){let we=xe(Le[0]);e.texStorage2D(n.TEXTURE_2D,yn,de,we.width,we.height)}for(let we=0,en=Le.length;we<en;we++)ae=Le[we],Te?Xe&&e.texSubImage2D(n.TEXTURE_2D,we,0,0,Ee,mt,ae):e.texImage2D(n.TEXTURE_2D,we,de,Ee,mt,ae);D.generateMipmaps=!1}else if(Te){if(Ce){let we=xe(he);e.texStorage2D(n.TEXTURE_2D,yn,de,we.width,we.height)}Xe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,mt,he)}else e.texImage2D(n.TEXTURE_2D,0,de,Ee,mt,he);O(D)&&D.mipmapsAutoUpdate===!0&&N(ue),Me.__version=ve.version,D.onUpdate&&D.onUpdate(D)}$.__version=D.version}function Xt($,D,Lt){if(D.image.length!==6)return;let ue=Dt($,D),te=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+Lt);let ve=i.get(te);if(te.version!==ve.__version||ue===!0){e.activeTexture(n.TEXTURE0+Lt);let Me=In.getPrimaries(In.workingColorSpace),ce=D.colorSpace===Ur?null:In.getPrimaries(D.colorSpace),he=D.colorSpace===Ur||Me===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ee=D.isCompressedTexture||D.image[0].isCompressedTexture,mt=D.image[0]&&D.image[0].isDataTexture,de=[];for(let Be=0;Be<6;Be++)!Ee&&!mt?de[Be]=C(D.image[Be],!0,s.maxCubemapSize):de[Be]=mt?D.image[Be].image:D.image[Be],de[Be]=ye(D,de[Be]);let ae=de[0],Le=r.convert(D.format,D.colorSpace),Te=r.convert(D.type),Ce=I(D.internalFormat,Le,Te,D.normalized,D.colorSpace),Xe=D.isVideoTexture!==!0,yn=ve.__version===void 0||ue===!0,we=te.dataReady,en=E(D,ae);ft(n.TEXTURE_CUBE_MAP,D);let vn;if(D.isDepthTexture){if(Ce=b(D.format===Nr,D.type),yn)if(Xe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,ae.width,ae.height);else for(let Be=0;Be<6;Be++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,ae.width,ae.height,0,Le,Te,null)}else if(Ee){Xe&&yn&&e.texStorage2D(n.TEXTURE_CUBE_MAP,en,Ce,ae.width,ae.height);for(let Be=0;Be<6;Be++){vn=de[Be].mipmaps;for(let kn=0;kn<vn.length;kn++){let fi=vn[kn];D.format!==Js?Le!==null?Xe?we&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn,0,0,fi.width,fi.height,Le,fi.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn,Ce,fi.width,fi.height,0,fi.data):cn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn,0,0,fi.width,fi.height,Le,Te,fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn,Ce,fi.width,fi.height,0,Le,Te,fi.data)}}}else{if(vn=D.mipmaps,Xe&&yn){vn.length>0&&en++;let Be=xe(de[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,en,Ce,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(mt){Xe?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,de[Be].width,de[Be].height,Le,Te,de[Be].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,de[Be].width,de[Be].height,0,Le,Te,de[Be].data);for(let kn=0;kn<vn.length;kn++){let ui=vn[kn].image[Be].image;Xe?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn+1,0,0,ui.width,ui.height,Le,Te,ui.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn+1,Ce,ui.width,ui.height,0,Le,Te,ui.data)}}else{Xe?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Le,Te,de[Be]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,Le,Te,de[Be]);for(let kn=0;kn<vn.length;kn++){let fi=vn[kn];Xe?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn+1,0,0,Le,Te,fi.image[Be]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,kn+1,Ce,Le,Te,fi.image[Be])}}}O(D)&&D.mipmapsAutoUpdate===!0&&N(n.TEXTURE_CUBE_MAP),ve.__version=te.version,D.onUpdate&&D.onUpdate(D)}$.__version=D.version}function Wt($,D,Lt,ue,te,ve){let Me=r.convert(Lt.format,Lt.colorSpace),ce=r.convert(Lt.type),he=I(Lt.internalFormat,Me,ce,Lt.normalized,Lt.colorSpace),Ee=i.get(D),mt=i.get(Lt);if(mt.__renderTarget=D,!Ee.__hasExternalTextures){let de=Math.max(1,D.width>>ve),ae=Math.max(1,D.height>>ve);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?e.texImage3D(te,ve,he,de,ae,D.depth,0,Me,ce,null):e.texImage2D(te,ve,he,de,ae,0,Me,ce,null)}e.bindFramebuffer(n.FRAMEBUFFER,$),re(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,te,mt.__webglTexture,0,me(D)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,te,mt.__webglTexture,ve),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt($,D,Lt){if(n.bindRenderbuffer(n.RENDERBUFFER,$),D.depthBuffer){let ue=D.depthTexture,te=ue&&ue.isDepthTexture?ue.type:null,ve=b(D.stencilBuffer,te),Me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(D),ve,D.width,D.height):Lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(D),ve,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,ve,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,$)}else{let ue=D.textures;for(let te=0;te<ue.length;te++){let ve=ue[te],Me=r.convert(ve.format,ve.colorSpace),ce=r.convert(ve.type),he=I(ve.internalFormat,Me,ce,ve.normalized,ve.colorSpace);re(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(D),he,D.width,D.height):Lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(D),he,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,he,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt($,D,Lt){let ue=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,$),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(D.depthTexture);te.__renderTarget=D;let ve=ue?D.depthTexture.image[0]:D.depthTexture.image;(!te.__webglTexture||ve.width!==D.width||ve.height!==D.height)&&(ve.width=D.width,ve.height=D.height,D.depthTexture.needsUpdate=!0),ue?Ot(D.depthTexture,0):Rt(D.depthTexture,0);let Me=te.__webglTexture,ce=me(D),he=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt:n.TEXTURE_2D,Ee=D.depthTexture.format===Nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(D.depthTexture.format===Ir)re(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,he,Me,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,he,Me,0);else if(D.depthTexture.format===Nr)re(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,he,Me,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,he,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t($){let D=i.get($),Lt=$.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==$.depthTexture){let ue=$.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ue){let te=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ue.removeEventListener("dispose",te)};ue.addEventListener("dispose",te),D.__depthDisposeCallback=te}D.__boundDepthTexture=ue}if($.depthTexture&&!D.__autoAllocateDepthBuffer)if(Lt)for(let ue=0;ue<6;ue++)Yt(D.__webglFramebuffer[ue],$,ue);else $.texture.mipmaps.length>0?Yt(D.__webglFramebuffer[0],$,0):Yt(D.__webglFramebuffer,$,0);else if(Lt){D.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[ue]),D.__webglDepthbuffer[ue]===void 0)D.__webglDepthbuffer[ue]=n.createRenderbuffer(),Bt(D.__webglDepthbuffer[ue],$,!1);else{let te=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=D.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ve)}}else if($.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),Bt(D.__webglDepthbuffer,$,!1);else{let te=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ve)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt($,D,Lt){let ue=i.get($);D!==void 0&&Wt(ue.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Lt!==void 0&&$t($)}function Ct($){let D=$.texture,Lt=i.get($),ue=i.get(D);$.addEventListener("dispose",U),Q($);let te=$.textures,ve=$.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=D.version,o.memory.textures++),ve){Lt.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(D.mipmaps.length>0){Lt.__webglFramebuffer[ce]=[];for(let he=0;he<D.mipmaps.length;he++)Lt.__webglFramebuffer[ce][he]=n.createFramebuffer()}else Lt.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(D.mipmaps.length>0){Lt.__webglFramebuffer=[];for(let ce=0;ce<D.mipmaps.length;ce++)Lt.__webglFramebuffer[ce]=n.createFramebuffer()}else Lt.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ce=0,he=te.length;ce<he;ce++){let Ee=i.get(te[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if($.samples>0&&re($)===!1){Lt.__webglMultisampledFramebuffer=n.createFramebuffer(),Lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);for(let ce=0;ce<te.length;ce++){let he=te[ce];Lt.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Lt.__webglColorRenderbuffer[ce]);let Ee=r.convert(he.format,he.colorSpace),mt=r.convert(he.type),de=I(he.internalFormat,Ee,mt,he.normalized,he.colorSpace,$.isXRRenderTarget===!0),ae=me($);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,de,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(Lt.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(Lt.__webglDepthRenderbuffer,$,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){e.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),ft(n.TEXTURE_CUBE_MAP,D);for(let ce=0;ce<6;ce++)if(D.mipmaps.length>0)for(let he=0;he<D.mipmaps.length;he++)Wt(Lt.__webglFramebuffer[ce][he],$,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else Wt(Lt.__webglFramebuffer[ce],$,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);O(D)?N(n.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(Me){for(let ce=0,he=te.length;ce<he;ce++){let Ee=te[ce],mt=i.get(Ee),de=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(de=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(de,mt.__webglTexture),ft(de,Ee),Wt(Lt.__webglFramebuffer,$,Ee,n.COLOR_ATTACHMENT0+ce,de,0),O(Ee)&&N(de)}e.unbindTexture()}else{let ce=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(ce=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ce,ue.__webglTexture),ft(ce,D),D.mipmaps.length>0)for(let he=0;he<D.mipmaps.length;he++)Wt(Lt.__webglFramebuffer[he],$,D,n.COLOR_ATTACHMENT0,ce,he);else Wt(Lt.__webglFramebuffer,$,D,n.COLOR_ATTACHMENT0,ce,0);O(D)?N(ce):D.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}$.depthBuffer&&$t($)}function H($){let D=$.textures;for(let Lt=0,ue=D.length;Lt<ue;Lt++){let te=D[Lt];if(O(te)&&te.mipmapsAutoUpdate===!0){let ve=F($),Me=i.get(te).__webglTexture;e.bindTexture(ve,Me),N(ve),e.unbindTexture()}}}let Ht=[];function ie($){if($.samples>0){if(re($)===!1){let D=$.textures,Lt=$.width,ue=$.height,te=n.COLOR_BUFFER_BIT,ve=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get($),ce=D.length>1;if(ce)for(let Ee=0;Ee<D.length;Ee++)e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),$.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ee=0;Ee<D.length;Ee++){if($.resolveDepthBuffer&&($.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let mt=i.get(D[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,Lt,ue,0,0,Lt,ue,te,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+Ee),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&Ht.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<D.length;Ee++){e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let mt=i.get(D[Ee]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&l){let D=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function me($){return Math.min(s.maxSamples,$.samples)}function re($){let D=i.get($);return $.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Se($){let D=o.render.frame;h.get($)!==D&&(h.set($,D),$.update())}function ye($,D){let Lt=$.colorSpace,ue=$.format,te=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||Lt!==dc&&Lt!==Ur&&(In.getTransfer(Lt)===Vn?(ue!==Js||te!==rs)&&cn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pn("WebGLTextures: Unsupported texture color space:",Lt)),D}function xe($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(c.width=$.naturalWidth||$.width,c.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(c.width=$.displayWidth,c.height=$.displayHeight):(c.width=$.width,c.height=$.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=V,this.getTextureUnits=q,this.setTextureUnits=yt,this.setTexture2D=Rt,this.setTexture2DArray=Mt,this.setTexture3D=Pt,this.setTextureCube=Ot,this.rebindTextures=kt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=re,this.dispose=P}function Ey(n,t){function e(i,s=Ur){let r,o=In.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===Fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yu)return n.BYTE;if(i===Zu)return n.SHORT;if(i===Ca)return n.UNSIGNED_SHORT;if(i===Uh)return n.INT;if(i===Ys)return n.UNSIGNED_INT;if(i===Ps)return n.FLOAT;if(i===Zs)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===Ku)return n.RGB;if(i===Js)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Bh)return n.RED;if(i===kh)return n.RED_INTEGER;if(i===lo)return n.RG;if(i===zh)return n.RG_INTEGER;if(i===Gh)return n.RGBA_INTEGER;if(i===Oc||i===Bc||i===kc||i===zc)if(o===Vn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vh||i===Hh||i===Wh||i===Xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qh||i===Yh||i===Zh||i===Jh||i===$h||i===Gc||i===jh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qh||i===Yh)return o===Vn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jh)return r.COMPRESSED_R11_EAC;if(i===$h)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gc)return r.COMPRESSED_RG11_EAC;if(i===jh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kh||i===Qh||i===tf||i===ef||i===nf||i===sf||i===rf||i===of||i===af||i===cf||i===lf||i===hf||i===ff||i===uf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ef)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===of)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===af)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ff)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uf)return o===Vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===df||i===pf||i===mf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===df)return o===Vn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gf||i===xf||i===Vc||i===_f)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_f)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ec(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gs({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wn(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends or{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,d=null,_=typeof XRWebGLBinding<"u",m=new bd,g={},C=e.getContextAttributes(),O=null,N=null,F=[],I=[],b=new En,E=null,Q=null,Y=new Gi;Y.viewport=new ii;let k=new Gi;k.viewport=new ii;let U=[Y,k],z=new Ih,S=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Rt=F[ct];return Rt===void 0&&(Rt=new ga,F[ct]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Rt=F[ct];return Rt===void 0&&(Rt=new ga,F[ct]=Rt),Rt.getGripSpace()},this.getHand=function(ct){let Rt=F[ct];return Rt===void 0&&(Rt=new ga,F[ct]=Rt),Rt.getHandSpace()};function X(ct){let Rt=I.indexOf(ct.inputSource);if(Rt===-1)return;let Mt=F[Rt];Mt!==void 0&&(Mt.update(ct.inputSource,ct.frame,c||o),Mt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let ct=0;ct<F.length;ct++){let Rt=I[ct];Rt!==null&&(I[ct]=null,F[ct].disconnect(Rt))}S=null,P=null,m.reset();for(let ct in g)delete g[ct];if(t.setRenderTarget(O),u=null,f=null,p=null,s=null,N=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),Q!==null){let ct=Q.camera;ct.fov=Q.fov,ct.zoom=Q.zoom,ct.updateProjectionMatrix(),Q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&cn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,i.isPresenting===!0&&cn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),C.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,Ot=null;C.depth&&(Ot=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=C.stencil?Nr:Ir,Pt=C.stencil?Fo:Ys);let ut={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),N=new ms(f.textureWidth,f.textureHeight,{format:Js,type:rs,depthTexture:new Pr(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),N=new ms(u.framebufferWidth,u.framebufferHeight,{format:Js,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(ct){for(let Rt=0;Rt<ct.removed.length;Rt++){let Mt=ct.removed[Rt],Pt=I.indexOf(Mt);Pt>=0&&(I[Pt]=null,F[Pt].disconnect(Mt))}for(let Rt=0;Rt<ct.added.length;Rt++){let Mt=ct.added[Rt],Pt=I.indexOf(Mt);if(Pt===-1){for(let ut=0;ut<F.length;ut++)if(ut>=I.length){I.push(Mt),Pt=ut;break}else if(I[ut]===null){I[ut]=Mt,Pt=ut;break}if(Pt===-1)break}let Ot=F[Pt];Ot&&Ot.connect(Mt)}}function L(ct,Rt){Rt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Rt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Rt=ct.near,Mt=ct.far;m.texture!==null&&(m.depthNear>0&&(Rt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),z.near=k.near=Y.near=Rt,z.far=k.far=Y.far=Mt,(S!==z.near||P!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),S=z.near,P=z.far),z.layers.mask=ct.layers.mask|6,Y.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let Pt=ct.parent,Ot=z.cameras;L(z,Pt);for(let ut=0;ut<Ot.length;ut++)L(Ot[ut],Pt);z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Q===null&&ct.isPerspectiveCamera&&(Q={camera:ct,fov:ct.fov,zoom:ct.zoom}),V(ct,z,Pt)};function V(ct,Rt,Mt){Mt===null?ct.matrix.copy(Rt.matrixWorld):(ct.matrix.copy(Mt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Rt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Rt.projectionMatrix),ct.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=gc*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ct)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(ct){return g[ct]};let q=null;function yt(ct,Rt){if(h=Rt.getViewerPose(c||o),d=Rt,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(N,u.framebuffer),t.setRenderTarget(N));let Pt=!1;Mt.length!==z.cameras.length&&(z.cameras.length=0,Pt=!0);for(let Z=0;Z<Mt.length;Z++){let ft=Mt[Z],Dt=null;if(u!==null)Dt=u.getViewport(ft);else{let zt=p.getViewSubImage(f,ft);Dt=zt.viewport,Z===0&&(t.setRenderTargetTextures(N,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(N))}let at=U[Z];at===void 0&&(at=new Gi,at.layers.enable(Z),at.viewport=new ii,U[Z]=at),at.matrix.fromArray(ft.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ft.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Z===0&&(z.matrix.copy(at.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Pt===!0&&z.cameras.push(at)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Z=p.getDepthInformation(Mt[0]);Z&&Z.isValid&&Z.texture&&m.init(Z,s.renderState)}if(Ot&&Ot.includes("camera-access")&&_){t.state.unbindTexture(),p=i.getBinding();for(let Z=0;Z<Mt.length;Z++){let ft=Mt[Z].camera;if(ft){let Dt=g[ft];Dt||(Dt=new Ec,g[ft]=Dt);let at=p.getCameraImage(ft);Dt.sourceTexture=at}}}}for(let Mt=0;Mt<F.length;Mt++){let Pt=I[Mt],Ot=F[Mt];Pt!==null&&Ot!==void 0&&Ot.update(Pt,Rt,c||o)}q&&q(ct,Rt),Rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Rt}),d=null}let wt=new n1;wt.setAnimationLoop(yt),this.setAnimationLoop=function(ct){q=ct},this.dispose=function(){}}},Iy=new Rn,u1=new gn;u1.set(-1,0,0,0,1,0,0,0,1);function Py(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,rd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,C,O,N){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,N)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,C,O):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Vi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Vi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let C=t.get(g),O=C.envMap,N=C.envMapRotation;O&&(m.envMap.value=O,m.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(N)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(u1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,C,O){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*C,m.scale.value=O*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,C){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let C=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(n,t,e,i){let s={},r={};function o(C,O){let N=O.program;i.uniformBlockBinding(C,N,s[C.id])}function a(C,O){let N=s[C.id];N===void 0&&(d(C),N=l(C),s[C.id]=N,C.addEventListener("dispose",m));let F=O.program;i.updateUBOMapping(C,F);let I=t.render.frame;r[C.id]!==I&&(c(C),r[C.id]=I)}function l(C){let O=n.createBuffer(),N=C.__size,F=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,O),n.bufferData(n.UNIFORM_BUFFER,N,F),n.bindBuffer(n.UNIFORM_BUFFER,null),O}function c(C){let O=s[C.id],N=C.uniforms,F=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,O);for(let I=0,b=N.length;I<b;I++){let E=N[I];if(Array.isArray(E))for(let Q=0,Y=E.length;Q<Y;Q++)h(E[Q],I,Q,F);else h(E,I,0,F)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(C,O,N,F){if(f(C,O,N,F)===!0){let I=C.__offset,b=C.value;if(Array.isArray(b)){let E=0;for(let Q=0;Q<b.length;Q++){let Y=b[Q],k=_(Y,!0);p(Y,C.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(b,C.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}function p(C,O,N){typeof C=="number"||typeof C=="boolean"?O[N]=C:C.isMatrix3?(O[N]=C.elements[0],O[N+1]=C.elements[1],O[N+2]=C.elements[2],O[N+3]=0,O[N+4]=C.elements[3],O[N+5]=C.elements[4],O[N+6]=C.elements[5],O[N+7]=0,O[N+8]=C.elements[6],O[N+9]=C.elements[7],O[N+10]=C.elements[8],O[N+11]=0):ArrayBuffer.isView(C)?O.set(C.subarray(0,O.length-N),N):C.toArray(O,N)}function f(C,O,N,F){let I=C.value,b=O+"_"+N;if(Array.isArray(I)){F[b]===void 0&&(F[b]=[]);let E=F[b],Q=!1;for(let Y=0;Y<I.length;Y++)u(I[Y],E,Y)===!0&&(Q=!0);return Q}return u(I,F,b)}function u(C,O,N){if(O[N]===void 0)return typeof C=="number"||typeof C=="boolean"?O[N]=C:ArrayBuffer.isView(C)?O[N]=C.slice():O[N]=C.clone(),!0;{let F=O[N];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return O[N]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(F.equals(C)===!1)return F.copy(C),!0}}return!1}function d(C){let O=C.uniforms,N=0,F=16;for(let b=0,E=O.length;b<E;b++){let Q=Array.isArray(O[b])?O[b]:[O[b]];for(let Y=0,k=Q.length;Y<k;Y++){let U=Q[Y],z=Array.isArray(U.value)?U.value:[U.value],S=Array.isArray(O[b])||Array.isArray(U.value),P=N;for(let B=0,G=z.length;B<G;B++){let L=z[B],V=_(L,S),q=N%F,yt=q%V.boundary,wt=q+yt;N+=yt,wt!==0&&F-wt<V.storage&&(N+=F-wt),B===0&&(P=N),N+=V.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((N-P)/Float32Array.BYTES_PER_ELEMENT),U.__offset=P}}let I=N%F;return I>0&&(N+=F-I),C.__size=N,C.__cache={},this}function _(C,O){let N={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(N.boundary=4,N.storage=4):C.isVector2?(N.boundary=8,N.storage=8):C.isVector3||C.isColor?(N.boundary=16,N.storage=12):C.isVector4?(N.boundary=16,N.storage=16):C.isMatrix3?(N.boundary=16,N.storage=48):C.isMatrix4?(N.boundary=16,N.storage=64):C.isTexture?cn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(N.boundary=16,N.storage=C.byteLength):cn("WebGLRenderer: Unsupported uniform value type.",C),O===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function m(C){let O=C.target;O.removeEventListener("dispose",m),n.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function g(){for(let C in s)n.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fr=null;function Ny(){return fr===null&&(fr=new Sc(Dy,16,16,lo,Zs),fr.name="DFG_LUT",fr.minFilter=$i,fr.magFilter=$i,fr.wrapS=rr,fr.wrapT=rr,fr.generateMipmaps=!1,fr.needsUpdate=!0),fr}var bf=class{constructor(t={}){let{canvas:e=T0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=rs}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=u,m=new Set([Gh,zh,kh]),g=new Set([rs,Ys,Ca,Fo,Fh,Oh]),C=new Uint32Array(4),O=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[]},F=null,I=null,b=[],E=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Y=this,k=!1,U=null,z=null,S=null,P=null;this._outputColorSpace=zi;let X=0,B=0,G=null,L=-1,V=null,q=new ii,yt=new ii,wt=null,ct=new sn(0),Rt=0,Mt=e.width,Pt=e.height,Ot=1,ut=null,Ft=null,Z=new ii(0,0,Mt,Pt),ft=new ii(0,0,Mt,Pt),Dt=!1,at=new so,zt=new dh,Gt=!1,Xt=!1,Wt=new Rn,Bt=new Vt,Yt=new ii,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ct(){return G===null?Ot:1}let H=i;function Ht(W,bt){return e.getContext(W,bt)}let ie,me,re,Se,ye,xe,$,D,Lt,ue,te,ve,Me,ce,he,Ee,mt,de,ae,Le,Te,Ce,Xe;try{let W={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",en,!1),e.addEventListener("webglcontextrestored",vn,!1),e.addEventListener("webglcontextcreationerror",Be,!1),H===null){let bt="webgl2";if(H=Ht(bt,W),H===null)throw Ht(bt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yn()}catch(W){throw e.removeEventListener("webglcontextlost",en,!1),e.removeEventListener("webglcontextrestored",vn,!1),e.removeEventListener("webglcontextcreationerror",Be,!1),pn("WebGLRenderer: "+W.message),W}function yn(){ie=new Xx(H),ie.init(),Te=new Ey(H,ie),me=new Nx(H,ie,t,Te),re=new Ay(H,ie),me.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),z=H.createFramebuffer(),S=H.createFramebuffer(),P=H.createFramebuffer(),Se=new Zx(H),ye=new fy,xe=new Ty(H,ie,re,ye,me,Te,Se),$=new Wx(Y),D=new $m(H),Ce=new Lx(H,D),Lt=new qx(H,D,Se,Ce),ue=new $x(H,Lt,D,Ce,Se),de=new Jx(H,me,xe),he=new Ux(ye),te=new hy(Y,$,ie,me,Ce,he),ve=new Py(Y,ye),Me=new dy,ce=new yy(ie),mt=new Px(Y,$,re,ue,d,l),Ee=new wy(Y,ue,me),Xe=new Ly(H,Se,me,re),ae=new Dx(H,ie,Se),Le=new Yx(H,ie,Se),Se.programs=te.programs,Y.capabilities=me,Y.extensions=ie,Y.properties=ye,Y.renderLists=Me,Y.shadowMap=Ee,Y.state=re,Y.info=Se}_!==rs&&(Q=new Kx(_,e.width,e.height,a,s,r));let we=new Sd(Y,H);this.xr=we,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let W=ie.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=ie.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(W){W!==void 0&&(Ot=W,this.setSize(Mt,Pt,!1))},this.getSize=function(W){return W.set(Mt,Pt)},this.setSize=function(W,bt,Kt=!0){if(we.isPresenting){cn("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=W,Pt=bt,e.width=Math.floor(W*Ot),e.height=Math.floor(bt*Ot),Kt===!0&&(e.style.width=W+"px",e.style.height=bt+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,W,bt)},this.getDrawingBufferSize=function(W){return W.set(Mt*Ot,Pt*Ot).floor()},this.setDrawingBufferSize=function(W,bt,Kt){Mt=W,Pt=bt,Ot=Kt,e.width=Math.floor(W*Kt),e.height=Math.floor(bt*Kt),this.setViewport(0,0,W,bt)},this.setEffects=function(W){if(_===rs){pn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(W){for(let bt=0;bt<W.length;bt++)if(W[bt].isOutputPass===!0){cn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(W||[])},this.getCurrentViewport=function(W){return W.copy(q)},this.getViewport=function(W){return W.copy(Z)},this.setViewport=function(W,bt,Kt,qt){W.isVector4?Z.set(W.x,W.y,W.z,W.w):Z.set(W,bt,Kt,qt),re.viewport(q.copy(Z).multiplyScalar(Ct()).round())},this.getScissor=function(W){return W.copy(ft)},this.setScissor=function(W,bt,Kt,qt){W.isVector4?ft.set(W.x,W.y,W.z,W.w):ft.set(W,bt,Kt,qt),re.scissor(yt.copy(ft).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(W){re.setScissorTest(Dt=W)},this.setOpaqueSort=function(W){ut=W},this.setTransparentSort=function(W){Ft=W},this.getClearColor=function(W){return W.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(W=!0,bt=!0,Kt=!0){let qt=0;if(W){let Zt=!1;if(G!==null){let De=G.texture.format;Zt=m.has(De)}if(Zt){let De=G.texture.type,Ye=g.has(De),oe=mt.getClearColor(),Ne=mt.getClearAlpha(),We=oe.r,an=oe.g,Mn=oe.b;Ye?(C[0]=We,C[1]=an,C[2]=Mn,C[3]=Ne,H.clearBufferuiv(H.COLOR,0,C)):(O[0]=We,O[1]=an,O[2]=Mn,O[3]=Ne,H.clearBufferiv(H.COLOR,0,O))}else qt|=H.COLOR_BUFFER_BIT}bt&&(qt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Kt&&(qt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),qt!==0&&H.clear(qt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(W){W.setRenderer(this),U=W},this.dispose=function(){e.removeEventListener("webglcontextlost",en,!1),e.removeEventListener("webglcontextrestored",vn,!1),e.removeEventListener("webglcontextcreationerror",Be,!1),mt.dispose(),Me.dispose(),ce.dispose(),xe.dispose(),ye.dispose(),$.dispose(),ue.dispose(),Lt.dispose(),Ce.dispose(),Xe.dispose(),te.dispose(),we.dispose(),we.removeEventListener("sessionstart",gr),we.removeEventListener("sessionend",kr),Qs.stop()};function en(W){W.preventDefault(),id("WebGLRenderer: Context Lost."),k=!0}function vn(){id("WebGLRenderer: Context Restored."),k=!1;let W=Se.autoReset,bt=Ee.enabled,Kt=Ee.autoUpdate,qt=Ee.needsUpdate,Zt=Ee.type;yn(),Se.autoReset=W,Ee.enabled=bt,Ee.autoUpdate=Kt,Ee.needsUpdate=qt,Ee.type=Zt}function Be(W){pn("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function kn(W){let bt=W.target;bt.removeEventListener("dispose",kn),fi(bt)}function fi(W){ui(W),ye.remove(W)}function ui(W){let bt=ye.get(W).programs;bt!==void 0&&(bt.forEach(function(Kt){te.releaseProgram(Kt)}),W.isShaderMaterial&&te.releaseShaderCache(W))}this.renderBufferDirect=function(W,bt,Kt,qt,Zt,De){bt===null&&(bt=$t);let Ye=Zt.isMesh&&Zt.matrixWorld.determinantAffine()<0,oe=nl(W,bt,Kt,qt,Zt);re.setMaterial(qt,Ye);let Ne=Kt.index,We=1;if(qt.wireframe===!0){if(Ne=Lt.getWireframeAttribute(Kt),Ne===void 0)return;We=2}let an=Kt.drawRange,Mn=Kt.attributes.position,$e=an.start*We,Sn=(an.start+an.count)*We;De!==null&&($e=Math.max($e,De.start*We),Sn=Math.min(Sn,(De.start+De.count)*We)),Ne!==null?($e=Math.max($e,0),Sn=Math.min(Sn,Ne.count)):Mn!=null&&($e=Math.max($e,0),Sn=Math.min(Sn,Mn.count));let Yn=Sn-$e;if(Yn<0||Yn===1/0)return;Ce.setup(Zt,qt,oe,Kt,Ne);let On,Nn=ae;if(Ne!==null&&(On=D.get(Ne),Nn=Le,Nn.setIndex(On)),Zt.isMesh)qt.wireframe===!0?(re.setLineWidth(qt.wireframeLinewidth*Ct()),Nn.setMode(H.LINES)):Nn.setMode(H.TRIANGLES);else if(Zt.isLine){let Ge=qt.linewidth;Ge===void 0&&(Ge=1),re.setLineWidth(Ge*Ct()),Zt.isLineSegments?Nn.setMode(H.LINES):Zt.isLineLoop?Nn.setMode(H.LINE_LOOP):Nn.setMode(H.LINE_STRIP)}else Zt.isPoints?Nn.setMode(H.POINTS):Zt.isSprite&&Nn.setMode(H.TRIANGLES);if(Zt.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Nn.renderMultiDraw(Zt._multiDrawStarts,Zt._multiDrawCounts,Zt._multiDrawCount);else{let Ge=Zt._multiDrawStarts,Ze=Zt._multiDrawCounts,Fi=Zt._multiDrawCount,tn=Ne?D.get(Ne).bytesPerElement:1,ti=ye.get(qt).currentProgram.getUniforms();for(let Je=0;Je<Fi;Je++)ti.setValue(H,"_gl_DrawID",Je),Nn.render(Ge[Je]/tn,Ze[Je])}else if(Zt.isInstancedMesh)Nn.renderInstances($e,Yn,Zt.count);else if(Kt.isInstancedBufferGeometry){let Ge=Kt._maxInstanceCount!==void 0?Kt._maxInstanceCount:1/0,Ze=Math.min(Kt.instanceCount,Ge);Nn.renderInstances($e,Yn,Ze)}else Nn.render($e,Yn)};function Dn(W,bt,Kt,qt){U!==null&&W.isNodeMaterial&&U.setObject(qt,W),Gt===!0&&he.setState(W,Kt,!1),W.transparent===!0&&W.side===Ki&&W.forceSinglePass===!1?(W.side=Vi,W.needsUpdate=!0,se(W,bt,qt),W.side=co,W.needsUpdate=!0,se(W,bt,qt),W.side=Ki):se(W,bt,qt)}this.compile=function(W,bt,Kt=null){Kt===null&&(Kt=W),U!==null&&U.renderStart(W,bt,Kt),I=ce.get(Kt),I.init(bt),E.push(I),Kt.traverseVisible(function(Zt){Zt.isLight&&Zt.layers.test(bt.layers)&&(I.pushLight(Zt),Zt.castShadow&&I.pushShadow(Zt))}),W!==Kt&&W.traverseVisible(function(Zt){Zt.isLight&&Zt.layers.test(bt.layers)&&(I.pushLight(Zt),Zt.castShadow&&I.pushShadow(Zt))}),I.setupLights(),U!==null&&U.updateLights(I.state.lightsArray),Xt=this.localClippingEnabled,Gt=he.init(this.clippingPlanes,Xt),Gt===!0&&he.setGlobalState(this.clippingPlanes,bt),U!==null&&Ee.render(I.state.shadowsArray,Kt,bt);let qt=new Set;return W.traverse(function(Zt){if(!(Zt.isMesh||Zt.isPoints||Zt.isLine||Zt.isSprite))return;let De=Zt.material;if(De)if(Array.isArray(De))for(let Ye=0;Ye<De.length;Ye++){let oe=De[Ye];Dn(oe,Kt,bt,Zt),qt.add(oe)}else Dn(De,Kt,bt,Zt),qt.add(De)}),I=E.pop(),U!==null&&U.renderEnd(),qt},this.compileAsync=function(W,bt,Kt=null){let qt=this.compile(W,bt,Kt);return new Promise(Zt=>{function De(){if(qt.forEach(function(Ye){let Ne=ye.get(Ye).currentProgram;(Ne===void 0||Ne.isReady())&&qt.delete(Ye)}),qt.size===0){Zt(W);return}setTimeout(De,10)}ie.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let _o=null;function Qc(W){_o&&_o(W)}function gr(){Qs.stop()}function kr(){Qs.start()}let Qs=new n1;Qs.setAnimationLoop(Qc),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(W){_o=W,we.setAnimationLoop(W),W===null?Qs.stop():Qs.start()},we.addEventListener("sessionstart",gr),we.addEventListener("sessionend",kr),this.render=function(W,bt){if(bt!==void 0&&bt.isCamera!==!0){pn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;U!==null&&U.renderStart(W,bt);let Kt=we.enabled===!0&&we.isPresenting===!0,qt=Q!==null&&(G===null||Kt)&&Q.begin(Y,G);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),bt.parent===null&&bt.matrixWorldAutoUpdate===!0&&bt.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(bt),bt=we.getCamera()),W.isScene===!0&&W.onBeforeRender(Y,W,bt,G),I=ce.get(W,E.length),I.init(bt),I.state.textureUnits=xe.getTextureUnits(),E.push(I),Wt.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),bt.isArrayCamera?zt.setFromArrayCamera(bt):at.setFromProjectionMatrix(Wt,Rs,bt.reversedDepth),Xt=this.localClippingEnabled,Gt=he.init(this.clippingPlanes,Xt),F=Me.get(W,b.length),F.init(),b.push(F),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Ye=Y.xr.getDepthSensingMesh();Ye!==null&&oi(Ye,bt,-1/0,Y.sortObjects)}oi(W,bt,0,Y.sortObjects),F.finish(),U!==null&&U.updateLights(I.state.lightsArray),Y.sortObjects===!0&&F.sort(ut,Ft),kt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,kt&&mt.addToRenderList(F,W),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&he.beginShadows();let Zt=I.state.shadowsArray;if(Ee.render(Zt,W,bt),Gt===!0&&he.endShadows(),(qt&&Q.hasRenderPass())===!1){let Ye=F.opaque,oe=F.transmissive;if(I.setupLights(),bt.isArrayCamera){let Ne=bt.cameras;if(oe.length>0)for(let We=0,an=Ne.length;We<an;We++){let Mn=Ne[We];tl(Ye,oe,W,Mn)}kt&&mt.render(W);for(let We=0,an=Ne.length;We<an;We++){let Mn=Ne[We];Ai(F,W,Mn,Mn.viewport)}}else oe.length>0&&tl(Ye,oe,W,bt),kt&&mt.render(W),Ai(F,W,bt)}G!==null&&B===0&&(xe.updateMultisampleRenderTarget(G),xe.updateRenderTargetMipmap(G)),qt&&Q.end(Y),W.isScene===!0&&W.onAfterRender(Y,W,bt),Ce.resetDefaultState(),L=-1,V=null,E.pop(),E.length>0?(I=E[E.length-1],xe.setTextureUnits(I.state.textureUnits),Gt===!0&&he.setGlobalState(Y.clippingPlanes,I.state.camera)):I=null,b.pop(),b.length>0?F=b[b.length-1]:F=null,U!==null&&U.renderEnd()};function oi(W,bt,Kt,qt){if(W.visible===!1)return;if(W.layers.test(bt.layers)){if(W.isGroup)Kt=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(bt);else if(W.isLight)I.pushLight(W),W.castShadow&&I.pushShadow(W);else if(W.isSprite){let Ye=bt.isArrayCamera?zt:at;if(!W.frustumCulled||W.intersectsFrustum(Ye)){qt&&Yt.setFromMatrixPosition(W.matrixWorld).applyMatrix4(Wt);let oe=ue.update(W),Ne=W.material;Ne.visible&&F.push(W,oe,Ne,Kt,Yt.z,null,bt)}}else if(W.isMesh||W.isLine||W.isPoints){let Ye=bt.isArrayCamera?zt:at;if(!W.frustumCulled||W.intersectsFrustum(Ye)){let oe=ue.update(W),Ne=W.material;if(qt&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),Yt.copy(W.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Yt.copy(oe.boundingSphere.center)),Yt.applyMatrix4(W.matrixWorld).applyMatrix4(Wt)),Array.isArray(Ne)){let We=oe.groups;for(let an=0,Mn=We.length;an<Mn;an++){let $e=We[an],Sn=Ne[$e.materialIndex];Sn&&Sn.visible&&F.push(W,oe,Sn,Kt,Yt.z,$e,bt)}}else Ne.visible&&F.push(W,oe,Ne,Kt,Yt.z,null,bt)}}}let De=W.children;for(let Ye=0,oe=De.length;Ye<oe;Ye++)oi(De[Ye],bt,Kt,qt)}function Ai(W,bt,Kt,qt){let{opaque:Zt,transmissive:De,transparent:Ye}=W;I.setupLightsView(Kt),Gt===!0&&he.setGlobalState(Y.clippingPlanes,Kt),qt&&re.viewport(q.copy(qt)),Zt.length>0&&mn(Zt,bt,Kt),De.length>0&&mn(De,bt,Kt),Ye.length>0&&mn(Ye,bt,Kt),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function tl(W,bt,Kt,qt){if((Kt.isScene===!0?Kt.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[qt.id]===void 0){let $e=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[qt.id]=new ms(1,1,{generateMipmaps:!0,type:$e?Zs:rs,minFilter:Dr,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:In.workingColorSpace})}let De=I.state.transmissionRenderTarget[qt.id],Ye=qt.viewport||q;De.setSize(Ye.z*Y.transmissionResolutionScale,Ye.w*Y.transmissionResolutionScale);let oe=Y.getRenderTarget(),Ne=Y.getActiveCubeFace(),We=Y.getActiveMipmapLevel();Y.setRenderTarget(De),Y.getClearColor(ct),Rt=Y.getClearAlpha(),Rt<1&&Y.setClearColor(16777215,.5),Y.clear(),kt&&mt.render(Kt);let an=Y.toneMapping;Y.toneMapping=hr;let Mn=qt.viewport;if(qt.viewport!==void 0&&(qt.viewport=void 0),I.setupLightsView(qt),Gt===!0&&he.setGlobalState(Y.clippingPlanes,qt),mn(W,Kt,qt),xe.updateMultisampleRenderTarget(De),xe.updateRenderTargetMipmap(De),ie.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Sn=0,Yn=bt.length;Sn<Yn;Sn++){let On=bt[Sn],{object:Nn,geometry:Ge,material:Ze,group:Fi}=On;if(Ze.side===Ki&&Nn.layers.test(qt.layers)){let tn=Ze.side;Ze.side=Vi,Ze.needsUpdate=!0,vs(Nn,Kt,qt,Ge,Ze,Fi),Ze.side=tn,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(xe.updateMultisampleRenderTarget(De),xe.updateRenderTargetMipmap(De))}Y.setRenderTarget(oe,Ne,We),Y.setClearColor(ct,Rt),Mn!==void 0&&(qt.viewport=Mn),Y.toneMapping=an}function mn(W,bt,Kt){let qt=bt.isScene===!0?bt.overrideMaterial:null;for(let Zt=0,De=W.length;Zt<De;Zt++){let Ye=W[Zt],{object:oe,geometry:Ne,group:We}=Ye,an=Ye.material;an.allowOverride===!0&&qt!==null&&(an=qt),oe.layers.test(Kt.layers)&&vs(oe,bt,Kt,Ne,an,We)}}function vs(W,bt,Kt,qt,Zt,De){U!==null&&Zt.isNodeMaterial&&U.setObject(W,Zt),W.onBeforeRender(Y,bt,Kt,qt,Zt,De),W.modelViewMatrix.multiplyMatrices(Kt.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),Zt.onBeforeRender(Y,bt,Kt,qt,W,De),Zt.transparent===!0&&Zt.side===Ki&&Zt.forceSinglePass===!1?(Zt.side=Vi,Zt.needsUpdate=!0,Y.renderBufferDirect(Kt,bt,qt,Zt,W,De),Zt.side=co,Zt.needsUpdate=!0,Y.renderBufferDirect(Kt,bt,qt,Zt,W,De),Zt.side=Ki):Y.renderBufferDirect(Kt,bt,qt,Zt,W,De),W.onAfterRender(Y,bt,Kt,qt,Zt,De)}function Vo(W){let bt=0;for(let Kt of W)Kt.texture!==null&&bt++;return bt}function se(W,bt,Kt){bt.isScene!==!0&&(bt=$t);let qt=ye.get(W),Zt=I.state.lights,De=I.state.shadowsArray,Ye=Zt.state.version,oe=te.getParameters(W,Zt.state,De,bt,Kt,I.state.lightProbeGridArray),Ne=te.getProgramCacheKey(oe),We=qt.programs;qt.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?bt.environment:null,qt.fog=bt.fog;let an=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;qt.envMap=$.get(W.envMap||qt.environment,an),qt.envMapRotation=qt.environment!==null&&W.envMap===null?bt.environmentRotation:W.envMapRotation,We===void 0&&(W.addEventListener("dispose",kn),We=new Map,qt.programs=We,qt.programVariants=new Map);let Mn=We.get(Ne);if(Mn!==void 0){if(qt.currentProgram===Mn&&qt.lightsStateVersion===Ye)return el(W,oe),Mn}else oe.uniforms=te.getUniforms(W),U!==null&&W.isNodeMaterial&&U.build(W,Kt,oe),W.onBeforeCompile(oe,Y),Mn=te.acquireProgram(oe,Ne),We.set(Ne,Mn),qt.uniforms=oe.uniforms;let $e=qt.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&($e.clippingPlanes=he.uniform),el(W,oe),qt.needsLights=il(W),qt.lightsStateVersion=Ye,qt.needsLights&&($e.ambientLightColor.value=Zt.state.ambient,$e.lightProbe.value=Zt.state.probe,$e.sunLights.value=Zt.state.sun,$e.sunLightShadows.value=Zt.state.sunShadow,$e.directionalLights.value=Zt.state.directional,$e.directionalLightShadows.value=Zt.state.directionalShadow,$e.spotLights.value=Zt.state.spot,$e.spotLightShadows.value=Zt.state.spotShadow,$e.rectAreaLights.value=Zt.state.rectArea,$e.ltc_1.value=Zt.state.rectAreaLTC1,$e.ltc_2.value=Zt.state.rectAreaLTC2,$e.pointLights.value=Zt.state.point,$e.pointLightShadows.value=Zt.state.pointShadow,$e.hemisphereLights.value=Zt.state.hemi,$e.sunShadowMatrix.value=Zt.state.sunShadowMatrix,$e.sunShadowCascade.value=Zt.state.sunShadowCascade,$e.directionalShadowMatrix.value=Zt.state.directionalShadowMatrix,$e.spotLightMatrix.value=Zt.state.spotLightMatrix,$e.spotLightMap.value=Zt.state.spotLightMap,$e.pointShadowMatrix.value=Zt.state.pointShadowMatrix),qt.numLightProbeGrids=Vo(I.state.lightProbeGridArray),qt.currentProgram=Mn,qt.uniformsList=null,Mn}function Fe(W,bt,Kt,qt,Zt){let De=ye.get(W),Ye=De.currentProgram.id+","+qt+","+Zt,oe=De.programVariants.get(Ye);return oe===void 0?(oe=se(W,bt,Kt),De.programVariants.set(Ye,oe)):(De.currentProgram=oe,De.uniformsList=null,De.outputColorSpace=qt,De.toneMapping=Zt),oe}function ze(W){if(W.uniformsList===null){let bt=W.currentProgram.getUniforms();W.uniformsList=Ia.seqWithValue(bt.seq,W.uniforms)}return W.uniformsList}function el(W,bt){let Kt=ye.get(W);Kt.outputColorSpace=bt.outputColorSpace,Kt.batching=bt.batching,Kt.batchingColor=bt.batchingColor,Kt.instancing=bt.instancing,Kt.instancingColor=bt.instancingColor,Kt.instancingMorph=bt.instancingMorph,Kt.skinning=bt.skinning,Kt.morphTargets=bt.morphTargets,Kt.morphNormals=bt.morphNormals,Kt.morphColors=bt.morphColors,Kt.morphTargetsCount=bt.morphTargetsCount,Kt.numClippingPlanes=bt.numClippingPlanes,Kt.numIntersection=bt.numClipIntersection,Kt.vertexAlphas=bt.vertexAlphas,Kt.vertexTangents=bt.vertexTangents,Kt.toneMapping=bt.toneMapping}function nl(W,bt,Kt,qt,Zt){bt.isScene!==!0&&(bt=$t),xe.resetTextureUnits();let De=bt.fog,Ye=qt.isMeshStandardMaterial||qt.isMeshLambertMaterial||qt.isMeshPhongMaterial?bt.environment:null,oe=G===null?Y.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:In.workingColorSpace,Ne=qt.isMeshStandardMaterial||qt.isMeshLambertMaterial&&!qt.envMap||qt.isMeshPhongMaterial&&!qt.envMap,We=$.get(qt.envMap||Ye,Ne),an=qt.vertexColors===!0&&!!Kt.attributes.color&&Kt.attributes.color.itemSize===4,Mn=!!Kt.attributes.tangent&&(!!qt.normalMap||qt.anisotropy>0),$e=!!Kt.morphAttributes.position,Sn=!!Kt.morphAttributes.normal,Yn=!!Kt.morphAttributes.color,On=hr;qt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(On=Y.toneMapping);let Nn=Kt.morphAttributes.position||Kt.morphAttributes.normal||Kt.morphAttributes.color,Ge=Nn!==void 0?Nn.length:0,Ze=ye.get(qt),Fi=I.state.lights;if(Gt===!0&&(Xt===!0||W!==V)){let zn=W===V&&qt.id===L;he.setState(qt,W,zn)}let tn=!1,ti=!1;qt.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Fi.state.version||Zt.isBatchedMesh&&Ze.batching===!1||!Zt.isBatchedMesh&&Ze.batching===!0||Zt.isBatchedMesh&&Ze.batchingColor===!0&&Zt._colorsTexture===null||Zt.isBatchedMesh&&Ze.batchingColor===!1&&Zt._colorsTexture!==null||Zt.isInstancedMesh&&Ze.instancing===!1||!Zt.isInstancedMesh&&Ze.instancing===!0||Zt.isSkinnedMesh&&Ze.skinning===!1||!Zt.isSkinnedMesh&&Ze.skinning===!0||Zt.isInstancedMesh&&Ze.instancingColor===!0&&Zt.instanceColor===null||Zt.isInstancedMesh&&Ze.instancingColor===!1&&Zt.instanceColor!==null||Zt.isInstancedMesh&&Ze.instancingMorph===!0&&Zt.morphTexture===null||Zt.isInstancedMesh&&Ze.instancingMorph===!1&&Zt.morphTexture!==null||Ze.envMap!==We||qt.fog===!0&&Ze.fog!==De||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==he.numPlanes||Ze.numIntersection!==he.numIntersection)||Ze.vertexAlphas!==an||Ze.vertexTangents!==Mn||Ze.morphTargets!==$e||Ze.morphNormals!==Sn||Ze.morphColors!==Yn||Ze.morphTargetsCount!==Ge||Ze.numLightProbeGrids!==Vo(I.state.lightProbeGridArray)?tn=!0:(Ze.outputColorSpace!==oe||Ze.toneMapping!==On)&&(ti=!0):(tn=!0,Ze.__version=qt.version);let Je=Ze.currentProgram;(tn===!0||ti===!0)&&(Je=ti===!0?Fe(qt,bt,Zt,oe,On):se(qt,bt,Zt),U&&qt.isNodeMaterial&&U.onUpdateProgram(qt,Je,Ze));let yo=!1,Oi=!1,Ns=!1,Cn=Je.getUniforms(),Un=Ze.uniforms;if(re.useProgram(Je.program)&&(yo=!0,Oi=!0,Ns=!0),qt.id!==L&&(L=qt.id,Oi=!0),yo||V!==W){re.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),Cn.setValue(H,"projectionMatrix",W.projectionMatrix),Cn.setValue(H,"viewMatrix",W.matrixWorldInverse);let ei=Cn.map.cameraPosition;ei!==void 0&&ei.setValue(H,Bt.setFromMatrixPosition(W.matrixWorld)),me.logarithmicDepthBuffer&&Cn.setValue(H,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(qt.isMeshPhongMaterial||qt.isMeshToonMaterial||qt.isMeshLambertMaterial||qt.isMeshBasicMaterial||qt.isMeshStandardMaterial||qt.isShaderMaterial)&&Cn.setValue(H,"isOrthographic",W.isOrthographicCamera===!0),V!==W&&(V=W,Oi=!0,Ns=!0)}if(Ze.needsLights&&(Fi.state.sunShadowMap.length>0&&Cn.setValue(H,"sunShadowMap",Fi.state.sunShadowMap,xe),Fi.state.directionalShadowMap.length>0&&Cn.setValue(H,"directionalShadowMap",Fi.state.directionalShadowMap,xe),Fi.state.spotShadowMap.length>0&&Cn.setValue(H,"spotShadowMap",Fi.state.spotShadowMap,xe),Fi.state.pointShadowMap.length>0&&Cn.setValue(H,"pointShadowMap",Fi.state.pointShadowMap,xe)),Zt.isSkinnedMesh){Cn.setOptional(H,Zt,"bindMatrix"),Cn.setOptional(H,Zt,"bindMatrixInverse");let zn=Zt.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Cn.setValue(H,"boneTexture",zn.boneTexture,xe))}Zt.isBatchedMesh&&(Cn.setOptional(H,Zt,"batchingTexture"),Cn.setValue(H,"batchingTexture",Zt._matricesTexture,xe),Cn.setOptional(H,Zt,"batchingIdTexture"),Cn.setValue(H,"batchingIdTexture",Zt._indirectTexture,xe),Cn.setOptional(H,Zt,"batchingColorTexture"),Zt._colorsTexture!==null&&Cn.setValue(H,"batchingColorTexture",Zt._colorsTexture,xe));let _i=Kt.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&de.update(Zt,Kt,Je),(Oi||Ze.receiveShadow!==Zt.receiveShadow)&&(Ze.receiveShadow=Zt.receiveShadow,Cn.setValue(H,"receiveShadow",Zt.receiveShadow)),(qt.isMeshStandardMaterial||qt.isMeshLambertMaterial||qt.isMeshPhongMaterial)&&qt.envMap===null&&bt.environment!==null&&(Un.envMapIntensity.value=bt.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=Ny()),Oi){if(Cn.setValue(H,"toneMappingExposure",Y.toneMappingExposure),Ze.needsLights&&ka(Un,Ns),De&&qt.fog===!0&&ve.refreshFogUniforms(Un,De),ve.refreshMaterialUniforms(Un,qt,Ot,Pt,I.state.transmissionRenderTarget[W.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let zn=N,ei=0;for(let hs of I.state.lightProbeGridArray)hs.texture!==null&&(zn.textures[ei]=hs.texture,zn.min[ei]=hs.boundingBox.min,zn.max[ei]=hs.boundingBox.max,zn.resolution[ei]=hs.resolution,ei++);for(let hs in zn)zn[hs].length=ei;Un.probesSH.value=zn.textures,Un.probesMin.value=zn.min,Un.probesMax.value=zn.max,Un.probesResolution.value=zn.resolution}Ia.upload(H,ze(Ze),Un,xe)}if(qt.isShaderMaterial&&qt.uniformsNeedUpdate===!0&&(Ia.upload(H,ze(Ze),Un,xe),qt.uniformsNeedUpdate=!1),qt.isSpriteMaterial&&Cn.setValue(H,"center",Zt.center),Cn.setValue(H,"modelViewMatrix",Zt.modelViewMatrix),Cn.setValue(H,"normalMatrix",Zt.normalMatrix),Cn.setValue(H,"modelMatrix",Zt.matrixWorld),qt.uniformsGroups!==void 0){let zn=qt.uniformsGroups;for(let ei=0,hs=zn.length;ei<hs;ei++){let sl=zn[ei];Xe.update(sl,Je),Xe.bind(sl,Je)}}return Je}function ka(W,bt){W.ambientLightColor.needsUpdate=bt,W.lightProbe.needsUpdate=bt,W.sunLights.needsUpdate=bt,W.sunLightShadows.needsUpdate=bt,W.directionalLights.needsUpdate=bt,W.directionalLightShadows.needsUpdate=bt,W.pointLights.needsUpdate=bt,W.pointLightShadows.needsUpdate=bt,W.spotLights.needsUpdate=bt,W.spotLightShadows.needsUpdate=bt,W.rectAreaLights.needsUpdate=bt,W.hemisphereLights.needsUpdate=bt}function il(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(W,bt,Kt){let qt=ye.get(W);qt.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,qt.__autoAllocateDepthBuffer===!1&&(qt.__useRenderToTexture=!1),ye.get(W.texture).__webglTexture=bt,ye.get(W.depthTexture).__webglTexture=qt.__autoAllocateDepthBuffer?void 0:Kt,qt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,bt){let Kt=ye.get(W);Kt.__webglFramebuffer=bt,Kt.__useDefaultFramebuffer=bt===void 0},this.setRenderTarget=function(W,bt=0,Kt=0){G=W,X=bt,B=Kt;let qt=null,Zt=!1,De=!1;if(W){let oe=ye.get(W);if(oe.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(H.FRAMEBUFFER,oe.__webglFramebuffer),q.copy(W.viewport),yt.copy(W.scissor),wt=W.scissorTest,re.viewport(q),re.scissor(yt),re.setScissorTest(wt),L=-1;return}else if(oe.__webglFramebuffer===void 0)xe.setupRenderTarget(W);else if(oe.__hasExternalTextures)xe.rebindTextures(W,ye.get(W.texture).__webglTexture,ye.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let an=W.depthTexture;if(oe.__boundDepthTexture!==an){if(an!==null&&ye.has(an)&&(W.width!==an.image.width||W.height!==an.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(W)}}let Ne=W.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(De=!0);let We=ye.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(We[bt])?qt=We[bt][Kt]:qt=We[bt],Zt=!0):W.samples>0&&xe.useMultisampledRTT(W)===!1?qt=ye.get(W).__webglMultisampledFramebuffer:Array.isArray(We)?qt=We[Kt]:qt=We,q.copy(W.viewport),yt.copy(W.scissor),wt=W.scissorTest}else q.copy(Z).multiplyScalar(Ot).floor(),yt.copy(ft).multiplyScalar(Ot).floor(),wt=Dt;if(Kt!==0&&(qt=z),re.bindFramebuffer(H.FRAMEBUFFER,qt)&&re.drawBuffers(W,qt),re.viewport(q),re.scissor(yt),re.setScissorTest(wt),Zt){let oe=ye.get(W.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe.__webglTexture,Kt)}else if(De){let oe=bt;for(let Ne=0;Ne<W.textures.length;Ne++){let We=ye.get(W.textures[Ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ne,We.__webglTexture,Kt,oe)}}else if(W!==null&&Kt!==0){let oe=ye.get(W.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,oe.__webglTexture,Kt)}L=-1};function An(W){let bt=ye.get(W);return(bt.__readFormat!==W.format||bt.__readType!==W.type)&&(bt.__readFormat=W.format,bt.__readType=W.type,bt.__formatReadable=me.textureFormatReadable(W.format),bt.__typeReadable=me.textureTypeReadable(W.type)),bt}this.readRenderTargetPixels=function(W,bt,Kt,qt,Zt,De,Ye,oe=0){if(!(W&&W.isWebGLRenderTarget)){pn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ye.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ne=Ne[Ye],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){re.bindFramebuffer(H.FRAMEBUFFER,Ne);try{let We=W.textures[oe],an=We.format,Mn=We.type;W.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+oe);let $e=An(We);if($e.__formatReadable===!1){pn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){pn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}bt>=0&&bt<=W.width-qt&&Kt>=0&&Kt<=W.height-Zt&&H.readPixels(bt,Kt,qt,Zt,Te.convert(an),Te.convert(Mn),De)}finally{let We=G!==null?ye.get(G).__webglFramebuffer:null;re.bindFramebuffer(H.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(W,bt,Kt,qt,Zt,De,Ye,oe=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ye.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ne=Ne[Ye],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(bt>=0&&bt<=W.width-qt&&Kt>=0&&Kt<=W.height-Zt){re.bindFramebuffer(H.FRAMEBUFFER,Ne);let We=W.textures[oe],an=We.format,Mn=We.type;W.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+oe);let $e=An(We);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Sn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Sn),H.bufferData(H.PIXEL_PACK_BUFFER,De.byteLength,H.STREAM_READ),H.readPixels(bt,Kt,qt,Zt,Te.convert(an),Te.convert(Mn),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Yn=G!==null?ye.get(G).__webglFramebuffer:null;re.bindFramebuffer(H.FRAMEBUFFER,Yn);let On=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await R0(H,On,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Sn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,De),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Sn),H.deleteSync(On),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,bt=null,Kt=0){let qt=Math.pow(2,-Kt),Zt=Math.floor(W.image.width*qt),De=Math.floor(W.image.height*qt),Ye=bt!==null?bt.x:0,oe=bt!==null?bt.y:0;xe.setTexture2D(W,0),H.copyTexSubImage2D(H.TEXTURE_2D,Kt,0,0,Ye,oe,Zt,De),re.unbindTexture()},this.copyTextureToTexture=function(W,bt,Kt=null,qt=null,Zt=0,De=0){let Ye,oe,Ne,We,an,Mn,$e,Sn,Yn,On=W.isCompressedTexture?W.mipmaps[De]:W.image;if(Kt!==null)Ye=Kt.max.x-Kt.min.x,oe=Kt.max.y-Kt.min.y,Ne=Kt.isBox3?Kt.max.z-Kt.min.z:1,We=Kt.min.x,an=Kt.min.y,Mn=Kt.isBox3?Kt.min.z:0;else{let Cn=Math.pow(2,-Zt);Ye=Math.floor(On.width*Cn),oe=Math.floor(On.height*Cn),W.isDataArrayTexture?Ne=On.depth:W.isData3DTexture?Ne=Math.floor(On.depth*Cn):Ne=1,We=0,an=0,Mn=0}qt!==null?($e=qt.x,Sn=qt.y,Yn=qt.z):($e=0,Sn=0,Yn=0);let Nn=Te.convert(bt.format),Ge=Te.convert(bt.type),Ze;bt.isData3DTexture?(xe.setTexture3D(bt,0),Ze=H.TEXTURE_3D):bt.isDataArrayTexture||bt.isCompressedArrayTexture?(xe.setTexture2DArray(bt,0),Ze=H.TEXTURE_2D_ARRAY):(xe.setTexture2D(bt,0),Ze=H.TEXTURE_2D),re.activeTexture(H.TEXTURE0),re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,bt.flipY),re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,bt.premultiplyAlpha),re.pixelStorei(H.UNPACK_ALIGNMENT,bt.unpackAlignment);let Fi=re.getParameter(H.UNPACK_ROW_LENGTH),tn=re.getParameter(H.UNPACK_IMAGE_HEIGHT),ti=re.getParameter(H.UNPACK_SKIP_PIXELS),Je=re.getParameter(H.UNPACK_SKIP_ROWS),yo=re.getParameter(H.UNPACK_SKIP_IMAGES);re.pixelStorei(H.UNPACK_ROW_LENGTH,On.width),re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,On.height),re.pixelStorei(H.UNPACK_SKIP_PIXELS,We),re.pixelStorei(H.UNPACK_SKIP_ROWS,an),re.pixelStorei(H.UNPACK_SKIP_IMAGES,Mn);let Oi=W.isDataArrayTexture||W.isData3DTexture,Ns=bt.isDataArrayTexture||bt.isData3DTexture;if(W.isDepthTexture){let Cn=ye.get(W),Un=ye.get(bt),_i=ye.get(Cn.__renderTarget),zn=ye.get(Un.__renderTarget);re.bindFramebuffer(H.READ_FRAMEBUFFER,_i.__webglFramebuffer),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let ei=0;ei<Ne;ei++)Oi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.get(W).__webglTexture,Zt,Mn+ei),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.get(bt).__webglTexture,De,Yn+ei)),H.blitFramebuffer(We,an,We+Ye,an+oe,$e,Sn,$e+Ye,Sn+oe,H.DEPTH_BUFFER_BIT,H.NEAREST);re.bindFramebuffer(H.READ_FRAMEBUFFER,null),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Zt!==0||W.isRenderTargetTexture||ye.has(W)){let Cn=ye.get(W),Un=ye.get(bt);re.bindFramebuffer(H.READ_FRAMEBUFFER,S),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let _i=0;_i<Ne;_i++)Oi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Cn.__webglTexture,Zt,Mn+_i):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Cn.__webglTexture,Zt),Ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Un.__webglTexture,De,Yn+_i):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Un.__webglTexture,De),Zt!==0?H.blitFramebuffer(We,an,We+Ye,an+oe,$e,Sn,$e+Ye,Sn+oe,H.COLOR_BUFFER_BIT,H.NEAREST):Ns?H.copyTexSubImage3D(Ze,De,$e,Sn,Yn+_i,We,an,Ye,oe):H.copyTexSubImage2D(Ze,De,$e,Sn,We,an,Ye,oe);re.bindFramebuffer(H.READ_FRAMEBUFFER,null),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ns?W.isDataTexture||W.isData3DTexture?H.texSubImage3D(Ze,De,$e,Sn,Yn,Ye,oe,Ne,Nn,Ge,On.data):bt.isCompressedArrayTexture?H.compressedTexSubImage3D(Ze,De,$e,Sn,Yn,Ye,oe,Ne,Nn,On.data):H.texSubImage3D(Ze,De,$e,Sn,Yn,Ye,oe,Ne,Nn,Ge,On):W.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,De,$e,Sn,Ye,oe,Nn,Ge,On.data):W.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,De,$e,Sn,On.width,On.height,Nn,On.data):H.texSubImage2D(H.TEXTURE_2D,De,$e,Sn,Ye,oe,Nn,Ge,On);re.pixelStorei(H.UNPACK_ROW_LENGTH,Fi),re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,tn),re.pixelStorei(H.UNPACK_SKIP_PIXELS,ti),re.pixelStorei(H.UNPACK_SKIP_ROWS,Je),re.pixelStorei(H.UNPACK_SKIP_IMAGES,yo),De===0&&bt.generateMipmaps===!0&&bt.mipmapsAutoUpdate===!0&&H.generateMipmap(Ze),re.unbindTexture()},this.initRenderTarget=function(W){ye.get(W).__webglFramebuffer===void 0&&xe.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?xe.setTextureCube(W,0):W.isData3DTexture?xe.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?xe.setTexture2DArray(W,0):xe.setTexture2D(W,0),re.unbindTexture()},this.resetState=function(){X=0,B=0,G=null,re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=In._getDrawingBufferColorSpace(t),e.unpackColorSpace=In._getUnpackColorSpace()}};var Ke=(n,t=0,e=1)=>n<t?t:n>e?e:n,Ut=(n,t,e)=>n+(t-n)*e,fn=(n,t,e)=>{let i=Ke((e-n)/(t-n));return i*i*(3-2*i)},Oe=(n,t=0)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Lf=n=>{let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Br=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ut(Ut(Oe(e,i),Oe(e+1,i),o),Ut(Oe(e,i+1),Oe(e+1,i+1),o),a)},Bo=(n,t)=>Br(n,t)*.6+Br(n*2.3+7,t*2.3+3)*.28+Br(n*5.1,t*5.1+9)*.12,ko=n=>120*Math.sin(n/1150)+42*Math.sin(n/340+1),Ua=n=>120/1150*Math.cos(n/1150)+42/340*Math.cos(n/340+1),ho=(n,t)=>{let e=r=>Math.hypot(1,Ua(r)),i=e(n),s=n+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-n)/6*(i+4*e((n+s)/2)+o))/o}return s},d1=new Map,M=n=>{let t=d1.get(n);if(!t){let e=new sn(n);t=[e.r,e.g,e.b],d1.set(n,t)}return t},nt=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],hi=(n,t,e)=>[Ut(n[0],t[0],e),Ut(n[1],t[1],e),Ut(n[2],t[2],e)],ne=(n,t,e,i)=>[n.x+n.rx*t-n.rz*i,n.y+e,n.z+n.rz*t+n.rx*i],gt={x:0,y:0,z:0,rx:1,rz:0},He=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,i,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],p=i[2]-t[2],f=a*p-l*h,u=l*c-o*p,d=o*h-a*c,_=Math.hypot(f,u,d)||1;r=[f/_,u/_,d/_]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,i,s,r,o){this.tri(t,e,i,r,o),this.tri(t,i,s,r,o)}squad(t,e,i,s,r,o,a,l,c){let h=[t,e,i,t,i,s],p=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...p[f]),this.c.push(...c)}up(t,e,i,s,r){(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2])<0?this.quad(s,i,e,t,r):this.quad(t,e,i,s,r)}box(t,e,i,s,r,o,a,l,c){let h=(O,N,F)=>ne(t,O,N,F),p=h(e,s,a),f=h(i,s,a),u=h(i,r,a),d=h(e,r,a),_=h(e,s,o),m=h(i,s,o),g=h(i,r,o),C=h(e,r,o);this.quad(p,f,u,d,l),this.quad(m,_,C,g,l),this.quad(f,m,g,u,l),this.quad(_,p,d,C,l),this.quad(d,u,g,C,c||l)}gable(t,e,i,s,r,o,a,l,c){let h=(C,O,N)=>ne(t,C,O,N),p=(e+i)/2,f=h(e,s,a),u=h(i,s,a),d=h(p,s+r,a),_=h(e,s,o),m=h(i,s,o),g=h(p,s+r,o);this.quad(u,m,g,d,l),this.quad(_,f,d,g,l),this.tri(f,u,d,c),this.tri(m,_,g,c)}geo(){let t=new Zn;return t.setAttribute("position",new dn(this.p,3)),t.setAttribute("normal",new dn(this.n,3)),t.setAttribute("color",new dn(this.c,3)),t}get empty(){return!this.p.length}},ns={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},creek:{r:0,l:1,far:30,lag:1,sea:0,tr:20,palm:.25,hs:.6,tw:1.2,fld:0,g:["#7e9468","#90997a","#6e8a5e","#a3a283"],lf:["#3f6e42","#4d7c48","#356238"],ex:[["mangrove",26],["salt",2.2],["flamingo",2.4],["pylon",.5]]},bhorghat:{r:120,l:-40,far:230,mt:330,tc:.85,sea:0,tr:200,palm:.02,hs:.3,tw:0,fld:0,wf:.6,rk:1,g:["#3f7a3c","#4c8a40","#357038","#5a9448","#468038"],lf:["#2a6230","#357236","#478a3c","#245628"],ex:[["rock",6,"#4a4e4c"],["banana",.8]]},maval:{r:24,l:3,far:130,mt:170,tc:.9,sea:0,lag:.9,tr:46,palm:.05,hs:1.8,tw:0,fld:.95,g:["#6cb848","#86cc5c","#5aa844","#9ad468","#78c070"],lf:["#3e7e38","#4f8f42","#356f30"],ex:[["buffalo",1.6],["banana",.8],["temple",.1],["paddy",3]]},fort:{r:34,l:14,far:90,mt:240,tc:1,sea:0,tr:34,palm:.02,hs:1.2,tw:0,fld:.35,g:["#a29e5c","#8f9850","#b3a468","#7f9048","#97935a"],lf:["#6a7e40","#5f7a3a","#7a8c4a"],ex:[["fort",.42],["rock",6,"#5c584e"],["sheep",.6],["cow",.5]]},cane:{r:3,l:2.5,far:24,sea:0,tr:24,palm:.1,hs:2,tw:0,fld:1,g:["#78ae44","#8cbc52","#689c3a","#9cc65e","#a08a5a"],lf:["#4d8039","#5f9040","#3f7434"],ex:[["cane",11],["mill",.1],["cow",1.2],["banana",1],["bullock",.4]]},vine:{r:14,l:8,far:50,mt:110,tc:.95,sea:0,tr:20,palm:.04,hs:1.5,tw:0,fld:.8,g:["#a4a65c","#8ca04e","#b49a62","#7c9448"],lf:["#5a8238","#4f7a34","#6c9444"],ex:[["vine",13],["onionshed",.5],["rock",1]]},onion:{r:7,l:6,far:34,mt:40,tc:.8,sea:0,tr:14,palm:0,hs:1.5,tw:0,fld:.9,g:["#b48e5a","#c2a06c","#8f9c50","#a5845a","#7c944c"],lf:["#75843f","#68803a","#86904c"],ex:[["turbine",.45],["onionshed",.7],["sheep",1.3],["onionrow",6],["rock",2]]},jambha:{r:16,l:20,far:60,sea:0,tr:58,palm:.38,hs:1.8,tw:0,fld:.2,g:["#b5623a","#a85632","#c0744a","#8c8a48","#9c5230"],lf:["#2f6a36","#3f7c3c","#4f8c42"],ex:[["rock",7,"#7c4028"],["laterite",2.2],["temple",.12]]},cotton:{r:2.5,l:2,far:14,sea:0,tr:20,palm:.03,hs:1.4,tw:0,fld:1,g:["#5e5142","#6c5c4a","#7c8a4a","#54483a","#8a9452"],lf:["#5f8240","#6f8f48","#4f7438"],ex:[["cotton",12],["banana",1.2],["cow",1],["bullock",.6]]},works:{r:3,l:2,far:30,mt:40,tc:.8,sea:0,tr:24,palm:.06,hs:1.5,tw:2.2,fld:0,g:["#8f907a","#9c9a86","#7f8a68","#a5a08e"],lf:["#4f7d3a","#5f8a44","#43703a"],ex:[["factory",2.6],["wtank",.6],["pylon",.5]]},beach:{r:0,l:14,far:50,sea:1,tr:40,palm:.95,hs:1.2,tw:0,fld:0,g:["#e2cf9c","#d8c48c","#a8b066","#e6d6a8"],lf:["#3f8a3a","#569145","#357034"],ex:[["fboat",2.6],["seafort",.1],["trawler",.5]]},estuary:{r:0,l:0,far:40,sea:1,lag:1,est:1,tr:0,palm:.5,hs:0,tw:0,fld:0,g:["#7e9468","#8c9a72"],lf:["#3f6e42"],ex:[["trawler",1.6],["seafort",.04]]},mango:{r:14,l:18,far:70,sea:0,tr:20,palm:.25,hs:1.4,tw:0,fld:.2,g:["#a8663c","#8c9a48","#b4724a","#7e9040"],lf:["#2f6a36","#3a7438","#4a8240"],ex:[["mangorow",6],["laterite",1.4],["crates",1],["rock",2,"#7c4028"]]},tirth:{r:3,l:3,far:30,sea:0,lag:1,tr:26,palm:.1,hs:5,tw:0,fld:.2,g:["#98a060","#a8a46c","#8a9654","#b0a67a"],lf:["#3f7a36","#4f8a3e","#5f8a44"],ex:[["ghats",1.7],["temple",1.4],["deepmala",.9]]},caves:{r:26,l:16,far:70,mt:190,tc:1,sea:0,tr:26,palm:.02,hs:.7,tw:0,fld:.2,g:["#a09a5e","#8e944e","#b0a068","#7e8a48"],lf:["#6a7e40","#5f7a3a","#4f7a3a"],ex:[["cave",.6],["rock",7,"#57534a"],["sheep",.4]]},straw:{r:34,l:26,far:130,mt:170,tc:.7,sea:0,tr:60,pop:.45,palm:0,hs:1.4,tw:0,fld:.5,rk:1,g:["#7ea84a","#8a6a44","#8eb458","#6a9440"],lf:["#3f7438","#4e8444","#356a34"],ex:[["strawrow",7],["poly",1.4],["stall",.9],["rock",1,"#57534a"]]},kaas:{r:10,l:2,vl:1,far:120,mt:240,tc:1,sea:0,tr:4,palm:0,hs:.1,tw:0,fld:0,rk:1,g:["#8e9c56","#a09a5a","#7e9450"],lf:["#5f7a3a","#6a7e40"],ex:[["flowers",12],["rock",9,"#4e4a46"],["cow",.4]]},raja:{r:24,l:14,far:70,mt:150,tc:1,sea:0,tr:24,palm:.05,hs:2.4,tw:0,fld:.45,g:["#a2a45e","#8a9a50","#b0a266","#7c9248"],lf:["#4f7a36","#5f8a44","#456f34"],ex:[["wada",.8],["buruj",1],["deepmala",.5],["fort",.5],["temple",.4]]},rajwada:{r:22,l:4,far:60,mt:60,tc:.4,sea:0,lag:1,tr:9,palm:.2,hs:2,tw:0,fld:0,g:["#d6b684","#c8a872","#dcbe90","#bfa068"],lf:["#8a8e4c","#75803f"],ex:[["lakepalace",.3],["palace",.35],["chhatri",1.4],["camel",1.2],["rock",2,"#a88660"]]},tiger:{r:22,l:14,far:90,sea:0,tr:170,palm:.02,hs:.05,tw:0,fld:0,g:["#8e9246","#a49a50","#7a8a40","#b0a058"],lf:["#3e6a32","#4f7a38","#6a8a40","#35602e"],ex:[["bamboo",5],["chital",1],["tigers",.35],["safari",.5],["rock",3,"#6a6456"]]},chai:{r:78,l:-14,far:170,mt:230,sea:0,tr:26,pop:.35,palm:0,hs:.6,tw:0,fld:0,g:["#5fa848","#4f9a3e","#6cb850","#458e3a"],lf:["#3a7a3a","#4a8a44","#7ea47a"],ex:[["tearow",24],["teafac",.16],["rock",1]]},shola:{r:58,l:22,far:160,mt:190,sea:0,tr:8,palm:0,hs:.1,tw:0,fld:0,g:["#a8b45a","#98ac50","#b8c268","#8ea04a"],lf:["#2c5a34","#36683a"],ex:[["sholawood",5],["toda",.4],["buffalo",.8],["rock",2,"#8a8878"]]},darj:{r:95,l:-60,far:330,mt:620,sn:330,sea:0,tr:80,pine:.65,palm:0,hs:1.2,tw:0,fld:0,g:["#4f8e48","#5c9e4c","#457f42","#64a854"],lf:["#2c5a3c","#386a44","#4f8a4a"],ex:[["tearow",13],["flags",.7],["rock",2]]},deodar:{r:88,l:-30,far:270,mt:420,sn:300,sea:0,tr:190,pine:.93,palm:0,hs:.1,tw:0,fld:0,g:["#5e8a52","#6a9858","#4f7e4a","#86a060"],lf:["#28543a","#326444","#5a8a4a"],ex:[["hutk",1.6],["rock",5,"#8a8c88"]]},garhwal:{r:125,l:4,far:330,mt:520,sn:430,lag:1,sea:0,tr:56,pine:.55,palm:0,hs:.4,tw:0,fld:0,g:["#8a9458","#9aa05a","#7a8a50","#a8985e"],lf:["#4a6e46","#5a7e4a","#7a9450"],ex:[["terrace",4],["hutk",.8],["temple",.25],["rock",8,"#8e887a"]]},aravli:{r:42,l:18,far:80,mt:150,tc:.15,sea:0,tr:15,palm:0,hs:.8,tw:0,fld:.1,g:["#b89a6a","#a8906a","#c4a878","#9c8458"],lf:["#7e8646","#8a8e4c","#6e7a40"],ex:[["rock",13,"#a07c5c"],["fort",.22],["chhatri",.25],["camel",.6],["sheep",.6]]},satpura:{r:52,l:24,far:120,mt:260,tc:1,sea:0,tr:125,palm:.02,hs:.3,tw:0,fld:.1,wf:.12,g:["#8e8440","#a4683c","#7e8a40","#b05e40"],lf:["#5e7a34","#7e8a3a","#4f6e30"],ex:[["rock",12,"#b05e40"],["bamboo",2.6],["chital",.4]]},araku:{r:80,l:-18,far:165,mt:220,sea:0,tr:90,palm:.05,hs:.8,tw:0,fld:.25,wf:.1,g:["#6e9a44","#8a6a3e","#7eaa4c","#a8643e"],lf:["#3e7038","#4e8044","#5e9048"],ex:[["niger",6],["banana",2],["cow",1],["rock",2]]},hampi:{r:12,l:9,far:40,mt:40,sea:0,tr:16,palm:.55,hs:1,tw:0,fld:.7,g:["#a8a052","#7eb04c","#b8925e","#8aa04a"],lf:["#3f7a3a","#5a8a40","#6e8040"],ex:[["boulders",9],["mandapa",.4],["banana",4],["cow",.6],["bullock",.3]]},khasi:{r:26,l:3,vl:1,far:170,mt:230,tc:.95,wf:.6,sea:0,tr:75,pine:.45,palm:0,hs:.6,tw:0,fld:0,g:["#58a04c","#68b054","#4c9444","#7cc062"],lf:["#2f6640","#35703a","#4a8a48"],ex:[["monolith",.8],["rock",5,"#6e746e"]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},T1={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir",rcreek:"creek",rbhorghat:"bhorghat",rmaval:"maval",rfort:"fort",rcane:"cane",rvine:"vine",ronion:"onion",rjambha:"jambha",rcotton:"cotton",rworks:"works",rbeach:"beach",restuary:"estuary",rmango:"mango",rtirth:"tirth",rcaves:"caves",rstraw:"straw",rkaas:"kaas",rraja:"raja",rrajwada:"rajwada",rtiger:"tiger"},Uy=(n,t)=>({...ns[n],ex:[],...t}),xi=(n,t,...e)=>{for(let i of e)ns[i]=Uy(n,t)};xi("city",{},"wcity","mumbai");xi("coast",{hs:1.2},"ocean","subsea");ns.ocean.oc=1;xi("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");xi("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");xi("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");xi("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");xi("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");xi("desert",{ex:[["camel",1.4]]},"jodhpur");xi("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");xi("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");xi("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");xi("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");xi("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");xi("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");xi("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");xi("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");xi("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");xi("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");xi("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");xi("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");xi("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");var Id={mum:{g:["#8a8a72","#7f8668","#94907c"]},sub:{tw:6},pun:{hs:2},del:{tr:26,g:["#a09470","#8f8c66","#b0a27c"]},jai:{r:7,l:5,mt:120,far:40,tr:9,g:["#c8a47e","#b89670","#d0b088"]},kol:{tr:26,palm:.3,lag:0},blr:{tr:40,lf:["#3f7a3a","#4e9048","#a878c8"],tw:3},che:{palm:.75,tr:28},hyd:{r:8,l:7,tr:20,ex:[["boulders",2.2],["temple",.06]]},baz:{tr:26,hs:4}};for(let n in Id)ns["ct"+n]={...ns.city,tw:0,hs:0,tr:18,cty:1,ct:n,...Id[n]};ns.city.cty=1;for(let n of["chai","shola","darj","deodar","garhwal","aravli","satpura","araku","hampi","khasi",...Object.keys(Id).map(t=>"ct"+t)])T1["r"+n]=n;for(let n in ns)for(let t of["cty","vl","rk","est","oc","mt","tc","lag","pine","pop","wf"])ns[n][t]=ns[n][t]||0;var Fy=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900];{let n="lights_fragment_begin",t="vDirectionalShadowCoord[ i ] ) : 1.0;";if(!_n[n].includes(t))throw new Error("v71 shadow join");_n[n]=_n[n].replace(t,t+`
		#if ( UNROLLED_LOOP_INDEX == 0 ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
		if ( receiveShadow ) { vec2 q71 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ) * 2.; float w71 = smoothstep( .84, .97, max( q71.x, q71.y ) );
			if ( w71 > 0. ) directLight.color *= mix( 1., getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ] ), w71 ); }
		#endif`)}var Jn=120,si=8,Qi=23,jn=3.5,mo=6.4,wi=null,Go=.7,wd=1.6,Ci=.5,Kc=n=>n<.1?Ut(1.4,wd,n/.1):n<.76?wd:wd*Math.pow(Math.max(0,1-Math.pow((n-.76)/.24,2.5)),1/2.1),p1=n=>{let t=n.length,e=[],i=[],s=[];for(let r=0;r<t-1;r++)e.push(n[r+1][0]-n[r][0]),i.push((n[r+1][1]-n[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?i[0]:r===t-1?i[t-2]:i[r-1]*i[r]<=0?0:2*i[r-1]*i[r]/(i[r-1]+i[r]));return r=>{let o=0;for(;o<t-2&&n[o+1][0]<r;)o++;let a=Ke((r-n[o][0])/e[o]),l=a*a,c=l*a;return n[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+n[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},dr=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],fo=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],Oy={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:fo},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:fo},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:dr},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:fo},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:fo},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:dr},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:fo},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:fo},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:dr},vb:{L:5.466,top:[[0,1],[.12,.99],[.26,.935],[.386,.86],[.55,.71],[.71,.534],[.8,.485],[.91,.41],[.97,.34],[1,.27]],wid:[[0,1],[.4,.975],[.6,.9],[.75,.78],[.9,.63],[1,.5]]},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:dr},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:dr},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:dr},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:dr},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:fo},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:fo},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:dr},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:dr},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:dr}};function By(n,t,e){let i=Oy[n];if(Qi=t?25:23,jn=e?4.2:3.5,mo=i?i.L:6.4,wi=null,!i)return;let s=p1(i.top),r=p1(i.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};wi={top:s,wid:r,ls:Ke(mo/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(mo<4.5?.78:.7))]}}var Hi=(n,t)=>{let e=n<=1?n:2-n,i=n<=1?1:-1,s=t*t,r=wi?Math.sin(t*Math.PI/2):0,o=jn*(wi?wi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[i*Kc(e)*(wi?wi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),Ci+a+e*(o-a)]};function Uf(n){let t=n.g.map(([i,s])=>[i,M(s)]),e=(n.bands||[]).map(([i,s,r])=>[i,i+s,M(r)]);return i=>{for(let a of e)if(i>=a[0]&&i<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=i;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return hi(r[1],o[1],o[0]>r[0]?Ke((i-r[0])/(o[0]-r[0])):0)}}function Af(n,t){let e=[0,.05,.1,Pd,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[i]of n.g)e.push(1-i);for(let[i,s]of n.bands||[])e.push(1-i,1-i-s);if(t){e.push(.2,.5);for(let i=1;i<24;i++)e.push(i/24);for(let i=0;i<34;i++)e.push(.7+i*.0088)}return e.filter(i=>i>=0&&i<=1).sort((i,s)=>i-s).filter((i,s,r)=>!s||i-r[s-1]>.004)}function qn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),_=Math.cos(p),m=i+f*r,g=s+u*r,C=i+d*r,O=s+_*r;n.squad([t,m,g],[e,m,g],[e,C,O],[t,C,O],[0,f,u],[0,f,u],[0,d,_],[0,d,_],a),l&&(n.tri([e,i,s],[e,C,O],[e,m,g],l),n.tri([t,i,s],[t,m,g],[t,C,O],l))}}function Hn(n,t,e,i,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,p=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),d=Math.sin(p),_=Math.cos(p),m=t+u*r,g=e+f*r,C=t+_*r,O=e+d*r;n.squad([m,i,g],[m,s,g],[C,s,O],[C,i,O],[u,0,f],[u,0,f],[_,0,d],[_,0,d],a),n.tri([t,s,e],[C,s,O],[m,s,g],l)}}function pr(n,t,e,i,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(i=[...i].reverse()),n.quad(...i.map(a=>r(e,a)),s),n.quad(...[...i].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=i[a],c=i[(a+1)%4];n.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var mr=.46,js=1.3,Pd=.16;function ky(n){let t=new He,e=M("#a9b1bb"),i=M("#5d6672"),s=M("#14181d"),r=M("#8b949f");if(qn(t,-.8,.8,0,0,.085,8,i,null),n>20)for(let o of[-.42,.3])qn(t,o,o+.12,0,0,.3,n,r,M("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];qn(t,...a(.765,.8),0,0,mr+.032,n,e),qn(t,...a(.8,.93),0,0,mr,n,e,e),qn(t,...a(.93,.938),0,0,mr*.83,n,i);for(let l=0;l<6;l++){let c=l/6*6.2832;qn(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,n>20?8:5,s)}qn(t,...a(.938,.975),0,0,.15,n>20?12:6,r)}return t}function zy(n){let t=new He,e=M("#4b5461"),i=M("#7a8491"),s=M("#1b2026"),r=M("#c9962e"),o=n?14:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>pr(t,...l(h,p),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,p([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,p([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,p([[.5,.46],[.5,.56],[js,.53],[js,.4]]),i),qn(t,...l(.99,1.17),mr,h*js,.145,o,e,i),qn(t,...l(1.17,1.2),mr,h*js,.085,o,i,s);for(let f=0;f<(n?4:2);f++)Hn(t,a*1.1,h*js,.6+f*.05,.63+f*.05,.095,o,f%2?i:r);t.box(gt,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),n&&t.box(gt,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Hn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);qn(t,...l(1.17,1.2),.54,-.42,.05,8,i),t.box(gt,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(gt,...l(1.17,1.23),.58,.68,.25,.75,i)}t.box(gt,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(gt,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(gt,.3,.66,.4,.66,a*.86-.12,a*.86+.12,i);return t}function m1(n,t,e){let i=new He,s=new He,r=new He,o=new He,a=new He,l=new He,c=new He,h=new He,p=[],f=[],u=[],d=n.vb?()=>[1,1,1]:Uf(n),_=-Qi/2,m=Qi/2,g=t?_+mo:_,C=Af(n,!1),O=.2,N=M("#b9bfc8"),F=M("#12181f"),I=M("#0b1016"),b=M("#59616b"),E=at=>at>.93&&!n.rf?hi(d(1-at),N,.55):d(1-at),Q=C.reduce((at,zt)=>Math.abs(zt-Pd)<Math.abs(at-Pd)?zt:at,9),Y=Ci+Q*jn,k=[t?g+2.45:_+4,m-4],U=k.map(at=>[at-2.02,at+2.02]),z=at=>g-mo*Math.sin(at*Math.PI/2),S=at=>[...at,...at.slice(0,-1).reverse().map(zt=>2-zt)],P=(at,zt)=>{let Gt=Hi(Ke(at-.004,0,2),zt),Xt=Hi(Ke(at+.004,0,2),zt),Wt=Xt[1]-Gt[1],Bt=Gt[0]-Xt[0],Yt=0,$t=Math.hypot(Wt,Bt)||1;if(Wt/=$t,Bt/=$t,zt>0){let Ct=Math.min(1,zt+.02),H=Math.max(0,zt-.02),Ht=Hi(at,Ct),ie=Hi(at,H),me=z(Ct)-z(H)||-.01;Yt=-(Wt*(Ht[0]-ie[0])+Bt*(Ht[1]-ie[1]))/me}let kt=Math.hypot(Wt,Bt,Yt)||1;return[Wt/kt,Bt/kt,Yt/kt]};{let at=S(C),zt=t?g:_+O,Gt=m-O;for(let Bt=0;Bt<at.length-1;Bt++){let Yt=Hi(at[Bt],0),$t=Hi(at[Bt+1],0),kt=(at[Bt]+at[Bt+1])/2,Ct=kt<=1?kt:2-kt,H=P(at[Bt],0),Ht=P(at[Bt+1],0);for(let[ie,me]of Ct<Q?[[zt,U[0][0]],[U[0][1],U[1][0]],[U[1][1],Gt]]:[[zt,Gt]])me>ie&&i.squad([Yt[0],Yt[1],ie],[$t[0],$t[1],ie],[$t[0],$t[1],me],[Yt[0],Yt[1],me],H,Ht,Ht,H,E(Ct))}let Xt=(Bt,Yt,$t,kt,Ct)=>{let H=e?5:3,Ht=Se=>{let ye=Se/H*Math.PI/2,xe=1-Math.cos(ye),$=Math.sin(ye);return ie.map(D=>{let Lt=Hi(D,$t),ue=P(D,$t),te=Math.hypot(ue[0],ue[1])||1,ve=ue[0]/te,Me=ue[1]/te;return{p:[Lt[0]-ve*kt*xe,Math.max(Ci,Lt[1]-Me*kt*xe),Bt+Yt*kt*$],n:[ve*Math.cos(ye),Me*Math.cos(ye),Yt*$]}})},ie=$t?S(Af(n,!0)):at,me=Ht(0);for(let Se=1;Se<=H;Se++){let ye=Ht(Se);for(let xe=0;xe<ie.length-1;xe++){let $=(ie[xe]+ie[xe+1])/2,D=Ct($<=1?$:2-$),Lt=me[xe],ue=me[xe+1],te=ye[xe+1],ve=ye[xe];Yt>0?i.squad(Lt.p,ue.p,te.p,ve.p,Lt.n,ue.n,te.n,ve.n,D):i.squad(ve.p,te.p,ue.p,Lt.p,ve.n,te.n,ue.n,Lt.n,D)}me=ye}let re=ie.length-1;for(let Se=0;Se<re/2;Se++){let ye=me[Se].p,xe=me[Se+1].p,$=me[re-Se-1].p,D=me[re-Se].p,Lt=(ie[Se]+ie[Se+1])/2,ue=Ct(Lt);Yt>0?i.quad(D,ye,xe,$,ue,[0,0,1]):i.quad(ye,D,$,xe,ue,[0,0,-1])}},Wt=Bt=>nt(E(Bt),.8);if(Xt(m-O,1,0,O,Wt),!t)Xt(_+O,-1,0,O,Wt);else{let Bt=S(Af(n,e)),Yt=Bt.length-1,$t=Bt.map(kt=>{let Ct=Hi(kt,1);return{p:[Ct[0],Ct[1],z(1)],n:P(kt,1)}});for(let kt=0;kt<Yt/2;kt++){let Ct=$t[kt],H=$t[kt+1],Ht=$t[Yt-kt-1],ie=$t[Yt-kt];i.squad(Ct.p,ie.p,Ht.p,H.p,Ct.n,ie.n,Ht.n,H.n,d(1-(Bt[kt]+Bt[kt+1])/2))}}}let X=(at,zt,Gt,Xt,Wt)=>i.quad([-at,zt,Gt],[at,zt,Gt],[at,zt,Xt],[-at,zt,Xt],Wt,[0,-1,0]);for(let[at,zt]of U)X(1.58,Y,at,zt,F),i.quad([-1.56,Ci,at],[1.56,Ci,at],[1.56,Y,at],[-1.56,Y,at],F,[0,0,1]),i.quad([1.56,Ci,zt],[-1.56,Ci,zt],[-1.56,Y,zt],[1.56,Y,zt],F,[0,0,-1]);X(1.4,Ci,U[0][1],U[1][0],F);let B=(at,zt)=>Kc(Ke((at-Ci)/jn,0,1))+zt,G=(at,zt,Gt,Xt,Wt)=>{let Bt=0,Yt=0;for(let $t of Gt)Bt+=$t[0]/Gt.length,Yt+=$t[1]/Gt.length;for(let $t=0;$t<Gt.length;$t++){let kt=Gt[$t],Ct=Gt[($t+1)%Gt.length],H=Ht=>[zt*B(Ht[1],Xt),Ht[1],Ht[0]];zt>0?at.tri(H([Bt,Yt]),H(Ct),H(kt),Wt,[1,0,0]):at.tri(H([Bt,Yt]),H(kt),H(Ct),Wt,[-1,0,0])}},L=(at,zt,Gt,Xt,Wt,Bt=e?4:2)=>{let Yt=[];for(let[$t,kt,Ct]of[[zt-Wt,Xt-Wt,0],[at+Wt,Xt-Wt,1],[at+Wt,Gt+Wt,2],[zt-Wt,Gt+Wt,3]])for(let H=0;H<=Bt;H++){let Ht=(Ct+H/Bt)*Math.PI/2;Yt.push([$t+Math.cos(Ht)*Wt,kt+Math.sin(Ht)*Wt])}return Yt},V=(at,zt,Gt,Xt,Wt,Bt,Yt,$t)=>{let kt=[Wt,...C.filter(Ct=>Ct>Wt+.002&&Ct<Bt-.002),Bt];for(let Ct=0;Ct<kt.length-1;Ct++){let H=Hi(kt[Ct],0),Ht=Hi(kt[Ct+1],0),ie=zt*(H[0]+Yt),me=zt*(Ht[0]+Yt);zt>0?at.quad([ie,H[1],Xt],[ie,H[1],Gt],[me,Ht[1],Gt],[me,Ht[1],Xt],$t):at.quad([ie,H[1],Gt],[ie,H[1],Xt],[me,Ht[1],Xt],[me,Ht[1],Gt],$t)}},q=at=>Ci+at*jn;if(t){let at=Af(n,e),zt=S(at),Gt=[];{let Bt=e?44:20;for(let Yt=0;Yt<=Bt;Yt++)Gt.push(1-Math.pow(1-Yt/Bt,1.25))}for(let Bt=0;Bt<Gt.length-1;Bt++){let Yt=Gt[Bt],$t=Gt[Bt+1],kt=(Yt+$t)/2;for(let Ct=0;Ct<zt.length-1;Ct++){let H=Hi(zt[Ct],Yt),Ht=Hi(zt[Ct+1],Yt),ie=Hi(zt[Ct+1],$t),me=Hi(zt[Ct],$t),re=(zt[Ct]+zt[Ct+1])/2,Se=re<=1?re:2-re;i.squad([me[0],me[1],z($t)],[ie[0],ie[1],z($t)],[Ht[0],Ht[1],z(Yt)],[H[0],H[1],z(Yt)],P(zt[Ct],$t),P(zt[Ct+1],$t),P(zt[Ct+1],Yt),P(zt[Ct],Yt),hi(E(Se),d(1-Se),fn(.02,.2,Yt)))}}let Xt=(Bt,Yt,$t,kt,Ct,H)=>Wt(Bt,(Ht,ie)=>[Ut(Ut(Yt[0][0],Yt[1][0],Ht),Ut(Yt[3][0],Yt[2][0],Ht),ie),Ut(Ut(Yt[0][1],Yt[1][1],Ht),Ut(Yt[3][1],Yt[2][1],Ht),ie)],$t,kt,Ct,H),Wt=(Bt,Yt,$t,kt,Ct=6,H=3)=>{let Ht=(ie,me)=>{let[re,Se]=Yt(ie,me),ye=Hi(re,Se),xe=P(re,Se);return[[ye[0]+xe[0]*$t,ye[1]+xe[1]*$t,z(Se)+xe[2]*$t],xe]};for(let ie=0;ie<Ct;ie++)for(let me=0;me<H;me++){let re=Ht(ie/Ct,me/H),Se=Ht((ie+1)/Ct,me/H),ye=Ht((ie+1)/Ct,(me+1)/H),xe=Ht(ie/Ct,(me+1)/H),$=[0,1,2].map(ue=>Se[0][ue]-re[0][ue]),D=[0,1,2].map(ue=>ye[0][ue]-re[0][ue]);($[1]*D[2]-$[2]*D[1])*re[1][0]+($[2]*D[0]-$[0]*D[2])*re[1][1]+($[0]*D[1]-$[1]*D[0])*re[1][2]>0?Bt.squad(re[0],Se[0],ye[0],xe[0],re[1],Se[1],ye[1],xe[1],kt):Bt.squad(xe[0],ye[0],Se[0],re[0],xe[1],ye[1],Se[1],re[1],kt)}};if(n.vb){let Bt=Ht=>Math.asin(Ke(1-(Ht-22)/146*jn/mo))*2/Math.PI,Yt=(Ht,ie)=>{let me=Bt(Ht),re=.16*me**4,Se=jn*wi.top(Math.sin(me*Math.PI/2));return Ke(((206-ie)/146*jn-re)/(Se-re))},$t=Ht=>.76+.24*Math.pow(1-Math.pow(Ht,2.1),.4),kt=(Ht,ie)=>[Yt(Ht,ie),Bt(Ht)],Ct=(Ht,ie,me,re,Se)=>(ye,xe)=>{let $=(xe-.5)*2,D=1-$t(Ut(re,Se,xe)+Ht);return[1+(ye*2-1)*D*Math.pow(Math.max(0,1-Math.pow(Math.abs($),9)),.3),Bt(Ut(ie+Ht*40,me-Ht*40,xe))]};Wt(r,Ct(0,232,94,.6,.8),.02,I,e?28:12,e?40:16),n.saf&&!n.slp&&Wt(s,Ct(0,88,58,.7,.62),.01,M("#77706a"),e?16:8,8);for(let Ht of[0,1]){let ie=me=>me.map(([re,Se])=>{let[ye,xe]=kt(re,Se);return[Ht?2-ye:ye,xe]});Xt(c,ie([[91,136],[114,131],[109,141],[91,143]]),.03,[1,1,1],6,3),Xt(h,ie([[87,145],[110,142.5],[109,144.5],[86,147.5]]),.03,[1,1,1],6,1),Xt(r,ie([[198,118],[228,92],[260,92],[260,125]]),.012,I,6,6),Xt(s,ie([[206,115],[230,95],[241,95],[222,116]]),.02,M("#4a6070"),4,4)}let H=(Ht,ie,[me,re,Se,ye],xe=6)=>{for(let $=0;$<xe;$++)for(let D=0;D<xe;D++){let Lt=(ce,he)=>{let[Ee,mt]=Ht(ce,he),de=Hi(Ee,mt),ae=P(Ee,mt);return[de[0]+ae[0]*ie,de[1]+ae[1]*ie,(mt?z(mt):Ht(ce,he)[2])+ae[2]*ie,...ae,Ut(me,re,ce),Ut(Se,ye,he)]},ue=Lt($/xe,D/xe),te=Lt(($+1)/xe,D/xe),ve=Lt(($+1)/xe,(D+1)/xe),Me=Lt($/xe,(D+1)/xe);u.push(ue,te,ve,ue,ve,Me)}};for(let Ht of[0,1]){let ie=(me,re,Se,ye)=>(xe,$)=>{let D=Ht?Ut(me,re,xe):Ut(re,me,xe),Lt=Ut(ye,Se,$),ue=D>=22+mo/jn*146,te=ue?(206-Lt)/146:Yt(D,Lt);return[Ht?2-te:te,ue?0:Bt(D),_+(D-22)/146*jn]};H(ie(...n.saf?[196,254,177.5,206]:[172,240,166,200]),.016,[0,.5,0,1]),n.saf&&H(ie(355,389,105,139),.018,[.5,.75,0,1])}H((Ht,ie)=>[1+(Ht*2-1)*(1-$t(.11)),Bt(Ut(38,54,ie))],.014,[.75,1,0,.5]),H((Ht,ie)=>[1+(Ht*2-1)*(1-$t(.35)),Bt(Ut(166,184,ie))],.034,[.75,1,.75,1])}else{let Bt=Yt=>($t,kt)=>{let Ct=(kt-.5)*2,H=Ut(wi?wi.w[0]:.27,wi?wi.w[1]:.78,kt)+Ct*Yt*.5,Ht=Math.pow(Math.max(0,1-Math.pow(Math.abs(Ct),3.2)),.5)*(.245-.07*Math.abs(Ct))+Yt;return[1+($t*2-1)*Ht,H]};Wt(s,Bt(.012),.012,b,e?28:12,e?48:20),Wt(r,Bt(0),.022,I,e?28:12,e?48:20);for(let Yt of[0,1]){let $t=Ht=>Yt?2-Ht:Ht,kt=Ht=>Ht.map(ie=>[$t(ie[0]),ie[1]]),Ct=Ht=>kt(wi?Ht.map(ie=>[ie[0],1-(1-ie[1])*wi.ls]):Ht),H=Ht=>wi?Ut(wi.w[0],wi.w[1],(Ht-.27)/.51):Ht;Xt(r,Ct([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,I,8,3),Xt(c,Ct([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Xt(c,Ct([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Xt(h,Ct([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Xt(r,kt([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,I,4,3),Xt(s,kt([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,b,14,1),Xt(s,kt([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,b,1,8);for(let[Ht,ie]of[[[.955,.735],[.86,.56]]])Xt(s,kt([[Ht[0],H(Ht[1])],[ie[0],H(ie[1])],[ie[0]+.012,H(ie[1])+.008],[Ht[0]+.012,H(Ht[1])+.008]]),.035,M("#2b3138"),6,1)}wi||Xt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,b,6,1)}{let Bt=z(1)-.005,Yt=.78,$t=1.18;for(let[kt,Ct,H,Ht]of[[-.36,.36,Yt,Yt+.02],[-.36,.36,$t,$t+.02],[-.38,-.36,Yt,$t+.02],[.36,.38,Yt,$t+.02]])s.box(gt,kt,Ct,H,Ht,Bt-.02,Bt+.1,b)}{let Bt=[];for(let kt=0;kt<=10;kt++){let Ct=.42+kt*.058,H=Hi(0,Ct);Bt.push([H[0]*.97,z(Ct)])}let Yt=[...Bt,...Bt.map(kt=>[-kt[0],kt[1]]).reverse()],$t=M(n.vb?"#3b4148":"#2a3038");Yt.splice(11,0,[.4,z(1)-.17],[-.4,z(1)-.17]);for(let kt=0;kt<Yt.length-1;kt++){let Ct=Yt[kt],H=Yt[kt+1];s.quad([H[0],.14,H[1]+.12],[Ct[0],.14,Ct[1]+.12],[Ct[0],.6,Ct[1]],[H[0],.6,H[1]],$t),n.vb||s.quad([H[0],.2,H[1]+.09],[Ct[0],.2,Ct[1]+.09],[Ct[0],.25,Ct[1]+.06],[H[0],.25,H[1]+.06],M("#c9962e"))}}n.vb||f.push([g+4.75,g+10.4])}let yt=n.win!=="box",wt=1-n.wy,ct=1-n.wy-n.wh,Rt=[t?g+1.5:_+1.8,m-1.8],Mt=n.vb&&t?_+(n.slp?418:378)/146*jn+.2:Rt[0]+1.1,Pt=Rt[1]-1.1,Ot=[1,.83,.55],ut=[.98,.9,.72];for(let at of[1,-1]){let zt=at>0?a:l;(n.wy2!=null?[[ct,wt],[1-n.wy2-n.wh,1-n.wy2]]:[[ct,wt]]).forEach(([$t,kt],Ct)=>{let H=q($t),Ht=q(kt);(yt||n.slp)&&(G(s,at,L(Mt-.2,Pt+.2,H-.1,Ht+.1,.16),.008,b),G(r,at,L(Mt-.17,Pt+.17,H-.07,Ht+.07,.14),.014,I));let ie=Math.max(4,Math.round((Pt-Mt)/(n.slp?1.63:1.75))),me=(Pt-Mt)/ie,re=n.slp?.28:.09;for(let Se=0;Se<ie;Se++){let ye=Mt+Se*me+re,xe=Mt+(Se+1)*me-re;if(yt?Se&&V(s,at,ye-.12,ye-.06,$t-.01,kt+.01,.02,M("#262d35")):(G(s,at,L(ye-.07,xe+.07,H-.07,Ht+.07,.14),.01,b),G(r,at,L(ye,xe,H,Ht,.1),.016,I)),!Ct&&Se===(at>0?0:ie-1)&&yt){p.push([at,ye+.04,xe-.04,H+.3*(Ht-H),H+.78*(Ht-H)]);continue}let $=Se%5===3?ut:Ot,D=Ut(H,Ht,.4),Lt=.022;if(G(o,at,L(ye+.05,xe-.05,D,Ht-.05,.07,2),Lt,$),e&&!Ct)for(let te of[1,3]){let ve=Oe(Se*7+te,at*3+(t?9:2));if(ve>.68)continue;let Me=Ut(ye+.05,xe-.05,(te+.5)/5),ce=D+.02,he=M(ri[(ve*97|0)%ri.length]);G(s,at,L(Me-.15,Me+.15,ce-.05,ce+.13,.05,2),.026,nt(he,.5)),G(s,at,L(Me-.085,Me+.085,ce+.12,ce+.32,.08,3),.026,nt(M(Ui[(ve*61|0)%Ui.length]),.6))}let ue=e?5:1;for(let te=0;te<ue;te++){let ve=Ut(ye+.05,xe-.05,te/ue),Me=Ut(ye+.05,xe-.05,(te+1)/ue);G(o,at,[[ve,H+.05],[ve,D+.07*(te%2?1:0)],[Me,D+.07*(te%2?1:0)],[Me,H+.05]].reverse(),Lt,nt($,te%2?.26:.9))}}});let Gt=Q+.012,Xt=jn>4?.62:.74;for(let $t of Rt){V(s,at,$t-.72,$t+.72,Gt-.012,Xt+.018,.006,b),V(s,at,$t-.64,$t+.64,Gt,Xt,.012,F),V(o,at,$t-.6,$t+.6,Gt,Xt,.016,[.9,.74,.5]);for(let Ht of[-.36,.36])V(s,at,$t+Ht-.02,$t+Ht+.02,Gt,Xt,.02,M("#e0b13a"));let kt=[Gt,...C.filter(Ht=>Ht>Gt+.003&&Ht<Xt-.003),Xt];for(let Ht=0;Ht<kt.length-1;Ht++)V(zt,at,$t-.62,$t+.62,kt[Ht],kt[Ht+1],.034,n.vb?M(n.door):nt(d(1-(kt[Ht]+kt[Ht+1])/2),.95));let Ct=Xt-.29,H=Xt-.05;G(zt,at,L($t-.31,$t+.31,q(Ct),q(H),.13),.04,F),G(zt,at,L($t-.27,$t+.27,q(Ct+.01),q(H-.01),.1),.046,M("#1d2a38")),G(zt,at,L($t+.4,$t+.47,q(.36),q(.5),.03,1),.05,M("#aeb6bf")),G(s,at,L($t-.12,$t+.12,q(Xt+.025),q(Xt+.042),.02,1),.03,M("#d98a2b")),V(s,at,$t-.6,$t+.6,Gt-.03,Gt-.012,.07,M("#c7ccd2"))}V(s,at,t?g:_+O,m-O,.806,.811,.008,b);let Wt=U[0][1]+.35,Bt=U[1][0]-.35,Yt=5;for(let $t=0;$t<=Yt;$t++){let kt=Ut(Wt,Bt,$t/Yt);V(s,at,kt-.012,kt+.012,.02,Q+.03,.006,b)}if(V(s,at,Wt,Bt,Q+.028,Q+.033,.006,b),e)for(let $t of[0,2,3]){let kt=Ut(Wt,Bt,$t/Yt)+.3,Ct=Ut(Wt,Bt,($t+1)/Yt)-.3;V(s,at,kt,Ct,.045,Q-.012,.008,M("#2a3139"));for(let H=0;H<5;H++)V(s,at,kt+.06,Ct-.06,.052+H*.018,.058+H*.018,.016,M("#79828d"))}for(let[$t,kt]of U)for(let[Ct,H]of[[$t,1],[kt,-1]]){let Ht=nt(E(Q-.02),.97),ie=.2,me=Y;G(i,at,H>0?[[Ct,me],[Ct,me-ie],[Ct+ie*.3,me-ie*.3],[Ct+ie,me]]:[[Ct,me],[Ct-ie,me],[Ct-ie*.3,me-ie*.3],[Ct,me-ie]],0,Ht)}}let Ft=n.vb?s:i,Z=M("#a7aeb8"),ft=Ci+jn,Dt=M("#2c333c");for(let at of t?[1,7.5]:[-7.5,0,7.5]){let zt=at-1.6,Gt=at+1.6,Xt=ft-.3,Wt=ft+.14,Bt=(H,Ht,ie)=>[H,Ht,ie],Yt=1.12,$t=.94,kt=.18,Ct=nt(Z,1.1);if(Ft.quad(Bt(-$t,Wt,Gt-kt),Bt($t,Wt,Gt-kt),Bt($t,Wt,zt+kt),Bt(-$t,Wt,zt+kt),Ct),Ft.quad(Bt(Yt,Xt,Gt),Bt(Yt,Xt,zt),Bt($t,Wt,zt+kt),Bt($t,Wt,Gt-kt),Z),Ft.quad(Bt(-Yt,Xt,zt),Bt(-Yt,Xt,Gt),Bt(-$t,Wt,Gt-kt),Bt(-$t,Wt,zt+kt),Z),Ft.quad(Bt(-Yt,Xt,Gt),Bt(Yt,Xt,Gt),Bt($t,Wt,Gt-kt),Bt(-$t,Wt,Gt-kt),Z),Ft.quad(Bt(Yt,Xt,zt),Bt(-Yt,Xt,zt),Bt(-$t,Wt,zt+kt),Bt($t,Wt,zt+kt),Z),e)for(let H of[-.72,.72]){Hn(s,0,at+H,Wt-.02,Wt+.035,.5,18,nt(Z,.8),nt(Z,.8)),Hn(s,0,at+H,Wt,Wt+.04,.43,18,Dt);for(let Ht=0;Ht<3;Ht++){let ie=Ht*1.047,me=Math.sin(ie)*.43,re=Math.cos(ie)*.43,Se=.022;s.up([-re-me*Se,Wt+.05,at+H-me+re*Se],[-re+me*Se,Wt+.05,at+H-me-re*Se],[re+me*Se,Wt+.05,at+H+me-re*Se],[re-me*Se,Wt+.05,at+H+me+re*Se],M("#8d96a1"))}Hn(s,0,at+H,Wt,Wt+.06,.1,10,Z)}}for(let at of[-1.22,1.22])s.box(gt,at-.05,at+.05,q(Kc(.94)>1.2?.955:.93)-.02,q(.965),t?g+.6:_+.6,m-.6,nt(Z,.82));if(t){s.box(gt,-.05,.05,ft-.05,ft+.3,g+.5,g+.75,Dt);for(let at of[-.16,.16])qn(s,at-.05,at+.05,ft+.03,g-.1,.06,8,M("#c7ccd2"))}{let at=U[0][1]+.4,zt=U[1][0]-.4,Gt=(at+zt)/2;for(let[Xt,Wt,Bt,Yt]of[[at,Gt-1.4,1.22,.2],[Gt-1.1,Gt+.9,1.1,.28],[Gt+1.2,zt,1.22,.18]])s.box(gt,-Bt,Bt,Yt,Ci+.04,Xt,Wt,Dt);if(e)for(let Xt of[1,-1])qn(s,Xt>0?.5:-1.16,Xt>0?1.16:-.5,.3,Gt+1.05,.12,10,M("#6c7682"))}for(let at of t?[m-1.1]:[_+1.1,m-1.1])s.box(gt,-.35,.35,.62,.95,at-.6,at+.6,Dt);return{body:i,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:p,name:f,bg:k,dz:Rt,stk:u}}function Gy(n){let t=new He,e=M("#2b3138"),i=M("#454e59"),s=n?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-Go/2-.04,a=Go/2+.04,l=(h,p)=>[Kc(h)*p,1+(h*jn+Ci-1)*p],c=h=>{let p=r.map(f=>l(f,h));return[...p,...p.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let p=Ut(o,a,h/s),f=Ut(o,a,(h+1)/s),u=c(h%2?.93:.87),d=c(h%2?.87:.93);for(let _=0;_<u.length-1;_++)t.quad([u[_][0],u[_][1],p],[u[_+1][0],u[_+1][1],p],[d[_+1][0],d[_+1][1],f],[d[_][0],d[_][1],f],h%2?e:i)}t.box(gt,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(gt,-.3,.3,.56,.92,-.1,.1,M("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let p=0;p<4;p++){let f=g=>.95-.28*Math.sin(g*Math.PI),u=p/4,d=(p+1)/4,_=Ut(o,a,u),m=Ut(o,a,d);pr(t,h-.03,h+.03,[[_,f(u)],[m,f(d)],[m,f(d)-.06],[_,f(u)-.06]],M("#1b2026"))}return t}function Ad(n,t,e){let i=[],s=[],r=[];for(let[a,l,c,h,p]of n){let f=m=>a*(e||Kc((m-Ci)/jn)+t),[u,d]=a>0?[c,l]:[l,c],_=[[f(h),h,u,0,0],[f(h),h,d,1,0],[f(p),p,d,1,1],[f(p),p,u,0,1]];for(let m of[0,1,2,0,2,3])i.push(_[m][0],_[m][1],_[m][2]),s.push(_[m][3],_[m][4]),r.push(a,0,0)}let o=new Zn;return o.setAttribute("position",new dn(i,3)),o.setAttribute("normal",new dn(r,3)),o.setAttribute("uv",new dn(s,2)),o}function Td(n="#39424e",t=5.53){let e=new He,i=M(n),s=Ci+jn,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,p,f)=>{let u=[a-f,l,c],d=[a+f,l,c],_=[a+f,h,p],m=[a-f,h,p];e.quad(u,d,_,m,i,[0,1,0]),e.quad(d,u,m,_,i,[0,1,0])};e.box(gt,-.75,.75,s-.05,s+.2,-.9,.9,i);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(gt,-.9,.9,t-.07,t,.02,.12,i),e.box(gt,-.9,.9,t-.07,t,.3,.4,i),e}var Zi=23,as=.64,Ed=.45,$s=20.6,Df=1.62,os=1.05,po=2.95,Ls=Zi/5.4,uo=.52*Ls,Fr=.46,go=1.25;function Qe(n,t,e,i,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],p=s||[e,e,e,e];h>=0?n.squad(...t,...p,i):n.squad(t[3],t[2],t[1],t[0],p[3],p[2],p[1],p[0],i)}var Kn=(n,t,e,i,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<i.length-1;o++){let a=i[0],l=i[o],c=i[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?n.tri(r(a),r(l),r(c),s,[t,0,0]):n.tri(r(a),r(c),r(l),s,[t,0,0])}},je=(n,t,e,i,s,r,o,a)=>Kn(n,t,e,[[i,r],[s,r],[s,o],[i,o]],a),Ii=(n,t,e,i,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,i-s,0],[n+s,i-s,1],[n+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let p=(c+h/r)*Math.PI/2;o.push([a+Math.cos(p)*s,l+Math.sin(p)*s])}return o},E1=(n,t,e,i)=>{let s=(t-n-e*i)/(e+1);return Array.from({length:e},(r,o)=>n+s+o*(i+s))};function Rd(n){let t=n.p.length;for(let e=0;e<t;e+=3)n.p.push(-n.p[e],n.p[e+1],-n.p[e+2]),n.n.push(-n.n[e],n.n[e+1],-n.n[e+2]),n.c.push(n.c[e],n.c[e+1],n.c[e+2]);return n}function Oa(n,t,e,i,s=1){let r=M("#6A6561"),o=M("#1C1D21"),a=i?12:7,l=(h,p)=>e>0?[t+h*s,t+p*s]:[t-p*s,t-h*s],c=(h,p,f,u,d,_)=>{let[m,g]=l(f,u);for(let C=0;C<a;C++){let O=C/a*6.2832,N=(C+1)/a*6.2832,F=[Math.cos(O),Math.sin(O)],I=[Math.cos(N),Math.sin(N)];Qe(n,[[h+F[0]*d,p+F[1]*d,m],[h+F[0]*d,p+F[1]*d,g],[h+I[0]*d,p+I[1]*d,g],[h+I[0]*d,p+I[1]*d,m]],[F[0],F[1],0],_);let b=e>0?g:m;n.tri(...e>0?[[h,p,b],[h+F[0]*d,p+F[1]*d,b],[h+I[0]*d,p+I[1]*d,b]]:[[h,p,b],[h+I[0]*d,p+I[1]*d,b],[h+F[0]*d,p+F[1]*d,b]],_)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,M("#A8ACB2")),c(h,1.08,.49,.55,.23,o);n.box(gt,-.16,.16,.94,1.16,...l(0,.42),o),n.box(gt,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])n.box(gt,h-.035,h+.035,.55,1,...l(.08,.16),o)}function Vy(n,t,e,i){let s=new He,r=new He,o=new He,a=new He,l=new He,c=new He,h=[],p=n.k==="dd",f=n.k||"g",u=p?.95:os,d=p?3.35:po,_=Z=>u+(1-Z)*d,m=-Zi/2,g=Zi/2,C=Df,O=(Z,ft=0)=>Oe(Z*7+i*31,ft+3),N=Z=>M(Z),F=N("#B9BCC1"),I=N("#15181d"),b=N("#2c3037"),E=N("#6a7078"),Q=N("#0d131a"),Y=N("#aab1b9"),k=N(n.rail||"#D8DCE2"),U=n.g?Uf(n):null,z=N(n.door||n.g[Math.min(1,n.g.length-1)][1]),S=Z=>Z<.15?U?hi(U(.02),F,.7):F:U?U(Z):N(f==="icf"?Z<.33?n.body:Z<.64?n.band:n.body2:f==="lhb"?Z<.71?n.body:n.low:f==="vis"&&Z>.78&&Z<.85?n.teal:n.body),P=n.four?[uo,uo+(Zi-2*uo)/3,Zi-uo-(Zi-2*uo)/3,Zi-uo].map(Z=>m+Z):[m+uo,g-uo],X=go-.06,B=_(p?.24:.2);{let Z=new Set([.15,1,(u+d-X)/d,(u+d-B)/d]);if(n.g){for(let[Gt]of n.g)Z.add(Gt);for(let[Gt,Xt]of n.bands||[])Z.add(Gt),Z.add(Gt+Xt)}else for(let Gt of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])Z.add(Gt);let ft=[...Z].filter(Gt=>Gt>=.15&&Gt<=1).sort((Gt,Xt)=>Gt-Xt),Dt=[m,...P.flatMap(Gt=>[Gt-Fr,Gt+Fr]),g];for(let Gt of[1,-1])for(let Xt=0;Xt<ft.length-1;Xt++){let Wt=_(ft[Xt+1]),Bt=_(ft[Xt]),Yt=(ft[Xt]+ft[Xt+1])/2,$t=S(Yt);if(!(ft[Xt+1]-ft[Xt]<.001))for(let kt=0;kt<Dt.length-1;kt++)kt%2&&(Wt+Bt)/2>X&&(Wt+Bt)/2<B||je(s,Gt,C,Dt[kt],Dt[kt+1],Wt,Bt,$t)}let at=t?9:5,zt=[];for(let Gt=0;Gt<=at*2;Gt++){let Xt=Gt/(at*2)*Math.PI,Wt=Math.sin(Xt),Bt=Math.cos(Xt);zt.push([[Math.sign(Bt)*Math.pow(Math.abs(Bt),.72)*C,_(.15)+Math.pow(Wt,.86)*d*.15],[Bt*.9,Wt+.12]])}for(let Gt=0;Gt<zt.length-1;Gt++){let[Xt,Wt]=zt[Gt],[Bt,Yt]=zt[Gt+1],$t=S(.15-Math.sin((Gt+.5)/(at*2)*Math.PI)*.15);Qe(s,[[Xt[0],Xt[1],m],[Xt[0],Xt[1],g],[Bt[0],Bt[1],g],[Bt[0],Bt[1],m]],[(Wt[0]+Yt[0])/2,(Wt[1]+Yt[1])/2,0],$t,[[...Wt,0],[...Wt,0],[...Yt,0],[...Yt,0]]);for(let[kt,Ct]of[[m,-1],[g,1]])Qe(s,[[Xt[0],Xt[1],kt],[Bt[0],Bt[1],kt],[Bt[0],u,kt],[Xt[0],u,kt]],[0,0,Ct],nt(S(.9),.85))}for(let Gt of[m+.02,g-.02])for(let Xt of[-C,C])r.box(gt,Xt-.03,Xt+.03,u,_(.15),Gt-.05,Gt+.05,nt(S(.3),.8));for(let Gt of[1,-1])r.box(gt,...Gt>0?[C-.02,C+.035]:[-C-.035,-C+.02],_(.15)-.03,_(.15)+.02,m,g,nt(F,.75)),je(r,Gt,C+.006,m,g,u,u+.05,b);Qe(s,[[-C,u,m],[C,u,m],[C,u,g],[-C,u,g]],[0,-1,0],I)}let G=(Z,ft,Dt=.004)=>{for(let at of[1,-1])for(let zt of[1,-1])Kn(r,at,C+Dt,Z.map(([Gt,Xt])=>[zt*(Zi/2-Gt*Ls),_(Xt)]),N(ft))};if(f==="lhb"&&(G([[0,.15],[.37,.71],[.37,1],[0,1]],n.low),n.flash))for(let Z of[0,.1])for(let ft of[1,-1])Kn(r,ft,C+.005,[[.82+Z,.88],[.87+Z,.88],[1.02+Z,.7],[.97+Z,.7]].map(([Dt,at])=>[g-Dt*Ls,_(at)]),N(n.body));if(f==="vis"&&(G([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],n.teal),G([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],n.teal),G([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],n.body,.006)),p)for(let Z of[1,-1])Kn(r,Z,C+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([ft,Dt])=>[g-ft*Ls,_(Dt)]),N(n.mid));if(p){let Z=1.66*Ls;r.box(gt,-C,C,.42,u,m+Z,g-Z,N(n.mid))}let L=0,V=[.98,.92,.76],q=[1,.82,.52],yt=(Z,ft,Dt,at,zt)=>{let Gt=L++,Xt=_(at),Wt=_(Dt),Bt=Z+ft;for(let Yt of[1,-1]){let $t=Gt*2+(Yt>0?1:0);if(Kn(r,Yt,C+.008,Ii(Z-.06,Bt+.06,Xt-.06,Wt+.06,zt?.03:.12),zt?Y:E),zt&&O($t,9)<.1){for(let Ct=0;Ct<6;Ct++)je(r,Yt,C+.014,Z,Bt,Ut(Xt,Wt,Ct/6)+.012,Ut(Xt,Wt,(Ct+1)/6),N(Ct%2?"#86a9b5":"#A4CFDD"));continue}Kn(o,Yt,C+.014,Ii(Z,Bt,Xt,Wt,zt?.02:.09),Q);let kt=zt?q:V;if(O($t,5)<.9&&Kn(a,Yt,C+.018,Ii(Z+.03,Bt-.03,Xt+.03,Wt-.03,.04),nt(kt,.8)),t){let Ct=ft>1.2?2:1;for(let H=0;H<Ct;H++)if(O($t,H)<.72){let Ht=Ut(Z,Bt,(H+.5)/Ct)+(O($t,H+20)-.5)*.2,ie=Xt+.02,me=nt(M(ri[O($t,H+40)*ri.length|0]),.55);Kn(r,Yt,C+.021,Ii(Ht-.19,Ht+.19,ie,ie+.24,.07),me),Kn(r,Yt,C+.021,Ii(Ht-.095,Ht+.095,ie+.23,ie+.45,.09,3),nt(M(Ui[O($t,H+60)*Ui.length|0]),.65))}}if(zt)for(let Ct=1;Ct<(t?6:3);Ct++){let H=Ut(Xt,Wt,Ct/(t?6:3));je(r,Yt,C+.028,Z,Bt,H-.011,H+.011,N("#c3cad1"))}else je(o,Yt,C+.02,Z+.05,Z+.05,Xt,Wt,Q)}},wt=(Z,ft,Dt,at,zt,Gt,Xt)=>E1(Z,ft,Dt,at).forEach(Wt=>yt(Wt,at,zt,Gt,Xt)),ct=Fr+.28,Rt=P[0]+ct,Mt=P[P.length-1]-ct,Pt=Z=>g-Z*Ls,Ot=Z=>{for(let Dt of[1,-1]){let at=_(.95),zt=_(.2);je(r,Dt,C+.006,Z-1.12-.08,Z+1.12+.08,at-.04,zt+.08,nt(z,.5)),je(r,Dt,C+.012,Z-1.12,Z+1.12,at,zt,hi(z,[1,1,1],.12));for(let Gt=1;Gt<(t?11:5);Gt++){let Xt=Ut(at,zt,Gt/(t?11:5));je(r,Dt,C+.018,Z-1.12,Z+1.12,Xt-.014,Xt+.014,nt(z,.6))}je(r,Dt,C+.02,Z-.02,Z+.02,at,zt,I);for(let Gt of[-.2,.2])r.box(gt,...Dt>0?[C+.01,C+.06]:[-C-.06,-C-.01],1.95,2.3,Z+Gt-.025,Z+Gt+.025,N("#E4E6EA"));r.box(gt,...Dt>0?[C,C+.05]:[-C-.05,-C],zt+.07,zt+.12,Z-1.12-1,Z+1.12+1,E)}};if(n.van){let Z=f==="icf"||f==="g",ft=Z?1:1.45;n.van===1?(Ot(Pt(1.95)),wt(Rt,Pt(2.42),Z?6:4,ft,.34,.6,Z&&f==="icf"),yt(Pt(1.42),.8,.34,.6,0)):(Ot(Pt(1.5)),Ot(Pt(3.9)),wt(Pt(3.35),Pt(2.05),2,ft,.34,.6,Z))}else if(f==="icf")n.tin?wt(Rt,Mt,9,1.28,.36,.61,0):P.slice(1).forEach((Z,ft)=>wt(P[ft]+ct,Z-ct,n.four?3:11,n.four?1.15:1.02,.36,.61,1));else if(f==="lhb")wt(Rt,Mt,n.n,n.w*Ls,.31,.59,0);else if(f==="vis"){wt(Rt+.6,Mt-.6,6,2.25,.2,.68,0);let Z=Rt+.6,ft=Mt-.6,Dt=6;for(let at=0;at<Dt;at++){let zt=Ut(Z,ft,at/Dt)+.12,Gt=Ut(Z,ft,(at+1)/Dt)-.12;for(let Xt of[1,-1]){let Wt=(Yt,$t,kt)=>[Xt*Yt,$t,kt],Bt=_(0);Qe(o,[Wt(1.42,Bt-.16,zt),Wt(1.42,Bt-.16,Gt),Wt(.18,Bt+.035,Gt),Wt(.18,Bt+.035,zt)],[Xt*.3,1,0],N("#2a5a68")),Qe(a,[Wt(1.4,Bt-.13,zt+.05),Wt(1.4,Bt-.13,Gt-.05),Wt(.2,Bt+.055,Gt-.05),Wt(.2,Bt+.055,zt+.05)],[Xt*.3,1,0],[.6,.5,.34])}}}else p?(wt(Rt+.4,Mt-.4,7,1.35,.2,.42,0),wt(m+1.75*Ls,g-1.75*Ls,6,1.3,.7,.93,0)):wt(Rt,Mt,9,1.3,n.wy||.28,(n.wy||.28)+(n.wh||.26),0);let ut=N("#b9b3a4"),Ft=(Z,ft,Dt,at,zt)=>{let Gt=M(ri[O(at,71)*ri.length|0]),Xt=M(Ui[O(at,72)*Ui.length|0]),Wt=go;Z.box(gt,ft-.11,ft+.11,Wt,Wt+.8,Dt-.15,Dt+.15,N("#2b3240")),Z.box(gt,ft-.13,ft+.13,Wt+.78,Wt+1.38,Dt-.2,Dt+.2,Gt),Z.box(gt,ft-.1,ft+.1,Wt+1.42,Wt+1.66,Dt-.095,Dt+.095,Xt),Z.box(gt,ft-.11,ft+.11,Wt+1.6,Wt+1.72,Dt-.105,Dt+.105,I),Z.box(gt,...zt>0?[ft,ft+.42]:[ft-.42,ft],Wt+1.1,Wt+1.2,Dt+.17,Dt+.26,Xt)};if(P.forEach((Z,ft)=>{for(let Dt of[1,-1]){let at=Z-Fr,zt=Z+Fr,Gt=Dt*.55,Xt=Dt*C,Wt=[Dt,0,0];Qe(r,[[Gt,X,at],[Gt,X,zt],[Gt,B,zt],[Gt,B,at]],Wt,ut),Qe(a,[[Gt+Dt*.02,X,at],[Gt+Dt*.02,X,zt],[Gt+Dt*.02,B,zt],[Gt+Dt*.02,B,at]],Wt,[.62,.5,.32]),Qe(r,[[Gt,X,at],[Xt,X,at],[Xt,B,at],[Gt,B,at]],[0,0,1],nt(ut,.8)),Qe(r,[[Gt,X,zt],[Xt,X,zt],[Xt,B,zt],[Gt,B,zt]],[0,0,-1],nt(ut,.8)),Qe(r,[[Gt,X,at],[Xt,X,at],[Xt,X,zt],[Gt,X,zt]],[0,1,0],N("#6b655b")),Qe(r,[[Gt,B,at],[Xt,B,at],[Xt,B,zt],[Gt,B,zt]],[0,-1,0],nt(ut,.6));for(let Bt of[-1,1])Hn(r,Dt*(C+.055),Z+Bt*(Fr+.09),1.35,2.75,.02,t?6:4,k);for(let[Bt,Yt]of[[.98,0],[.68,-.06]])r.box(gt,...Dt>0?[C-.28+Yt,C+.02+Yt]:[-C-.02-Yt,-C+.28-Yt],Bt-.03,Bt,Z-.42,Z+.42,N("#9aa0a8"));for(let Bt of[-.42,.42])r.box(gt,...Dt>0?[C-.1,C-.06]:[-C+.06,-C+.1],.66,u,Z+Bt-.02,Z+Bt+.02,b);n.four&&O(ft*3+(Dt>0?1:0),77)<.5&&Ft(r,Dt*(C-.32),Z+.2,ft*3+(Dt>0?1:0),Dt)}}),!n.four){let Z=(ft,Dt,at,zt)=>{ft.box({x:Dt,y:0,z:at,rx:1,rz:0},-.025,.025,X,B,0,Fr*2,z);for(let Gt of[1,-1])je(ft,Gt,zt*0+Gt*Dt+.03,at+.22,at+.7,2.3,2.95,E),je(ft,Gt,Gt*Dt+.034,at+.26,at+.66,2.34,2.91,Q),je(ft,Gt,Gt*Dt+.034,at+.78,at+.85,1.95,2.2,N("#d8dce2"))};Z(l,0,0,1);for(let ft of P)Z(r,C-.06,ft-Fr,1)}{let Z=_(0);if(n.ac||f==="lhb"||f==="g")for(let ft of[-Zi*.3,Zi*.3]){let Dt=ft<0?1:-1;if(r.box(gt,-1,1,Z-.1,Z+.2,ft-1.7,ft+1.7,N("#a5aab1")),r.box(gt,-.8,.8,Z+.2,Z+.25,ft-1.5,ft+1.5,N("#8b9098")),t)for(let at of[-.8,.8])Hn(r,0,ft+at,Z+.25,Z+.28,.48,14,b)}else if(f==="icf")for(let ft=0;ft<6;ft++)for(let Dt of[-.62,.62]){let at=Ut(m+2.4,g-2.4,ft/5);r.box(gt,Dt-.16,Dt+.16,Z-.14,Z+.06,at-.22,at+.22,N("#8f949b"))}if(t&&f!=="vis")for(let ft=1;ft<9;ft++){let Dt=Ut(m,g,ft/9);r.box(gt,-.9,.9,Z-.06,Z+.012,Dt-.02,Dt+.02,nt(F,.8))}}if(!p){let Z=N("#4b4f57");if(r.box(gt,-1.2,1.2,.46,u,-4.2,-2.5,N("#5A5E66")),r.box(gt,-1.25,1.25,.38,u,-1.9,.5,Z),t)for(let ft=0;ft<5;ft++)for(let Dt of[1,-1])je(r,Dt,1.255,-1.75+ft*.46,-1.45+ft*.46,.46,.95,N("#343840"));r.box(gt,-1.2,1.2,.5,u,1.3,2.7,N("#61656D")),qn(r,-1.1,1.1,.72,3.7,.26,10,N("#6B7078"))}for(let Z of[-.95,.95])r.box(gt,Z-.06,Z+.06,.9,u,m+.1,g-.1,b);Oa(r,m,-1,t,.58),Oa(r,g,1,t,.58);for(let[Z,ft]of[[m,-1],[g,1]]){let Dt=ft>0?[Z,Z+.06]:[Z-.06,Z];r.box(gt,-.62,.62,go-.1,3.3,...Dt,I)}if(e){r.box(gt,-.45,.45,go,3.2,g+.05,g+.1,nt(S(.9),.8));for(let Z of[-1.2,1.2])r.box(gt,Z-.14,Z+.14,1.6,1.92,g,g+.09,I),c.box(gt,Z-.09,Z+.09,1.67,1.85,g+.09,g+.11,[1,1,1]);r.box(gt,-1.42,-.82,2.35,2.85,g+.01,g+.05,N("#F2C230"));for(let[Z,ft,Dt,at]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(gt,Z,ft,Dt,at,g+.05,g+.06,I);{let Z=(ft,Dt)=>[ft,Dt,g+.06];Qe(r,[Z(-1.1,2.78),Z(-1.04,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],I),Qe(r,[Z(-.92,2.78),Z(-.86,2.78),Z(-.96,2.42),Z(-1,2.42)],[0,0,1],I)}}return!n.van&&!p&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:P,bg:[m+1.12*Ls,g-1.12*Ls],ny:[_(.268),_(.172)],dcol:z}}var R1=16.2,Hy=1.28,Tf=5.2,ln=1.2,Nf=1.02;function Cd(n,t,e,i,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],p=c[1]-l[1],f=Math.hypot(h,p)||1;return[h/f,-p/f]});for(let o=0;o<i.length-1;o++){let a=Math.sin(i[o]),l=Math.cos(i[o]),c=Math.sin(i[o+1]),h=Math.cos(i[o+1]),p=(i[o]+i[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,d]=[e[f],e[f+1]],[_,m]=[r[f],r[f+1]],g=[(_[0]+m[0])/2,(_[1]+m[1])/2];Qe(n,[[l*u[1],t+a*u[1],u[0]],[l*d[1],t+a*d[1],d[0]],[h*d[1],t+c*d[1],d[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(p)*g[0],Math.sin(p)*g[0],g[1]],s(Math.sin(p),(u[0]+d[0])/2),[[l*_[0],a*_[0],_[1]],[l*m[0],a*m[0],m[1]],[h*m[0],c*m[0],m[1]],[h*_[0],c*_[0],_[1]]])}}}function La(n,t,e,i,s,r,o,a,l=a,c=.8){let h=[];for(let p=0;p<=o;p++){let f=p/o*Math.PI,u=Math.sin(f),d=Math.cos(f);h.push([Math.sign(d)*Math.pow(Math.abs(d),c)*t,e+Math.pow(u,.9)*i,d*.7,u+.15])}for(let p=0;p<o;p++){let f=h[p],u=h[p+1],d=[f[2],f[3],0],_=[u[2],u[3],0];Qe(n,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(d[0]+_[0])/2,(d[1]+_[1])/2,0],a,[d,d,_,_]);for(let[m,g]of[[s,-1],[r,1]])Qe(n,[[f[0],f[1],m],[u[0],u[1],m],[u[0],e-.01,m],[f[0],e-.01,m]],[0,0,g],l)}}var Ef=(n,t,e,i,s,r,o,a,l,c)=>{let h=Math.hypot(r-i,o-s)||1,p=-(o-s)/h*a,f=(r-i)/h*a;pr(n,...t>0?[e,e+l]:[-e-l,-e],[[i+p,s+f],[r+p,o+f],[r-p,o-f],[i-p,s-f]],c)};function Wy(n){let t=new He,e=M("#54463f"),i=M("#8a7a70"),s=M("#1d1b1a"),r=M("#8d6a3c"),o=n?12:6;for(let a of[1,-1]){let l=(h,p)=>a>0?[h,p]:[-p,-h],c=(h,p,f,u)=>pr(t,...l(h,p),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let p=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,p([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,p([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,p([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),qn(t,...l(1,1.24),mr,h*Nf,.15,o,e,i),qn(t,...l(1.24,1.27),mr,h*Nf,.09,o,i,s)}for(let h of[-.26,0,.26])for(let p=0;p<(n?4:2);p++)Hn(t,a*1.12,h,.35+p*.08,.39+p*.08,.11,o,p%2?i:r)}t.box(gt,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(gt,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(gt,-.2,.2,.8,.95,-.2,.2,s),t}function Xy(n,t,e){let i=new He,s=new He,r=new He,o=new He,a=new He,l=[],c=S=>M(S),h=n.t,p=R1/2,f=.85,u=-p+f,d=p-f,_=1.52,m=d-u,g=h==="ds",C=c("#E9B622"),O=c("#33353B"),N=c(g?"#8E3A30":"#33353B"),F=c("#15181d"),I=t?14:8,b=[1,-1],E=S=>b.forEach(S),Q=(S,P,X,B=[-1.36,-.5,.5,1.36])=>{for(let G of B)s.box(gt,G-.025,G+.025,ln,X,S-.025,S+.025,C);for(let G of[Ut(ln,X,.5),X])s.box(gt,B[0],B[B.length-1],G-.025,G+.025,S-.025,S+.025,C);E(G=>{for(let L of[Ut(ln,X,.5),X])s.box(gt,G*1.36-.025,G*1.36+.025,L-.025,L+.025,Math.min(S,P),Math.max(S,P),C)})},Y=S=>{for(let P of[-1,1])Q(P*(p-.12),P*(d+.06),S)};s.box(gt,-.34,.34,.86,ln,-p+.05,p-.05,O),E(S=>s.box(gt,...S>0?[1.28,1.46]:[-1.46,-1.28],.95,ln,-p+.08,p-.08,N));for(let S of[-1,1])s.box(gt,-1.46,1.46,.88,ln,...S>0?[p-.28,p-.02]:[-p+.02,-p+.28],N);s.box(gt,-1.4,1.4,ln-.05,ln,-p+.1,p-.1,nt(N,.8));for(let S of[-Tf,Tf])s.box(gt,-1.3,1.3,.92,1.16,S-.22,S+.22,O);Oa(s,-p,-1,t,1.15),Oa(s,p,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(Cd(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:I+1},(S,P)=>P/I*6.2832),()=>c("#54504E")),s.box(gt,-.9,.9,.6,.95,1.1,1.35,O));{let S=h==="boxn"||h==="bcfc"?u+.5:m*.14,P=h==="boxn"||h==="bcfc"?1.45:.82,X=.3,B=c(g?"#E0A820":"#B5382E");E(G=>{for(let L=0;L<10;L++){let V=L/10*6.2832,q=(L+1)/10*6.2832;Ef(s,G,1.56,S+Math.cos(V)*X,P+Math.sin(V)*X,S+Math.cos(q)*X,P+Math.sin(q)*X,.022,.04,B)}Ef(s,G,1.56,S-X,P,S+X,P,.018,.03,B),Ef(s,G,1.56,S,P-X,S,P+X,.018,.03,B),qn(s,...G>0?[1.4,1.6]:[-1.6,-1.4],P,S,.04,6,O)})}let k=(S,P,X=_)=>{E(B=>je(i,B,X,u,d,ln,S,P));for(let[B,G]of[[u,-1],[d,1]])Qe(i,[[-X,ln,B],[X,ln,B],[X,S,B],[-X,S,B]],[0,0,G],nt(P,.92))},U=(S,P,X,B,G=.06,L=.055)=>E(V=>s.box(gt,...V>0?[_,_+L]:[-_-L,-_],P,X,S-G,S+G,B)),z=(S,P,X=.62)=>{l.push([0,S,S+X*3.1,P,P+X,"a"+n.i])};if(h==="bcn"){let S=c("#A63A32"),P=nt(S,.66),X=3.42,B=-1.3,G=1.3;k(X,S),La(i,_+.04,X,.56,u-.05,d+.05,t?14:8,c("#A9ACB0"),nt(S,.9),.6);for(let L=1;L<12;L++){let V=u+L*m/12;La(s,_+.05,X+.012,.565,V-.025,V+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&E(L=>{for(let V=1;V<11;V++)je(s,L,_+.004,u,d,ln+V*(X-ln)/11-.008,ln+V*(X-ln)/11+.008,nt(S,.82))});for(let L=0;L<=5;L++)for(let V of[u+L*(B-u)/5,G+L*(d-G)/5])U(Ke(V,u+.06,d-.06),ln,X,P);E(L=>{let V=(q,yt)=>L>0?[_+q,_+yt]:[-_-yt,-_-q];s.box(gt,...V(0,.06),ln+.06,X-.08,B+.1,G-.1,hi(S,[1,1,1],.05)),s.box(gt,...V(.02,.09),X-.1,X-.02,B-.5,G+.5,P),s.box(gt,...V(.02,.09),ln,ln+.07,B-.5,G+.5,P);for(let q of[-.012,0])je(s,L,_+.064,q-.012,q+.014,ln+.07,X-.1,P);je(s,L,_+.064,B+.1,G-.1,2.28,2.32,P);for(let q of[-.22,.18])s.box(gt,...V(.06,.1),2,2.75,q-.02,q+.02,c("#D8C6B8")),s.box(gt,...V(.06,.1),2.3,2.36,q-.16,q+.16,c("#D8C6B8"));for(let q of[u+.2,d-1.05])je(s,L,_+.065,q,q+.85,1.48,1.64,C)});for(let[L,V]of[[u,-1],[d,1]])for(let q of[-.75,0,.75])s.box(gt,q-.05,q+.05,ln,X,...V>0?[L,L+.05]:[L-.05,L],P);Y(2.95),z(u+1.35,2.42)}else if(h==="tank"){let X=Math.asin(.15),B=[];{let Mt=t?14:8;for(let Pt=0;Pt<=Mt;Pt++)B.push(X+Pt/Mt*(Math.PI-2*X));B.push(Math.PI+X);for(let Pt=1;Pt<=Mt;Pt++)B.push(Math.PI+X+Pt/Mt*(Math.PI-2*X));B.push(2*Math.PI+X)}let G=c("#F3F1EC"),L=c("#E5641E"),V=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],q=Mt=>u-.05+Mt,yt=Mt=>d+.05-Mt;Cd(i,2.72,[...V.map(Mt=>[q(Mt[0]),Mt[1]*1.3/1.3]),...[...V].reverse().map(Mt=>[yt(Mt[0]),Mt[1]*1.3/1.3])],B,(Mt,Pt)=>Math.abs(Mt)<.14&&Math.abs(Pt)<d-.5?L:G);let wt=Array.from({length:(t?24:14)+1},(Mt,Pt)=>Pt/(t?24:14)*6.2832);for(let Mt of[.16,.36,.64,.84]){let Pt=u+m*Mt;Cd(s,2.72,[[Pt-.07,1.3],[Pt-.065,1.3+.022],[Pt+.065,1.3+.022],[Pt+.07,1.3]],wt,()=>c("#B9BCC1"))}for(let Mt of[.16,.84]){let Pt=u+m*Mt;E(Ot=>pr(s,...Ot>0?[.55,1.2]:[-1.2,-.55],[[Pt-.38,ln],[Pt+.38,ln],[Pt+.2,1.95],[Pt-.2,1.95]],c("#4A4D53")))}let ct=2.72+1.3,Rt=c("#A6AAB0");Hn(s,0,0,ct-.1,ct+.28,.42,I,c("#C3C6CB"),c("#8E9298")),Hn(s,0,0,ct+.2,ct+.25,.5,I,c("#8E9298")),s.box(gt,-.5,.5,ct-.02,ct+.03,-3.6,3.6,c("#8f939a"));for(let Mt of[-.5,.5])for(let[Pt,Ot]of[[-3.6,-.7],[.7,3.6]]){for(let ut of[.24,.45])s.box(gt,Mt-.018,Mt+.018,ct+ut-.018,ct+ut+.018,Pt,Ot,Rt);for(let ut of[Pt,(Pt+Ot)/2,Ot])s.box(gt,Mt-.018,Mt+.018,ct-.1,ct+.45,ut-.018,ut+.018,Rt)}E(Mt=>{let Pt=Ot=>Mt>0?[1.4000000000000001+Ot,1.44+Ot]:[-1.44-Ot,-1.4000000000000001-Ot];for(let Ot of[-.22,.22])s.box(gt,...Pt(0),ln,2.72+.75,Ot-.02,Ot+.02,Rt);for(let Ot=0;Ot<9;Ot++)s.box(gt,...Pt(0),ln+.15+Ot*.26,ln+.18+Ot*.26,-.22,.22,Rt);for(let Ot of[-.22,.22]){let ut=[[Mt*1.42,3.47],[Mt*.9359999999999999,3.838],[Mt*.5,ct+.02]];for(let Ft=0;Ft<2;Ft++){let[Z,ft]=[ut[Ft],ut[Ft+1]];Qe(s,[[Z[0],Z[1],Ot-.02],[Z[0],Z[1],Ot+.02],[ft[0],ft[1],Ot+.02],[ft[0],ft[1],Ot-.02]],[Mt*.5,.8,0],Rt)}}}),Y(2.35),l.push([0,u+m*.2,u+m*.2+1.75,2.72+.28,2.72+.86,"b"+n.i,1.3-.02]),l.push([0,u+m*.7,u+m*.7+1.1,2.72-.5,2.72+.5,"h"+n.hz,1.3+.045])}else if(h==="ds"){let P=ln+.02,X=m/2-.04,B=1.22,G=t?24:10;for(let L=0;L<2;L++)for(let V=0;V<2;V++){let q=c(n.cs[L][V]),yt=nt(q,.62),wt=L?u:u+X+.08,ct=wt+X,Rt=P+V*2.6,Mt=Rt+2.6-.02,Pt=.05,Ot=[];for(let ut=0;ut<G;ut++){let Ft=(ct-wt-.24)/G,Z=wt+.12+ut*Ft;Ot.push([Z,B],[Z+Ft*.3,B],[Z+Ft*.5,B-Pt],[Z+Ft*.8,B-Pt])}if(Ot.push([ct-.12,B]),E(ut=>{for(let Ft=0;Ft<Ot.length-1;Ft++){let Z=Ot[Ft],ft=Ot[Ft+1],Dt=(Z[1]-ft[1])/Math.max(.001,ft[0]-Z[0]);Qe(i,[[ut*Z[1],Rt+.12,Z[0]],[ut*ft[1],Rt+.12,ft[0]],[ut*ft[1],Mt-.1,ft[0]],[ut*Z[1],Mt-.1,Z[0]]],[ut,0,Dt],Z[1]<B&&ft[1]<B?nt(q,.9):q)}for(let[Ft,Z]of[[Rt,Rt+.13],[Mt-.11,Mt]])s.box(gt,...ut>0?[B-.08,B+.012]:[-B-.012,-B+.08],Ft,Z,wt,ct,yt);for(let Ft of[wt,ct-.13])s.box(gt,...ut>0?[B-.1,B+.014]:[-B-.014,-B+.1],Rt,Mt,Ft,Ft+.13,yt);for(let Ft of[wt-.005,ct-.165])for(let Z of[Rt-.005,Mt-.1])s.box(gt,...ut>0?[B-.12,B+.022]:[-B-.022,-B+.12],Z,Z+.11,Ft,Ft+.17,F)}),i.box(gt,-B+.05,B-.05,Mt-.05,Mt-.015,wt+.02,ct-.02,q),t)for(let ut=1;ut<14;ut++){let Ft=Ut(wt,ct,ut/14);s.box(gt,-B+.12,B-.12,Mt-.02,Mt+.006,Ft-.07,Ft+.07,nt(q,.86))}for(let[ut,Ft]of[[wt,-1],[ct,1]]){Qe(i,[[-B+.05,Rt,ut+Ft*-.03],[B-.05,Rt,ut+Ft*-.03],[B-.05,Mt,ut+Ft*-.03],[-B+.05,Mt,ut+Ft*-.03]],[0,0,Ft],nt(q,.92));for(let Z of[[Rt,Rt+.13],[Mt-.11,Mt]])s.box(gt,-B,B,...Z,...Ft>0?[ut-.04,ut]:[ut,ut+.04],yt);if(Ft>0){s.box(gt,-.02,.02,Rt+.13,Mt-.1,ut-.03,ut-.01,F);for(let Z of[-.85,-.35,.35,.85])s.box(gt,Z-.025,Z+.025,Rt+.1,Mt-.08,ut-.02,ut+.035,c("#b9bec6"))}}n.nm[L][V]&&l.push([0,wt+.5,wt+.5+X*.62,Rt+1,Rt+1.75,"n"+n.nm[L][V]+(n.dk[L][V]?1:0),B+.02])}for(let L=0;L<7;L++){let V=Ut(u+.1,d-.1,L/6);E(q=>s.box(gt,...q>0?[1.2,1.5]:[-1.5,-1.2],ln-.14,ln+.06,V-.1,V+.1,C))}for(let L of[-1,1])Q(L*(p-.12),L*(d+.1),2.3)}else if(h==="boxn"){let S=c("#4A7296"),P=hi(S,[1,1,1],.12),X=nt(S,.66),B=3.62,G=2.12,L=1.5,V=(n.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);E(Pt=>je(i,Pt,L,u,d,G,B,S));for(let[Pt,Ot]of[[u,-1],[d,1]])Qe(i,[[-L,G,Pt],[L,G,Pt],[L,B,Pt],[-L,B,Pt]],[0,0,Ot],nt(S,.94));E(Pt=>{je(s,Pt,L+.004,u,d,G-.02,G+.1,X);for(let Ot=0;Ot<6;Ot++){let ut=u+Ot*m/6,Ft=ut+m/6;Ef(s,Pt,L,...Ot%2?[ut,B-.1,Ft,G+.12]:[ut,G+.12,Ft,B-.1],.085,.055,P)}for(let Ot=0;Ot<=6;Ot++){let ut=Ke(u+Ot*m/6,u+.09,d-.09);s.box(gt,...Pt>0?[L,L+.1]:[-L-.1,-L],G-.05,B,ut-.09,ut+.09,X)}s.box(gt,...Pt>0?[L-.08,L+.12]:[-L-.12,-L+.08],B-.05,B+.07,u-.08,d+.08,P);for(let Ot of[u+.15,d-.95])je(s,Pt,L+.06,Ot,Ot+.8,2.52,2.66,C)});for(let[Pt,Ot]of[[u,-1],[d,1]]){s.box(gt,-L-.1,L+.1,B-.05,B+.07,Pt-.08,Pt+.08,P);for(let ut of[-.9,0,.9])s.box(gt,ut-.06,ut+.06,G,B,...Ot>0?[Pt,Pt+.07]:[Pt-.07,Pt],X)}let q=.62,yt=.5,wt=.95,ct=nt(S,.72),Rt=[-3.08,0,3.08],Mt=[u+.2,-1.54,1.54,d-.2];Rt.forEach((Pt,Ot)=>{let ut=Mt[Ot],Ft=Mt[Ot+1];E(Z=>Qe(i,[[Z*L,G,ut],[Z*L,G,Ft],[Z*wt,q,Pt+yt],[Z*wt,q,Pt-yt]],[Z,-.3,0],ct)),Qe(i,[[-L,G,ut],[L,G,ut],[wt,q,Pt-yt],[-wt,q,Pt-yt]],[0,-.3,-1],nt(ct,.85)),Qe(i,[[-L,G,Ft],[L,G,Ft],[wt,q,Pt+yt],[-wt,q,Pt+yt]],[0,-.3,1],nt(ct,.85)),s.box(gt,-wt-.1,wt+.1,q-.2,q+.08,Pt-yt-.06,Pt+yt+.06,c("#6A5B52")),E(Z=>qn(s,...Z>0?[wt+.08,wt+.22]:[-wt-.22,-wt-.08],q-.06,Pt,.13,I,c("#A89A8E")))});for(let[Pt,Ot]of[[u,-1],[d,1]])for(let ut of[-1.3,1.3])pr(s,ut-.05,ut+.05,[[Pt-.04,ln],[Pt+.04,ln],[Pt+.04,G],[Pt-.04,G]],X);{let Pt=t?54:24,Ot=t?10:6,ut=(Z,ft)=>{let Dt=Z/Pt,at=ft/Ot*2-1,zt=Math.min(1,Math.min(Dt,1-Dt)*14);return B-.1+(.1+.34*Math.abs(Math.sin(Dt*Math.PI*3))*(1-at*at*.75)+.16*Oe(Z*31+ft,n.i*7+3)*(1-at*at*.4))*zt},Ft=(Z,ft)=>[(ft/Ot*2-1)*(L-.06),ut(Z,ft),Ut(u+.06,d-.06,Z/Pt)];for(let Z=0;Z<Pt;Z++)for(let ft=0;ft<Ot;ft++){let Dt=V[Math.floor(Oe(Z*7+ft,n.i)*3)],at=Ft(Z,ft),zt=Ft(Z,ft+1),Gt=Ft(Z+1,ft+1),Xt=Ft(Z+1,ft);i.up(at,zt,Gt,Xt,Dt)}}Y(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+n.i,L+.012])}else if(h==="acr"){let S=c("#2E5A8A"),P=c("#1E3E66"),X=c("#244A74"),B=3.95;k(B,S),La(i,_+.02,B,.3,u,d,t?10:6,nt(S,1.1),S,.6);for(let G=0;G<=14;G++)U(Ke(u+G*m/14,u+.06,d-.06),ln,B,X,.05);E(G=>{let L=G>0?[_,_+.075]:[-_-.075,-_];s.box(gt,...L,2.5,2.66,u,d,P),s.box(gt,...L,B-.12,B,u,d,P);for(let V=0;V<14;V++)for(let[q,yt]of[[1.72,2.36],[2.95,3.62]]){if(V>0&&V<3&&q>2)continue;let wt=u+V*m/14+.12,ct=u+(V+1)*m/14-.12,Rt=t?4:2;for(let Mt=0;Mt<Rt;Mt++)je(s,G,_+.006,wt,ct,Ut(q,yt,Mt/Rt),Ut(q,yt,(Mt+.55)/Rt),F)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+n.i]);for(let[G,L]of[[u,-1],[d,1]]){s.box(gt,-.02,.02,ln,B,...L>0?[G,G+.03]:[G-.03,G],F);for(let V of[-.7,.7])s.box(gt,V-.03,V+.03,ln+.1,B-.1,...L>0?[G,G+.07]:[G-.07,G],c("#9fb3c8"))}Y(2.3)}else if(h==="bcfc"){let S=c("#8E9298"),P=c("#74787E"),X=3.3,B=2.05;E(q=>je(i,q,_,u,d,B,X,S));for(let[q,yt]of[[u,-1],[d,1]])Qe(i,[[-_,B,q],[_,B,q],[_,X,q],[-_,X,q]],[0,0,yt],nt(S,.92));La(i,_,X,.6,u,d,t?14:8,hi(S,[1,1,1],.12),nt(S,.92),.75);for(let q=0;q<=8;q++)U(Ke(u+q*m/8,u+.06,d-.06),B,X,P);let G=[-3.3,0,3.3],L=[u+.2,-1.65,1.65,d-.2],V=.66;G.forEach((q,yt)=>{let wt=L[yt],ct=L[yt+1],Rt=nt(S,.8);E(Mt=>Qe(i,[[Mt*_,B,wt],[Mt*_,B,ct],[Mt*.8,V,q+.35],[Mt*.8,V,q-.35]],[Mt,-.3,0],Rt)),Qe(i,[[-_,B,wt],[_,B,wt],[.8,V,q-.35],[-.8,V,q-.35]],[0,-.3,-1],nt(Rt,.85)),Qe(i,[[-_,B,ct],[_,B,ct],[.8,V,q+.35],[-.8,V,q+.35]],[0,-.3,1],nt(Rt,.85)),qn(s,-1.1,1.1,V-.04,q,.14,I,c("#55585F")),Hn(s,0,q,X+.52,X+.72,.34,I,c("#6f737a"),c("#5b5f66"))}),s.box(gt,-.75,-.45,X+.58,X+.62,u+.2,d-.2,c("#5b5f66")),s.box(gt,.45,.75,X+.58,X+.62,u+.2,d-.2,c("#5b5f66"));for(let[q,yt]of[[u,-1],[d,1]])for(let wt of[-1.3,1.3])pr(s,wt-.05,wt+.05,[[q-.04,ln],[q+.04,ln],[q+.04,B],[q-.04,B]],P);Y(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+n.i])}else if(h==="vpu"){let S=c("#8E3A26"),P=c("#6E2A1A"),X=3.5;k(X,S),La(i,_+.02,X,.48,u-.03,d+.03,t?14:8,c("#8d9096"),nt(S,.9),.65),E(B=>{let G=(L,V)=>B>0?[_+L,_+V]:[-_-V,-_-L];je(s,B,_+.004,u,d,3.16,3.3,c("#F2C230"));for(let L of[.3,.7]){let V=u+m*L;s.box(gt,...G(0,.05),ln+.05,3.02,V-1.2,V+1.2,P),s.box(gt,...G(.02,.08),3.02,3.1,V-1.9,V+1.9,nt(P,.8)),je(s,B,_+.055,V-.015,V+.015,ln+.08,3,F);for(let q of[-.15,.15])s.box(gt,...G(.05,.09),1.95,2.5,V+q-.02,V+q+.02,c("#D8C6B8"));if(t)for(let q=1;q<8;q++)for(let yt of[-1.15,.05])je(s,B,_+.054,V+yt,V+yt+1.1,ln+.05+q*.23,ln+.066+q*.23,nt(P,.8))}for(let L of[.06,.5,.94]){let V=u+m*L;for(let q=0;q<4;q++)je(s,B,_+.006,V-.35,V+.35,2.75+q*.09,2.8+q*.09,F)}});for(let[B,G]of[[u,-1],[d,1]])for(let L of[-.75,0,.75])s.box(gt,L-.05,L+.05,ln,X,...G>0?[B,B+.05]:[B-.05,B],P);Y(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let S=c("#A63A32"),P=p-3.05,X=3.5,B=[[-P+.75,-P+2],[P-2,P-.75]];E(G=>je(i,G,_,-P,P,ln,X,S));for(let G of[-1,1])Qe(i,[[-_,ln,G*P],[_,ln,G*P],[_,X,G*P],[-_,X,G*P]],[0,0,G],nt(S,.92));La(i,_+.12,X,.42,-p+.05,p-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),Qe(i,[[-_-.1,X,-p+.06],[_+.1,X,-p+.06],[_+.1,X,p-.06],[-_-.1,X,p-.06]],[0,-1,0],c("#d9d5c8")),Hn(s,.5,P-1,X+.3,X+.8,.1,8,c("#3E4046"));for(let G=0;G<=9;G++)U(Ke(-P+G*2*P/9,-P+.05,P-.05),ln,X,nt(S,.8),.03,.02);E(G=>{je(s,G,_+.03,-P,P,1.62,1.74,C);for(let[L,V]of B)Kn(s,G,_+.032,Ii(L-.07,V+.07,2.18,3.17,.06),c("#E8E4D8")),Kn(r,G,_+.038,Ii(L,V,2.25,3.1,.05),c("#0d131a")),Kn(o,G,_+.044,Ii(L+.03,V-.03,2.28,3.07,.05),nt([1,.83,.52],.75));s.box(gt,...G>0?[_+.02,_+.05]:[-_-.05,-_-.02],ln+.04,3.22,-.6,.6,nt(S,.76)),Kn(r,G,_+.056,Ii(-.34,.34,2.45,3.05,.05),c("#0d131a")),Kn(o,G,_+.062,Ii(-.31,.31,2.48,3.02,.05),nt([1,.83,.52],.75));for(let L of[-.72,.72])Hn(s,G*(_+.07),L,1.4,2.9,.02,5,C);for(let L of[.5,.82])s.box(gt,...G>0?[1.2,1.58]:[-1.58,-1.2],L-.03,L,-.6,.6,c("#7C7F85"))});for(let G of[-1,1]){s.box(gt,-.42,.42,ln,3.2,...G>0?[P,P+.03]:[-P-.03,-P],nt(S,.76));{let V=G*(P+.035);Qe(r,[[-.25,2.4,V],[.25,2.4,V],[.25,3,V],[-.25,3,V]],[0,0,G],c("#0d131a")),Qe(o,[[-.23,2.42,V+G*.006],[.23,2.42,V+G*.006],[.23,2.98,V+G*.006],[-.23,2.98,V+G*.006]],[0,0,G],[.8,.66,.42])}let L=G*(p-.14);for(let V of[-1.42,1.42])s.box(gt,V-.035,V+.035,ln,X+.02,L-.035,L+.035,C);for(let V of[-.95,-.48,0,.48,.95])s.box(gt,V-.02,V+.02,ln,2.25,L-.02,L+.02,C);for(let V of[1.75,2.25])s.box(gt,-1.42,1.42,V-.025,V+.025,L-.025,L+.025,C);E(V=>{for(let q of[1.75,2.25])s.box(gt,V*1.42-.025,V*1.42+.025,q-.025,q+.025,Math.min(L,G*(P+.9)),Math.max(L,G*(P+.9)),C);for(let q=0;q<3;q++){let yt=Ut(L,G*(P+.9),(q+1)/3);s.box(gt,V*1.42-.02,V*1.42+.02,ln,2.25,yt-.02,yt+.02,C)}})}{let G=0;cs(s,{x:.75,y:ln,z:p-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][G++%6])}if(e){let G=p;s.box(gt,-.14,.14,2.36,2.68,G-.12,G-.02,F),a.box(gt,-.1,.1,2.42,2.62,G-.02,G,[1,1,1]);for(let L of[-1.25,1.25])s.box(gt,L-.12,L+.12,1.34,1.6,G-.08,G,F),a.box(gt,L-.08,L+.08,1.39,1.55,G,G+.02,[1,1,1]);s.box(gt,.5,1.1,2.42,2.92,G-.1,G-.06,c("#F2C230"));for(let[L,V,q,yt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(gt,L,V,q,yt,G-.06,G-.05,F);{let L=(V,q)=>[V,q,G-.05];Qe(s,[L(.8,2.84),L(.86,2.84),L(.94,2.5),L(.9,2.5)],[0,0,1],F),Qe(s,[L(.98,2.84),L(1.04,2.84),L(.94,2.5),L(.9,2.5)],[0,0,1],F)}}l.push([0,-P+2.15,-P+3.6,2,2.4,"g"]),l.push([0,P-3.35,P-2.15,2,2.4,"v"])}return{body:i,det:s,gls:r,glow:o,tail:a,bg:[-Tf,Tf],mk:l.map(S=>[S[1],S[2],S[3],S[4],S[5],S[6]||_+.06])}}function qy(n){let t=new Map;for(let r of n){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,p)=>{h&&t.set("n"+h+(r.dk[c][p]?1:0),[h,null,r.dk[c][p]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),i=new Map,s=ys(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,p]]of t){let f=o%4*256,u=Math.floor(o/4)*96;i.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,p&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=p,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let d=(_,m,g,C)=>{r.font=`${C} ${g}px "IBM Plex Sans",sans-serif`,r.fillText(_,c?f+4:f+128,m,246)};c?(d(l,u+32,54,700),d(c,u+76,32,600)):d(l,u+50,p?74:58,700)}});return s.anisotropy=8,{t:s,at:i}}function Yy(n,t){let e=[],i=[],s=[];for(let[o,a,l,c,h,p]of n){let f=t.get(h);if(f)for(let u of[1,-1]){let[d,_]=u>0?[a,o]:[o,a],m=[[l,d,f[0],f[1]],[l,_,f[2],f[1]],[c,_,f[2],f[3]],[c,d,f[0],f[3]]];for(let g of[0,1,2,0,2,3])e.push(u*p,m[g][0],m[g][1]),i.push(u,0,0),s.push(m[g][2],m[g][3])}}if(!e.length)return null;let r=new Zn;return r.setAttribute("position",new dn(e,3)),r.setAttribute("normal",new dn(i,3)),r.setAttribute("uv",new dn(s,2)),r}function Zy(n){let t=n.kind==="metro",e=n.S||{},i=n.c||[],s=n.s||"band",[r,o]=i,a=(u,d,_)=>[u,d,u,d,_],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(n.kind==="mu"){let u=Uf(e),d=M("#aeb4bb");return{me:!1,L:20.8,n:n.n,d:[.27,.73],DH:.92,st:e.bands.map(([_,m,g])=>a(_,_+m,g)),base:_=>_<.15?hi(d,u(0),_<.1?0:.35):u(_),rows:e.g.map(_=>_[0]).filter(_=>_>.2&&_<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:M(e.cab),dz:n.diesel,NZ:.75,lean:.32,tp:.1}}let c=(n.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(M),h=t?null:[e.top,e.top2,e.low,e.low2].map(M),p=t?M(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?p:hi(c[0],M("#c3c9d1"),.5):s==="split"&&u<.6?p:u<.6?hi(c[0],c[1],u/.6):hi(c[1],c[2],(u-.6)/.4):u=>u<.15?hi(M(e.roof),h[0],u<.1?0:.35):u<.62?hi(h[0],h[1],u/.62):hi(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:n.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?n.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function Jy(n,t,e,i,s){let r=new He,o=new He,a=new He,l=new He,c=new He,h=new He,p=new He,f=new He,u=n.L,d=Df,_=po,m=os,g=ut=>m+(1-ut)*_,C=-u/2,O=u/2,N=t<0?C+n.NZ:C,F=t>0?O-n.NZ:O,I=n.d.map(ut=>C+u*ut),b=n.DH,E=(ut,Ft=0)=>Oe(ut*7+s*31,Ft+3),Q=M("#15181d"),Y=M("#2c3037"),k=M("#5d646e"),U=M("#0d131a"),z=go-.06,S=g(n.me?.13:.19),P=ut=>1-(ut-m)/_,X=(ut,Ft)=>Ut(ut[0],ut[2],(Ft-C)/u),B=(ut,Ft)=>Ut(ut[1],ut[3],(Ft-C)/u),G=(ut,Ft,Z,ft,Dt)=>{for(let at of n.st)Kn(ut,Ft,Z,[[ft,g(B(at,ft))],[Dt,g(B(at,Dt))],[Dt,g(X(at,Dt))],[ft,g(X(at,ft))]],M(at[4]))},L=[.15,.3,.45,.6,.62,.8,1,...n.rows||[]].sort((ut,Ft)=>ut-Ft);{let ut=[...L,P(z),P(S)].filter(Z=>Z>=.15).sort((Z,ft)=>Z-ft),Ft=[N,...I.flatMap(Z=>[Z-b,Z+b]),F];for(let Z of[1,-1]){for(let ft=0;ft<ut.length-1;ft++){let Dt=g(ut[ft+1]),at=g(ut[ft]);if(!(at-Dt<.004))for(let zt=0;zt<Ft.length-1;zt++)zt%2&&(Dt+at)/2>z&&(Dt+at)/2<S||je(r,Z,d,Ft[zt],Ft[zt+1],Dt,at,n.base((ut[ft]+ut[ft+1])/2))}for(let ft=0;ft<Ft.length-1;ft+=2)G(o,Z,d+.004,Ft[ft],Ft[ft+1]);je(o,Z,d+.006,N,F,m,m+.07,Y),o.box(gt,...Z>0?[d-.02,d+.035]:[-d-.035,-d+.02],g(.15)-.025,g(.15)+.02,N,F,nt(n.base(.1),.75))}Qe(r,[[-d,m,C],[d,m,C],[d,m,O],[-d,m,O]],[0,-1,0],Q)}let V=e?9:5,q=[],yt=t>0?O:C,wt=[...new Set([...n.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...n.st.flatMap(ut=>[X(ut,yt),B(ut,yt)])])].filter(ut=>ut>=.15).sort((ut,Ft)=>Ft-ut);for(let ut of wt)q.push([d,g(ut),1,0,ut]);for(let ut=1;ut<V*2;ut++){let Ft=ut/(V*2)*Math.PI,Z=Math.sin(Ft),ft=Math.cos(Ft);q.push([Math.sign(ft)*Math.pow(Math.abs(ft),.72)*d,g(.15)+Math.pow(Z,.86)*_*.15,ft*.9,Z+.12,.15-Z*.15])}for(let ut of[...wt].reverse())q.push([-d,g(ut),-1,0,ut]);for(let ut=0;ut<q.length-1;ut++){let Ft=q[ut],Z=q[ut+1],ft=(Ft[4]+Z[4])/2;ft<.15&&Qe(r,[[Ft[0],Ft[1],N],[Ft[0],Ft[1],F],[Z[0],Z[1],F],[Z[0],Z[1],N]],[Ft[2]+Z[2],Ft[3]+Z[3],0],n.base(ft),[[Ft[2],Ft[3],0],[Ft[2],Ft[3],0],[Z[2],Z[3],0],[Z[2],Z[3],0]]);for(let[Dt,at]of[[C,-1],[O,1]])at!==t&&Qe(r,[[Ft[0],Ft[1],Dt],[Z[0],Z[1],Dt],[Z[0],m,Dt],[Ft[0],m,Dt]],[0,0,at],nt(n.base(.9),.8))}if(t){let ut=t<0?N:F,Ft=t<0?C:O,Z=kt=>(kt-m)/_,ft=kt=>{for(let Ct of n.st)if(kt>=X(Ct,Ft)&&kt<B(Ct,Ft))return M(Ct[4]);return n.base(kt)},Dt=e?8:4,at=(kt,Ct)=>{let H=1-Math.cos(Ct*Math.PI/2),Ht=Math.sin(Ct*Math.PI/2);return[kt[0]*(1-n.tp*H),m+(kt[1]-m)*(1-.035*H*Z(kt[1])),ut+t*(n.NZ*Ht-n.lean*Z(kt[1])*Ht*Ht)]},zt=(kt,Ct)=>{let H=Math.sin(Ct*Math.PI/2);return[kt[2]*(1-H*.8),kt[3]*(1-H*.8)+H*.15,t*H]},Gt=M(n.face);for(let kt=0;kt<Dt;kt++)for(let Ct=0;Ct<q.length-1;Ct++){let H=q[Ct],Ht=q[Ct+1],ie=kt/Dt,me=(kt+1)/Dt,re=(H[4]+Ht[4])/2,Se=n.me&&re>.06&&re<.56&&ie>=.24||n.cf&&re>.13&&ie>=.24?Gt:ft(re);Qe(r,[at(H,ie),at(H,me),at(Ht,me),at(Ht,ie)],[H[2]+Ht[2],H[3]+Ht[3],t*(ie+me)*.6],Se,[zt(H,ie),zt(H,me),zt(Ht,me),zt(Ht,ie)])}let Xt=q.length-1,Wt=[0,.12,t];for(let kt=0;kt<Xt/2-.5;kt++){let Ct=q[kt],H=q[kt+1],Ht=q[Xt-kt-1],ie=q[Xt-kt],me=(Ct[4]+H[4])/2;Qe(r,[at(Ct,1),at(H,1),at(Ht,1),at(ie,1)],Wt,n.me?me<.56?Gt:ft(me):n.cf&&me>.13?Gt:ft(me))}let Bt=(kt,Ct,H=.012)=>{let Ht=at([kt/(1-n.tp),g(Ct)],1);return[Ht[0],Ht[1],Ht[2]+t*H]},Yt=(kt,Ct,H,Ht,ie,me,re)=>{for(let Se of Ct<0&&H>0?[0]:[1,-1]){let ye=Se||1;Qe(kt,[Bt(ye*Ct,ie,me),Bt(ye*H,ie,me),Bt(ye*H,Ht,me),Bt(ye*Ct,Ht,me)],Wt,re)}},$t=(kt,Ct,H,Ht,ie,me)=>{for(let re of[1,-1]){let Se=[],ye=e?14:8;for(let $=0;$<ye;$++){let D=$/ye*6.2832;Se.push(Bt(re*Ct+Math.cos(D)*Ht,H+Math.sin(D)*Ht/_,ie))}let xe=Bt(re*Ct,H,ie);for(let $=0;$<ye;$++){let D=Se[$],Lt=Se[($+1)%ye];Qe(kt,[xe,D,Lt,Lt],Wt,me)}}};if(n.me)Yt(a,-1.16,1.16,.2,.53,.014,U),Yt(o,-.012,.012,.2,.53,.02,k),Yt(o,-1.1,1.1,.905,.915,.012,k),Yt(a,.62,1.2,.6,.68,.014,U),Yt(p,.7,1.12,.615,.64,.03,[1,1,1]),Yt(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(gt,-.28,.28,.62,.98,...t<0?[C-.28,C+.4]:[O-.4,O+.28],Y),Yt(o,.2,.215,.3,.52,.03,Y);else{Yt(o,.04,1.34,.225,.545,.01,k),Yt(a,.08,1.3,.24,.53,.018,U),Yt(o,.5,.52,.36,.53,.03,Y),Yt(o,-.02,.02,.2,.93,.014,nt(n.base(.8),.6)),$t(o,1.02,.735,.2,.014,Y),$t(p,1.02,.735,.15,.03,[1,1,1]),$t(f,1.02,.86,.085,.03,[1,1,1]),$t(o,.55,.8,.1,.02,M("#2a2d34")),Yt(o,.25,.42,.78,.83,.016,Q);let kt=t<0?C:O;Oa(o,kt,t,e,.7);for(let Ct of[1,-1])o.box(gt,Ct*1.1-.5,Ct*1.1+.5,.35,.95,...t<0?[kt-.02,kt+.1]:[kt-.1,kt+.02],Y);for(let Ct of[1,-1]){let H=t<0?N+.12:F-1.3,Ht=H+1.18;je(o,Ct,d+.006,H-.05,Ht+.05,g(.55),g(.215),k),je(a,Ct,d+.012,H,Ht,g(.535),g(.23),U),je(o,Ct,d+.02,H+.57,H+.62,g(.535),g(.23),k)}}n.led={e:t,P:[Bt(-t*.74,.205,.03),Bt(t*.74,.205,.03),Bt(t*.74,.145,.03),Bt(-t*.74,.145,.03)]},n.me&&(n.led.P=[Bt(-t*.7,.185,.03),Bt(t*.7,.185,.03),Bt(t*.7,.12,.03),Bt(-t*.7,.12,.03)]),Yt(o,-.8,.8,n.me?.112:.137,n.me?.192:.213,.016,Q)}let ct=t?n.led.P:null,Rt=0,Mt=(ut,Ft,Z,ft,Dt)=>{let at=Rt++,zt=g(ft),Gt=g(Z);for(let Xt of[1,-1]){let Wt=at*2+(Xt>0?1:0);if(Kn(o,Xt,d+.008,Ii(ut-.06,Ft+.06,zt-.06,Gt+.06,Dt===2?.03:.13),k),Kn(a,Xt,d+.014,Ii(ut,Ft,zt,Gt,Dt===2?.02:.1),U),E(Wt,5)<.94&&Kn(l,Xt,d+.018,Ii(ut+.03,Ft-.03,zt+.03,Gt-.03,.05),nt(n.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let Yt=Math.max(1,Math.round((Ft-ut)/.62));for(let $t=0;$t<Yt;$t++)if(E(Wt,$t)<.8){let kt=Ut(ut,Ft,($t+.5)/Yt)+(E(Wt,$t+20)-.5)*.16,Ct=E(Wt,$t+30)<(n.me?.55:.35)?.2:0,H=zt+.02;Kn(o,Xt,d+.021,Ii(kt-.17,kt+.17,H,H+.24+Ct,.07),nt(M(ri[E(Wt,$t+40)*ri.length|0]),.55)),Kn(o,Xt,d+.021,Ii(kt-.09,kt+.09,H+.23+Ct,H+.44+Ct,.085,3),nt(M(Ui[E(Wt,$t+60)*Ui.length|0]),.65))}}let Bt=M("#cfd5db");if(Dt===2)for(let Yt of[.34,.67])je(o,Xt,d+.028,ut,Ft,Ut(zt,Gt,Yt)-.018,Ut(zt,Gt,Yt)+.018,Bt);if(Dt){let Yt=(ut+Ft)/2;je(o,Xt,d+.028,Yt-.02,Yt+.02,zt,Gt,Bt)}}};{let ut=[C+(t<0?n.me?3:99:.12),...I.flatMap(Ft=>[Ft-b-.12,Ft+b+.12]),O-(t>0?n.me?3:99:.12)];for(let Ft=0;Ft<ut.length;Ft+=2){let Z=ut[Ft],ft=ut[Ft+1];if(n.me)ft-Z>.9&&Mt(Z+.2,ft-.2,.18,.56,0);else if(ft>Z){let Dt=Ft===0||Ft===ut.length-2?2:3,at=1.6;for(let zt of E1(Z,ft,Dt,at))Mt(zt,zt+at,.245,.525,n.ac?1:2)}}}let Pt=M(n.me?"#d8dbde":"#c9c4b4"),Ot=(ut,Ft,Z,ft)=>{let Dt=go;o.box(gt,ut-.11,ut+.11,Dt,Dt+.8,Ft-.15,Ft+.15,M("#2b3240")),o.box(gt,ut-.13,ut+.13,Dt+.78,Dt+1.38,Ft-.2,Ft+.2,M(ri[E(Z,71)*ri.length|0])),o.box(gt,ut-.1,ut+.1,Dt+1.42,Dt+1.66,Ft-.095,Ft+.095,M(Ui[E(Z,72)*Ui.length|0])),o.box(gt,ut-.11,ut+.11,Dt+1.6,Dt+1.72,Ft-.105,Ft+.105,Q)};if(I.forEach((ut,Ft)=>{for(let Z of[1,-1]){let ft=ut-b,Dt=ut+b,at=Z*.5,zt=Z*d,Gt=[Z,0,0];if(Qe(o,[[at,z,ft],[at,z,Dt],[at,S,Dt],[at,S,ft]],Gt,Pt),Qe(l,[[at+Z*.02,z,ft],[at+Z*.02,z,Dt],[at+Z*.02,S,Dt],[at+Z*.02,S,ft]],Gt,n.ac?[.72,.7,.62]:[.62,.52,.34]),Qe(o,[[at,z,ft],[zt,z,ft],[zt,S,ft],[at,S,ft]],[0,0,1],nt(Pt,.8)),Qe(o,[[at,z,Dt],[zt,z,Dt],[zt,S,Dt],[at,S,Dt]],[0,0,-1],nt(Pt,.8)),Qe(o,[[at,z,ft],[zt,z,ft],[zt,z,Dt],[at,z,Dt]],[0,1,0],M("#6b655b")),Qe(o,[[at,S,ft],[zt,S,ft],[zt,S,Dt],[at,S,Dt]],[0,-1,0],nt(Pt,.6)),Hn(o,Z*1.05,ut,go,S,.022,5,M("#e3b93a")),n.ac)for(let Xt of[-1,1]){let Wt=Z>0?o:Xt<0?c:h,Bt=Math.min(ut,ut+Xt*b),Yt=Math.max(ut,ut+Xt*b),$t=d+.03;if(n.me)for(let kt=0;kt<L.length-1;kt++){let Ct=Math.max(g(L[kt+1]),z-.03),H=Math.min(g(L[kt]),S+.03);H>Ct&&je(Wt,Z,$t,Bt,Yt,Ct,H,n.base((L[kt]+L[kt+1])/2))}else je(Wt,Z,$t,Bt,Yt,z-.03,S+.03,M(n.door));n.me&&je(Wt,Z,$t,Bt,Yt,S-.05,S+.03,n.base(.2)),G(Wt,Z,$t+.004,Bt,Yt),je(Wt,Z,$t+.008,Xt<0?Yt-.025:Bt,Xt<0?Yt:Bt+.025,z,S,Q);for(let kt of[Bt,Yt])je(Wt,Z,$t+.006,kt-.012,kt+.012,z-.03,S+.03,k);Kn(Wt,Z,$t+.008,Ii(Bt+.13,Yt-.13,g(.55),g(.2),.1),k),Kn(Wt,Z,$t+.012,Ii(Bt+.17,Yt-.17,g(.54),g(.212),.08),U)}else{for(let Xt of[ft,Dt])je(o,Z,d+.01,Xt-.07,Xt+.07,z-.05,S+.07,M(n.door));je(o,Z,d+.01,ft,Dt,S,S+.07,M(n.door)),je(o,Z,d+.012,ft,Dt,z-.06,z,M("#aeb4bb"));for(let[Xt,Wt]of[[-.5,.8],[.5,.8],[0,.45]])E(Ft*9+Xt*4,Z+5)<Wt&&Ot(Z*(d-.3+(Xt?0:-.4)),ut+Xt,Ft*9+Xt*4+Z,Z)}}}),n.ac)for(let ut of I)for(let Ft of[1,-1])o.box(gt,...Ft>0?[d,d+.06]:[-d-.06,-d],S+.04,S+.1,ut-b*2,ut+b*2,k);{let ut=g(0),Ft=M("#a5aab1");if(n.ac){for(let ft of[-u*.28,u*.28])if(o.box(gt,-1,1,ut-.12,ut+.2,ft-1.6,ft+1.6,Ft),o.box(gt,-.8,.8,ut+.2,ut+.25,ft-1.4,ft+1.4,M("#8b9098")),e)for(let Dt of[-.75,.75])Hn(o,0,ft+Dt,ut+.25,ut+.28,.46,14,Y)}else for(let ft=0;ft<7;ft++)if(!(i&&Math.abs(ft-3)<2))for(let Dt of[-.6,.6])o.box(gt,Dt-.16,Dt+.16,ut-.14,ut+.07,Ut(C+2.2,O-2.2,ft/6)-.2,Ut(C+2.2,O-2.2,ft/6)+.2,Ft);for(let ft of[-1.05,1.05])o.box(gt,ft-.04,ft+.04,ut-.17,ut-.05,N+.4,F-.4,nt(Ft,.8));if(n.dz&&t){o.box(gt,-.7,.7,ut-.1,ut+.22,-1.6,1.6,M("#5b6068"));for(let ft of[-.8,.8])Hn(o,0,ft,ut+.2,ut+.42,.2,e?12:7,M("#3a3d43"),Q)}let Z=n.me?[C+3.9,O-3.9]:[C+3.3,O-3.3];for(let[ft,Dt,at,zt,Gt]of[[Z[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,Z[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(gt,-at,at,zt,m,ft,Dt,M(Gt)),e)for(let Xt of[1,-1])for(let Wt=ft+.25;Wt<Dt-.4;Wt+=.5)je(o,Xt,at+.005,Wt,Wt+.3,zt+.12,.94,nt(M(Gt),.72));for(let ft of[-.95,.95])o.box(gt,ft-.06,ft+.06,.9,m,N+.1,F-.1,Y);for(let ft of[-1,1])ft!==t&&o.box(gt,-.2,.2,.6,.92,...ft<0?[C-.34,C+.6]:[O-.6,O+.34],Y);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:p,tail:f,bg:Z,DC:I,ledP:ct}}}function g1(n){let t=new He,e=M("#2B2D33"),i=M("#43464e"),s=n?8:4;for(let r=0;r<s;r++){let o=Ut(-as/2,as/2,r/s),a=Ut(-as/2,as/2,(r+1)/s),l=r%2?1.46:1.37;t.box(gt,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:i)}return t}function x1(n,t,e,i,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(n-i(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let p=a(Ke(c-.01,-1,1),h),f=a(Ke(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),d=a(c,Math.min(1,h+.01)),_=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],m=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],g=[_[1]*m[2]-_[2]*m[1],_[2]*m[0]-_[0]*m[2],_[0]*m[1]-_[1]*m[0]],C=Math.hypot(...g)||1;return g=g.map(O=>O/C),g[2]>0?g.map(O=>-O):g};return{at:a,N:l,wf:o,shell(c,h,p,f,u){let d=[];for(let _=0;_<=p;_++)d.push(Math.sin((_/p-.5)*Math.PI));for(let _=0;_<h.length-1;_++){let m=h[_],g=h[_+1],C=f((m+g)/2);for(let O=0;O<p;O++)Qe(c,[a(d[O],m),a(d[O+1],m),a(d[O+1],g),a(d[O],g)],[0,.05,-1],C,[l(d[O],m),l(d[O+1],m),l(d[O+1],g),l(d[O],g)]);for(let O of[1,-1]){let N=a(O,m),F=a(O,g),I=m<.1?.6:0;Qe(c,[N,F,[F[0],F[1],u],[N[0],N[1],u]],[O,I,0],C)}}for(let _=0;_<p;_++){let m=a(d[_],0),g=a(d[_+1],0);c.up(m,g,[g[0],g[1],u],[m[0],m[1],u],f(0))}},sheet(c,h,p,f,u=5,d=3){let _=(m,g)=>{let C=Ut(Ut(h[0][0],h[1][0],m),Ut(h[3][0],h[2][0],m),g),O=Ut(Ut(h[0][1],h[1][1],m),Ut(h[3][1],h[2][1],m),g),N=a(C,O),F=l(C,O);return[[N[0]+F[0]*p,N[1]+F[1]*p,N[2]+F[2]*p],F]};for(let m=0;m<u;m++)for(let g=0;g<d;g++){let C=_(m/u,g/d),O=_((m+1)/u,g/d),N=_((m+1)/u,(g+1)/d),F=_(m/u,(g+1)/d);Qe(c,[C[0],O[0],N[0],F[0]],C[1],f,[C[1],O[1],N[1],F[1]])}}}}var _1=n=>t=>{for(let e=0;e<n.length-1;e++)if(t<=n[e+1][0])return Ut(n[e][1],n[e+1][1],Ke((t-n[e][0])/(n[e+1][0]-n[e][0])));return n[n.length-1][1]};function $y(n,t){let e=new He,i=new He,s=new He,r=new He,o=new He,a=new He,l=new He,c=$s/2-.55,h=1.55,p=E=>os+(1-E)*po,f=E=>M(E),u=f("#15181d"),d=f("#33353b"),_=f("#0d141c"),m=f(n.rail),g=f("#50565f"),C=f("#9aa0a8"),O=n.k==="hood",N=n.k==="dual",F=[1,1,1],I=(E,Q=-1)=>{let Y=-c,k=f("#2b2e34");for(let[U,z]of[[-1.4,0],[0,1.4]]){let S=U<0?[U,z]:[U,z];Qe(E,[[S[0],.95,Y+(U<0?.1:-.12)],[S[1],.95,Y+(U<0?-.12:.1)],[S[1],.28,Y+(U<0?-.3:.02)],[S[0],.28,Y+(U<0?.02:-.3)]],[0,0,-1],k);for(let P=0;P<4;P++){let X=(P+.5)/4,B=Ut(S[0],S[1],X),G=Y+(U<0?Ut(.08,-.16,X):Ut(-.16,.08,X))-.06;E.box(gt,B-.05,B+.05,.34,.9,G-.03,G,m)}}E.box(gt,-1.45,1.45,.94,1.06,Y-.02,Y+.4,d),Oa(E,Y,-1,t)},b=(E,Q,Y,k,U,z,S,P,X)=>{let B=p(S),G=p(z);je(E,Q,Y+.004,k-.05,U+.05,B-.05,G+.05,nt(g,.8)),je(E,Q,Y+.009,k,U,B,G,X?f("#33363B"):u);for(let L=0;L<P;L++)if(X){let V=Ut(k,U,(L+.5)/P),q=(U-k)/P*.28;je(E,Q,Y+.02,V-q,V+q,B,G,f("#85888C"))}else{let V=Ut(B,G,(L+.5)/P),q=(G-B)/P*.28;je(E,Q,Y+.02,k,U,V-q,V+q,f("#6d7279"))}};if(!O&&!N){let E=n.k==="aero",Q=E?S=>1.77*Math.pow(Ke((.7-S)/.7),1.9):_1([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),Y=x1(c,h,p,Q,E?1.15:.42,E?2.5:4.5),k=n.lou,U=S=>S<.035?f("#A9ADB3"):f(k?S<.6?n.body:S<.69?n.s1:S<.74?n.body:n.low:S<.58?n.body:S<.66?n.s1:S<.72?n.s2:n.low),z=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];Y.shell(e,z,t?22:12,U,0);for(let S of[1,-1]){let P=(X,B)=>[S*X,B];Y.sheet(i,[P(.05,.1),P(E?.74:.86,.1),P(E?.8:.9,.41),P(.05,.41)],.012,u),Y.sheet(s,[P(.075,.12),P(E?.71:.83,.12),P(E?.77:.87,.39),P(.075,.39)],.022,_),Y.sheet(i,[P(.3,.4),P(.33,.4),P(.5,.17),P(.48,.17)],.05,f("#20242b"),1,3),Y.sheet(i,[P(.52,.6),P(.82,.6),P(.82,.7),P(.52,.7)],.015,u,3,2),Y.sheet(r,[P(.69,.615),P(.79,.615),P(.79,.685),P(.69,.685)],.03,F,2,2),Y.sheet(o,[P(.55,.615),P(.65,.615),P(.65,.685),P(.55,.685)],.03,F,2,2),Y.sheet(i,[P(.3,.8),P(.9,.8),P(.9,.82),P(.3,.82)],.04,m,4,1)}Y.sheet(i,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let S of[-.2,.03])Y.sheet(r,[[S,.48],[S+.17,.48],[S+.17,.56],[S,.56]],.03,F,2,2);for(let S of[1,-1]){let P=L=>-(c-L*po),X=h;Kn(i,S,X+.004,(E?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([L,V])=>[P(L),p(V)]),g),Kn(s,S,X+.01,(E?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([L,V])=>[P(L),p(V)]),_);let B=P(.92),G=P(.68);for(let L of[[B-.02,B],[G,G+.02]])je(i,S,X+.005,L[0]+.02-.02,L[1]+.01,p(.95),p(.09),g);je(i,S,X+.005,G,B,p(.095),p(.085),g),je(s,S,X+.01,G-.12-.46+0,G-.12,p(.36),p(.14),_);for(let L of[G+.09,B-.09-0])Hn(i,S*(X+.06),L+(L===G+.09,0),1.15,2.85,.02,5,m);for(let L of[.5,.78])i.box(gt,...S>0?[1.2,1.6]:[-1.6,-1.2],L-.03,L,B,G,f("#7C7F85"));if(k)for(let L of[1.6,2.05,2.5])b(i,S,X,P(L)+0,P(L)+1.05,.2,.51,t?7:4,0);else b(i,S,X,-5.4,-2.1,.17,.48,t?16:8,1),E||b(i,S,X,-1.55,-.75,.27,.39,4,0);je(i,S,X+.003,-c+3.2,0,p(.972),p(.96),g)}{let S=p(0);i.box(gt,-.95,.95,S-.02,S+.1,-6.6,-3.6,f("#8D9197")),i.box(gt,-.9,.9,S-.02,S+.22,-1.9,0,f("#7f848b")),i.box(gt,-.03,.03,S+.42,S+.47,-5.2,0,f("#4C4F55"));for(let P of[-5,-3.2,-1.4])Hn(i,0,P,S+.08,S+.43,.07,7,f("#7A3A2C"));qn(i,.35,.4,S+.1,-6.9,.07,6,C);for(let P of[-.45,-.2])i.box(gt,P-.05,P+.05,S,S+.12,-8.2,-7.7,f("#c7ccd2"))}i.box(gt,-1.3,1.3,.42,os,-2.9,-1.7,f("#57534F")),i.box(gt,-1.35,1.35,.36,os,-1.4,0,f("#6A6561")),I(i),Qe(e,[[-h,os,-c+.3],[h,os,-c+.3],[h,os,0],[-h,os,0]],[0,-1,0],u);for(let S of[e,i,s])Rd(S)}else{let E=f(n.body),Q=f(n.deck),Y=p(.86),k=(z,S,P,X,B=.95)=>{i.box(gt,z-.02,z+.02,Y+B-.04,Y+B,S,P,m),i.box(gt,z-.015,z+.015,Y+B*.5,Y+B*.5+.03,S,P,m);for(let G=0;G<=X;G++){let L=Ut(S,P,G/X);i.box(gt,z-.02,z+.02,Y,Y+B,L-.02,L+.02,m)}},U=(z,S,P,X,B,G=1)=>{let V=[[z,Y],[z,Ut(Y,S,.22)],[z,p(.6)],[z,p(.51)],[z,p(.36)],[z,p(.34)],[z,S-.28],[z-.084,S-.084],[z-.28,S],[0,S]].filter((q,yt,wt)=>!yt||q[1]>=wt[yt-1][1]);for(let q of[1,-1])for(let yt=0;yt<V.length-1;yt++){let wt=V[yt],ct=V[yt+1],Rt=[(ct[1]-wt[1])*q,wt[0]-ct[0],0],Mt=Math.hypot(Rt[0],Rt[1])||1;if(!(Mt<.001)&&(Qe(e,[[q*wt[0],wt[1],P],[q*ct[0],ct[1],P],[q*ct[0],ct[1],X],[q*wt[0],wt[1],X]],Rt.map(Pt=>Pt/Mt),B(1-((wt[1]+ct[1])/2-os)/po)),G))for(let[Pt,Ot]of[[P,-1],[X,1]])Qe(e,[[q*wt[0],wt[1],Pt],[q*ct[0],ct[1],Pt],[0,ct[1],Pt],[0,wt[1],Pt]],[0,0,Ot],B(1-((wt[1]+ct[1])/2-os)/po))}};e.box(gt,-1.52,1.52,os-.08,Y,-c,c,Q);for(let z of[1,-1])je(i,z,1.525,-c,c,Y-.05,Y-.02,f("#d9dce0"));qn(i,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),i.box(gt,-1.2,1.2,.28,os-.1,-1.1,1.1,f("#4E4A48")),qn(i,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let z of[1,-1])for(let S of[1,-1])for(let P=0;P<3;P++)i.box(gt,...z>0?[1.25,1.56]:[-1.56,-1.25],.42+P*.24,.45+P*.24,S*(c-.45)-.28,S*(c-.45)+.28,m);{let z=new He;I(z),Rd(z);for(let S of["p","n","c"])for(let P of z[S])i[S].push(P)}if(N){let z=q=>f(q<.34?n.body:q<.51?n.w:q<.64?n.ye:n.body),S=q=>f(q<.54?n.cab:q<.67?n.ye:n.body),P=-c+3.35,X=new He,B=new He,G=new He,L=x1(c-.12,1.5,p,_1([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);U(1.18,p(.05),P,-P,z,0),L.shell(X,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,S,P),Qe(X,[[-1.5,Y,P],[1.5,Y,P],[1.5,p(.03),P],[-1.5,p(.03),P]],[0,0,1],f(n.cab));for(let q of[1,-1]){let yt=(ct,Rt)=>[q*ct,Rt],wt=ct=>-(c-ct*po);L.sheet(B,[yt(.05,.13),yt(.82,.13),yt(.86,.43),yt(.05,.43)],.012,u),L.sheet(G,[yt(.08,.15),yt(.79,.15),yt(.83,.41),yt(.08,.41)],.022,_),L.sheet(B,[yt(.3,.42),yt(.33,.42),yt(.5,.2),yt(.48,.2)],.05,u,1,3),L.sheet(B,[yt(.5,.69),yt(.82,.69),yt(.82,.78),yt(.5,.78)],.015,u,3,2),L.sheet(r,[yt(.68,.7),yt(.8,.7),yt(.8,.77),yt(.68,.77)],.03,F,2,2),L.sheet(o,[yt(.53,.7),yt(.64,.7),yt(.64,.77),yt(.53,.77)],.03,F,2,2);for(let[ct,Rt]of[[.4,.6],[.68,.92]])je(B,q,1.505,wt(Rt)-.04-0,wt(ct)+.04-0,p(.44),p(.14),g),je(G,q,1.512,wt(Rt),wt(ct),p(.42),p(.16),_)}L.sheet(B,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let q of[-.19,.03])L.sheet(r,[[q,.57],[q+.16,.57],[q+.16,.65],[q,.65]],.03,F,2,2);for(let[q,yt]of[[X,e],[B,i],[G,s]]){Rd(q);for(let wt of["p","n","c"])for(let ct of q[wt])yt[wt].push(ct)}for(let q of[-1.46,1.46])k(q,P+.1,-P-.1,t?11:7);for(let q of[1,-1]){b(i,q,1.18,-P-3.6,-P-.4,.18,.72,t?16:8,1);for(let yt=0;yt<=6;yt++){let wt=Ut(P+.4,-P-4.1,yt/6);if(je(i,q,1.186,wt-.012,wt+.012,Y,p(.14),g),yt<6&&t)for(let ct=0;ct<5;ct++)je(i,q,1.187,wt+.25,wt+.95,p(.3+ct*.04),p(.315+ct*.04),nt(E,.55))}}let V=p(.05);for(let q of[-3.4,-1.9,3.6])Hn(i,0,q,V-.02,V+.12,.55,t?14:8,nt(E,.75),u);i.box(gt,-.25,.25,V,V+.34,.3,1.2,f("#3E4046"))}else{let z=L=>f(L>=.36&&L<.6?n.band:n.body),S=-c+1.35,P=S+1.35,X=P+2.1,B=c-1.35;U(1.05,p(.1),S,P+.1,z),U(1.15,p(.07),X-.1,B,z);{let V=p(-.03),q=p(.12);for(let yt of[1,-1]){for(let[wt,ct]of[[.12,.36],[.36,.6],[.6,.86]])je(e,yt,1.5,P,X,p(ct),p(wt),z((wt+ct)/2));Qe(e,[[yt*1.5,q,P],[yt*1.5,q,X],[yt*.9,V,X],[yt*.9,V,P]],[yt*.6,.8,0],nt(E,.75));for(let[wt,ct]of[[P+.18,P+.95],[P+1.12,P+1.9]])Kn(i,yt,1.5+.006,Ii(wt-.06,ct+.06,2.6,3.45,.08),f("#E8E4D8")),Kn(s,yt,1.5+.014,Ii(wt,ct,2.66,3.39,.06),_)}e.up([-.9,V,P],[.9,V,P],[.9,V,X],[-.9,V,X],nt(E,.75));for(let[yt,wt]of[[P,-1],[X,1]]){for(let[ct,Rt]of[[.12,.36],[.36,.6],[.6,.86]])Qe(e,[[-1.5,p(Rt),yt],[1.5,p(Rt),yt],[1.5,p(ct),yt],[-1.5,p(ct),yt]],[0,0,wt],z((ct+Rt)/2));Qe(e,[[-1.5,q,yt],[1.5,q,yt],[.9,V,yt],[-.9,V,yt]],[0,0,wt],E);for(let ct of[1,-1]){let Rt=(Pt,Ot)=>ct>0?[Pt,Ot]:[-Ot,-Pt],Mt=wt*.012;for(let[Pt,Ot,ut,Ft]of[[.03,f("#E8E4D8"),i,0],[0,_,s,wt*.008]]){let[Z,ft]=Rt(1.1-Pt,1.42+Pt);Qe(ut,[[Z,2.66-Pt,yt+Mt+Ft],[ft,2.66-Pt,yt+Mt+Ft],[ft,3.38+Pt,yt+Mt+Ft],[Z,3.38+Pt,yt+Mt+Ft]],[0,0,wt],Ot)}}}}for(let[L,V,q]of[[r,S,-1],[a,B,1]]){let yt=p(.16);i.box(gt,-.34,.34,yt-.16,yt+.16,...q<0?[V-.08,V]:[V,V+.08],u);for(let wt of[-.16,.16])L.box(gt,wt-.11,wt+.11,yt-.11,yt+.11,...q<0?[V-.1,V-.08]:[V+.08,V+.1],F)}for(let L of[-.75,.75])o.box(gt,L-.08,L+.08,2,2.16,S-.04,S-.01,F);for(let L of[-1.46,1.46])k(L,X+.1,c-.1,t?9:6),k(L,-c+.1,P-.1,2);for(let L of[-c+.08,c-.08])for(let V of[[-1.46,-.45],[.45,1.46]]){i.box(gt,V[0],V[1],Y+.91,Y+.95,L-.02,L+.02,m);for(let q of V)i.box(gt,q-.02,q+.02,Y,Y+.95,L-.02,L+.02,m)}for(let L of[1,-1]){b(i,L,1.15,B-3,B-.4,.2,.7,t?13:7,1);for(let V=0;V<=7;V++){let q=Ut(X+.3,B-3.4,V/7);if(je(i,L,1.156,q-.012,q+.012,Y,p(.18),g),V<7&&t&&V%2===0)for(let yt=0;yt<6;yt++)je(i,L,1.157,q+.2,q+.85,p(.26+yt*.045),p(.28+yt*.045),nt(E,.5))}}let G=p(.07);for(let L of[B-1,B-2.5])Hn(i,0,L,G-.02,G+.1,.6,t?14:8,nt(E,.75),u);i.box(gt,-.2,.2,G,G+.32,.6,1.4,f("#3E4046")),i.box(gt,-.5,.5,G-.02,G+.12,-1.6,-.4,nt(E,.7))}}return{body:e,det:i,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!O&&!N}}var Fa=1.75,Ld=.54;function jy(n){let t=new He,e=M("#4A4644"),i=M("#8a847e"),s=M("#1d1b1a"),r=n?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];pr(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),pr(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),pr(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-Fa,0,Fa])t.box(gt,...a(1.02,1.22),Ld-.18,.78,l-.24,l+.24,M("#5d5854")),qn(t,...a(1.22,1.27),Ld,l,.13,r,i,s);for(let l of[-Fa/2,Fa/2])for(let c=0;c<(n?4:2);c++)Hn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?i:s);qn(t,...a(1.16,1.3),.86,-2.15,.12,r,M("#33302E")),qn(t,...a(1.16,1.3),.86,2.15,.12,r,M("#33302E"))}return t.box(gt,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function Ky(n){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n.toUpperCase(),512,51,960);let i=new Po(t);return i.colorSpace=zi,i.anisotropy=8,i}var Jc=(()=>{let n=(1+Math.sqrt(5))/2;return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(e=>{let i=Math.hypot(...e);return e.map(s=>s/i)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Xn(n,t,e,i,s,r,o,a){let l=Jc.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,i+c[2]*s*h]});for(let[c,h,p]of Jc.f)n.tri(l[c],l[h],l[p],nt(o,.82+(Jc.v[c][1]+Jc.v[h][1]+Jc.v[p][1])/3*.26))}function $n(n,t,e,i,s,r,o,a,l=0,c=0){for(let p=0;p<5;p++){let f=p/5*6.2832,u=(p+1)/5*6.2832;n.quad([t+Math.cos(u)*r,e,i+Math.sin(u)*r],[t+Math.cos(f)*r,e,i+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,i+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,i+c+Math.sin(u)*o],a)}}var rn=(n,t)=>n[t()*n.length|0];function y1(n,t,e,i,s,r,o,a){let l=nt(M(rn(s.lf,o)),.85+o()*.35);if(r){let p=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,d=a?6:8,_=o()*6,m=[t+f,e+p,i+u];$n(n,t,e,i,p,.2,.13,M("#8a7355"),f,u);for(let g=0;g<d;g++){let C=_+g/d*6.2832,O=Math.cos(C),N=Math.sin(C),F=2.6+o()*.9,I=[m[0]+O*F*.55,m[1]+.55,m[2]+N*F*.55],b=[m[0]+O*F,m[1]-.9-o()*.6,m[2]+N*F],E=.42,Q=[I[0]-N*E,I[1]-.16,I[2]+O*E],Y=[I[0]+N*E,I[1]-.16,I[2]-O*E],k=nt(l,.6);n.tri(m,Q,I,l),n.tri(m,I,Y,l),n.tri(Q,b,I,l),n.tri(I,b,Y,l),n.tri(m,I,Q,k),n.tri(m,Y,I,k),n.tri(Q,I,b,k),n.tri(I,Y,b,k)}return}if(s.pine||s.pop){let p=o();if(p<s.pine){let f=8+o()*9,u=f*.2,d=nt(M(s.lf[o()<.5?0:1]),.8+o()*.35),_=a?5:7;$n(n,t,e,i,f*.25,.25,.2,M("#5a4433"));for(let m=0;m<3;m++){let g=e+f*(.16+m*.25),C=g+f*.36,O=u*(1-m*.26);for(let N=0;N<_;N++){let F=N/_*6.2832,I=(N+1)/_*6.2832;n.tri([t+Math.cos(I)*O,g,i+Math.sin(I)*O],[t+Math.cos(F)*O,g,i+Math.sin(F)*O],[t,C,i],nt(d,1+m*.1))}}return}if(p<s.pine+s.pop){let f=10+o()*7;$n(n,t,e,i,f*.4,.2,.14,M("#8d8573")),Xn(n,t,e+f*.55,i,f*.1,f*.46,nt(M(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;$n(n,t,e,i,h+.6,.22*c,.15*c,M("#6b5138")),Xn(n,t,e+h+1.5*c,i,2.3*c,1.9*c,l,o),a||Xn(n,t+(o()-.5)*2.2*c,e+h+2.5*c,i+(o()-.5)*2.2*c,1.5*c,1.3*c,nt(l,1.12),o)}var Qy=(n,t,e,i,s,r)=>Xn(n,t,e+.35,i,.9+r()*.8,.7+r()*.4,nt(M(rn(s.lf,r)),.9),r),C1=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],tv=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],ev=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function ts(n,t,e,i,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(p,f)=>ne(t,e,p,f);i>0?n.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):n.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function nv(n,t,e,i){let s=5+i()*3.5,r=6+i()*4,o=3+i()*.8,a=i()<.3,l=a?o*1.9:o,c=M(rn(C1,i));n.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),i()<.7?n.gable(e,-s/2-.5,s/2+.5,l,1.5+i()*.9,-r/2-.5,r/2+.5,M(rn(tv,i)),c):(n.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,nt(c,.86)),n.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,M("#23272d")));for(let h=0;h<(a?2:1);h++)for(let p of[1,-1])for(let f of[-r*.27,r*.2])i()<.72&&ts(t,e,p*(s/2+.03),p,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function iv(n,t,e,i){let s=11+i()*9,r=13+i()*13,o=3+(i()*i()*18|0),a=o*3.1,l=M(rn(ev,i));n.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,nt(l,.8)),n.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,nt(l,.88)),n.box(e,-1.8,1.8,a+.7,a+3,-2,2,nt(l,.92)),i()<.4&&n.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,M(rn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],i)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),p=()=>i()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let d of[1,-1])for(let _=0;_<c;_++)if(i()<.78){let m=-r/2+(_+.22)*r/c;ts(t,e,d*(s/2+.04),d,u,u+1.35,m,m+r/c*.56,p())}for(let d=0;d<h;d++)if(i()<.75){let _=-s/2+(d+.22)*s/h,m=_+s/h*.56,g=p(),C=[g,.8*g,.5*g],O=r/2+.04;t.quad(ne(e,_,u,O),ne(e,m,u,O),ne(e,m,u+1.35,O),ne(e,_,u+1.35,O),C),t.quad(ne(e,m,u,-O),ne(e,_,u,-O),ne(e,_,u+1.35,-O),ne(e,m,u+1.35,-O),C)}}}var es=(n,t,e,i,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,p=(c+1)/a*6.2832;n.tri(ne(t,e+Math.cos(p)*s,r,i+Math.sin(p)*s),ne(t,e+Math.cos(h)*s,r,i+Math.sin(h)*s),ne(t,e,o,i),l)}},sv=(n,t,e,i,s,r)=>{let o=(_,m,g)=>[t.x+t.rx*_-t.rz*g,t.y+m,t.z+t.rz*_+t.rx*g],a=o(-e,-1,s),l=o(e,-1,s),c=o(e,i,s),h=o(-e,i,s),p=o(-e,-1,-s),f=o(e,-1,-s),u=o(e,i,-s),d=o(-e,i,-s);n.quad(a,l,c,h,r),n.quad(f,p,d,u,r),n.quad(l,f,u,c,r),n.quad(p,a,h,d,r),n.up(h,c,u,d,nt(r,1.1))},rv=new Set(["mangrove","flamingo","salt"]),Ks=(n,t,e,i)=>{let s=ne(n,t,e,i);return{...n,x:s[0],y:s[1],z:s[2]}},Ds={strawrow(n,t,e){for(let i=0;i<5;i++){let s=i*1.7-3.4;n.box(t,s-.45,s+.45,-.5,.22,-12,12,M("#7a4e34"));for(let r=-11.5;r<12;r+=1.15){n.box(t,s-.34,s+.34,.2,.58,r-.4,r+.4,nt(M("#3f8a3a"),.85+e()*.3));for(let o=0;o<2;o++){let a=e()<.5?-.4:.4,l=r+(e()-.5)*.7;n.box(t,s+a-.09,s+a+.09,.28,.5,l-.09,l+.09,M("#e02b3a"))}}}cs(n,Ks(t,.85*(e()<.5?1:-1),0,(e()-.5)*18),e)},poly(n,t,e){for(let i=0;i<3;i++){let s=i*6.4-6.4;for(let r=0;r<8;r++){let o=r/8*Math.PI,a=(r+1)/8*Math.PI,l=s-Math.cos(o)*3.1,c=s-Math.cos(a)*3.1,h=.8+Math.sin(o)*2.7,p=.8+Math.sin(a)*2.7,f=nt(M("#eef4f4"),r%2?.94:1);n.quad(ne(t,l,h,11),ne(t,c,p,11),ne(t,c,p,-11),ne(t,l,h,-11),f);for(let u of[11,-11]){let d=ne(t,s,.6,u),_=ne(t,l,h,u),m=ne(t,c,p,u);u>0?n.tri(d,m,_,nt(f,.88)):n.tri(d,_,m,nt(f,.88))}}n.box(t,s-3.1,s+3.1,-.6,.8,-11,11,M("#dfe8e8"))}},stall(n,t,e){n.box(t,-2.6,2.6,-.4,1,-.8,.8,M("#a8764a"));for(let i of[-2.5,2.5])for(let s of[-1.4,1.4])n.box(t,i-.06,i+.06,-.4,2.6,s-.06,s+.06,M("#6a4a2e"));for(let i=0;i<6;i++)n.box(t,i-3,i-2,2.6,2.75,-1.7,1.7,M(i%2?"#f6f2ea":"#e02b3a"));for(let i=0;i<12;i++){let s=-2.3+i*.42;n.box(t,s-.15,s+.15,1,1.24,-.4,.4,M("#e02b3a"))}cs(n,Ks(t,0,0,-1.3),e),cs(n,Ks(t,1.2,0,1.6),e)},flowers(n,t,e){let i=["#b85ac8","#f4c63a","#f6f2f8","#e86aa0"],s=i[e()*4|0];for(let r=0;r<46;r++){let o=e()*6.28,a=Math.sqrt(e())*11,l=Math.cos(o)*a,c=Math.sin(o)*a,h=.2+e()*.3;n.box(t,l-h,l+h,-.5,.18+e()*.2,c-h,c+h,M(e()<.7?s:i[e()*4|0]))}},wada(n,t,e){let i=M("#6e675a"),s=M("#8a5a34");n.box(t,-5,5,-1,6,-15,15,i),n.box(t,-4.6,4.6,6,10,-13,13,s);for(let r=0;r<9;r++){let o=r*2.8-11.2;for(let a of[-4.65,4.65])n.box(t,a-.06,a+.06,6.9,9.2,o-.8,o+.8,M("#2e2018"))}n.gable(t,-6,6,10,3,-14.5,14.5,M("#a3482c"),s);for(let r of[-5.05,5.05])n.box(t,r-.06,r+.06,-1,4,-1.9,1.9,M("#241a12")),n.box(t,r-.06,r+.06,4,5,-1.1,1.1,M("#241a12"));for(let r of[-15,15])$n(n,...ne(t,5,-1,r),9.5,2.6,2.1,i);n.box(t,-.08,.08,13,20,-.08,.08,M("#4a3a2a")),n.box(t,-.03,.03,17.6,19.8,.08,3.4,M("#f26a1b"))},buruj(n,t,e){let i=M("#6e675a");$n(n,...ne(t,0,-2,0),10,5,4.1,i),n.box(t,-2.8,2.8,7.8,8.05,-2.8,2.8,nt(i,1.1));for(let s=0;s<10;s++){let r=s*.6283;n.box(Ks(t,Math.cos(r)*3.8,0,Math.sin(r)*3.8),-.55,.55,7.7,9.2,-.55,.55,nt(i,.9+e()*.2))}n.box(t,-1.7,1.7,-2,5,-18,-4,nt(i,.95)),n.box(t,-1.7,1.7,-2,5,4,18,nt(i,.95));for(let s=-17;s<18;s+=2)Math.abs(s)>4&&n.box(t,-1.7,-1.1,5,6.1,s-.6,s+.6,i);n.box(t,-.35,.35,8.3,8.95,-.5,4.6,M("#24262a")),n.box(t,-.07,.07,8,15,-.07,.07,M("#4a3a2a")),n.box(t,-.03,.03,12.7,14.8,.07,2.9,M("#f26a1b"))},chhatri(n,t,e){let i=M("#e0bc92");n.box(t,-3,3,-1,.8,-3,3,nt(i,.9));for(let r=0;r<8;r++){let o=r*.785,a=Math.cos(o)*2.3,l=Math.sin(o)*2.3;n.box(t,a-.16,a+.16,.8,4,l-.16,l+.16,i)}n.box(t,-2.9,2.9,4,4.4,-2.9,2.9,nt(i,1.06));let s=ne(t,0,4.5,0);Xn(n,...s,2.3,2.1,M("#f2e2c6"),()=>.5),n.box(t,-.07,.07,6.4,7.6,-.07,.07,M("#d8a52e"))},palace(n,t,e){let i=M(rn(["#e6a883","#f2e6d0","#e6c49a"],e)),s=nt(i,.72);n.box(t,-8,8,-2,9,-30,30,i),n.box(t,-6,6,9,15,-21,21,nt(i,1.05)),n.box(t,-4,4,15,20,-9,9,i);for(let[r,o,a,l]of[[8.04,1,14,4],[6.04,10,10,13],[-8.04,1,14,4],[-6.04,10,10,13]])for(let c=0;c<a;c++){let h=(c-(a-1)/2)*4.1;n.box(t,r-.06,r+.06,o,l,h-1.05,h+1.05,s),n.box(t,r-.06,r+.06,l,l+.7,h-.6,h+.6,s)}for(let[r,o,a,l]of[[-7,9,-29,2],[7,9,-29,2],[-7,9,29,2],[7,9,29,2],[5,15,-20,1.7],[5,15,20,1.7],[-5,15,-20,1.7],[-5,15,20,1.7],[0,20,0,3.4]]){for(let h of[-.7,.7])for(let p of[-.7,.7])n.box(t,r+l*h-.2,r+l*h+.2,o,o+2.6,a+l*p-.2,a+l*p+.2,i);n.box(t,r-l,r+l,o+2.6,o+3,a-l,a+l,nt(i,1.08));let c=ne(t,r,o+3.1,a);Xn(n,...c,l*.95,l*.9,M("#f6ead4"),()=>.5),n.box(t,r-.07,r+.07,o+3+l*.8,o+4.2+l*.9,a-.07,a+.07,M("#d8a52e"))}},lakepalace(n,t,e){n.box(t,-14,14,-4,1.4,-36,36,M("#d8c6a8")),Ds.palace(n,Ks(t,0,3,0),()=>.5);for(let i=0;i<10;i++){let s=i*7-31.5,r=ne(t,i%2?11:-11,1.4,s);$n(n,...r,2.4,.25,.2,M("#6b5138")),Xn(n,r[0],r[1]+3.4,r[2],1.7,1.6,M("#4f8a44"),e)}},bamboo(n,t,e){for(let i=0;i<16;i++){let s=e()*6.28,r=6+e()*5,o=.5+e()*1.6,a=nt(M(e()<.5?"#8fa84a":"#6e8e3a"),.85+e()*.3),l=Math.cos(s)*.7,c=Math.sin(s)*.7,h=l+Math.cos(s)*o,p=c+Math.sin(s)*o,f=.09,u=ne(t,l-f,-.5,c),d=ne(t,l+f,-.5,c),_=ne(t,h+f,r,p),m=ne(t,h-f,r,p);n.quad(u,d,_,m,a),n.quad(d,u,m,_,a);let g=ne(t,h,r*.86,p);Xn(n,...g,.95,.8,nt(a,.9),e)}},chital(n,t,e){for(let i=0;i<6;i++){let s=Ks(t,(e()-.5)*13,0,(e()-.5)*13);s.y+=.02;let r=M("#b5703a");n.box(s,-.22,.22,.75,1.2,-.6,.6,r);for(let o of[-.15,.15])for(let a of[-.5,.5])n.box(s,o-.05,o+.05,-.3,.78,a-.05,a+.05,nt(r,.8));n.box(s,-.1,.1,1.05,1.75,.5,.72,r),n.box(s,-.11,.11,1.65,1.9,.6,1.05,r);for(let o of[-.4,-.1,.2])n.box(s,-.235,.235,.98,1.06,o,o+.08,M("#f6ecdc"));if(e()<.5)for(let o of[-.1,.1])n.box(s,o*2-.02,o*2+.02,1.9,2.6,.55,.6,M("#6a4a2e")),n.box(s,o*3-.02,o*3+.02,2.25,2.6,.6,.8,M("#6a4a2e"))}},tigers(n,t,e){let i=M("#e8862a"),s=M("#221a14"),r=M("#f8eedc");n.box(t,-.3,.3,.6,1.2,-1,1,i),n.box(t,-.26,.26,.52,.62,-.9,.9,r);for(let o of[-.2,.2])for(let a of[-.8,.8])n.box(t,o-.1,o+.1,-.3,.65,a-.12,a+.12,i);for(let o=0;o<7;o++)n.box(t,-.315,.315,.72,1.215,-.85+o*.28,-.77+o*.28,s);n.box(t,-.27,.27,.85,1.38,1,1.5,i),n.box(t,-.16,.16,.87,1.07,1.5,1.66,r);for(let o of[-.2,.2])n.box(t,o-.07,o+.07,1.36,1.5,1.1,1.2,s);n.box(t,-.05,.05,1,1.1,-1.8,-1,i),n.box(t,-.05,.05,1.05,1.5,-1.9,-1.78,s)},safari(n,t,e){let i=M("#5a7040"),s=M("#1e2022");n.box(t,-.85,.85,.5,1.15,-2.1,2.1,i),n.box(t,-.8,.8,1.15,1.25,.9,2.05,nt(i,1.1)),n.box(t,-.8,.8,1.15,1.7,.8,.86,M("#9ab0b8"));for(let r of[-.8,.8])for(let o of[-1.3,1.35])n.box(t,r-.14,r+.14,0,.75,o-.37,o+.37,s);for(let r=0;r<3;r++)for(let o of[-.4,.4]){let a=.2-r*.85,l=1+r*.18;n.box(t,o-.22,o+.22,l,l+.65,a-.16,a+.16,M(rn(["#c8b48a","#8a9a6a","#d8d0c0","#b8684a"],e))),n.box(t,o-.12,o+.12,l+.67,l+.95,a-.12,a+.12,M("#8a5a3a"))}},fboat(n,t,e){let i=M(rn(["#2f6ea8","#c0392b","#2e8c5a","#e0a63a"],e)),s=M("#f4e9cf"),r=(l,c,h)=>ne(t,l,c,h),o=[[.1,.5,-4.6],[1.05,.1,-2],[1.1,0,1.6],[.5,.2,3.4]],a=[1.5,1.15,1.1,1.25];for(let l of[1,-1])for(let c=0;c<3;c++){let h=r(l*o[c][0],a[c],o[c][2]),p=r(l*o[c+1][0],a[c+1],o[c+1][2]),f=r(l*o[c+1][0]*.45,o[c+1][1],o[c+1][2]),u=r(l*o[c][0]*.45,o[c][1],o[c][2]);n.quad(h,p,f,u,i),n.quad(u,f,p,h,i)}n.up(r(-.9,.85,-2),r(.9,.85,-2),r(.9,.85,2.4),r(-.9,.85,2.4),s),n.box(t,-.5,.5,.2,1.2,3.1,3.5,i),n.box(t,-.06,.06,.6,4.4,-.2,-.08,M("#6a4a2e")),n.box(t,.06,1.2,3.6,4.3,-.17,-.12,M("#ef6c2a"))},trawler(n,t,e){let i=M(rn(["#2f6ea8","#b8433a","#2e8c5a"],e));n.box(t,-2.1,2.1,-1,1.3,-6,6,i),n.gable(t,-2.1,2.1,1.3,.7,-7.6,-6,i,i),n.box(t,-2.2,2.2,1.3,1.6,-6.2,6.1,M("#f4c63a")),n.box(t,-1.4,1.4,1.6,4.1,1.6,4.8,M("#f2efe6")),n.box(t,-1.45,1.45,2.8,3.5,1.5,4.9,M("#2b3a48")),n.box(t,-1.7,1.7,4.1,4.35,1.2,5.2,i),n.box(t,-.1,.1,1.6,8.5,-1.2,-1,M("#6a4a2e")),n.box(t,.1,1.9,7.4,8.4,-1.15,-1.07,M("#ef6c2a"))},seafort(n,t,e){let i=M("#6e6658"),s=16;for(let r=0;r<s;r++){let o=r/s*6.2832,a=(r+1)/s*6.2832,l=Math.cos(o)*62,c=Math.sin(o)*38,h=Math.cos(a)*62,p=Math.sin(a)*38,f=11,u=nt(i,.88+e()*.2);n.quad(ne(t,h,-4,p),ne(t,l,-4,c),ne(t,l,f,c),ne(t,h,f,p),u),n.quad(ne(t,l,-4,c),ne(t,h,-4,p),ne(t,h,f,p),ne(t,l,f,c),nt(u,.8)),$n(n,...ne(t,l,-4,c),17,5.4,4.8,nt(i,.95)),n.up(ne(t,0,9,0),ne(t,l,9,c),ne(t,h,9,p),ne(t,0,9,0),M("#8e9a58"))}n.box(t,-9,4,9,15,-6,5,M("#8a8070"));for(let r=0;r<7;r++){let o=ne(t,(e()-.5)*70,9,(e()-.5)*38);$n(n,...o,5,.3,.2,M("#6b5138")),Xn(n,o[0],o[1]+6,o[2],2.6,2.2,M("#3f7d3a"),e)}n.box(t,-.2,.2,9,30,-.2,.2,M("#4a4038")),n.box(t,.2,7,24.6,29.6,-.06,.06,M("#ff7a1a"))},mangorow(n,t,e){for(let i=0;i<2;i++)for(let s=0;s<4;s++){let r=ne(t,i*8.5-4+e(),-.3,s*8-12+e()),o=nt(M("#34703a"),.85+e()*.3);$n(n,...r,2.4,.34,.24,M("#5f4a36")),Xn(n,r[0],r[1]+4,r[2],3.1,2.4,o,e);for(let a=0;a<9;a++){let l=e()*6.28,c=r[1]+2.4+e()*2.2,h=2.75,p=M(e()<.7?"#f6b52c":"#e8842a"),f=r[0]+Math.cos(l)*h,u=r[2]+Math.sin(l)*h;n.box({x:f,y:c,z:u,rx:1,rz:0},-.17,.17,0,.42,-.17,.17,p)}}},crates(n,t,e){for(let i=0;i<9;i++){let s=i%3*1.25-1.8,r=i<6?0:.62,o=(i<6?i/3|0:.5)*1-.5;n.box(t,s,s+1.1,r,r+.55,o,o+.85,M("#b98a52")),n.box(t,s+.08,s+1.02,r+.5,r+.63,o+.08,o+.77,M("#f6b52c"))}},deepmala(n,t,e){let i=M("#57524e");n.box(t,-2.4,2.4,-1,1.2,-2.4,2.4,nt(i,1.2)),$n(n,...ne(t,0,1.2,0),12,1.5,.7,i);for(let s=0;s<6;s++)for(let r=0;r<8;r++){let o=r*.785,a=1.75-s*.14,l=Math.cos(o)*a,c=Math.sin(o)*a;n.box(t,l-.16,l+.16,2.6+s*1.75,2.85+s*1.75,c-.16,c+.16,M("#c9a45a"))}n.box(t,-.9,.9,13.2,13.7,-.9,.9,nt(i,1.2))},ghats(n,t,e){let i=M("#b5aca0");for(let s=0;s<8;s++)n.box(t,-9+s*1.15,9,-5,-2.6+s*.42,-19,19,nt(i,.8+s*.035));for(let s of[-15,15])n.box(t,-3,1,.4,4.4,s-2,s+2,M("#e9dcc0")),es(n,t,-1,s,2.5,4.4,9.4,8,M("#e88a3c"));for(let s=0;s<14;s++){let r=e()*7|0,o=-8.4+r*1.15,a=-2.6+r*.42,l=(e()-.5)*32;n.box(t,o-.18,o+.18,a,a+1.3,l-.22,l+.22,M(rn(["#c8322e","#f2a81e","#f4f0e6","#2e7aae","#7a3a8a"],e))),n.box(t,o-.12,o+.12,a+1.32,a+1.6,l-.12,l+.12,M("#8a5a3a"))}for(let s of[-8,0,8])n.box(t,-9.6,-9.5,-3,3.2,s,s+.1,M("#6a4a2e")),n.box(t,-9.57,-9.53,2.3,3.2,s+.1,s+1.7,M("#f26a1b"))},cave(n,t,e){let i=M("#6a6656"),s=M("#1d1a15"),r=M("#a39a7e"),o=46,a=24;n.box(t,-16,10,-12,a,-o,o,i,M("#8e8a56")),n.box(t,-16,11.5,7.5,9,-o-2,o+2,nt(i,.8)),n.box(t,-18,7,a,a+9,-o*.7,o*.8,nt(i,1.1),M("#8e944e"));for(let l=0;l<5;l++){let c=(l-2)*17,h=l===2,p=h?7.4:5.4,f=h?13:6.6;if(n.box(t,10,10.1,0,f,c-p,c+p,s),h)for(let u=0;u<6;u++){let d=p*(1-u*u/30);n.box(t,10,10.14,f+u*.8,f+u*.8+.8,c-d*.8,c+d*.8,s)}for(let u=0;u<5;u++){let d=c-p+.6+u*(p*2-1.2)/4;n.box(t,10.1,11.6,0,f,d-.55,d+.55,r),n.box(t,10.1,11.9,f-.9,f,d-.95,d+.95,nt(r,.9))}n.box(t,10,12.2,f,f+1,c-p-.8,c+p+.8,nt(r,.95)),n.box(t,10,13.4,-1.5,0,c-p-1,c+p+1,nt(r,.8))}},mangrove(n,t,e){let i=nt(M(rn(["#3f6e42","#4d7c48","#356238"],e)),.85+e()*.3),s=-.35;for(let r=0;r<5;r++){let o=r*1.257,a=Math.cos(o),l=Math.sin(o),c=ne(t,a*1.1,s-.3,l*1.1),h=ne(t,a*.2,1,l*.2);n.tri(c,[h[0]+.1,h[1],h[2]],[h[0]-.1,h[1],h[2]],M("#5d4a36")),n.tri(c,[h[0]-.1,h[1],h[2]],[h[0]+.1,h[1],h[2]],M("#5d4a36"))}Xn(n,t.x,t.y+1.7,t.z,1.9+e(),1.2+e()*.5,i,e)},salt(n,t,e){for(let i=0;i<5;i++)es(n,t,i%2*3.4-1.7,i*2.6-5,1.5+e()*.5,-.2,1.5+e()*.5,8,nt(M("#f2f4f3"),.92+e()*.08));n.box(t,-5,5,-.6,.05,-8,-7.6,M("#8d7d64")),n.box(t,-5,5,-.6,.05,7.6,8,M("#8d7d64"))},flamingo(n,t,e){for(let i=0;i<9;i++){let s=(e()-.5)*11,r=(e()-.5)*11,o=nt(M("#f3a1b0"),.9+e()*.15),a=e()<.5,l=M("#d9657c");n.box(t,s-.03,s+.03,-.4,.7,r-.06,r,l),n.box(t,s-.03,s+.03,-.4,.7,r+.1,r+.16,l),n.box(t,s-.16,s+.16,.65,1,r-.3,r+.32,o),n.box(t,s-.04,s+.04,a?.15:.95,a?.95:1.5,r-.42,r-.34,o),n.box(t,s-.05,s+.05,a?.1:1.42,a?.2:1.54,r-.6,r-.34,o)}},pylon(n,t,e){let i=M("#8b949c");for(let s of[-2.4,2.4])for(let r of[-2.4,2.4])for(let a=0;a<7;a++){let l=1-a/7*.86;n.box(t,s*l-.11,s*l+.11,a*4.2-1,a*4.2+3.5,r*l-.11,r*l+.11,i)}for(let s=1;s<7;s++){let r=2.4*(1-s/7*.86);for(let o of[-r,r])n.box(t,-r,r,s*4.2-.1,s*4.2+.1,o-.05,o+.05,i);for(let o of[-r,r])n.box(t,o-.05,o+.05,s*4.2-.1,s*4.2+.1,-r,r,i)}for(let s of[20,24,28])n.box(t,-5+(s-20)*.2,5-(s-20)*.2,s,s+.25,-.2,.2,i)},buffalo(n,t,e){Ds.cow(n,t,e,"#33302f")},paddy(n,t,e){for(let i=0;i<4;i++){let s=.05+i*.35,r=i*4.6-9,o=nt(M("#7ccc54"),.9+e()*.2);n.box(t,r,r+4.4,s-2,s,-9,9,o),n.box(t,r-.25,r+.1,s-2,s+.2,-9,9,M("#5c7a3a"));for(let a=0;a<16;a++){let l=r+.5+e()*3.6,c=(e()-.5)*17;n.box(t,l-.1,l+.1,s,s+.45,c-.5,c+.5,nt(o,1.12))}}},fort(n,t,e){let i=M("#5f5a50"),s=26+e()*16,r=44,o=34,a=M("#8f8a58"),l=M("#6b6656"),c=(d,_,m)=>[[-d,m,-_*.5],[-d*.5,m,-_],[d*.5,m,-_],[d,m,-_*.5],[d,m,_*.5],[d*.5,m,_],[-d*.5,m,_],[-d,m,_*.5]].map(g=>ne(t,...g)),h=c(r*2.3,o*2.6,-14).map(d=>t.gy?[d[0],t.gy(d)-3,d[2]]:d),p=c(r*1.2,o*1.2,s*.62),f=c(r,o,s);for(let d=0;d<8;d++){let _=(d+1)%8;n.quad(h[_],h[d],p[d],p[_],nt(a,.9+e()*.14)),n.quad(p[_],p[d],f[d],f[_],nt(l,.86+e()*.2))}for(let d=1;d<7;d++)n.up(f[0],f[d],f[d+1],f[0],nt(a,1.06));for(let d=0;d<8;d++){let _=(d+1)%8,m=f[d],g=f[_],C=Math.max(2,Math.round(Math.hypot(g[0]-m[0],g[2]-m[2])/3));for(let O=0;O<C;O++){let N=(O+.5)/C,F=Ut(m[0],g[0],N),I=Ut(m[2],g[2],N),b={x:F,y:m[1],z:I,rx:(g[0]-m[0])/Math.hypot(g[0]-m[0],g[2]-m[2]),rz:(g[2]-m[2])/Math.hypot(g[0]-m[0],g[2]-m[2]),c:t.c},E=Math.hypot(g[0]-m[0],g[2]-m[2])/C/2;sv(n,b,E,3.4+O%2*.9,.7,nt(i,.9+e()*.2))}$n(n,m[0],m[1]-3,m[2],9,3.4,2.9,nt(i,.95))}n.box(t,-.15,.15,s,s+13,-.15,.15,M("#4a4038"));let u=M("#ff7a1a");for(let d of[0,.05])n.quad(ne(t,.1,s+12.8,d),ne(t,.1,s+8.4,d),ne(t,5.4,s+9,d),ne(t,5.4,s+12.2,d),u,[0,1,0]);n.quad(ne(t,5.4,s+12.2,0),ne(t,5.4,s+9,0),ne(t,.1,s+8.4,0),ne(t,.1,s+12.8,0),u,[0,1,0]),n.box(t,8,14,s,s+4,-3,3,M("#8a8070")),n.gable(t,7.6,14.4,s+4,2,-3.4,3.4,M("#7a4a34"),M("#8a8070"))},sheep(n,t,e){for(let s=0;s<14;s++){let r=(e()-.5)*9,o=(e()-.5)*12,a=e()<.2?M("#4a4038"):nt(M("#ece4d4"),.88+e()*.14);n.box(t,r-.2,r+.2,.3,.8,o-.45,o+.4,a),n.box(t,r-.1,r+.1,.55,.95,o-.7,o-.45,nt(a,.8));for(let l of[-.13,.13])for(let c of[-.32,.28])n.box(t,r+l-.04,r+l+.04,-.1,.32,o+c-.04,o+c+.04,nt(a,.6))}let i=5.6;n.box(t,i-.22,i+.22,0,1.4,-.15,.15,M("#f2ede0")),n.box(t,i-.12,i+.12,1.42,1.66,-.12,.12,M("#8a5a3a")),n.box(t,i-.2,i+.2,1.62,1.84,-.2,.2,M("#c8322e")),n.box(t,i+.36,i+.41,0,1.9,-.02,.03,M("#6a5138"))},cane(n,t,e){let i=5+e()*3,s=8+e()*5,r=2.5+e()*.7;n.box(t,-i,i,-1.2,r*.55,-s,s,nt(M("#5f8f36"),.8));for(let o=-i;o<=i;o+=.95)for(let a=-s;a<=s;a+=1.25){let l=o+(e()-.5)*.5,c=a+(e()-.5)*.6,h=r+e()*.8,p=e()*3.14,f=Math.cos(p)*.55,u=Math.sin(p)*.55,d=nt(M("#7cb046"),.78+e()*.4),_=ne(t,l,h,c),m=ne(t,l+f,r*.5,c+u),g=ne(t,l-f,r*.5,c-u);n.tri(m,_,g,d,[0,1,0]),n.tri(g,_,m,d,[0,1,0]),e()<.22&&n.box(t,l-.07,l+.07,h-.1,h+.7,c-.07,c+.07,M("#e2d8c2"))}},mill(n,t,e){let i=M("#c4c9cc");n.box(t,-10,10,-1,9,-26,10,i);for(let s=0;s<3;s++)n.gable(t,-10.5,10.5,9,3.4,-26+s*12,-14.4+s*12,M("#7a8894"),i);n.box(t,-6,6,-1,14,10,20,nt(i,.9)),$n(n,...ne(t,0,-1,26),44,2.1,1.3,M("#b0654a")),$n(n,...ne(t,0,36,26),3,1.62,1.5,M("#f0ece2"));for(let s=0;s<5;s++)Xn(n,...ne(t,2+s*4,46+s*3.2,26+s*2),2.2+s*1.1,1.6+s*.7,M("#e2e4e4"),e);for(let s=0;s<3;s++)n.box(t,13,16,.6,2.8,-20+s*8,-14.6+s*8,M("#7a9a48")),n.box(t,13.2,15.8,-.2,.6,-20+s*8,-14.6+s*8,M("#3a3f45"))},banana(n,t,e){for(let i=0;i<7;i++){let s=i%3*2.6-2.6+e(),r=(i/3|0)*2.8-2.8+e(),o=1.7+e()*.9,a=ne(t,s,o,r);$n(n,...ne(t,s,-.2,r),o,.17,.13,M("#86935a"));for(let l=0;l<6;l++){let c=l*1.05+e(),h=Math.cos(c),p=Math.sin(c),f=nt(M("#62a84a"),.85+e()*.3),u=[a[0]+h*1.1,a[1]+.9,a[2]+p*1.1],d=[a[0]+h*2.1,a[1]+.1,a[2]+p*2.1],_=[u[0]-p*.35,u[1],u[2]+h*.35],m=[u[0]+p*.35,u[1],u[2]-h*.35];for(let g of[[a,_,m],[a,m,_],[_,d,m],[m,d,_]])n.tri(...g,f,[0,1,0])}}},bullock(n,t,e){for(let s of[-.75,.75]){let r=ne(t,s,0,-2.6);Ds.cow(n,{...t,x:r[0],y:r[1],z:r[2]},e,"#ece6da")}let i=M("#8a6238");n.box(t,-.9,.9,.95,1.1,-.6,2.2,i),n.box(t,-.95,-.88,1.1,1.7,-.6,2.2,i),n.box(t,.88,.95,1.1,1.7,-.6,2.2,i),n.box(t,-.06,.06,.95,1.06,-3,-.5,i),n.box(t,-.85,.85,1.1,2.2,-.4,2.1,M("#9ab45a"));for(let s of[-1.05,1.05])for(let r=0;r<8;r++){let o=r*.785,a=ne(t,s,.8+Math.sin(o)*.75,.8+Math.cos(o)*.75),l=ne(t,s,.8+Math.sin(o+.785)*.75,.8+Math.cos(o+.785)*.75),c=ne(t,s,.8,.8);n.tri(a,l,c,i),n.tri(l,a,c,i)}},vine(n,t,e){let s=8+e()*5;for(let r=0;r<4;r++){let o=r*2.7-4;for(let a=-s;a<=s;a+=3.2)n.box(t,o-.06,o+.06,-.4,1.9,a-.06,a+.06,M("#8a7458"));for(let a=-s;a<s;a+=1.5){let l=1.72+e()*.2,c=nt(M("#5d9440"),.82+e()*.36);n.box(t,o-.85,o+.85,l-.25-e()*.35,l+.16,a,a+1.56,c,nt(c,1.1)),e()<.6&&n.box(t,o+(e()-.5)*.9-.1,o+(e()-.5)*.2+.22,1.05,1.45,a+.5,a+.75,M("#5d3268"))}}},onionshed(n,t,e){let i=M("#7a5c3c");n.box(t,-1.1,1.1,.5,2.1,-6,6,M("#cf7f72"));for(let s=-6;s<=6;s+=.6)for(let r of[-1.16,1.16])n.box(t,r-.05,r+.05,s%1.8<.05?-.4:.45,2.4,s-.06,s+.06,i);n.gable(t,-1.9,1.9,2.4,.8,-6.5,6.5,M("#a2a9ae"),i)},onionrow(n,t,e){for(let i=-5;i<=5;i+=1)for(let s=-7;s<=7;s+=1.15){if(e()<.15)continue;let r=nt(M("#6f9c52"),.85+e()*.35),o=ne(t,i,.48+e()*.15,s),a=ne(t,i,-.1,s-.3),l=ne(t,i,-.1,s+.3);n.tri(o,a,l,r,[0,1,0]),n.tri(o,l,a,r,[0,1,0])}},laterite(n,t,e){let i=M("#a8522e"),s=9+e()*8;for(let r=-s;r<s;r+=1.2)n.box(t,-.28,.28,-.8,1+e()*.16,r,r+1.14,nt(i,.84+e()*.3))},cotton(n,t,e){for(let i=-6;i<=6;i+=1.7)for(let s=-9;s<=9;s+=1.35){let r=nt(M("#6c8a40"),.8+e()*.4),o=i+(e()-.5)*.3,a=s+(e()-.5)*.3,l=.62,c=.95+e()*.3;for(let h=0;h<4;h++){let p=h*1.571+.5,f=p+1.571;n.tri(ne(t,o+Math.cos(f)*l,.1,a+Math.sin(f)*l),ne(t,o+Math.cos(p)*l,.1,a+Math.sin(p)*l),ne(t,o,c,a),nt(r,.85+h*.08))}for(let h=0;h<3;h++){let p=e()*6.28,f=.4+e()*.45,u=.4*(1-f*.4),d=.13,_=o+Math.cos(p)*u,m=a+Math.sin(p)*u,g=[1,1,.97];n.tri(ne(t,_-d,f,m+d),ne(t,_+d,f,m+d),ne(t,_,f+.26,m),g,[0,1,0]),n.tri(ne(t,_+d,f,m-d),ne(t,_-d,f,m-d),ne(t,_,f+.26,m),g,[0,1,0]),n.tri(ne(t,_+d,f,m+d),ne(t,_+d,f,m-d),ne(t,_,f+.26,m),g,[0,1,0]),n.tri(ne(t,_-d,f,m-d),ne(t,_-d,f,m+d),ne(t,_,f+.26,m),g,[0,1,0])}}},factory(n,t,e){let i=M(rn(["#8fa9bd","#c5c9c6","#b88a70","#9fb0a2"],e)),s=16+e()*16,r=10+e()*5;n.box(t,-r,r,-2,6.4,-s,s,i,nt(i,.85));let o=Math.round(s/4),a=2*s/o;for(let l=0;l<o;l++){let c=-s+l*a,h=ne(t,-r,6.4,c),p=ne(t,r,6.4,c),f=ne(t,r,9.2,c),u=ne(t,-r,9.2,c),d=ne(t,-r,6.4,c+a),_=ne(t,r,6.4,c+a),m=M("#9cc4d8"),g=nt(M("#d5dadd"),.95);n.quad(p,h,u,f,m),n.up(u,f,_,d,g),n.tri(h,d,u,i),n.tri(_,p,f,i)}for(let l of[-r-.04,r+.04])n.box(t,l-.03,l+.03,3.6,4.9,-s+1.5,s-1.5,M("#33506a")),n.box(t,l-.05,l+.05,0,3,-2.2,2.2,M("#4c535b"));e()<.5&&$n(n,...ne(t,r-2,6,s-4),11,.6,.5,M("#c9ced2"))},wtank(n,t,e){let i=M("#d9dddd");for(let s of[-2.6,2.6])for(let r of[-2.6,2.6])n.box(t,s-.25,s+.25,-2,16,r-.25,r+.25,nt(i,.85));for(let s of[5,10.5])for(let r of[-2.6,2.6])n.box(t,-2.6,2.6,s,s+.3,r-.12,r+.12,nt(i,.85)),n.box(t,r-.12,r+.12,s,s+.3,-2.6,2.6,nt(i,.85));$n(n,...ne(t,0,16,0),5.5,4.2,4.4,i),es(n,t,0,0,4.6,21.5,23.2,10,nt(i,.92)),$n(n,...ne(t,0,18,0),1.3,4.36,4.4,M("#2a6fb0"))},cow(n,t,e,i){i=M(i||rn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=nt(i,.8);n.box(t,-.32,.32,.75,1.4,-.95,.85,i);for(let o of[-.22,.22])for(let a of[-.8,.7])n.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;n.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,i);for(let o of[-.2,.2])n.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(n,t,e){let i=M("#b58a55"),s=nt(i,.8);n.box(t,-.4,.4,1.5,2.3,-1.2,1.1,i),es(n,t,0,0,.75,2.2,3.1,6,i);for(let r of[-.28,.28])for(let o of[-1,.9])n.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);n.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,i),n.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,i)},rock(n,t,e,i){let s=.7+e()*2.2;Xn(n,t.x,t.y+s*.2,t.z,s*(1+e()*.5),s*.75,nt(M(i||"#857d6e"),.85+e()*.3),e)},turbine(n,t,e){let i=M("#eef1f3"),s=62;for(let r=0;r<8;r++){let o=r/8*6.2832,a=(r+1)/8*6.2832,l=(c,h,p)=>ne(t,Math.cos(c)*h,p,Math.sin(c)*h);n.quad(l(o,2,-2),l(o,1.1,s),l(a,1.1,s),l(a,2,-2),i)}n.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,i),t.c.T.push([t,e()*2])},rotor(n){let t=M("#eef1f3");for(let e=0;e<3;e++){let i=e*2.0944,s=Math.cos(i),r=Math.sin(i),o=(a,l,c)=>[s*a-r*l,r*a+s*l,c];for(let a of[-3.9,-3.6]){let l=[o(0,-1,a),o(9,-1.6,a),o(29,-.2,a),o(29,.2,a),o(0,1,a)];for(let c=1;c<4;c++)a<-3.7?n.tri(l[0],l[c+1],l[c],t):n.tri(l[0],l[c],l[c+1],t)}}},temple(n,t,e){let i=M(rn(["#f0e6d2","#e8b87a","#efe0c8"],e));n.box(t,-4,4,-1,.8,-5,5,nt(i,.85)),n.box(t,-2.6,2.6,.8,4,-3.4,3.4,i);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);n.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,nt(i,s%2?.9:1))}n.box(t,-.35,.35,11.8,12.9,.45,1.15,M("#d8a52e")),n.box(t,-.05,.05,12.9,16,.75,.85,M("#8a6a3a")),n.box(t,.05,1.6,14.9,15.9,.78,.82,M("#e8731f"))},gopuram(n,t,e){let i=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];n.box(t,-7,7,-1,4.5,-4.6,4.6,M("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;n.box(t,-r,r,a,a+1.9,-o,o,M(i[s%5])),n.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,M("#efe2c6"))}n.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,M("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])n.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,M("#e0b23a"))},dome(n,t,e){let i=M("#f6f4ee"),s=(r,o,a)=>ne(t,r,o,a);n.box(t,-7,7,-1,6,-7,7,i),n.box(t,-7.4,7.4,6,6.6,-7.4,7.4,nt(i,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=M(a>2?"#e5b73b":"#f6f4ee");Xn(n,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),es(n,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,M("#d8a52e"))}n.box(t,11.9,12.1,-1,19,-.1,.1,M("#e8731f")),n.box(t,12.1,14,17,18.6,-.04,.04,M("#e8731f"))},church(n,t,e){let i=M("#f7f3ea");n.box(t,-4,4,-1,6,-8,8,i),n.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,M("#b4502e"),i),n.box(t,-2,2,-1,12,-10.5,-7.5,i),es(n,t,0,-9,2.7,12,17,4,M("#b4502e")),n.box(t,-.1,.1,16.8,19,-9.1,-8.9,i),n.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,i)},taj(n,t){let e=M("#f6f1e7"),i=nt(e,.9);n.box(t,-48,48,-2,6,-48,48,i),n.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;n.box(t,o-a/2,o+a/2,c,l+6,-s,s,M("#a9a08f")),n.box(t,-s,s,c,l+6,o-a/2,o+a/2,M("#a9a08f"))}let r=(o,a,l,c,h)=>{let p=l*.92,f=c;for(let u=1;u<=8;u++){let d=u/8,_=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((d-.25)/.75,2)))*1.04),m=c+l*2*d;for(let g=0;g<h;g++){let C=g/h*6.2832,O=(g+1)/h*6.2832,N=(I,b,E)=>ne(t,o+Math.cos(I)*b,E,a+Math.sin(I)*b),F=I=>[Math.cos(I)*.8,.5,Math.sin(I)*.8];n.squad(N(C,p,f),N(C,_,m),N(O,_,m),N(O,p,f),F(C),F(C),F(O),F(O),e)}p=_,f=m}es(n,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,M("#c79a3a"))};n.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,p=(f,u,d)=>ne(t,o+Math.cos(f)*u,d,a+Math.sin(f)*u);n.quad(p(c,2.6,6),p(c,1.9,44),p(h,1.9,44),p(h,2.6,6),e)}r(o,a,2.4,44,8)}}};Object.assign(Ds,{tearow(n,t,e){for(let i=0;i<6;i++){let s=i*2-5;for(let r=-11;r<11;r+=1.8){let o=nt(M("#4f9a3a"),.85+e()*.32);n.box(t,s-.72,s+.72,-.8,.72+e()*.16,r,r+1.62,nt(o,.8),o)}}if(e()<.5)for(let i=0;i<3;i++){let s=Ks(t,(i-1)*2+1-0,0,(e()-.5)*14);cs(n,{...t,...s},e)}},teafac(n,t,e){let i=M("#e8e4d6");n.box(t,-8,8,-2,9,-20,20,i),n.gable(t,-8.8,8.8,9,3.6,-20.8,20.8,M("#4f8a6e"),i);for(let s of[-8.05,8.05])for(let r of[1,5])for(let o=-18;o<18;o+=3)n.box(t,s-.05,s+.05,r,r+2.2,o,o+2,M("#42525c"));$n(n,...ne(t,5,9,-15),9,.8,.6,M("#9a5a42"))},sholawood(n,t,e){for(let i=0;i<11;i++){let s=e()*6.28,r=Math.sqrt(e())*10,o=ne(t,Math.cos(s)*r,-.4,Math.sin(s)*r),a=nt(M(rn(["#2c5a34","#36683a","#285030"],e)),.9+e()*.25),l=2.2+e()*2;$n(n,...o,l+.5,.3,.2,M("#5b4a38")),Xn(n,o[0],o[1]+l+1.4,o[2],3+e(),2.2+e()*.8,a,e)}},toda(n,t,e){let s=M("#b08e54"),r=2.6;for(let o=0;o<8;o++){let a=o/8*Math.PI,l=(o+1)/8*Math.PI;n.quad(ne(t,-Math.cos(a)*r,Math.sin(a)*r-.2,3),ne(t,-Math.cos(l)*r,Math.sin(l)*r-.2,3),ne(t,-Math.cos(l)*r,Math.sin(l)*r-.2,-3),ne(t,-Math.cos(a)*r,Math.sin(a)*r-.2,-3),nt(s,o%2?.92:1));for(let c of[1,-1]){let h=ne(t,0,-.2,c*2.8),p=ne(t,-Math.cos(a)*r,Math.sin(a)*r-.2,c*2.8),f=ne(t,-Math.cos(l)*r,Math.sin(l)*r-.2,c*2.8);c>0?n.tri(h,f,p,M("#7a5a3a")):n.tri(h,p,f,M("#7a5a3a"))}}n.box(t,-.45,.45,-.2,.9,2.7,2.86,M("#1e1610"))},hutk(n,t,e){let i=M("#8a5a34");n.box(t,-3.4,3.4,-2.5,2.6,-4.4,4.4,M("#9a9286")),n.box(t,-4.2,4.2,2.6,5,-5.2,5.2,i);for(let s of[-4.24,4.24])for(let r=-4.4;r<4.6;r+=1.8)n.box(t,s-.05,s+.05,3.1,4.4,r,r+1,M("#2c221a"));n.gable(t,-5,5,5,2.7,-6,6,M("#5e6870"),i)},flags(n,t,e){let i=["#2f6fc0","#f4f4f0","#d8423a","#3e9a4e","#f0c83a"];for(let s=0;s<3;s++){let r=s*3-3;for(let o of[-9,9])n.box(t,r-.08,r+.08,-1,6.4,o-.08,o+.08,M("#6a5a48"));for(let o=0;o<16;o++){let a=(o+.5)/16,l=a*18-9,c=6.2-2.2*Math.sin(a*Math.PI);n.box(t,r-.03,r+.03,c-.75,c,l-.42,l+.42,M(i[(o+s)%5]))}}n.box(t,5,8,-1,1.4,-1.5,1.5,M("#f2efe6")),es(n,t,6.5,0,1.3,1.4,4.2,8,M("#f2efe6")),es(n,t,6.5,0,.4,4,5.8,6,M("#d8a52e"))},terrace(n,t,e){for(let i=0;i<6;i++){let s=.1+i*1.15,r=i*4.4-11,o=nt(M(rn(["#8ec05a","#c8c25a","#6fa84a","#b0903e"],e)),.92+e()*.14);n.box(t,r,r+4.6,s-4,s,-16+i,16-i,M("#7a6a50"),o)}},niger(n,t,e){n.box(t,-9,9,-1,.18,-12,12,M("#6e9a3e"));for(let i=0;i<150;i++){let s=(e()-.5)*17.6,r=(e()-.5)*23.6,o=.5+e()*.45,a=.3+e()*.25;n.up(ne(t,s-a,o,r-a),ne(t,s+a,o,r-a),ne(t,s+a,o,r+a),ne(t,s-a,o,r+a),nt(M("#f6c81e"),.9+e()*.16))}},boulders(n,t,e){let i=9+(e()*7|0);for(let s=0;s<i;s++){let r=s<i*.55?0:s<i*.85?1:2,o=e()*6.28,a=[9,5,1.6][r]*Math.sqrt(e()),l=[4.2,3.3,2.4][r]*(.7+e()*.6),c=ne(t,Math.cos(o)*a,[1.2,5.6,9.4][r],Math.sin(o)*a);Xn(n,c[0],c[1],c[2],l*1.15,l,nt(M(rn(["#b8906c","#c89e78","#a8805e"],e)),.9+e()*.2),e)}},mandapa(n,t,e){let i=M("#b89470");n.box(t,-6,6,-1.5,1,-9,9,nt(i,.85));for(let s of[-5,-1.7,1.7,5])for(let r=-8;r<=8;r+=3.2)n.box(t,s-.36,s+.36,1,4.8,r-.36,r+.36,i);n.box(t,-6.4,6.4,4.8,5.6,-9.4,9.4,nt(i,1.06));for(let s=0;s<5;s++){let r=3-s*.5;n.box(t,-r,r,5.6+s*1.5,7.1+s*1.5,-r,r,nt(i,s%2?.9:1))}},monolith(n,t,e){for(let i=0;i<5;i++){let s=[2.6,4,6.2,3.6,2.2][i];n.box(t,-.35,.35,-1,s,i*1.5-3.6,i*1.5-2.6,nt(M("#747a74"),.85+e()*.25))}n.box(t,1,2.6,.3,.75,-2.4,1.4,M("#7e857c")),n.box(t,1.3,1.6,-.6,.3,-2,1,M("#6e746e"))},l71mum(n,t,e){let i=M("#c8a874"),s=M("#6a7a74");n.box(t,-9,9,-2,15,-34,34,i),n.gable(t,-9.6,9.6,15,4,-34.6,34.6,M("#8a4a34"),i);for(let r of[-31,31,0]){let o=r?22:27,a=r?4.4:6.4;n.box(t,-10,10,-2,o,r-a,r+a,nt(i,1.05)),r?es(n,t,0,r,a*1.2,o,o+9,6,s):(Xn(n,...ne(t,0,o+1,0),7,8,s,()=>.5),es(n,t,0,0,.6,o+8,o+15,5,s))}for(let r of[-9.05,9.05])for(let o=-26;o<=26;o+=3.4)if(Math.abs(o)>7)for(let a of[1.5,7,11.4])n.box(t,r-.04,r+.04,a,a+2.9,o-.95,o+.95,M("#efe0be")),n.box(t,r-.07,r+.07,a,a+2.4,o-.6,o+.6,M("#34343a"))},l71del(n,t,e){let i=M("#b8583e"),s=M("#f2e8d6");n.box(t,-20,20,-2,2.6,-20,20,nt(i,.85)),n.box(t,-12,12,2.6,14,-12,12,i);for(let r of[1,-1])for(let o of[-8,0,8]){let a=o?2:3,l=o?9:12;n.box(t,o-a,o+a,2.6,l,r*12.02-.08,r*12.02+.08,s),n.box(t,r*12.02-.08,r*12.02+.08,2.6,l,o-a,o+a,s),n.box(t,o-a*.6,o+a*.6,2.6,l-1.6,r*12.1-.08,r*12.1+.08,M("#5a2a20")),n.box(t,r*12.1-.08,r*12.1+.08,2.6,l-1.6,o-a*.6,o+a*.6,M("#5a2a20"))}n.box(t,-6.4,6.4,14,17.4,-6.4,6.4,s),Xn(n,...ne(t,0,20.4,0),7,8,s,()=>.5),es(n,t,0,0,.4,27,32,5,M("#d8a52e"));for(let r of[-9.4,9.4])for(let o of[-9.4,9.4])n.box(t,r-1.6,r+1.6,14,16.4,o-1.6,o+1.6,i),Xn(n,...ne(t,r,16.9,o),2,2,s,()=>.5)},l71jai(n,t,e){let i=M("#d8826a"),s=M("#fbe6d8");for(let r=0;r<5;r++){let o=22-r*3.8;n.box(t,-3.6+r*.3,3.6-r*.3,r*4.4-(r?0:2),(r+1)*4.4,-o,o,i),n.box(t,-3.8+r*.3,3.8-r*.3,(r+1)*4.4-.4,(r+1)*4.4,-o,o,s);for(let a of[1,-1])for(let l=-o+1.6;l<o-1;l+=3.2){let c=a*(3.6-r*.3);n.box(t,Math.min(c,c+a*.8),Math.max(c,c+a*.8),r*4.4+.9,r*4.4+3.3,l-.95,l+.95,s),n.box(t,Math.min(c,c+a*.86),Math.max(c,c+a*.86),r*4.4+1.3,r*4.4+2.8,l-.5,l+.5,M("#6a2e28"))}}for(let r of[-5,0,5])Xn(n,...ne(t,0,22.6,r),1.6,1.7,s,()=>.5)},l71kol(n,t,e){let i=M("#f4f0e6"),s=nt(i,.88);n.box(t,-13,13,-2,2,-32,32,s),n.box(t,-10,10,2,14,-28,28,i);for(let r of[-10.3,10.3])for(let o=-26;o<=26;o+=3.2)n.box(t,r-.35,r+.35,2,12.6,o-.45,o+.45,nt(i,1.04));for(let r of[-10.06,10.06])for(let o=-24.4;o<=25;o+=3.2)n.box(t,r-.03,r+.03,3.4,10,o-.8,o+.8,M("#5a6670"));n.box(t,-7,7,14,19,-7,7,i),Xn(n,...ne(t,0,22,0),7.6,8.6,i,()=>.5),es(n,t,0,0,.7,29.5,35,5,s);for(let r of[-25,25])n.box(t,-4,4,14,18,r-3,r+3,i),Xn(n,...ne(t,0,19,r),3.4,3.6,i,()=>.5)},l71blr(n,t,e){for(let[i,s,r]of[[-15,46,"#5e8fac"],[4,66,"#7fb0c4"],[21,38,"#4f7f98"]]){let o=M(r);n.box(t,-9,9,-2,s,i-7.4,i+7.4,o);for(let a=3.6;a<s;a+=3.6)n.box(t,-9.1,9.1,a,a+.5,i-7.5,i+7.5,nt(o,1.25));n.box(t,-6,6,s,s+4,i-4,i+4,nt(o,.8))}},l71hyd(n,t,e){let i=M("#e6d4ac"),s=M("#c8b488");n.box(t,-9,9,11,19,-9,9,i),n.box(t,-9.6,9.6,18.6,19.4,-9.6,9.6,s);for(let r of[-9,9])for(let o of[-9,9]){let a=ne(t,r,-2,o);$n(n,...a,40,2.1,1.6,i);for(let l of[12,20,29])n.box(t,r-2.7,r+2.7,l,l+.8,o-2.7,o+2.7,s);Xn(n,...ne(t,r,39,o),2,2.8,i,()=>.5),es(n,t,r,o,.3,41,45,4,s)}for(let r of[1,-1])for(let o of[-6.6,6.6])n.box(t,o-1.2,o+1.2,-2,11,r*9-.8,r*9+.8,i),n.box(t,r*9-.8,r*9+.8,-2,11,o-1.2,o+1.2,i)},l71baz(n,t,e){let i=M("#d8b888");n.box(t,-2.6,2.6,-2,19,-2.6,2.6,i),n.box(t,-3.2,3.2,19,19.8,-3.2,3.2,nt(i,.85));for(let s of[1,-1])n.box(t,-1.7,1.7,14,17.4,s*2.62-.06,s*2.62+.06,M("#f6f2e6")),n.box(t,s*2.62-.06,s*2.62+.06,14,17.4,-1.7,1.7,M("#f6f2e6")),n.box(t,-.12,.12,15.6,17,s*2.7-.06,s*2.7+.06,M("#22242a")),n.box(t,s*2.7-.06,s*2.7+.06,15.6,17,-.12,.12,M("#22242a"));es(n,t,0,0,4.2,19.8,25,4,M("#a8482e"))}});var v1={mum:{w:["#c9b48c","#b8a07a","#d8c8a4","#a89c8a","#c4a06c"],t:"#f2e8d2",f:[3,5],k:"arch",r:"tile",bal:1,lm:"l71mum"},sub:{w:["#e4e0d6","#c8d2d8","#d8c4b4","#b8c4c8","#e8d8bc"],t:"#8fa0ac",f:[8,18],k:"sq",r:"flat",low:.45},pun:{w:["#e2c6a0","#d8a878","#eadfc8","#c98a64","#e8d2b8"],t:"#8a5a34",f:[4,8],k:"sq",r:"flat",bal:1,lm:"wada"},del:{w:["#b8664a","#d8c4a0","#c47a58","#e2d4bc","#a85a42"],t:"#f0e2c8",f:[2,4],k:"arch",r:"chh",lm:"l71del"},jai:{w:["#d98e72","#e09c80","#cf8266","#e6aa8c","#d88a6a"],t:"#fbede0",f:[2,4],k:"jhar",r:"chh",lm:"l71jai"},kol:{w:["#e2c468","#d8b050","#c8886a","#e8d8a8","#d0a058"],t:"#fbf4e0",f:[3,4],k:"shut",r:"para",bal:1,cl:1,lm:"l71kol"},blr:{w:["#7fa6bc","#9cb8c6","#6a93ac","#d8dcd8","#88aeb8"],t:"#dde8ec",f:[6,14],k:"glass",r:"flat",lm:"l71blr"},che:{w:["#8ec4bc","#f0c8a0","#e8a8a0","#b8d0e4","#f2dc98"],t:"#ffffff",f:[2,4],k:"sq",r:"flat",bal:1,lm:"gopuram"},hyd:{w:["#e6dac2","#d8c8aa","#f0e8d8","#c8b490","#dccdb0"],t:"#fffaee",f:[3,6],k:"arch",r:"para",lm:"l71hyd"},baz:{w:["#e8c890","#a8c8b8","#e4b0a0","#d8d0b8","#c8b8d8"],t:"#8a6a4a",f:[1,3],k:"sq",r:"tile",lm:"l71baz"}};function M1(n,t,e,i,s,r,o,a,l,c){let h=(F,I)=>i>0?[F,I]:[-I,-F],p=-i,f=M(a.t),u=M(rn(a.w,l)),d=M("#38404a"),_=(F,I,b,E,Q,Y)=>{let k=-i*F,U=(z,S)=>ne(e,k,z,S);p>0?n.quad(U(I,Q),U(I,E),U(b,E),U(b,Q),Y):n.quad(U(I,E),U(I,Q),U(b,Q),U(b,E),Y)};if(a.low&&!c&&l()<a.low){for(let F=-s/2;F<s/2-1;F+=4.2){let I=2.6+l()*2.4,b=l()*1.4;n.box(e,...h(b,b+6),-1.5,I,F,F+4,M(rn(["#b87858","#8fa49c","#c8a878","#a88878"],l))),n.box(e,...h(b-.6,b+6.4),I,I+.16,F-.2,F+4.3,M(rn(["#2f78c0","#2f78c0","#8e8478","#3a86c8"],l))),ts(t,e,-i*(-b+.03),p,.9,2,F+1,F+2.3,l()<.7?1:.2)}return}let m=c?3.6:0,g=m+(o-(c?1:0))*3.2,C=a.k==="glass",O=Math.max(2,Math.round(s/(C?3.4:3))),N=s/O;n.box(e,...h(0,r),-2,g,-s/2,s/2,u,nt(u,.8));for(let F=c?1:0;F<o;F++){let I=c?m+(F-1)*3.2:F*3.2;if(C){_(.05,I+.7,I+3.05,-s/2+.2,s/2-.2,M(F%2?"#4f7f9a":"#5e90ac"));for(let b=0;b<O;b++)l()<.5&&ts(t,e,-i*.09,p,I+.9,I+2.8,-s/2+b*N+.2,-s/2+(b+1)*N-.2,.8);continue}n.box(e,...h(-.22,0),I+3.02,I+3.2,-s/2-.15,s/2+.15,f);for(let b=0;b<O;b++){let E=-s/2+(b+.5)*N,Q=a.k==="jhar"?.95:.66;a.k==="jhar"?(n.box(e,...h(-.7,0),I+.6,I+2.5,E-Q,E+Q,f),n.gable(Ks(e,-i*.35,0,E),-.5,.5,I+2.5,.55,-Q,Q,f,f)):a.k==="arch"?(_(.05,I+.7,I+2.45,E-.9,E+.9,f),_(.05,I+2.45,I+2.8,E-.5,E+.5,f)):a.k==="shut"&&(_(.06,I+.7,I+2.4,E-1.15,E-.68,M("#2f6e4a")),_(.06,I+.7,I+2.4,E+.68,E+1.15,M("#2f6e4a")));let Y=a.k==="jhar"?.74:.09;_(Y,I+.85,I+2.35,E-Q*.72,E+Q*.72,d),l()<.62&&ts(t,e,-i*(Y+.03),p,I+.85,I+2.35,E-Q*.72,E+Q*.72,1),!c&&l()<.16&&n.box(e,...h(-.55,0),I+.5,I+1.1,E+.75,E+1.45,M("#dde2e2"))}if(a.bal&&F&&l()<.6){n.box(e,...h(-1.1,0),I-.02,I+.12,-s/2+.4,s/2-.4,nt(u,.85)),n.box(e,...h(-1.12,-1.04),I+.95,I+1.05,-s/2+.4,s/2-.4,M(a.cl?"#3a4a44":"#7a5438"));for(let b=-s/2+.4;b<s/2-.3;b+=1.1)n.box(e,...h(-1.12,-1.04),I+.1,I+1,b-.03,b+.03,M(a.cl?"#3a4a44":"#7a5438"));if(!c)for(let b=-s/2+1;b<s/2-1.4;b+=1.5)l()<.6&&_(1.16,I+.1,I+1,b,b+1,M(rn(["#e05a4a","#f2c84a","#4a8ac8","#f4f0e8","#5aa06a"],l)))}}if(a.cl&&c)for(let F=0;F<=O;F++)n.box(e,...h(-1.3,-.95),0,g,-s/2+F*N-.17,-s/2+F*N+.17,f);if(a.r==="tile"){let F=s/2+.4,I=ne(e,-i*.7,g,F),b=ne(e,-i*.7,g,-F),E=ne(e,i*r/2,g+2.7,-F),Q=ne(e,i*r/2,g+2.7,F),Y=ne(e,i*(r+.6),g,F),k=ne(e,i*(r+.6),g,-F),U=M(rn(["#a8482e","#9a4a35","#b0583a"],l));n.up(I,b,E,Q,U),n.up(Y,k,E,Q,nt(U,.9));for(let[z,S,P]of[[I,Y,Q],[b,k,E]])n.tri(z,S,P,u),n.tri(S,z,P,u)}else if(n.box(e,...h(-.25,r+.2),g,g+.5,-s/2-.2,s/2+.2,f),a.r==="chh")for(let F of[-s*.38,0,s*.38]){let I=F?.9:1.4,b=ne(e,i*1.7,g+.5+I*2,F);for(let E of[-I,I])for(let Q of[-I,I])n.box(Ks(e,i*1.7,0,F),E-.12,E+.12,g+.5,g+.5+I*1.8,Q-.12,Q+.12,u);n.box(Ks(e,i*1.7,0,F),-I-.25,I+.25,g+.5+I*1.8,g+.7+I*1.8,-I-.25,I+.25,f),Xn(n,b[0],b[1]+I*.35,b[2],I*1.05,I*.95,f,()=>.5)}else if(a.r==="para"){n.box(e,...h(-.2,.1),g+1.3,g+1.5,-s/2-.2,s/2+.2,f);for(let F=-s/2;F<=s/2;F+=1.2)n.box(e,...h(-.15,.05),g+.5,g+1.3,F-.12,F+.12,f)}else n.box(e,...h(r*.4,r*.4+3),g+.5,g+3,-1.6,1.6,nt(u,.9)),n.box(e,...h(1.4,2.8),g+.5,g+2,s*.2,s*.2+1.4,M("#1f242a"));if(c)for(let F=-s/2+.3;F+2.8<s/2+.2;F+=3.2)ts(t,e,-i*.05,p,.25,2.5,F,F+2.8,l()<.8?1:.2),_(.03,.2,2.55,F,F+2.8,M("#4a4238")),n.box(e,...h(-1.1,0),2.72,2.84,F-.1,F+2.9,M(rn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],l))),n.box(e,...h(-.14,0),2.9,3.55,F,F+2.8,M(a.k==="jhar"?"#fbede0":rn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],l))),a.k==="jhar"&&_(.17,3.12,3.34,F+.5,F+2.3,M("#8a3a2a"));else for(let F of[-s*.36,s*.3])n.box(e,...h(-.16,0),-1,g,F-.08,F+.08,M("#6e6458"))}function b1(n,t,e){let i=e(),s=M(rn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=M("#15181c"),o=M("#27313d");if(i<.34){let a=M("#e9c21d"),l=M("#2c7a3a");n.box(t,-1.25,1.2,.35,1,-.62,.62,l),n.box(t,-1.2,.75,1,1.72,-.6,.6,a),n.box(t,.72,1.05,1.02,1.6,-.5,.5,o),n.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])n.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(i<.8){n.box(t,-2,2,.35,.95,-.82,.82,s),n.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])n.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{n.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),n.box(t,1.7,3.2,.6,2.4,-1.05,1.05,M("#d97a1e")),n.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])n.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var ri=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],Ui=["#8a5a3a","#a06c48","#6f4730"];function cs(n,t,e){let i=.92+e()*.14;n.box(t,-.17,.17,0,.82*i,-.11,.11,M(rn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),n.box(t,-.23,.23,.8*i,1.42*i,-.14,.14,M(rn(ri,e))),n.box(t,-.11,.11,1.44*i,1.7*i,-.11,.11,M(rn(Ui,e)),M("#1c1a1a")),e()<.4&&n.box(t,.3,.62,0,.6,-.16,.16,M(rn(["#2f4a6a","#7a3434","#333333"],e)))}function ys(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new Po(i);return s.colorSpace=zi,s}var ov=()=>{let n=ys(256,256,t=>{let e=Lf(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let i=0;i<5200;i++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let i=0;i<4;i++){let s=i*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return n.wrapS=n.wrapT=Co,n},S1=(n,t)=>ys(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",xo(e,n.toUpperCase(),384,50,710,58),xo(e,t,384,98,600,32)}),av=(n,t)=>ys(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let i=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==n?(i(t,52,52),i(n.toUpperCase(),112,44)):i(n.toUpperCase(),82,56)}),cv=()=>{let n=ys(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[i,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return n.mapping=Ra,n},Ba='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',xo=(n,t,e,i,s,r)=>{do n.font=`700 ${r}px ${Ba}`,r-=2;while(n.measureText(t).width>s&&r>12);n.fillText(t,e,i)},lv=(n,t)=>ys(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==n?(xo(e,t,224,40,420,52),xo(e,n.toUpperCase(),224,94,420,46)):xo(e,n.toUpperCase(),224,66,420,60)}),hv=(n,t)=>ys(1024,64,e=>{e.fillStyle=n,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Ba}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),fv=()=>ys(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)}),zo={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},uv=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],ls=(n,t,e,i,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=i[0]-t[0],p=i[1]-t[1],f=i[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],_=s[2]-t[2],m=Math.hypot(a,l,c)<1e-6?[p*_-f*d,f*u-h*_,h*d-p*u]:[l*f-c*p,c*h-a*f,a*p-l*h];m[0]*(t[0]+i[0]-2*o[0])+m[1]*(t[1]+i[1]-2*o[1])+m[2]*(t[2]+i[2]-2*o[2])<0?n.quad(s,i,e,t,r):n.quad(t,e,i,s,r)},Dd=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,i,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],p=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],_=h*d-p*u,m=p*f-c*d,g=c*u-h*f,C=Math.hypot(_,m,g)||1,O=[t,e,i,s],N=[[r,o],[a,o],[a,l],[r,l]];for(let F of[0,1,2,0,2,3])this.p.push(...O[F]),this.n.push(_/C,m/C,g/C),this.u.push(...N[F])}get empty(){return!this.p.length}geo(){let t=new Zn;return t.setAttribute("position",new dn(this.p,3)),t.setAttribute("normal",new dn(this.n,3)),t.setAttribute("uv",new dn(this.u,2)),t}};function dv(n,t=.27){let e=new He,i=M("#17181b"),s=M("#b8bec6"),r=M("#50565e");qn(e,-t/2,t/2,0,0,.5,n,i,M("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];qn(e,...a(t/2,t/2+.012),0,0,.31,n,s,s),qn(e,...a(t/2+.012,t/2+.02),0,0,.2,n,r,r),qn(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(gt,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var Da={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},pv="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",Rf=n=>{let t=M(n).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},mv=(n,t)=>"#"+new sn(n).multiplyScalar(t).getHexString();function gv(n,t,e,i,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,p=l-c,f=g=>l-g*p,u=(g,C,O,N,F)=>{n.fillStyle=F;let I=i(g),b=i(C);n.fillRect(Math.min(I,b),s(N),Math.abs(b-I),s(O)-s(N))},d=(g,C,O,N,F,I,b,E)=>{let Q=k=>i(a*(1-k)),Y=k=>s(f(k));n.fillStyle=E,n.beginPath(),n.moveTo(Q(0),Y(g)),n.bezierCurveTo(Q(O[0]),Y(O[1]),Q(N[0]),Y(N[1]),Q(F[0]),Y(F[1])),n.bezierCurveTo(Q(I[0]),Y(I[1]),Q(b[0]),Y(b[1]),Q(0),Y(C)),n.closePath(),n.fill()},_=t.wy[0],m=Rf(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,_-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(pv,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),d(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),d(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),d(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),d(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,m);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),d(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),d(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let g=Rf(o[0])>.75;u(0,a,c,l,o[0]),g?d(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,mv(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,g?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),d(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,m);else{u(0,a,c,l,o[0]);let g=c+(_-c)*.62,C=o[2]||o[1];u(0,a,c,g,C),u(0,a,g,g+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&d(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(g-c)*.55,Math.min(.32,(g-c)*.55),t.ax[1]-t.ax[0]-1.2,Rf(C)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let g of t.ax)n.fillStyle="#0c0e11",n.beginPath(),n.arc(i(g),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),n.fill()}var xv=(n,t,e)=>{let i=e?2048:1024,s=i/4,r=ys(i,i*.625,o=>{o.textAlign="center",o.textBaseline="middle",n.truck||[1,-1].forEach((h,p)=>{o.save(),o.beginPath(),o.rect(0,p*s,i,s),o.clip();let f=i/n.L,u=s/(n.H-n.y0),d=g=>h>0?i-g*f:g*f,_=g=>p*s+(n.H-g)*u;gv(o,n,t,d,_,(g,C,O,N,F,I)=>{if(!g)return;o.save(),o.translate(d(C),_(O)),o.scale(f/u,1),o.fillStyle=I;let b=N*u*1.1;do o.font=`800 ${b}px ${Ba}`,b-=2;while(o.measureText(g).width*(f/u)>F*f&&b>8);o.fillText(g,0,0),o.restore()}),o.restore()});let a=s*2,l=i*.125,c=i/4;(t.signs||[]).forEach(([h,p,f,u=2],d)=>{f&&(o.fillStyle=f,o.fillRect(d*c,a,c,l)),o.save(),o.translate((d+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=p;let _=l*.68;do o.font=`800 ${_}px ${Ba}`,_-=2;while(o.measureText(h).width>c*.92*u/2&&_>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},Or=n=>[n/4+.002,.002,(n+1)/4-.002,.198];function I1(n,t,e,i,s,r,o){let{W:a,H:l,y0:c,wy:h}=n,[p,f,u]=n.nose,d=l-.3,_=n.van?h[0]-.12:n.truck?h[0]:h[0]-.25,m=Math.min(d-.02,n.truck?h[1]+.05:Math.max(h[1],n.wy2?n.wy2[0]:0)+.12),g=[[a,c],[a,Math.min(c+.35,_-.1)],[a,_],[a,m],[a,d],[a-.04,d+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],C=g.length,O=[0,(c+l)/2,0],N=-e/2,F=(k,U)=>{let z=k<0?p:.22,S=k<0?u:.14,P=U*Math.PI/2,X=S*(1-Math.cos(P)),B=z*Math.sin(P),G=k<0?f:.06;return g.map(([L,V])=>{let q=fn(_-.05,l,V);return[L*(a-X)/a,V>d?V-X*.55:V<c+.1?V+X*.15:V,k*(e/2-z+B*(1-G*q))]})},I=k=>[-k[0],k[1],k[2]],b=[0,.4,.7,.88,1],E=(k,U)=>(U<0?i:r)(k);for(let k of[-1,1]){let U=F(k,0);for(let z=1;z<b.length;z++){let S=F(k,b[z]);for(let P=0;P<C-1;P++){let X=(g[P][1]+g[P+1][1])/2,B=P===2&&z>(k<0?1:3)&&!(k>0&&n.truck),G=B?t.gk:P>=5?s:E(X,k),L=B?t.gls:t.body;ls(L,U[P],S[P],S[P+1],U[P+1],G,O),ls(L,I(U[P]),I(S[P]),I(S[P+1]),I(U[P+1]),G,O)}U=S}for(let z=0;z<C-1;z++){let S=(g[z][1]+g[z+1][1])/2,P=z===2&&!(k>0&&n.truck);ls(P?t.gls:t.body,U[z],U[z+1],I(U[z+1]),I(U[z]),P?t.gk:z>=5?s:E(S,k),[0,U[z][1],0])}}t.front=k=>N+p*f*fn(_-.05,l,k);let Q=F(-1,0),Y=F(1,0);for(let k=o?4:0;k<C-1;k++){let U=k>=5?s:i((g[k][1]+g[k+1][1])/2);ls(t.body,Q[k],Y[k],Y[k+1],Q[k+1],U,O),ls(t.body,I(Q[k]),I(Y[k]),I(Y[k+1]),I(Q[k+1]),U,O)}if(ls(t.body,Q[0],Y[0],I(Y[0]),I(Q[0]),M("#15181c"),O),o){let k=N+p,U=e/2-.22,z=P=>1-.4*(l-P)/(l-c),S=P=>(P-N)/e;t.tx.add([a,c,U],[a,c,k],[a,d,k],[a,d,U],[1-S(U),.6,1-S(k),z(d)]),t.tx.add([-a,c,k],[-a,c,U],[-a,d,U],[-a,d,k],[S(k),.2,S(U),z(d)-.4])}}var Cf=()=>({body:new He,det:new He,gls:new He,glow:new He,lamp:new He,tail:new He,amb:new He,tx:new Dd,gk:M("#1d2833")}),jc=(n,t,e,i,s,r,o,a)=>{let l=[t*e,r,i],c=[t*e,r,s],h=[t*e,o,s],p=[t*e,o,i];t>0?n.quad(c,l,p,h,a):n.quad(l,c,h,p,a)};function P1(n,t,e,i){let{W:s,H:r,y0:o}=t,a=n.det,l=M("#1a1d22"),c=M("#b9c0c8"),h=-e/2,p=n.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(gt,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,i||M("#2a2e34"));for(let _ of[1,-1]){let m=(C,O)=>_>0?[C,O]:[-O,-C];a.box(gt,...m(s-.56,s-.2),f-.02,f+.2,p(f)-.03,p(f)+.2,c),n.lamp.box(gt,...m(s-.53,s-.35),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]),n.amb.box(gt,...m(s-.32,s-.23),f+.02,f+.17,p(f)-.045,p(f)-.02,[1,1,1]);let g=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(gt,...m(s-.08,s+.28),g,g+.04,h+.12,h+.17,l),a.box(gt,...m(s+.14,s+.32),g-(u?.02:.42),g+(u?.2:.03),h+.1,h+.2,l)}a.box(gt,-.42,.42,f+.02,f+.17,p(f)-.02,p(f)+.1,l);for(let _=0;_<3;_++)a.box(gt,-.4,.4,f+.04+_*.045,f+.055+_*.045,p(f)-.03,p(f),c);a.box(gt,-.26,.26,o-.02,o+.1,h-.105,h-.08,M("#f2c230"));let d=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let _ of[-.5,.3]){let m=p(d)-.02,g=p(d+.55)-.02;a.quad([_,d+.02,m],[_-.03,d+.02,m],[_+.3,d+.55,g],[_+.33,d+.55,g],l)}}function If(n,t,e,i,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n.det.box(gt,...o(s-.32,s-.06),i,i+.46,e-.04,e+.03,M("#2a1416")),n.tail.box(gt,...o(s-.3,s-.08),i+.2,i+.43,e+.03,e+.045,[1,1,1]),n.amb.box(gt,...o(s-.3,s-.08),i+.03,i+.17,e+.03,e+.045,[1,1,1])}n.det.box(gt,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,M("#2a2e34"))}function _v(n,t){let e=Cf(),{L:i,W:s,H:r,y0:o,wy:a}=n,l=t.kind,c=t.cl,h=-i/2,p=M("#12161b"),f=M("#263544"),u=M(c[0]),d=Lf(91+i*10|0),_=e.det,m=a[0],g=M(c[1]||c[0]),C=M(c[2]||c[1]||c[0]),O=l==="ord"?U=>U<m-.3?u:g:n.st?U=>U<m-.35?C:u:()=>u,N=l==="ord"||l==="ecity"?g:nt(u,Rf(c[0])>.6?.97:1.12);I1(n,e,i,O,N,O,!0),P1(e,n,i);let F=[a].concat(n.wy2?[n.wy2]:[]),I=(n.w[1]-n.w[0])/n.n,b=!!n.wy2,E=t.ac||b;for(let U of[1,-1])for(let[z,S]of F){let P=(V,q,yt,wt,ct,Rt,Mt)=>jc(V,U,q,h+yt,h+wt,ct,Rt,Mt),X=(V,q)=>U<0&&n.dr.find(yt=>q>yt[0]-.02&&V<yt[1]+.02),B=(V,q)=>{if(n.strip||P(_,s+.006,V-.04,q+.04,z-.05,S+.05,p),P(e.gls,s+.012,V,q,z,S,nt(f,.85+d()*.4)),P(e.glow,s+.024,V,q,z,S,nt([1,.82,.52],.45+d()*.45)),!b&&d()<.8){let yt=Ut(V,q,.35+d()*.3),wt=nt(M(rn(Ui,d)),.62),ct=nt(M(rn(ri,d)),.5),Rt=z+(S-z)*.42;P(_,s+.016,yt-.2,yt+.2,z,Rt-.02,ct),P(_,s+.016,yt-.1,yt+.1,Rt,Rt+.25,wt),P(_,s+.018,yt-.11,yt+.11,Rt+.17,Rt+.27,nt(p,1.3))}if(E){let yt=nt(M(b?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);P(_,s+.02,V,V+(q-V)*.16,z,S,yt),P(_,s+.02,q-(q-V)*.16,q,z,S,yt)}if(n.bars){P(_,s+.02,(V+q)/2-.02,(V+q)/2+.02,z,S,M("#b9c0c8"));for(let yt of[.22,.4])P(_,s+.02,V,q,z+(S-z)*yt,z+(S-z)*yt+.025,M("#b9c0c8"))}};if(n.strip)for(let[V,q]of U>0?[[n.nose[0],n.w[1]]]:[[n.nose[0],n.dr[0][0]]].concat(n.dr.map((yt,wt)=>[yt[1],n.dr[wt+1]?n.dr[wt+1][0]:n.w[1]])))q-V>.05&&P(_,s+.006,V,q,z-.07,S+.07,p);for(let V=0;V<n.n;V++){let q=n.w[0]+V*I+.05,yt=n.w[0]+(V+1)*I-.05,wt=X(q,yt);wt?wt[0]-q>.35?B(q,wt[0]-.06):yt-wt[1]>.35&&B(wt[1]+.06,yt):B(q,yt)}let G=n.nose[0]*.8,L=(U<0?n.dr[0][0]:n.w[0])-.08;L-G>.4&&z===m&&(P(_,s+.01,G,L,z-.05,S+.05,p),P(e.gls,s+.016,G+.05,L-.05,z,S,f))}let Q=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[U,z]of n.dr){let S=h+U,P=h+z,X=(V,q,yt,wt,ct,Rt,Mt)=>jc(V,-1,q,yt,wt,ct,Rt,Mt),B=z-U,G=Math.max(1,Math.round((n.fl-o)/.28));X(_,s+.026,S-.05,P+.05,o-.02,Q+.05,M("#31363d")),X(_,s+.029,S,P,o,Q,M("#0b0d10"));for(let V=0;V<G;V++)X(_,s+.031,S,P,o+V*(n.fl-o)/G+.2,o+V*(n.fl-o)/G+.25,M("#9aa1a9"));X(e.glow,s+.033,S,P,o,Q,[.5,.42,.28]);let L=(V,q)=>{let yt=new He,wt=l==="ord"||n.van?n.st?C:u:p,ct=n.van||n.bars?m:.75,Rt=(Mt,Pt,Ot,ut,Ft,Z,ft)=>yt.box(gt,Ot,ut,Mt,Pt,q>0?Ft:-Z,q>0?Z:-Ft,ft);return Rt(o+.02,Q,-.025,.025,0,V,wt),Rt(ct+.05,Q-.1,-.035,-.025,.09,V-.09,f),Rt(o+.14,Math.max(o+.3,ct-.12),-.035,-.025,.09,V-.09,n.van||n.bars?nt(wt,.85):f),Rt(ct-.02,ct+.4,-.07,-.035,V-.12,V-.09,M("#f2c230")),yt};B>1.05?e.doors.push([S,L(B/2-.01,1),1],[P,L(B/2-.01,-1),-1]):e.doors.push([S,L(B,1),1])}e.gate=n.dr.map(([U,z])=>h+(U+z)/2);let Y=(U,z,S,P,X)=>_.box(gt,-U,U,r-.02,r+z,h+S,h+P,X),k=M("#8b929b");if(n.carrier||n.rack){let U=i*(n.carrier?.42:n.van?.4:.24),z=i-.35,S=s-.14,P=n.carrier?.32:.26,X=n.carrier?k:p;for(let L of[.1,P]){for(let V of[1,-1])_.box(gt,V*S-.02,V*S+.02,r+L-.04,r+L,h+U,h+z,X);for(let V of[U,z])_.box(gt,-S,S,r+L-.04,r+L,h+V-.02,h+V+.02,X)}for(let L=U;L<=z+.01;L+=(z-U)/6){for(let V of[1,-1])_.box(gt,V*S-.02,V*S+.02,r-.08,r+P,h+L-.02,h+L+.02,X);_.box(gt,-S,S,r+.06,r+.1,h+L-.03,h+L+.03,X)}let B=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let L=U+.2;L<z-.7;){let V=.5+d()*.5;if(d()<(n.carrier?.45:.8)){let q=-S+.12+d()*.5;_.box(gt,q,Math.min(S-.08,q+.6+d()*.6),r+.1,r+.32+d()*.34,h+L,Math.min(h+z-.05,h+L+V),M(rn(B,d)))}L+=V+.08}let G=i/2+.05;for(let L of[.35,.75])_.box(gt,L-.02,L+.02,o+.6,r+.1,G-.02,G+.03,X);for(let L=o+.75;L<r;L+=.32)_.box(gt,.35,.75,L,L+.035,G-.01,G+.03,X)}if(n.tanks){for(let U of[-.75,-.25,.25,.75])_.box(gt,U-.2,U+.2,r,r+.32,-2.4,2,nt(M("#d3d8dd"),U>0?1:.95));_.box(gt,-1,1,r-.02,r+.12,-2.6,2.2,k)}if(n.pod){let U=M(n.pod);Y(s-.2,.34,i*.18,i*.46,U),Y(s-.2,.34,i*.5,i*.76,U);for(let z of[1,-1])for(let S of[.2,.52])for(let P=0;P<4;P++)jc(_,z,s-.19,h+i*S+P*.7,h+i*S+P*.7+.5,r+.08,r+.26,p)}else t.ac&&!n.van&&(Y(s-.35,.24,i*.4,i*.66,nt(N,.94)),Y(s-.5,.1,i*.12,i*.2,nt(N,.9)));if(n.bull){for(let U of[-.5,0,.5])_.box(gt,U-.03,U+.03,o-.1,o+.75,h-.2,h-.14,p);for(let U of[.1,.45,.75])_.box(gt,-s+.2,s-.2,o+U-.03,o+U+.03,h-.2,h-.14,p)}n.batt&&_.box(gt,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,M("#39424d")),If(e,n,i/2,o+.25);{let U=i/2+.012,z=s-.42;_.quad([-z,m+.05,U],[z,m+.05,U],[z,a[1],U],[-z,a[1],U],p),e.gls.quad([-z+.06,m+.1,U+.006],[z-.06,m+.1,U+.006],[z-.06,a[1]-.05,U+.006],[-z+.06,a[1]-.05,U+.006],f),e.tx.add([-.3,o+.7,U+.01],[.3,o+.7,U+.01],[.3,o+.88,U+.01],[-.3,o+.88,U+.01],Or(0))}if(!n.van){let U=r-.36,z=r-.1,S=e.front,P=Math.min(.95,s-.35),X=S(U)-.04,B=(G,L,V,q,yt,wt)=>G.quad([L,V,yt],[-L,V,yt],[-L,q,yt],[L,q,yt],wt);_.box(gt,-P-.06,P+.06,U-.03,z+.03,X+.004,X+.5,p),e.led=[[P,U,X],[-P,U,X],[-P,z,X],[P,z,X]]}return e.wh=n.ax.map((U,z)=>({z:h+U,x:s-.15,dual:n.dual[z]})),[{o:e,L:i,off:0,h:i*.28}]}function yv(n,t,e){let{L:i,W:s,H:r,y0:o,cab:a}=n,l=t.kind,c=t.cl,h=!!n.tr,p=h?6.1:i,f=M("#1b1e23"),u=M("#3a3f47"),d=M("#b9c0c8"),_=M(c[2]||"#f28c28"),m=-p/2,g=Cf(),C=Cf(),O=m+a/2;I1(n,C,a,()=>_,nt(_,1.05),()=>nt(_,.85),!1),P1(C,n,a,l==="truck"?M("#c0392b"):null);for(let k of["body","det","gls","glow","lamp","tail","amb"]){let U=C[k],z=g[k];for(let S=0;S<U.p.length;S+=3)z.p.push(U.p[S],U.p[S+1],U.p[S+2]+O);for(let S of U.n)z.n.push(S);for(let S of U.c)z.c.push(S)}let N=g.det;for(let k of[1,-1]){let U=(z,S,P,X,B,G,L)=>jc(z,k,S,P,X,B,G,L);U(N,s+.008,m+.42,m+a-.4,n.wy[0]-.05,n.wy[1]+.05,f),U(g.gls,s+.014,m+.48,m+a-.46,n.wy[0],n.wy[1],M("#2b3b4a"));for(let z of[m+.4,m+a-.4])U(N,s+.008,z,z+.03,o+.1,n.wy[1],nt(_,.6));N.box(gt,...k>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,m+.5,m+1.1,d),U(N,s+.008,m+.36,m+a-.1,o+.5,o+.56,l==="truck"?M("#f2c230"):nt(_,.75))}for(let k of[-.45,.45])N.box(gt,k-.07,k+.07,.72,.95,m+.6,p/2-.1,u);if(N.box(gt,s-.62,s-.06,.42,.92,m+a+.25,m+a+1.35,d),N.box(gt,-s+.06,-s+.55,.45,.9,m+a+.25,m+a+.95,u),g.wh=n.ax.map((k,U)=>({z:m+k,x:s-.14,dual:n.dual[U]})),l==="truck"){let k=m+a+.12,U=i/2,z=1.02,S=2.75,P=7,X=(U-k)/P,B=M(c[0]),G=M("#f2c230"),L=M("#c0392b");N.box(gt,-s,s,z-.14,z,k,U,M("#2a7a3a")),g.body.box(gt,-s+.03,s-.03,z,S,k,U,B);for(let q of[1,-1]){let yt=(wt,ct)=>q>0?[s-.03+wt,s-.03+ct]:[-s+.03-ct,-s+.03-wt];for(let wt=0;wt<=P;wt++){let ct=k+wt*X;N.box(gt,...yt(0,.05),z,S+.04,Math.max(k,ct-.05),Math.min(U,ct+.05),G)}for(let wt of[z+.02,z+.58,z+1.14,S-.06])N.box(gt,...yt(0,.045),wt,wt+.08,k,U,wt>S-.1?L:G);for(let wt=0;wt<P;wt++)for(let ct=0;ct<3;ct++){let Rt=k+(wt+.5)*X,Mt=z+.36+ct*.56,Pt=.16,Ot=q*(s-.012);ls(N,[Ot,Mt-Pt,Rt],[Ot,Mt,Rt+Pt],[Ot,Mt+Pt,Rt],[Ot,Mt,Rt-Pt],(wt+ct)%2?G:L,[0,Mt,Rt])}}let V=M(t.load||"#66793a");for(let q=0;q<6;q++){let wt=Ut(k+.06,U-.1,q/6),ct=Ut(k+.06,U-.1,(q+1)/6),Rt=Mt=>.62*Math.sqrt(Ke(Math.min(Mt,1-Mt)*4.8+.15));for(let Mt=0;Mt<9;Mt++){let Pt=ft=>{let Dt=Math.PI*ft/9;return[-Math.cos(Dt)*(s-.02),Math.pow(Math.sin(Dt),.6)]},Ot=Pt(Mt),ut=Pt(Mt+1),Ft=Rt(q/6),Z=Rt((q+1)/6);ls(g.body,[Ot[0],S+Ot[1]*Ft,wt],[ut[0],S+ut[1]*Ft,wt],[ut[0],S+ut[1]*Z,ct],[Ot[0],S+Ot[1]*Z,ct],nt(V,.9+.16*((q+Mt)%2)),[0,1.5,(wt+ct)/2])}}for(let q of[k+.06,U-.1])g.body.box(gt,-s+.1,s-.1,S-.1,S+.22,q-.02,q+.02,nt(V,.85));return N.box(gt,-s+.05,s-.05,r-.02,r+.42,m+.35,m+.5,L),g.tx.add([s-.14,r+.05,m+.34],[-s+.14,r+.05,m+.34],[-s+.14,r+.36,m+.34],[s-.14,r+.36,m+.34],Or(1)),N.box(gt,-s+.02,s-.02,z+.05,S,U-.02,U+.03,G),N.box(gt,-s+.12,s-.12,z+.62,S-.1,U+.03,U+.04,B),g.tx.add([-s+.15,z+.14,U+.045],[s-.15,z+.14,U+.045],[s-.15,z+.56,U+.045],[-s+.15,z+.56,U+.045],Or(0)),g.tx.add([-.7,z+1.02,U+.045],[.7,z+1.02,U+.045],[.7,z+1.42,U+.045],[-.7,z+1.42,U+.045],Or(2)),If(g,{...n,y0:.72},U,.56,1.1),[{o:g,L:p,off:0,h:2.6}]}N.box(gt,-.5,.5,.95,1.12,m+3.9,m+5.1,f),N.box(gt,-s+.1,s-.1,r,r+.7,m+.9,m+1.9,nt(_,1.02)),If(g,{...n,y0:.72},p/2,.6,1.1);let F=Cf(),I=F.det,b=n.tr,E=-b/2,Q=b/2;for(let k of[-.5,.5])I.box(gt,k-.09,k+.09,.98,1.24,E+.2,Q-.05,u);let Y=n.tx.map(k=>E+k);for(let k of[1,-1]){let U=(z,S)=>k>0?[z,S]:[-S,-z];for(let z of[.62,.85])I.box(gt,...U(s-.085,s-.035),z,z+.08,E+3.4,Y[0]-.75,d);I.box(gt,...U(.64,.76),.2,1,E+2.6,E+2.75,u);for(let z of Y)I.box(gt,...U(s-.42,s),1.1,1.14,z-.6,z+.6,f)}if(l==="cont"){let k=M(c[0]),U=1.28,z=3.98,S=1.22,P=(B,G,L)=>B>0?[S+G,S+L]:[-S-L,-S-G];F.body.box(gt,-S,S,U,z,E,Q,k,nt(k,1.12));let X=e?46:24;for(let B of[1,-1]){for(let V=0;V<X;V++){let q=E+.25+(V+.5)*(b-.5)/X;jc(I,B,S+.02,q-.06,q+.06,U+.14,z-.14,nt(k,.82))}for(let V of[E,Q-.16])I.box(gt,...P(B,0,.03),U,z,V,V+.16,nt(k,.7));for(let V of[U,z-.13])I.box(gt,...P(B,0,.03),V,V+.13,E,Q,nt(k,.7));let G=B>0?[1.9,-4.6]:[-4.6,1.9],L=B>0?[-1,-4.2]:[-4.2,-1];F.tx.add([B*(S+.034),2.75,G[0]],[B*(S+.034),2.75,G[1]],[B*(S+.034),3.6,G[1]],[B*(S+.034),3.6,G[0]],Or(1)),F.tx.add([B*(S+.034),2.15,L[0]],[B*(S+.034),2.15,L[1]],[B*(S+.034),2.5,L[1]],[B*(S+.034),2.5,L[0]],Or(2))}for(let B of[-.8,-.25,.25,.8])I.box(gt,B-.02,B+.02,U+.1,z-.1,Q+.01,Q+.05,d);I.box(gt,-.01,.01,U,z,Q,Q+.015,f)}else{let k=e?24:14,U=t.lpg?1.15:.98,z=t.lpg?1.15:1.22,S=1.32+U,P=M(c[0]),X=M(c[1]),B=[[E,.02],[E+.06,.62],[E+.22,.88],[E+.5,1],[Q-.5,1],[Q-.22,.88],[Q-.06,.62],[Q,.02]];for(let G=0;G<B.length-1;G++)for(let L=0;L<k;L++){let V=(ct,Rt)=>{let Mt=ct/k*6.2832;return[Math.sin(Mt)*z*B[Rt][1],S+Math.cos(Mt)*U*B[Rt][1],B[Rt][0]]},q=ct=>{let Rt=ct/k*6.2832,Mt=G<3?-.6:G>3?.6:0,Pt=1-Math.abs(Mt)*.4;return[Math.sin(Rt)*Pt,Math.cos(Rt)*Pt,Mt]},yt=Math.cos((L+.5)/k*6.2832),wt=yt<.02&&yt>-.4?X:P;F.body.squad(V(L,G),V(L,G+1),V(L+1,G+1),V(L+1,G),q(L),q(L),q(L+1),q(L+1),wt)}for(let G of[1,-1]){let L=G*(z+.02),V=G>0?[2.6,-2.6]:[-2.6,2.6],q=G>0?[Q-.9,Q-1.9]:[Q-1.9,Q-.9];F.tx.add([L*.99,S+.1,V[0]],[L*.99,S+.1,V[1]],[L*.93,S+.5,V[1]],[L*.93,S+.5,V[0]],Or(1)),F.tx.add([L,S-.38,q[0]],[L,S-.38,q[1]],[L,S+.02,q[1]],[L,S+.02,q[0]],Or(2))}for(let G=0;G<5;G++){let L=E+1+G*(b-2)/4;I.box(gt,-.8,.8,1.2,1.5,L-.08,L+.08,u)}if(!t.lpg){I.box(gt,-.3,.3,S+U-.02,S+U+.05,E+.6,Q-.6,d);for(let G=0;G<4;G++)Hn(I,0,E+1.6+G*(b-3.2)/3,S+U,S+U+.16,.24,12,d,d)}for(let G of[-.22,.22])I.box(gt,G-.02,G+.02,1.2,S+U,Q+.02,Q+.06,d);for(let G=1.35;G<S+U;G+=.3)I.box(gt,-.22,.22,G,G+.03,Q+.02,Q+.06,d)}return If(F,{...n,y0:.72},Q,.6,1.15),F.tx.add([-.3,.9,Q+.065],[.3,.9,Q+.065],[.3,1.08,Q+.065],[-.3,1.08,Q+.065],Or(0)),F.wh=Y.map(k=>({z:k,x:s-.14,dual:1})),[{o:g,L:p,off:i/2-p/2,h:1.6},{o:F,L:b,off:-i/2+b/2,h:3.4}]}function $c(n,t,e,i){let s=M("#15181c"),r=M("#27313d"),o=(f,u,d)=>{for(let _ of f)for(let m of[d,-d])n.box(t,_-u,_+u,0,u*2,m-.1,m+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=M(rn(a,e)),c=(f,u,d)=>{for(let _ of[u,-u])n.box(t,f-.02,f+.02,d,d+.14,_-.1,_+.1,M("#d8322b"))};if(i==="auto"){let f=M("#e9c21d"),u=M("#2c7a3a");return n.box(t,-1.25,1.2,.35,1,-.62,.62,u),n.box(t,-1.2,.75,1,1.72,-.6,.6,f),n.box(t,.72,1.05,1.02,1.6,-.5,.5,r),n.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),n.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(i==="scoot"){n.box(t,-.75,.6,.35,.75,-.13,.13,l),n.box(t,.45,.65,.5,1.05,-.1,.1,l),n.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])n.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return n.box(t,-.35,.05,.78,1.35,-.22,.22,M(rn(ri,e))),n.box(t,-.28,0,1.38,1.66,-.13,.13,M(rn(["#23272d","#c0392b","#eceff1"],e))),n.box(t,-.1,.35,.6,.8,-.2,.2,M("#2b3240")),e()<.5&&(n.box(t,-.75,-.4,.8,1.35,-.2,.2,M(rn(ri,e))),n.box(t,-.7,-.44,1.38,1.62,-.12,.12,M("#1c1a1a"))),[.66,0,.85]}if(i==="car"||i==="jeep"){let f=i==="jeep",u=f?.25:0,d=f?2.15:1.95;n.box(t,-d,d,.3+u*.3,.9+u,-.82,.82,l);let _=[[-d+.15,.9+u],[d-.95,.9+u],[d-1.55,1.45+u*1.4],[-d+(f?.2:.7),1.45+u*1.4]],m=(C,O)=>ne(t,_[C][0],_[C][1],O*(C<2?.76:.66)),g=ne(t,0,1.1,0);return ls(n,m(0,1),m(1,1),m(2,1),m(3,1),r,g),ls(n,m(0,-1),m(1,-1),m(2,-1),m(3,-1),r,g),ls(n,m(1,-1),m(1,1),m(2,1),m(2,-1),r,g),ls(n,m(0,-1),m(0,1),m(3,1),m(3,-1),r,g),ls(n,m(3,-1),m(3,1),m(2,1),m(2,-1),l,g),o([-d+.7,d-.75],f?.36:.31,.76),c(-d-.01,.62,.62+u),[d+.01,.6,.62+u]}if(i==="van")return n.box(t,-2.3,1.9,.35,2,-.85,.85,l),n.box(t,1.9,2.35,.35,1.2,-.82,.82,l),n.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),n.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(i==="bus"){let f=rn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);n.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,M(f[0])),n.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,M(f[1])),n.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)n.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,M(f[1]));return n.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=M(rn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),p=M(rn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,d=(f+1)/8*6.2832,_=(m,g)=>ne(t,g,1.95+Math.cos(m)*.9,Math.sin(m)*1.1);ls(n,_(u,-4),_(d,-4),_(d,1.4),_(u,1.4),nt(M("#d9dde2"),.9+.1*(f%2)),ne(t,-1.3,1.95,0))}n.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,M("#c9ced4")),n.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else n.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),n.box(t,-4,1.5,.78,.95,-1.1,1.1,s),n.box(t,-4.02,-4,1.1,2.6,-1,1,nt(h,.8));return n.box(t,1.6,3.5,.6,2.6,-1.12,1.12,p),n.box(t,3.5,3.53,1.6,2.4,-1,1,r),n.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var Pf=55,w1=n=>n<0||Oe(n,44)<.15?null:{s:(n+.15+Oe(n,41)*.6)*Pf,l:Oe(n,42)<.6},Na=(n,t="#0b6b3a",e=512,i=192)=>ys(e,i,s=>{s.fillStyle=t,s.fillRect(0,0,e,i),s.strokeStyle="#ffffff",s.lineWidth=i*.03,s.strokeRect(i*.05,i*.05,e-i*.1,i*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",n.forEach((r,o)=>xo(s,r,e/2,i*(o+.5+.12)/(n.length+.24),e-i*.3,i*.72/n.length))}),vv=(n,t,e)=>ys(96,128,i=>{i.fillStyle="#f4f2ea",i.fillRect(0,0,96,128),i.fillStyle=e,i.fillRect(0,0,96,44),i.fillStyle="#1b1b1e",i.textAlign="center",i.textBaseline="middle",xo(i,n,48,66,86,20),xo(i,String(t),48,102,80,36)}),Mv=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
.r3-fl{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;white-space:nowrap}.r3-fl[hidden]{display:none}.r3-foc{min-height:44px;border-radius:12px;padding:0 10px;font:inherit;background:rgba(255,255,255,.12);color:inherit;border:1px solid rgba(255,255,255,.25)}.r3-foc option{color:#111}.r3-c{flex:none;display:grid;grid-template-columns:repeat(9,62px);gap:2px}.r3 .r3-c button{min-height:44px;padding:0;border-radius:12px;background:transparent;font-weight:600;font-size:13px;color:rgba(255,255,255,.88)}.r3 .r3-c button:hover{background:rgba(255,255,255,.1)}.r3 .r3-c button[aria-pressed=true]{background:#fff;color:#10172e}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,bv={vb:{p:1.98,w:1.74,h:.43,r:.13,wl:"#ece9e2",fr:"#23272e",st:"#2d568c",s2:"#d98a35",fl:"#6b7078",seat:"chair",blind:"#b9b4a8"},ac:{p:1.72,w:1.36,h:.36,r:.1,wl:"#e8e0cf",fr:"#3b3f46",st:"#3c5f8c",s2:"#f1ede3",fl:"#75695a",seat:"chair",cur:"#9a5140"},slp:{p:2.5,w:1.34,h:.42,r:.06,wl:"#ddd6bf",fr:"#8d949b",st:"#2c5f8e",fl:"#7a746a",seat:"berth",bars:[.17,.34,.51,.68],sill:1},emu:{p:1.72,w:1.34,h:.37,r:.06,wl:"#e2e6e1",fr:"#868e95",st:"#3d7d88",s2:"#3d7d88",fl:"#82867f",seat:"bench",bars:[.16,.32,.48],rail:1},metro:{p:2.1,w:1.84,h:.46,r:.17,wl:"#eef1f3",fr:"#23272e",st:"#b5bdc4",fl:"#8f959b",seat:"long",rail:1},coach:{p:1.85,w:1.72,r:.1,wl:"#dcdad5",fr:"#1f2329",st:"#4a3550",s2:"#f1ede3",fl:"#55504c",seat:"chair",cur:"#7a5a6a"},cbus:{p:1.6,w:1.46,r:.08,wl:"#dfe2e3",fr:"#2a2f36",st:"#2f6f8f",s2:"#2f6f8f",fl:"#6b7076",seat:"bench",rail:1},bus:{p:1.5,w:1.34,r:.06,wl:"#d9d4c6",fr:"#5b626a",st:"#8d3d36",s2:"#8d3d36",fl:"#6e675d",seat:"bench",bars:[.2,.38],mul:1},cab:{p:2.5,w:1.42,r:.1,h:.36,wl:"#9aa0a5",fr:"#23272e",st:"#3a3f47",fl:"#4c5056",seat:"",one:1}};function Sv(n,t,e,i){let s=bv[n],r=new He,o=new He,a=new He,l=M(s.wl),c=M(s.fr),h=M(s.st),p=i?i[0]:e-s.h,f=i?i[1]:e+s.h,u=i?f+.34:e+1,d=i?Math.min(p-.75,e-1.1):e-1.28,_=-.3,m=.1,g=s.one?_-s.p/2:-5.2,C=s.one?_+s.p/2:3.1,O=(E,Q,Y,k,U,z,S)=>r.box(gt,E,Q,Y,k,U,z,S),N=(E,Q,Y,k=[1,1,1,1])=>{let U=S=>nt(Q,k[S]),z=r.c.length;r.quad(E[0],E[1],E[2],E[3],Q,Y),[0,1,2,0,2,3].forEach((S,P)=>{let X=U(S);r.c[z+P*3]=X[0],r.c[z+P*3+1]=X[1],r.c[z+P*3+2]=X[2]})},F=E=>{let Q=Math.sin(E*127.1+3.7)*43758.5453;return Q-Math.floor(Q)},I=(E,Q)=>{let Y=s.r+Q,k=[],U=s.w/2+Q,z=p-Q,S=f+Q;for(let[P,X,B]of[[E+U-Y,S-Y,0],[E-U+Y,S-Y,1],[E-U+Y,z+Y,2],[E+U-Y,z+Y,3]])for(let G=0;G<=6;G++){let L=(B+G/6)*Math.PI/2;k.push([P+Math.cos(L)*Y,X+Math.sin(L)*Y])}return k},b=(E,Q,Y)=>{let k=Q*(t-m),U=Q*t,z=I(E,0),S=I(E,.028),P=E-s.p/2,X=E+s.p/2,B=p-.16,G=f+.13,L=z.length,V=[-Q,0,0],q=wt=>{let ct=Math.floor(wt/7);return[ct===0||ct===3?X:P,ct<2?G:B]};for(let wt=0;wt<L;wt++){let ct=(wt+1)%L,Rt=S[wt],Mt=S[ct],Pt=q(wt),Ot=q(ct);N([[k,Rt[1],Rt[0]],[k,Mt[1],Mt[0]],[k,Ot[1],Ot[0]],[k,Pt[1],Pt[0]]],l,V,[.97,.97,.84,.84]);let ut=z[wt],Ft=z[ct],Z=k-Q*.012;N([[Z,ut[1],ut[0]],[Z,Ft[1],Ft[0]],[Z,Mt[1],Mt[0]],[Z,Rt[1],Rt[0]]],c,V,[1.15,1.15,.95,.95]),N([[Z,Rt[1],Rt[0]],[Z,Mt[1],Mt[0]],[k,Mt[1],Mt[0]],[k,Rt[1],Rt[0]]],c,V,[.8,.8,.8,.8]);let ft=(ut[1]+Ft[1])/2,Dt=ft<e-.2?1.12:ft>e+.2?.62:.86;N([[Z,ut[1],ut[0]],[Z,Ft[1],Ft[0]],[U,Ft[1],Ft[0]],[U,ut[1],ut[0]]],hi(l,c,.35),V,[Dt*.85,Dt*.85,Dt,Dt])}N([[k,d,P],[k,d,X],[k,B,X],[k,B,P]],nt(l,.9),V,[.5,.5,.9,.9]),N([[k,G,P],[k,G,X],[k-Q*.04,u-.18,X],[k-Q*.04,u-.18,P]],l,V,[.84,.84,.78,.78]);let yt=k-Q*(s.sill?.07:.045);if(r.box(gt,Math.min(yt,k),Math.max(yt,k),B+.06,B+.085,P,X,nt(l,.98)),!!Y){if(s.bars)for(let wt of s.bars){let ct=p+wt;r.box(gt,t-.047,t-.037,ct,ct+.01,E-s.w/2,E+s.w/2,M("#9aa2a9"))}if(s.mul&&r.box(gt,t-.07,t-.03,p,f,E+s.w*.24,E+s.w*.24+.03,c),s.blind&&(O(t-m-.02,t-m+.03,f-.085,f+.05,E-s.w/2-.02,E+s.w/2+.02,M(s.blind)),O(t-m-.026,t-m+.036,f-.1,f-.085,E-s.w/2-.02,E+s.w/2+.02,nt(M(s.blind),.8))),s.cur){let wt=M(s.cur);O(t-m-.075,t-m-.06,f+.07,f+.085,P,X,M("#b9b2a2"));for(let ct of[-1,1]){let Pt=E+ct*(s.w/2+.03);for(let Ot=0;Ot<9;Ot++){let ut=Pt-ct*Ot*.17/9,Ft=Pt-ct*(Ot+1)*.17/9,Z=t-m-.04-(Ot%2?.045:0),ft=t-m-.04-(Ot%2?0:.045),Dt=Ot%2?1.02:.74;N([[Z,p-.08,ut],[ft,p-.08,Ft],[ft,f+.08,Ft],[Z,f+.08,ut]],wt,[-1,0,0],[Dt*.82,Dt*.82,Dt,Dt])}}}if(!s.bars){let wt=t-.03,ct=(Rt,Mt)=>[wt,Ut(p,f,Mt),E+s.w*(Rt-.5)];for(let[Rt,Mt,Pt]of[[.62,.1,.5],[.75,.035,.36]])o.quad(ct(Rt,0),ct(Rt+Mt,0),ct(Rt+Mt+.16,1),ct(Rt+.16,1),[Pt,Pt,Pt],[-1,0,0]);for(let Rt=0;Rt<70;Rt++){let Mt=E+(F(Rt+E*9)-.5)*s.w,Pt=p+F(Rt*3.1+5)*(f-p),Ot=.012+F(Rt*7.7)*.05,ut=.0028+F(Rt*1.9)*.003,Ft=.5+F(Rt*5.3)*.4;for(let Z of[0,f-p])a.quad([wt-.004,Pt+Z,Mt],[wt-.004,Pt+Z,Mt+ut],[wt-.004,Pt+Z+Ot,Mt+ut+Ot*.5],[wt-.004,Pt+Z+Ot,Mt+Ot*.5],[Ft,Ft,Ft],[-1,0,0])}}}};if(s.one)b(_,1,1),N([[t-m,u,g],[t-m,u,C],[t-1.5,u+.06,C],[t-1.5,u+.06,g]],nt(l,.8),[0,-1,0]);else{for(let k=-2;k<=1;k++){let U=_+k*s.p;if(U-s.p/2<C&&U+s.p/2>g-s.p)for(let z of[1,-1])b(U,z,z>0)}let E=_-2.5*s.p,Q=_+1.5*s.p,Y=t-m;N([[-Y,d,E],[Y,d,E],[Y,d,Q],[-Y,d,Q]],M(s.fl),[0,1,0],[.6,.6,.8,.8]);for(let k of[1,-1])N([[k*(Y-.04),u-.18,E],[k*(Y-.04),u-.18,Q],[k*(Y-.36),u,Q],[k*(Y-.36),u,E]],l,[0,-1,0],[.8,.8,.9,.9]);N([[-Y+.36,u,E],[Y-.36,u,E],[Y-.36,u,Q],[-Y+.36,u,Q]],l,[0,-1,0],[.9,.9,.96,.96]);for(let k of[-Y*.42,Y*.42])N([[k-.05,u-.006,E],[k+.05,u-.006,E],[k+.05,u-.006,Q],[k-.05,u-.006,Q]],[1.25,1.22,1.12],[0,-1,0]);for(let[k,U]of[[E,1],[Q,-1]]){N([[-Y,d,k],[Y,d,k],[Y,u,k],[-Y,u,k]],l,[0,0,U],[.6,.6,.86,.86]);let z=k+U*.01;N([[-.36,d,z],[.36,d,z],[.36,d+1.95,z],[-.36,d+1.95,z]],c,[0,0,U],[1.5,1.5,1.9,1.9]),N([[-.2,d+1,z+U*.01],[.2,d+1,z+U*.01],[.2,d+1.75,z+U*.01],[-.2,d+1.75,z+U*.01]],M("#9fb4c4"),[0,0,U])}if(s.seat==="chair"||s.seat==="bench"){let k=s.seat==="bench",U=k?.98:1.17,z=k?1.05:1,S=[[t-m-.5,t-m-.06],[t-m-.98,t-m-.54]],P=M(s.s2),X=S.concat(S.map(([B,G])=>[-G,-B])).filter(([B,G])=>t>1.45||Math.abs(B+G)/2>.3);for(let B=1;B<5;B++){let G=.12-z*B-.06;if(G<E+.3)break;for(let[L,V]of X){O(L,V,d+.38,d+U-.1,G-.09,G,h);for(let yt=0;yt<16;yt++){let wt=yt/16,ct=(yt+1)/16,Rt=(1-Math.sqrt(1-wt*wt))*.62;O(L+Rt*.16,V-Rt*.16,d+U-.1+wt*.1,d+U-.1+ct*.1,G-.085,G-.005,h)}k?O(L+.02,V-.02,d+U+0,d+U+.03,G-.07,G-.04,M("#b7bec4")):(O(L+.05,V-.05,d+U-.24,d+U-.02,G-.095,G+.006,P),O(L+.06,V-.06,d+.66,d+.9,G,G+.022,M("#70757c")),O(L+.18,V-.18,d+.9,d+.925,G,G+.03,c),O(L+.04,V-.04,d+.42,d+.6,G,G+.016,nt(h,.7))),O(L,V,d+.36,d+.46,G-.56,G-.08,nt(h,.9))}}for(let[B,G]of S)O(B,G,d+.36,d+.46,-.1,.5,nt(h,.95));for(let[B,G]of X)O(B,G,d+.4,d+U-.1,.62,.72,h)}if(s.seat==="berth")for(let k of[1,-1])for(let U of[-1.5,1]){let z=k>0?t-m-1.75:-t+m,S=k>0?t-m:-t+m+.62;if(k<0&&U<0)continue;let P=U<0?1:-1,X=(B,G)=>P>0?[U+B,U+G]:[U-G,U-B];O(z,S,d,u-.02,U-.03,U+.03,nt(l,.95)),O(z+.05,S-.02,d+.62,d+1.12,...X(.03,.1),h),O(z+.05,S-.02,d+.36,d+.46,...X(.03,.62),h),O(z+.05,S-.02,d+1.66,d+1.73,...X(.03,.66),h),O(z+.05,S-.02,d+1.64,d+1.66,...X(.03,.68),M("#9aa2a9")),O(z+.06,z+.085,d+1.66,u,...X(.6,.62),M("#9aa2a9"))}if(s.seat==="long")for(let k of[1,-1]){let U=k>0?t-m-.46:-t+m,z=k>0?t-m:-t+m+.46,S=k>0?z-.07:U,P=k>0?z:U+.07;O(U,z,d+.4,d+.45,-1.55,1.4,h),O(S,P,d+.45,p-.2,-1.55,1.4,h);for(let B=-1.1;B<1.4;B+=.46)O(S-(k>0?.004:0),P+(k>0?0:.004),d+.45,p-.2,B-.006,B+.006,nt(h,.6));let X=k*(t-m-.5);O(X-.017,X+.017,d,u,-1.6,-1.566,M("#d3d9de")),O(X-.017,X+.017,d,u,1.45,1.484,M("#d3d9de"))}if(s.rail)for(let k of[1,-1]){let U=k*(t-m-.3),z=u-.3,S=M("#d3d9de"),P=M(n==="metro"?"#e8a23a":"#e9ecee");O(U-.015,U+.015,z,z+.03,E,Q,S);for(let X=-4.3;X<2.4;X+=.42){O(U-.01,U+.01,z-.13,z,X-.014,X+.014,M("#4b5057"));for(let B of[-.052,.04])O(U-.008,U+.008,z-.25,z-.13,X+B,X+B+.012,P);O(U-.008,U+.008,z-.26,z-.246,X-.052,X+.052,P),O(U-.008,U+.008,z-.142,z-.13,X-.052,X+.052,P)}}if(s.sill){let k=d+.8,U=-.95,z=M("#b9c0c6");O(t-m-.34,t-m,k,k+.022,-1.12,-.5,M("#b8a98a")),$n(r,t-m-.1,k+.02,U,.19,.034,.034,M("#8fbcd8")),$n(r,t-m-.1,k+.21,U,.05,.03,.013,M("#8fbcd8")),$n(r,t-m-.1,k+.26,U,.022,.016,.016,M("#2c6fb0")),$n(r,t-m-.14,k+.02,-.68,.085,.026,.034,z)}}for(let E=0;E<r.n.length;E+=3){let Q=r.n,Y=Q[E+1]>.5?1.1:Q[E+1]<-.5?.94:Math.abs(Q[E+2])>.5?.88:.95;for(let k=0;k<3;k++)r.c[E+k]*=Y}return{b:r,g:o,d:a,H:f-p,y0:p,y1:f}}var A1=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[8,"Back","What the guard sees, looking back down the line"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],wv={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>',heavy:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 6a3 3 0 0 0 0 6zM7 15l-1.5 4M10.5 15l-1.5 4M14 15l-1.5 4M17.5 15l-1.5 4M9 19l-1 2.5M15.5 19l-1 2.5"/></svg>'},Av='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',Tv='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Ev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',Rv=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function o5(n){let t=n.get(),e=n.q,i=document.createElement("div");i.className="r3",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","3D ride: "+t.name),i.innerHTML=`<style>${Mv}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${Rv(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-snd aria-pressed="false"></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${A1.map(([y,x,w])=>`<button type="button" data-c="${y}" aria-pressed="${!y}" title="${w}">${x}</button>`).join("")}</div><label class="r3-fl" hidden>Look at <select class="r3-foc" aria-label="Which coach Orbit and Window look at"></select></label></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${n.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(i);let s=y=>i.querySelector(y),r=s("canvas"),o;try{o=new bf({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(y){throw i.remove(),y}let a=n.unit?Zy(n.unit):null,l=n.hsr||null,c=n.road||null,h=n.metro||l?10.4:0,p=c?0:a?a.n*(a.L+as):n.rake?(n.rake.cars.length+1)*(Zi+as)+$s:16*(Qi+Go),f=c?-.3:-.9-h,u=c?uv:Fy,d=a,_=c?45:Math.max(n.metro?62:130,Math.min(n.rake&&n.rake.goods?170:300,p/2+9)),m=_;d&&(d.c=n.unit.c);let g=e.saver?.35:e.phone?.65:1,C=e.saver?720:1200,O=e.saver?360:600,N=C,F=O;c&&(c.K=Da[c.kind]||Da.ord,c.truck=!!c.K.truck,c.city=/city/.test(c.kind)),By(n.livery&&n.livery.vb&&!n.rake&&!n.unit?"vb":l&&l.nose,l&&!l.semi,l&&l.dd),o.outputColorSpace=zi,o.shadowMap.enabled=!e.saver,o.shadowMap.type=Lo;let I=new vc,b=new Gi(50,1,.3,4200);I.fog=new yc("#bcd3e6",220,e.saver?680:1080);let E=new Pc("#dcebff","#8b8468",1.5),Q=new Sa("#fff2dc",2.6),Y=new Nc("#fff3d6",0,220,.27,1,1);if(I.add(E,Q,Q.target,Y,Y.target),!e.saver){let y=e.phone?1024:2048;Q.castShadow=!0,Q.shadow.mapSize.set(y,y*2),Q.shadow.bias=-6e-4,Q.shadow.normalBias=.06,Q.shadow.camera.near=10,Q.shadow.camera.far=700}let k=e.saver?null:new Sa("#000000",0),U=new Gi(1,1,.01,.02),z=null;if(k){let y=e.phone?1024:2048,x=k.shadow,w=600;k.castShadow=!0,x.mapSize.set(y,y),x.bias=-.0012,x.normalBias=.5,x.autoUpdate=!1,Object.assign(x.camera,{near:10,far:1700,left:-w,right:w,bottom:-w,top:w}),x.camera.updateProjectionMatrix(),I.add(k,k.target),U.position.set(0,9e4,0),U.lookAt(0,1e5,1)}function S(){if(!k)return;let y=Q.position.clone().sub(Q.target.position).normalize(),x=I.children.reduce((A,v)=>A+(v.userData.ch71?v.id:0),0);if(z&&z.n===x&&z.p.distanceTo(ir)<45&&z.d.dot(y)>.99995)return;z={n:x,p:ir.clone(),d:y},k.target.position.copy(ir),k.position.copy(ir).addScaledVector(y,800),k.shadow.needsUpdate=!0;let w=I.children.filter(A=>A.visible&&!A.isLight&&!A.userData.ch71);w.forEach(A=>A.visible=!1),Q.shadow.autoUpdate=!1,o.render(I,U),Q.shadow.autoUpdate=!0,w.forEach(A=>A.visible=!0)}let P={top:{value:new sn},hor:{value:new sn},sunC:{value:new sn},sd:{value:new Vt(0,1,0)},md:{value:new Vt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},X=new wn(new Cc(3800,32,20),new gs({uniforms:P,side:Vi,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));X.renderOrder=-10,X.frustumCulled=!1,I.add(X);let B=(()=>{let y=Lf(11),x=[];for(let v=0;v<900;v++){let et=y()*6.2832,it=.06+y()*.94,tt=Math.sqrt(1-it*it);x.push(Math.cos(et)*tt*3600,it*3600,Math.sin(et)*tt*3600)}let w=new Zn;w.setAttribute("position",new dn(x,3));let A=new va(w,new Io({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return A.renderOrder=-9,A.frustumCulled=!1,A})();I.add(B);let G=(()=>{let y=new Zn,x=180,w=[],A=[];for(let et=0;et<=x;et++){let it=et/x*6.2832;if(w.push(Math.sin(it)*1500,-1,Math.cos(it)*1500,Math.sin(it)*1500,.2+Bo(Math.cos(it)*5+20,Math.sin(it)*5+20),Math.cos(it)*1500),et<x){let tt=et*2;A.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2)}}y.setAttribute("position",new dn(w,3)),y.setIndex(A);let v=new wn(y,new li({color:"#88aaaa",fog:!1,side:Ki,depthWrite:!1}));return v.frustumCulled=!1,v.renderOrder=-8,v})(),L=(()=>{let y=G.geometry.attributes.position.array,x=[],w=[],A=180;for(let it=0;it<=A;it++){let tt=y[it*6],R=y[it*6+2],K=y[it*6+4],j=.6+.07*Br(it*1.3,5);if(x.push(tt*.999,Math.min(K,j),R*.999,tt*.999,Math.max(K,j*0+Math.min(K,j)),R*.999),it<A){let J=it*2;w.push(J,J+1,J+2,J+1,J+3,J+2)}}let v=new Zn;v.setAttribute("position",new dn(x,3)),v.setIndex(w);let et=new wn(v,new li({color:"#ffffff",fog:!1,side:Ki,depthWrite:!1}));return et.frustumCulled=!1,et.renderOrder=-7,et.visible=!1,et})();I.add(G,L);let V=ov(),q=fv(),yt=new xs({vertexColors:!0}),wt=new li({vertexColors:!0}),ct=new xs({map:V}),Rt=new _a({color:"#3a4048"}),Mt=new Is({vertexColors:!0,roughness:.42,metalness:.08}),Pt=new li({vertexColors:!0,transparent:!0,blending:Lr,depthWrite:!1,fog:!1}),Ot=new Is({vertexColors:!0,roughness:.07,metalness:.35}),ut=new li({color:"#ffffff"}),Ft=new li({color:"#4a1a1c"}),Z=new Io({map:q,color:"#ffe3a8",size:5,transparent:!0,blending:Lr,depthWrite:!1}),ft=new li({color:"#ffca7a",transparent:!0,opacity:0,blending:Lr,depthWrite:!1}),Dt=new li({color:"#ffffff"}),at=new li({vertexColors:!0,side:Ki}),zt=new li({color:"#ff3333"}),Gt=new li({color:"#ff3333"}),Xt=new li({color:"#b0641c"}),Wt=[];if(V.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let y=cv();Mt.envMap=Ot.envMap=y,Mt.roughness=.34}let Bt=[[-1e9,"nh2"]],Yt=null,$t="",kt="",Ct=1e3,H=[],Ht=0,ie=0,me=[],re=null,Se=0,ye=[],xe=[],$=[],D=[],Lt=[],ue=[],te=0,ve=/Mumbai|CSMT|Pune|Delhi|Howrah|Kolkata|Chennai|Bengaluru|Bangalore|Hyderabad|Secunderabad|Ahmedabad|Nagpur|Lucknow|Kanpur|Jaipur|Bhopal|Surat|Vadodara|Patna|Varanasi|Prayagraj|Agra|Thane|Dadar|Kalyan|Nashik|Solapur|Madgaon|Guwahati|Indore|Vijayawada|Itarsi|Jhansi|Gwalior|Ludhiana|Amritsar|Chandigarh|Coimbatore|Madurai|Ernakulam|Mangaluru|Bhubaneswar|Junction|Central|Terminus/,Me=(y,x,w)=>!y.ps&&(x===0||x===w-1)?"term":ve.test(y.en)?"giant":y.ps?Oe(y.s|0,5)<.35?"mid":"small":"mid",ce={small:[],mid:[-4.7],giant:[-4.7,14.8,19.5],term:[-4.7,14.8,19.5]},he={small:[[-6.6,-1.78,1],[6.48,9.6,0]],mid:[[-12.6,-6.48,1],[6.48,14.2,0]],giant:[[-14.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]],term:[[-16.6,-6.48,1],[6.48,13.02,2],[21.28,30,0]]},Ee=y=>c&&bt(y)==="bus"&&!(c.city||(ui(y.s)||{}).cty);function mt(){if(re)return;re=[],ye=[];let y=200;try{y=Ge}catch{}if(h||H.forEach((x,w)=>{let A=!t.stops||t.stops[w];if(c){A&&Ee(x)&&re.push([x.s-58,x.s-26,x.s+8,x.s+40,-16]);return}let v=Math.max(x.ph,y+20);x.in=v,A&&ce[x.tp].length&&re.push([x.s-v-95,x.s-v-35,x.s+x.ph+35,x.s+x.ph+95,-4.7])}),!c&&!h)for(let x of H.concat(me))x.tp!=="small"&&ye.push([x.s-(x.in||x.ph)-110,x.s+x.ph+110,x.tp==="mid"?17:33,x.tp==="mid"?15:19])}function de(y){mt();let x=0;for(let w of re)y>w[0]&&y<w[3]&&(x=Math.min(x,w[4]*fn(w[0],w[1],y)*(1-fn(w[2],w[3],y))));return x}function ae(y,x){return/CSMT|Chhatrapati|Victoria/i.test(x.en)?{k:"city",st:"gothic",wall:"#cdb38a",roof:"#5f7f63",pv:"#c9c2b4",cn:"#6b4f3a"}:x.tp==="term"||x.tp==="giant"&&/Central|Howrah|Junction|Jn\b/i.test(x.en)?{k:"city",st:"colonial",wall:"#b4553a",roof:"#6e3b2a",pv:"#c9c2b4",cn:"#7a2e2e"}:y&&y.cty?{k:"city",st:"flat",wall:"#d9dde0",roof:"#46607a",pv:"#bdbdb8",cn:"#2f6f8f"}:Dn(y,"sea")>.2||Dn(y,"lag")>.2?{k:"coast",st:"tile",wall:"#b5553a",roof:"#9a3b26",pv:"#c4b59c",cn:"#8a3a2a",rise:3.8}:Dn(y,"mt")>.25||y&&y.hs>1.6?{k:"hill",st:"hill",wall:"#8b7a66",roof:"#3f6b4a",pv:"#b9b2a6",cn:"#3f6b4a",rise:4.5}:y&&y.ex&&y.ex.some(w=>w[0]==="camel")?{k:"desert",st:"desert",wall:"#d8a866",roof:"#c08a4a",pv:"#d6c3a0",cn:"#b5743a"}:{k:"plain",st:"tile",wall:"#f0e4c8",roof:"#a6492f",pv:"#c9c2b4",cn:"#5b7f9d",rise:3}}let Le=["chai","vada","fruit","snack","juice","books"];function Te(y){if(c){if(Ee(y))return[12,20,28,36].map((it,tt)=>({q:y.s+it,x:-29,y:0,k:["vada","chai","snack","fruit"][tt]}));let et=bt(y);return et==="food"||et==="truck"?[{q:y.s-7,x:-21.5,y:0,k:"chai"},{q:y.s+5,x:-21.5,y:0,k:"vada"}]:[]}let x={small:0,mid:3,giant:5,term:6}[y.tp]||0,w=he[y.tp][0],A=y.ph||_,v=[];for(let et=0;et<x;et++)v.push({q:y.s<1?y.s+15+(A-25)*(et+.5)/x:y.s-A*.85+(A*.85+70)*(et+.5)/x,x:w[0]+1.5,y:.82,k:Le[((Oe(y.s|0,et+70)*6|0)+et)%6]});return v}function Ce(y,x,w,A,v){let et=M("#8a5a35"),it=M("#c9c9c9"),tt=K=>M(K);if(A==="snack"||A==="books"){let K=tt(A==="books"?"#2e6b3f":"#c0392b");if(y.box(w,-1,1,0,2.3,-1.4,1.4,tt("#efe6d0")),y.box(w,-1.1,1.25,2.3,2.55,-1.55,1.55,K),y.box(w,1,1.3,.9,1,-1.4,1.4,et),y.box(w,1.02,1.04,2.32,2.52,-1.2,1.2,tt("#f4f2ea")),A==="books")for(let j=-1.2;j<1.1;j+=.22)y.box(w,.85,1,1.1,1.35+Oe(j*9|0,3)*.15,j,j+.18,tt(rn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#7a2e6a","#e8731f"],v)));else{x.box(w,1.01,1.02,1.2,2.1,-1.2,1.2,[1,.93,.75]);for(let j=-1.1;j<1.1;j+=.3)y.box(w,1.05,1.2,1,1.18,j,j+.2,tt(rn(["#f2c230","#e8731f","#c0392b","#2f6f8f"],v)))}return}let R={chai:"#1f5fa8",vada:"#c0392b",fruit:"#2f7d3a",juice:"#f2c230"}[A]||"#c0392b";y.box(w,-.6,.6,.75,.95,-1,1,et);for(let K of[-.9,.9])for(let j of[-.5,.5])y.box(w,j-.04,j+.04,0,.75,K-.04,K+.04,it);if(y.box(w,-.05,.05,.95,2.3,-.05,.05,it),y.box(w,-1.1,1.1,2.3,2.4,-1.3,1.3,tt(R)),y.box(w,-.8,.8,2.4,2.5,-.9,.9,tt(R)),A==="chai"){y.box(w,-.2,.2,.95,1.4,.4,.8,tt("#b8bcc2"));for(let K=-.6;K<.2;K+=.2)y.box(w,.3,.38,.95,1.05,K,K+.08,[.95,.85,.6])}else if(A==="vada"){y.box(w,-.35,.35,.95,1.1,.2,.85,tt("#2a2a2a")),y.box(w,-.25,.25,1.08,1.12,.3,.75,tt("#d9a23a"));for(let K=-.8;K<0;K+=.18)y.box(w,.2,.36,.95,1.03,K,K+.14,tt("#c98a2e"))}else if(A==="fruit")for(let K=-.85;K<.8;K+=.34)for(let j of[-.3,.2])y.box(w,j-.2,j+.2,.95,1.12,K,K+.3,tt(rn(["#e8731f","#f2c230","#c0392b","#5aa02c","#7a2e6a"],v)));else{y.box(w,-.4,.1,.95,1.6,-.3,.4,tt("#3f8a4a")),y.box(w,-.3,0,1.6,1.7,-.2,.3,tt("#d0d0d0"));for(let K=.5;K<.9;K+=.15)y.box(w,.2,.3,.95,1.12,K,K+.1,[.85,.9,.4])}}let Xe=null,yn=null;function we(y){if(yn===y)return;yn=y;let x={summer:["#c2a865",.5,.28],winter:["#a7a46e",.2,.1],monsoon:["#2f8f35",.22,.15],post:["#4f9a40",.08,.05]}[y],w=(A,v,et)=>{let it=parseInt(A.slice(1),16),tt=parseInt(v.slice(1),16),R=K=>Math.round((it>>K&255)*(1-et)+(tt>>K&255)*et);return"#"+(1<<24|R(16)<<16|R(8)<<8|R(0)).toString(16).slice(1)};for(let A in ns){let v=ns[A];v.g0||(v.g0=v.g&&v.g.slice(),v.lf0=v.lf&&v.lf.slice()),v.g0&&(v.g=x&&A!=="desert"&&A!=="kashmir"?v.g0.map(et=>w(et,x[0],x[1])):v.g0.slice()),v.lf0&&(v.lf=x&&A!=="desert"?v.lf0.map(et=>w(et,x[0],x[2])):v.lf0.slice())}}let en=[[/csmt|chhatrapati shivaji|mumbai cst|mumbai central|dadar|kurla|bandra|andheri|borivali|lokmanya|ltt|thane|vashi|panvel|navi mumbai/i,"mum"],[/^pune|shivajinagar|nagpur|nashik road|aurangabad|chh?atrapati sambhajinagar|kolhapur|solapur|hubballi|bengaluru|hyderabad|secunderabad|ahmedabad|surat|vadodara|delhi|indore|bhopal/i,"city"],[/csmt|chhatrapati shivaji maharaj t|mumbai cst/i,"gate"],[/dadar|bandra|mahim|matunga/i,"link"],[/khandala|lonavala|monkey hill/i,"rock"],[/sinhagad|raigad|satara|panhala|daund|ahmednagar|ahilyanagar|solapur|malavli|kamshet|mangaon|kolad|roha|shivneri|junnar|pratapgad|vasai|ratnagiri/i,"fort"],[/shirdi|sainagar|pandharpur|kolhapur|tuljapur|nashik|trimbak|jejuri|alandi|dehu|ganagapur|akkalkot|parli|ujjain|tirupati|dwarka|somnath|varanasi|haridwar/i,"tmp"],[/ratnagiri|alibag|vengurla|malvan|dahanu|murud|harihareshwar|madgaon|margao|karwar|udupi|mangaluru|mangalore|thivim|kumta|bhatkal/i,"lh"],[/sangameshwar|ratnagiri|chiplun|kankavli|rajapur|vaibhavwadi|khed|adavali|vilavade|kudal|sindhudurg|zarap/i,"via"]];function vn(){if(Xe)return Xe;Xe=[];let y=Se?-1:1,x=[...H,...me],w={};for(let A of x){let v=A.en||"";for(let[et,it]of en){if(!et.test(v))continue;let tt=it+"";if(it!=="mum"&&it!=="city"&&w[it]!=null&&Math.abs(w[it]-A.s)<3e3)continue;w[it]=A.s;let R=K=>Oe((A.s|0)+it.length*977,K);if(it==="mum"||it==="city"){let K=it==="mum"?e.saver?12:24:e.saver?6:12;for(let j=0;j<K;j++){let J=R(j*3)<.5?-1:1;Xe.push({k:"tw",s:A.s+(R(j*3+1)-.5)*900,x:y*J*(140+R(j*3+2)*300),h:it==="mum"?40+R(j*5+7)*110:25+R(j*5+7)*45,w:10+R(j*7+3)*12,c:R(j*11+5)})}}else it==="gate"?Xe.push({k:it,s:A.s+(A.s<200?260:-120),x:y*-170}):it==="link"?Xe.push({k:it,s:A.s+150,x:y*-420}):it==="rock"?Xe.push({k:it,s:A.s+380,x:y*260}):it==="fort"?Xe.push({k:it,s:A.s+(R(1)-.5)*800,x:y*(R(2)<.5?-1:1)*(300+R(3)*150)}):it==="tmp"?Xe.push({k:it,s:A.s+(R(1)<.5?-1:1)*(A.ph||_)+(R(2)-.5)*80,x:y*(R(3)<.5?-1:1)*(70+R(4)*40)}):it==="lh"?Xe.push({k:it,s:A.s+(R(1)-.5)*600,x:y*(Dn(ui(A.s),"sea")>.2?1:-1)*(260+R(2)*120)}):it==="via"&&Xe.push({k:it,s:A.s+(R(1)<.5?-1:1)*(500+R(2)*500),x:y*(R(3)<.5?-1:1)*(190+R(4)*80)})}}return Xe}function Be(y,x,w,A,v){for(let et of vn()){if(et.s<A||et.s>=v)continue;let it=mn(et.s,et.x),tt=Fe(y,et.s,et.x,it-1.5),R=M;if(et.k==="tw"){let K=R(["#d9dde2","#b9c4cf","#e8e1d4","#9fb3c4","#cfd8d2"][et.c*5|0]),j=R("#6f8aa3"),J=et.w/2;x.box(tt,-J,J,0,et.h,-J,J,K);for(let st=4;st<et.h-3;st+=6)x.box(tt,-J-.05,J+.05,st,st+2.2,-J-.05,J+.05,j);x.box(tt,-J*.6,J*.6,et.h,et.h+3,-J*.6,J*.6,K),et.c>.6&&x.box(tt,-.3,.3,et.h+3,et.h+12,-.3,.3,R("#d0d0d0"))}else if(et.k==="gate"){let K=R("#c9a77a"),j=R("#8a6a45");x.box(tt,-4,4,0,8,-13,-6,K),x.box(tt,-4,4,0,8,6,13,K),x.box(tt,-4,4,8,17,-13,13,K),x.box(tt,-3,3,17,20,-11,11,K);for(let J of[-11,-4,4,11])x.box(tt,-1.4,1.4,20,25,J-1.4,J+1.4,K);for(let J of[-11,-4,4,11])x.box(tt,-.8,.8,25,27,J-.8,J+.8,j);x.box(tt,-4.2,4.2,0,1.2,-6,6,R("#4a5a68"))}else if(et.k==="link"){let K=R("#d6d6d0"),j=R("#eeeeee");x.box(tt,-2,2,0,9,-260,260,R("#a8a8a4")),x.box(tt,-1.2,1.2,9,128,-2,2,K),x.box(tt,-2.4,2.4,60,62,-3,3,K);for(let J=-8;J<=8;J++){if(!J)continue;let st=J*28;x.box(tt,-.08,.08,9,9+Math.max(4,120-Math.abs(J)*12),st-.08,st+.08,j)}}else if(et.k==="rock"){let K=R("#6e6558"),j=R("#4c7a3c");x.box(tt,-60,60,0,90,-80,80,j),x.box(tt,-14,22,90,150,-10,14,K),x.box(tt,10,34,140,162,-6,8,K),x.box(tt,24,40,152,160,-4,4,K)}else if(et.k==="fort"){let K=R("#5e7d42"),j=R("#7c6b58"),J=60;x.box(tt,-J*1.4,J*1.4,0,40,-J*1.4,J*1.4,K),x.box(tt,-J,J,40,62,-J,J,K);for(let[st,dt,Nt,le]of[[-J,J,-J,-J+3],[-J,J,J-3,J],[-J,-J+3,-J,J],[J-3,J,-J,J]])x.box(tt,st,dt,62,69,Nt,le,j);for(let st of[-J,J])for(let dt of[-J,J])x.box(tt,st-5,st+5,62,74,dt-5,dt+5,j);x.box(tt,-6,6,62,76,-J-1,-J+6,j),x.box(tt,-.25,.25,74,86,J-3,J-2.5,R("#5a4636")),x.box(tt,-.05,.05,82,86,J-3,J+1,R("#ff8c1a"))}else if(et.k==="tmp"){let K=R("#efe3c8"),j=R("#d88a3b");x.box(tt,-9,9,0,2,-12,12,R("#cdbfa2")),x.box(tt,-7,7,2,9,-10,4,K),x.gable(tt,-7.5,7.5,9,3,-10.5,4.5,j,K);let J=6;for(let st=2,dt=0;dt<7;dt++,st+=4)x.box(tt,-J,J,st,st+4,4,4+J*2,dt%2?K:R("#f6ecd6")),J*=.8;x.box(tt,-.8,.8,30,33,9,10.6,R("#c9a227")),x.box(tt,-.08,.08,33,39,9.7,9.9,R("#5a4636")),x.box(tt,-.04,.04,36.5,39,9.9,12.4,R("#ff8c1a"))}else if(et.k==="lh"){let K=R("#f4f4f0"),j=R("#c8312b");x.box(tt,-14,14,0,8,-14,14,R("#7a7262"));for(let J=0;J<8;J++){let st=4.2-J*.32;x.box(tt,-st,st,8+J*4,12+J*4,-st,st,J%2?j:K)}x.box(tt,-2.2,2.2,40,43,-2.2,2.2,R("#fff6c0")),x.box(tt,-2.6,2.6,43,44,-2.6,2.6,R("#333")),x.gable(tt,-2.6,2.6,44,2,-2.6,2.6,j,j)}else if(et.k==="via"){let K=R("#bdb7aa"),j=R("#8f897c");x.box(tt,-60,60,-30,0,-200,200,R("#4f7a3a"));for(let J=-190;J<=190;J+=38)x.box(tt,-2.4,2.4,-28,48,J-2.4,J+2.4,K),x.box(tt,-3,3,-28,-20,J-3,J+3,j);x.box(tt,-3.2,3.2,48,51,-200,200,K),x.box(tt,-3.2,-2.9,51,52.2,-200,200,j),x.box(tt,2.9,3.2,51,52.2,-200,200,j)}}}function kn(y,x,w,A,v,et,it){let tt=A.tp,R={small:[2.6,4,7],mid:[5.5,6,20],giant:[7,12,46],term:[9,15,64]}[tt],K=tt==="mid"&&et.k==="city",j=R[0],J=K?11:R[1],st=K?34:R[2],dt=Fe(w,A.s-(tt==="small"?6:18),v-j-2.2,-.9),Nt=M(et.wall),le=M(et.roof),ee=et.st;y.box(dt,-j,j,0,J,-st,st,Nt);let Re=(pe,Pe,un)=>{for(let xn=-st+2;xn<st-2;xn+=un)for(let Fn=pe;Fn<J-Pe;Fn+=3.6)ts(x,dt,j+.04,1,Fn,Fn+1.9,xn,xn+Math.min(1.7,un-1),it()<.8?1:.3)};if(ee==="flat"){y.box(dt,-j-.6,j+1.4,J,J+.5,-st-.6,st+.6,le);for(let pe=1.2;pe<J-1;pe+=3.6)ts(x,dt,j+.04,1,pe,pe+2.6,-st+1,st-1,it()<.8?1:.4);y.box(dt,j,j+3.2,3.4,3.7,-8,8,le)}else if(ee==="gothic"){y.gable(dt,-j-.6,j+.6,J,4,-st-1,st+1,le,Nt),Re(1.2,1.5,4),y.box(dt,-5,5,J,J+9,-5,5,Nt),y.box(dt,-3.6,3.6,J+9,J+12,-3.6,3.6,le),y.box(dt,-2.2,2.2,J+12,J+14.5,-2.2,2.2,le),y.box(dt,-.3,.3,J+14.5,J+17.5,-.3,.3,M("#c9a227"));for(let pe of[-st+2,st-2,-st*.5,st*.5])y.box(dt,-1.3,1.3,J,J+6,pe-1.3,pe+1.3,Nt),y.box(dt,-.7,.7,J+6,J+9.5,pe-.7,pe+.7,le);y.box(dt,j,j+3,3.6,4,-7,7,Nt);for(let pe of[-6.5,-2,2,6.5])y.box(dt,j+2.6,j+3,0,3.6,pe-.3,pe+.3,Nt)}else if(ee==="colonial"){y.gable(dt,-j-.6,j+.6,J,3.4,-st-1,st+1,le,Nt),Re(1.2,1.5,4),y.box(dt,-3.2,3.2,J,J+10,-3.2,3.2,Nt),y.gable(dt,-3.6,3.6,J+10,2.6,-3.6,3.6,le,Nt),x.box(dt,3.22,3.26,J+5,J+7.6,-1.3,1.3,[1,.97,.85]),y.box(dt,j,j+3,3.6,4,-9,9,le);for(let pe of[-8.5,-3,3,8.5])y.box(dt,j+2.6,j+3,0,3.6,pe-.3,pe+.3,M("#efe6d0"))}else if(ee==="desert"){y.box(dt,-j-.3,j+.3,J,J+.5,-st-.3,st+.3,le),Re(1.2,1.5,4);for(let pe of[-st*.6,0,st*.6]){for(let[Pe,un]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])y.box(dt,Pe-.15,Pe+.15,J+.5,J+2.4,pe+un-.15,pe+un+.15,Nt);y.box(dt,-1.6,1.6,J+2.4,J+2.7,pe-1.6,pe+1.6,Nt),y.box(dt,-1.1,1.1,J+2.7,J+3.5,pe-1.1,pe+1.1,le),y.box(dt,-.5,.5,J+3.5,J+4,pe-.5,pe+.5,le)}}else if(ee==="hill"){y.box(dt,-j-.05,j+.05,0,1.4,-st-.05,st+.05,M("#7d7468")),y.gable(dt,-j-.9,j+.9,J,et.rise,-st-1.2,st+1.2,le,Nt),Re(1.6,1.2,3.2);for(let pe=-st;pe<=st;pe+=2)y.box(dt,j+.02,j+.12,1.4,J,pe-.06,pe+.06,M("#5a4636"))}else y.gable(dt,-j-.9,j+.9,J,et.rise||3,-st-1,st+1,le,Nt),Re(1.2,1.5,4),tt!=="small"&&y.box(dt,j,j+1.1,J*.45,J*.45+.3,-st,st,M(et.cn))}function fi(){if(Xe=null,we(t.sea||""),kt=t.key,Gf=-1,yi={i:-1,ti:-1e3,T:0},Ct=1e3*Math.min(1,(l?320:c?95:150)/(t.tot/Math.max(.01,t.Lh||1))),H=t.st.map(w=>({s:w[2]*Ct,en:w[0],mr:w[1],tag:w[3]})),!c){let w=1e9;for(let A=1;A<H.length;A++)w=Math.min(w,Math.abs(H[A].s-H[A-1].s));_=Math.min(m,Math.max(n.metro?62:130,w*.4))}if(Se=!!t.rv&&!c,re=null,H.forEach((w,A)=>{w.tp=Me(w,A,H.length),w.ph=_}),me=[],!c&&!h){let w=-1e9;for(let A of t.pass||[]){let v={s:A[2]*Ct,en:A[0],mr:A[1],ps:1};v.s-w<420||H.some(et=>Math.abs(et.s-v.s)<_*2+300)||(v.tp=Me(v,-1,0),v.ph=Math.min(_,v.tp==="small"?60:v.tp==="mid"?100:_),me.push(v),w=v.s)}}c&&(Bt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(w=>[w[0]*Ct,zo[w[1]]?w[1]:"nh2"]),Bt[0][0]=-1e9,ka=NaN),xe=t.rg.map(w=>[w[0]*Ct,ns[T1[w[1]]||w[1]]||ns.plains]);let y=w=>H.reduce((A,v)=>Math.abs(v.s-w)<Math.abs(A-w)?v.s:A,-1e9),x=w=>{let A=y((w[0]+w[1])/2);return A<w[0]+(w[1]-w[0])/2?w[0]=Math.max(w[0],A+_+(c?75:190)):w[1]=Math.min(w[1],A-_-(c?75:190)),w};if(c){let w=(t.rx||[]).map(A=>{let v=/tunnel|uwt/.test(A[2]),et=(A[0]+A[1])/2*Ct,it=Ke((A[1]-A[0])*Ct,v?170:A[2]==="bridge"?60:130,v||A[2]==="elev"?9e3:700);return[v,A,x([et-it/2,et+it/2])]}).filter(A=>A[2][1]-A[2][0]>50);D=w.filter(A=>A[0]).map(([,A,v])=>[v[0],v[1],(A[3]||"").split(" \xB7 ")[0],A[1]-A[0]]),$=w.filter(A=>!A[0]).map(([,A,v])=>{let et=A[2]==="bridge"||/river|creek|sea|setu|lake/i.test(A[3]||"");return[v[0],v[1],et?11:8,et?"c":"f",A[3]||"",et?50:110]}).sort((A,v)=>A[0]-v[0]),$=$.filter((A,v)=>!D.some(et=>et[1]>A[0]-A[5]-40&&et[0]<A[1]+A[5]+40)&&!(v&&$[v-1][1]+$[v-1][5]+A[5]+10>A[0])),Lt=[]}else D=(t.tn||[]).map(w=>{let A=(w[0]+w[1])/2*Ct,v=Math.max(170,(w[1]-w[0])*Ct);return x([A-v/2,A+v/2,w[2],w[1]-w[0]])}).filter(w=>w[1]-w[0]>120),$=(t.br||[]).filter(w=>!h||w[2]).map(w=>{let A=w[3]||"",v=A&&A!=="Chenab Bridge",et=w[2]?A?v?"v":"a":"r":"m",it=et==="m"?Ke(w[1]*2e3,24,60):v?w[1]*2e3:Ke(w[1]*1e3,160,900);return x([w[0]*Ct-it/2,w[0]*Ct+it/2,{m:5,r:15,v:A==="Panval viaduct"?60:38,a:130}[et],et,A,et==="m"?14:et==="r"?70:et==="v"?90:220])}).filter(w=>w[1]-w[0]>20&&!D.some(A=>A[1]>w[0]-w[5]-30&&A[0]<w[1]+w[5]+30)).sort((w,A)=>w[0]-A[0]),Lt=(t.gt||[]).map(w=>w*Ct).filter(w=>Math.abs(y(w)-w)>_+120&&!D.some(A=>w>A[0]-90&&w<A[1]+90)&&!$.some(A=>w>A[0]-A[5]-30&&w<A[1]+A[5]+30));t.rg.forEach((w,A)=>{let v=w[0]*Ct,et=(A+1<t.rg.length?t.rg[A+1][0]:t.tot)*Ct;if(!(et-v<500)){if(w[1]==="subsea"){let it=x([v+150,et-150,"Undersea tunnel",(et-v)/Ct]);it[1]-it[0]>200&&D.push(it)}else if(w[1]==="ocean"){let it=x([v+120,et-120,15,"o","Sea bridge",90]);it[1]-it[0]>200&&($=$.filter(tt=>tt[1]<it[0]-160||tt[0]>it[1]+160),$.push(it),Lt=Lt.filter(tt=>tt<it[0]-150||tt>it[1]+150))}}}),D=D.filter(w=>!$.some(A=>A[3]==="o"&&w[1]>A[0]-140&&w[0]<A[1]+140)),ue=[],_o=null,t.st.forEach((w,A)=>{w[0]==="Agra"&&ue.push([w[2]*Ct+700,-330,"taj"],[w[2]*Ct-900,-330,"taj"])}),te=Oe(t.st.length,Math.round(t.tot*10))*1e6|0;{let w=t.st[t.st.length-1];ut.map&&ut.map.dispose(),ut.map=lv(w[0],w[1]),ut.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(w=>`<u style="left:${(w[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),$t=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=$t}let ui=y=>{let x=0;for(;x<xe.length-1&&xe[x+1][0]<=y;)x++;let w=xe[x][1],A=xe[x+1],v=xe[x-1],et=280;return A&&A[0]-y<et?[w,A[1],.5*(1-(A[0]-y)/et)]:v&&y-xe[x][0]<et?[w,v[1],.5*(1-(y-xe[x][0])/et)]:[w,w,0]},Dn=(y,x)=>Ut(y[0][x],y[1][x],y[2]),_o=null,Qc=[],gr=[],kr=[],Qs=y=>{let x=Math.floor(y/100);if(x!==_o){_o=x;let w=x*100-240,A=w+580;Qc=D.filter(v=>v[1]>w&&v[0]<A),gr=$.filter(v=>v[1]+v[5]>w&&v[0]-v[5]<A),kr=Lt.filter(v=>v>w&&v<A)}},oi=y=>{Qs(y);let x=0;for(let w of gr)x=Math.max(x,fn(w[0]-w[5],w[0]+w[5]*.12,y)*(1-fn(w[1]-w[5]*.12,w[1]+w[5],y)));return x},Ai=(y,x=0)=>{for(let w of D)if(y>w[0]-x&&y<w[1]+x)return w;return null},tl=(y,x)=>{let w=1-Math.abs(2*Br(y,x)-1),A=1-Math.abs(2*Br(y*2.1+9,x*2.1+4)-1);return Math.pow(w*.68+A*.32,1.6)};function mn(y,x,w){let A=x;Se&&(x=4.7-x),w=w||ui(y),Qs(y);let v=Math.abs(x),et=Dn(w,"r"),it=Dn(w,"l"),tt=Dn(w,"sea"),R=Dn(w,"mt"),K=Dn(w,"tc"),j=Dn(w,"lag"),J=f,st=0,dt=null;c&&(dt=An(y),st=1-fn(60,130,W(y)[0]));let Nt=c?dt.XR+2+6*st:13,le=c?Ut(14,40,st)-Math.min(0,dt.XL+6):31;if(x>Nt?J+=fn(Nt,(et>40?190:130)+Nt-13,x)*et*(.25+1.1*Bo(y/210,x/170+3)):x<-le&&(J+=fn(le,it<0?170:150,v)*it*(.25+1.1*Bo(y/230+40,x/180))),v>330&&(J+=fn(330,820,v)*Dn(w,"far")*Bo(y/420+9,x/400)*(x>0?1-tt:1)),R&&v>95&&(J+=fn(95,560,v)*R*tl(y/560+(x<0?31:0),x/430+(x<0?17:0))*(x>0?1-tt:1)),K&&J>12){let pe=J/42,Pe=Math.floor(pe);J=Ut(J,(Pe+fn(.45,.95,pe-Pe))*42,K)}if(tt&&x>32){let pe=c?x-Math.max(0,dt.XR-22):x;J=Ut(J,-6-h,fn(34,60+14*Br(y/70,5),pe)*tt)}if(j&&x<-36&&(J=Ut(J,-4.5-h,fn(38,52+10*Br(y/60,8),v)*(1-fn(150,175+30*Br(y/90,3),v))*j)),!(tt>.3&&x>30))for(let pe of kr){let Pe=(1-fn(7,34,Math.abs(y-pe)))*(1-fn(70,170,v));Pe&&(J=Ut(J,-.9-h,Pe))}if(gr.length){let pe=oi(y);if(pe){let Pe=15,un=0;for(let xn of gr)y>xn[0]-xn[5]&&y<xn[1]+xn[5]&&(Pe=xn[2],un=xn[3]==="o");J=Ut(J,-Pe+(v>300&&!un?6:0)+(Pe>20?v*.12*(.4+Bo(y/90,x/90)):0),pe)}}for(let pe of Qc){let Pe=Math.max(pe[0]-y,y-pe[1]);if(Pe>130)continue;let un=1-.55*fn(60,330,v),xn=Pe<=0?17+Math.min(70,-Pe*.3)*(.45+Bo(y/90,x/90)):17,Fn=Pe<=0?1:1-fn(0,130,Pe),Bn=Ut(J,Math.max(J,xn*un),Fn);if(c){let Wn=dt.XL-2.5,Gn=dt.XR+2.5;J=Pe<=0?Bn:x<Wn?Ut(J,Bn,Ke((Wn-x)/7)):x>Gn?Ut(J,Bn,Ke((x-Gn)/7)):J}else J=Pe<=0?Bn:x<-6.4?Ut(J,Bn,Ke((-6.4-x)/7.6)):x>11.2?Ut(J,Bn,Ke((x-11.2)/6.8)):J}let ee=Dn(w,"vl");ee&&x<-42&&(J=Ut(J,-150+60*Bo(y/160,x/120),ee*fn(42,190,-x)*(1-fn(480,820,-x))));let Re=Dn(w,"est");if(Re&&x>-330&&(J=Ut(J,Math.min(J,-6-h),Re*(h?1:fn(13,24,Math.abs(x-2)))*(1-fn(250,330,-x)))),!c&&!h){mt();for(let pe of ye)if(y>pe[0]&&y<pe[1]){let Pe=fn(pe[0],pe[0]+40,y)*(1-fn(pe[1]-40,pe[1],y))*(1-fn(pe[2],pe[2]+16,A))*(1-fn(pe[3],pe[3]+16,-A));Pe&&(J=Ut(J,Math.min(J,f),Pe))}}return J}let vs=new Map,Vo=null;function se(y,x,w,A){let v=Ua(x),et=Math.hypot(1,v);return[ko(x)-y.cx+w/et,A,-(x-y.s0)+w*v/et]}function Fe(y,x,w,A,v=0){let et=se(y,x,w,A),it=Math.atan2(Ua(x),1)+v;return{c:y,x:et[0],y:et[1],z:et[2],rx:Math.cos(it),rz:Math.sin(it)}}function ze(y,x,w,A,v,et,it,tt=15){let R=Math.max(1,Math.ceil((A-w)/tt));for(let K=0;K<R;K++){let j=Ut(w,A,K/R),J=Ut(w,A,(K+1)/R);y.quad(se(x,J,...v),se(x,J,...et),se(x,j,...et),se(x,j,...v),it)}}let el=M("#8d959e"),nl=y=>{let x=y.n*y.w-y.w/2,w=x+y.m;return[-y.w/2,x,w,w+y.n*y.w,y.l,y.w]},ka=NaN,il=null;function An(y){if(y===ka)return il;let x=0;for(;x<Bt.length-1&&Bt[x+1][0]<=y;)x++;let w=zo[Bt[x][1]],A=Bt[x+1],v=Bt[x-1],et=w,it=0;A&&A[0]-y<40?(et=zo[A[1]],it=.5*(1-(A[0]-y)/40)):v&&y-Bt[x][0]<40&&(et=zo[v[1]],it=.5*(1-(y-Bt[x][0])/40));let tt=nl(w),R=it?nl(et):tt,K=tt.map((j,J)=>Ut(j,R[J],it));return ka=y,il={L:K[0],OR:K[1],OL:K[2],OE:K[3],sh:K[4],w:K[5],A:w,ty:Bt[x][1],XL:K[0]-K[4],XR:K[3]+K[4],t:it}}let W=y=>{let x=1e9,w=null;for(let A of H){let v=Math.abs(A.s-y);v<x&&(x=v,w=A)}return[x,w]},bt=y=>/toll/i.test(y.en)||!c.city&&/check ?naka/i.test(y.en)?"toll":c.truck?"truck":y.tag||/mall|dhaba|food/i.test(y.en)?"food":"bus";function Kt(y,x,w,A,v,et,it,tt,R,K,j,J,st){let dt=!e.saver,Nt=(pt,T,rt,ot,xt,It=x,Et=w,_t=A,vt=15)=>{let Tt=Math.max(1,Math.ceil((Et-It)/vt)),lt=(Jt,ht)=>typeof Jt=="function"?Jt(ht):Jt;for(let Jt=0;Jt<Tt;Jt++){let ht=Ut(It,Et,Jt/Tt),fe=Ut(It,Et,(Jt+1)/Tt),jt=An(ht),St=An(fe),At=se(y,fe,lt(T,St),lt(ot,St)),Qt=se(y,fe,lt(pt,St),lt(rt,St)),ge=se(y,ht,lt(pt,jt),lt(rt,jt)),Ae=se(y,ht,lt(T,jt),lt(ot,jt));_t.quad(At,Qt,ge,Ae,typeof xt=="function"?xt(An((ht+fe)/2),(ht+fe)/2):xt)}},le=(pt,T,rt,ot,xt,It,Et)=>Nt(pt,T,rt,rt,ot,xt,It,Et),ee=(pt,T,rt,ot,xt,It,Et,_t,vt,Tt=A)=>Tt.box(Fe(y,pt,T,0),rt,ot,xt,It,Et,_t,vt),Re=(pt,T,rt,ot,xt,It,Et)=>{J(pt);let _t=J(new xs({map:pt,emissive:"#ffffff",emissiveMap:pt,emissiveIntensity:0})),vt=new wn(J(new ss(T,rt)),_t),Tt=Fe(y,ot,xt,0);return Wt.push(_t),vt.rotation.y=Et-Math.atan2(Tt.rz,Tt.rx),vt.position.set(Tt.x,It,Tt.z),y.g.add(vt),vt},pe=(pt,T,rt,ot=8)=>{let xt=Fe(y,pt,T,0),It=M("#8a929b");A.box(xt,-.08,.08,0,ot,-.08,.08,It),A.box(xt,rt>0?0:-2.2,rt>0?2.2:0,ot-.1,ot+.02,-.05,.05,It),v.box(xt,rt>0?1.4:-2.3,rt>0?2.3:-1.4,ot-.2,ot-.1,-.16,.16,[1,.9,.68]),it.push(...se(y,pt,T+rt*1.85,ot-.3))},Pe=(pt,T,rt=0)=>{for(let ot=Math.ceil((x-rt)/pt)*pt+rt;ot<w;ot+=pt)T(ot,An(ot))},un=(pt,T=0)=>Ai(pt,T),xn=pt=>oi(pt)>.02,Fn=pt=>tt.find(T=>Math.abs(T.s-pt)<_+12),Bn=M("#e9e6dc"),Wn=M("#eeb82e"),Gn=M("#c4c0b8"),Bs=M("#22252a"),mi=M("#9aa2ab"),ks=M("#6f8f46");le(pt=>pt.XL,pt=>pt.L,-.025,pt=>M(pt.A.sh)),le(pt=>pt.OE,pt=>pt.XR,-.025,pt=>M(pt.A.sh));let wo=(pt,T)=>nt(M(pt.A.c),.95+Oe(Math.round(T),3)*.1);le(pt=>pt.L,pt=>pt.OR,0,wo),le(pt=>pt.OL,pt=>pt.OE,0,wo),Nt(pt=>pt.XL-1.5,pt=>pt.XL,-.4,-.025,pt=>nt(M(pt.A.sh),.85)),Nt(pt=>pt.XR,pt=>pt.XR+1.5,-.025,-.4,pt=>nt(M(pt.A.sh),.85));for(let pt=0;pt<si;pt++){let T=x+pt*15,rt=T+15,ot=An(T+7.5),xt=ot.A,It=.03;if(!xt.ln)continue;let Et=(_t,vt,Tt)=>le(lt=>_t(lt)-vt/2,lt=>_t(lt)+vt/2,It,Tt,T,rt);xt.ln>1&&(Et(_t=>_t.L+.14,.12,Bn),Et(_t=>_t.OE-.14,.12,Bn)),xt.m&&(Et(_t=>_t.OR-.14,.12,Wn),Et(_t=>_t.OL+.14,.12,Wn)),xt.ln===3&&(Et(_t=>_t.OR-.1,.1,Wn),Et(_t=>_t.OR+.1,.1,Wn))}Pe(9,(pt,T)=>{if(!T.A.ln||T.t>.3)return;let rt=ot=>A.up(se(y,pt,ot-.07,.03),se(y,pt,ot+.07,.03),se(y,pt+3,ot+.07,.03),se(y,pt+3,ot-.07,.03),Bn);!T.A.m&&T.A.ln!==3&&rt(T.OR);for(let ot=1;ot<T.A.n;ot++)rt(T.L+ot*T.w),rt(T.OL+ot*T.w)});for(let pt=0;pt<si;pt++){let T=x+pt*15,rt=T+15,ot=An(T+7.5),xt=ot.A;if(ot.OL-ot.OR<.7)continue;let It=(vt,Tt,lt,Jt)=>le(vt,Tt,lt,Jt,T,rt),Et=vt=>vt.OR,_t=vt=>vt.OL;if(xt.rail){if(It(Et,_t,.02,nt(M(xt.sh),.95)),xt===zo.nh8){let vt=Tt=>(Tt.OR+Tt.OL)/2;Nt(Tt=>vt(Tt)-.3,Tt=>vt(Tt)-.12,0,.9,Gn,T,rt),Nt(Tt=>vt(Tt)+.12,Tt=>vt(Tt)+.3,.9,0,Gn,T,rt),It(Tt=>vt(Tt)-.12,Tt=>vt(Tt)+.12,.9,nt(Gn,1.05))}}else Nt(Et,Et,0,.24,Gn,T,rt),Nt(_t,_t,.24,0,Gn,T,rt),It(Et,Tt=>Tt.OR+.25,.24,Gn),It(Tt=>Tt.OL-.25,_t,.24,Gn),It(Tt=>Tt.OR+.25,Tt=>Tt.OL-.25,.24,xt.m>2?ks:nt(Gn,.9))}tt.some(pt=>bt(pt)==="toll")||Pe(5,(pt,T)=>{let rt=T.OL-T.OR,ot=(T.OR+T.OL)/2;if(!(rt<.7||un(pt,4)||xn(pt)&&rt>2)){if(rt>2&&!T.A.rail){if(R()<.9){let xt=se(y,pt+R()*2,ot+(R()-.5)*.8,.75);Xn(A,...xt,.8+R()*.4,.6+R()*.35,nt(M(rn(K.lf,R)),.95+R()*.2),R),R()<.5&&Xn(A,xt[0]+.3,xt[1]+.45,xt[2],.38,.25,M(rn(["#d9487d","#e8e4da","#e07a3a"],R)),R)}}else if(rt<2){for(let xt=0;xt<4;xt++){let It=Fe(y,pt+xt*1.25,ot,.24);A.box(It,-.03,.03,0,.95,-.03,.03,M("#2f7a4a"))}Nt(xt=>(xt.OR+xt.OL)/2-.02,xt=>(xt.OR+xt.OL)/2-.02,1,1.08,M("#2f7a4a"),pt,pt+5),Nt(xt=>(xt.OR+xt.OL)/2+.02,xt=>(xt.OR+xt.OL)/2+.02,1.08,1,M("#2f7a4a"),pt,pt+5)}}});let ci=(pt,T,rt,ot)=>{Nt(xt=>pt(xt)+(T>0?.05:-.05),xt=>pt(xt)+(T>0?.05:-.05),...T>0?[.78,.48]:[.48,.78],mi,rt,ot),Nt(xt=>pt(xt)-(T>0?.03:-.03),xt=>pt(xt)-(T>0?.03:-.03),...T>0?[.48,.78]:[.78,.48],nt(mi,.75),rt,ot)};for(let pt=0;pt<si;pt++){let T=x+pt*15,rt=T+15,ot=T+7.5,xt=An(ot);if(!xt.A.rail||un(ot,12)||xn(ot))continue;let It=[];Fn(ot)||It.push([Et=>Et.XL-.3,1],[Et=>Et.XR+.3,-1]),xt.ty==="acx"&&It.push([Et=>Et.OR+.6,-1],[Et=>Et.OL-.6,1]);for(let[Et,_t]of It){ci(Et,_t,T,rt);for(let vt=0;vt<(dt?4:2);vt++)ee(T+2+vt*3.75,Et(xt),-.05,.05,-.3,.8,-.05,.05,nt(mi,.7))}}for(let pt=0;pt<si;pt++){let T=x+pt*15,rt=T+15,ot=T+7.5,xt=An(ot);if(!(un(ot,10)||xn(ot))){if(xt.ty==="city"){let It=M("#b4aca0");Fn(ot)||le(Et=>Et.XL-13.5,Et=>Et.XL-3,-.06,nt(M("#9d968a"),1),T,rt);for(let Et of[1,0]){if(Et&&Fn(ot))continue;let _t=Et?Tt=>Tt.XL-3:Tt=>Tt.XR,vt=Et?Tt=>Tt.XL:Tt=>Tt.XR+3;le(_t,vt,.17,It,T,rt),Nt(Et?vt:_t,Et?vt:_t,...Et?[.17,-.02]:[-.02,.17],Gn,T,rt),Nt(Et?_t:vt,Et?_t:vt,...Et?[-.4,.17]:[.17,-.4],Gn,T,rt);for(let Tt=0;Tt<(dt?8:0);Tt++){let lt=T+Tt*1.875,Jt=Et?ht=>ht.XL+.005:ht=>ht.XR-.005;Nt(Jt,Jt,...Et?[.17,-.02]:[-.02,.17],Tt%2?Bs:Wn,lt,lt+1.875),le(Et?ht=>ht.XL-.28:ht=>ht.XR,Et?ht=>ht.XL:ht=>ht.XR+.28,.18,Tt%2?Bs:Wn,lt,lt+1.875)}}}else if(xt.ty==="ghat"&&!Fn(ot))for(let It=0;It<6;It++)for(let Et of Dn(j,"l")<0?[xt.XL-.35]:[xt.XL-.35,xt.XR+.35])ee(T+1.25+It*2.5,Et,-.2,.2,-.5,.72,-.85,.85,It&1?Bn:Bs)}}for(let pt=Math.floor(x/Pf);pt*Pf<w;pt++){let T=w1(pt);if(!T||T.s<x||T.s>=w)continue;let rt=An(T.s);if(rt.ty!=="city"||un(T.s,10)||xn(T.s)||T.l&&H.some(Et=>Math.abs(Et.s-T.s)<_+16)||H.some(Et=>bt(Et)==="toll"&&Math.abs(Et.s-T.s)<70))continue;let ot=Fe(y,T.s,T.l?rt.XL-2.45:rt.XR+2.45,.17),xt=M(["#c0392b","#1f7a4d","#1f5fa8","#d98a1f"][pt&3]),It=M("#f4efe2");A.box(ot,-.42,.42,.45,.95,-.95,.95,xt),A.box(ot,-.48,.48,.95,1,-1.02,1.02,M("#c9cdd2"));for(let Et of[-.65,.65])A.box(ot,-.5,.5,0,.5,Et-.05,Et+.05,M("#22252a"));for(let Et of[-.95,.95])A.box(ot,-.03,.03,1,2.15,Et-.03,Et+.03,mi);for(let Et=0;Et<4;Et++)A.box(ot,-.75,.75,2.15,2.22,-1.15+Et*.575,-.575+Et*.575,Et&1?It:xt);for(let[Et,_t,vt]of[[-.6,.28,"#b9bec4"],[0,.16,"#e0a63a"],[.55,.22,"#8a5a35"]])A.box(ot,-.2,.2,1,1+_t,Et-.2,Et+.2,M(vt));dt&&(v.box(ot,-.06,.06,2.02,2.12,-.06,.06,[1,.93,.75]),it.push(...se(y,T.s,T.l?rt.XL-2.45:rt.XR+2.45,2.2)))}for(let pt of["city","nh6","nh8"])Pe(zo[pt].lamp,(T,rt)=>{if(rt.ty!==pt||un(T,4)||rt.OL-rt.OR<.7||tt.some(xt=>bt(xt)==="toll"&&Math.abs(xt.s-T)<30))return;let ot=(rt.OR+rt.OL)/2;pe(T,ot,-1,pt==="city"?8:10),pe(T,ot,1,pt==="city"?8:10)});Pe(45,(pt,T)=>{if(!T.A.pole||un(pt,20)||xn(pt)||un(pt+45,20))return;let rt=T.XR+4.2,ot=mn(pt,rt),xt=M("#9c968a"),It=An(pt+45),Et=It.XR+4.2,_t=mn(pt+45,Et);if(ee(pt,rt,-.11,.11,ot-.5,ot+8,-.11,.11,xt),ee(pt,rt,-.9,.9,ot+7.4,ot+7.52,-.05,.05,xt),!xn(pt+45)&&It.A.pole)for(let vt of[-.8,0,.8])for(let Tt=0;Tt<4;Tt++){let lt=Jt=>se(y,pt+45*Jt,Ut(rt,Et,Jt)+vt,Ut(ot,_t,Jt)+7.6-2.4*Jt*(1-Jt));et.push(...lt(Tt/4),...lt((Tt+1)/4))}}),K.tr>6&&Pe(17,(pt,T)=>{if(!/state|nh2|pukka|single/.test(T.ty)||un(pt,12)||xn(pt)||Fn(pt)||R()<.35)return;let rt=T.XR+2+R()*1.2,ot=se(y,pt+R()*5,rt,mn(pt,rt)-.1);if(y1(A,...ot,K,R()<K.palm*.4,R,!1),!K.pine)for(let[xt,It]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])A.box({...gt,x:ot[0],y:ot[1],z:ot[2]},-.27,.27,xt+.1,xt+.5,-.27,.27,M(It))});let Li=pt=>H.find(T=>T.s>pt+60)||H[H.length-1];Pe(Ct*(Ct>400?1:Math.ceil(700/Ct)),(pt,T)=>{if(pt<Ct*.5||un(pt,6)||xn(pt)||Fn(pt))return;let rt=Li(pt),ot=T.XL-(T.ty==="city"?3.4:1.1),xt=/nh|acx/.test(T.ty)?"#f2c230":T.ty==="pukka"||T.ty==="single"?"#ff8a1a":"#2e9d4a";ee(pt,ot,-.32,.32,-.5,.92,-.14,.14,Bn),ee(pt,ot,-.33,.33,.62,.93,-.145,.145,M(xt)),Re(vv(rt.en,Math.max(1,Math.round((rt.s-pt)/Ct)),xt),.64,.86,pt-.16,ot,.47,0)}),Pe(3600,(pt,T)=>{if(un(pt,60)||un(pt+120,60)||xn(pt)||Fn(pt))return;let rt=H.indexOf(Li(pt)),ot=H.slice(rt,rt+2).map(xt=>xt.en+"   "+Math.max(1,Math.round((xt.s-pt)/Ct)));if(T.A.n>1){let xt=M("#5c7a68"),It=T.XL-.9,Et=(T.OR+T.OL)/2,_t=6.1;for(let Jt of[It,Et])ee(pt,Jt,-.16,.16,-.5,_t+2.3,-.16,.16,xt);for(let Jt of[_t+.2,_t+1.9])Nt(()=>It,()=>Et,Jt,Jt,xt,pt-.1,pt+.1);let vt=Fe(y,pt,0,0);for(let Jt of[_t,_t+1.9])A.box(vt,It,Et,Jt,Jt+.16,-.12,.12,xt);let Tt=(It+Et)/2,lt=Math.min(7,(Et-It)*.75);A.box(vt,Tt-lt/2-.05,Tt+lt/2+.05,_t-.1,_t+2.35,-.1,.14,xt),Re(Na(ot,"#0b6b3a",768,256),lt,2.4,pt-.16,Tt,_t+1.12,0)}else{let xt=T.XL-2;for(let It of[-1.1,1.1])ee(pt,xt+It,-.05,.05,-.5,3.3,-.05,.05,mi);ee(pt,xt,-1.45,1.45,1.95,3.3,.02,.06,mi),Re(Na(ot,"#0b6b3a",512,224),2.8,1.26,pt,xt,2.63,0)}},2100);for(let pt of $){let T=pt[5],rt=Math.max(pt[0]-T,x),ot=Math.min(pt[1]+T,w);if(ot<=rt)continue;let xt=vt=>vt.XL-.1,It=vt=>vt.XR+.1,Et=pt[3]==="f",_t=(vt,Tt)=>{Nt(vt,vt,...Tt>0?[.95,-.03]:[-.03,.95],Gn,rt,ot);let lt=Jt=>vt(Jt)-Tt*.28;Nt(lt,lt,...Tt>0?[-1.5,.95]:[.95,-1.5],nt(Gn,.93),rt,ot),le(Tt>0?lt:vt,Tt>0?vt:lt,.95,nt(Gn,1.06),rt,ot)};_t(xt,1),_t(It,-1),Nt(vt=>It(vt)+.28,vt=>xt(vt)-.28,-1.5,-1.5,nt(Gn,.6),rt,ot);for(let vt=Math.ceil(rt/6)*6;vt<ot;vt+=6){let Tt=An(vt),lt=Math.min(mn(vt,Tt.XL-1),mn(vt,Tt.XR+1));if(lt>-3.4){let Jt=ht=>ht;for(let[ht,fe]of[[Tt.XL-.38,-1],[Tt.XR+.38,1]]){let jt=An(Math.min(ot,vt+6)),St=fe<0?jt.XL-.38:jt.XR+.38;Nt(()=>Jt(ht),()=>Jt(ht),...fe<0?[-4,-1.4]:[-1.4,-4],nt(Gn,.88),vt,Math.min(ot,vt+6),A,6)}}else if(Math.round(vt/6)%5===0){let Jt=(Tt.XL+Tt.XR)/2,ht=(Tt.XR-Tt.XL)/2,fe=ht>9?3:2;for(let jt=0;jt<fe;jt++)ee(vt,Jt+(jt-(fe-1)/2)*ht*.75,-.8,.8,lt-2,-2.4,-.8,.8,nt(Gn,.92));ee(vt,Jt,-ht,ht,-2.4,-1.5,-1.1,1.1,Gn)}}for(let vt=Math.ceil(rt/30)*30;vt<ot;vt+=30)!/city|nh6|nh8/.test(An(vt).ty)&&pt[1]-pt[0]>90&&pe(vt+15,An(vt+15).XL-.24,1,8);if(Et){let vt=(pt[0]+pt[1])/2,Tt=(lt,Jt)=>Dn(j,"lag")>.05?Math.max(mn(lt,Jt),-1.3):mn(lt,Jt);if(vt>=x&&vt<w&&!/sea|metro/i.test(pt[4]||"")){let lt=Tt(vt,0)+.1,Jt=M("#45454b");for(let ht=-170;ht<170;ht+=8.5)A.up(se(y,vt-5,ht,Tt(vt-5,ht)+.2),se(y,vt-5,ht+8.5,Tt(vt-5,ht+8.5)+.2),se(y,vt+5,ht+8.5,Tt(vt+5,ht+8.5)+.2),se(y,vt+5,ht,Tt(vt+5,ht)+.2),Jt);for(let ht=0;ht<7;ht++){let fe=-70+R()*150,jt=R()<.5;$c(A,Fe(y,vt+(jt?2.4:-2.4),fe,Tt(vt,fe)+.14,jt?0:Math.PI),R,rn(["car","auto","scoot","van","bus"],R))}}}}for(let pt of st){let T=An((pt[0]+pt[1])/2),rt=T.OL-T.OR>2,ot=rt?[[T.XL-.5,T.OR+.6],[T.OL-.6,T.XR+.5]]:[[T.XL-.5,T.XR+.5]],xt=Math.max(pt[0],x),It=Math.min(pt[1],w),Et=4,_t=new He,vt=0,Tt=ot.map(([Jt,ht])=>{let fe=(Jt+ht)/2,jt=(ht-Jt)/2,St=Math.min(3.6,jt*.62),At=[[Jt,-.4],[Jt,1.5],[Jt,Et]];for(let Qt=1;Qt<10;Qt++){let ge=Math.PI*(1-Qt/10);At.push([fe+jt*Math.cos(ge),Et+St*Math.sin(ge)])}return At.push([ht,Et],[ht,1.5],[ht,-.4]),vt=Math.max(vt,Et+St),At}),lt=vt+1.6;if(It>xt){let Jt=Math.max(1,Math.ceil((It-xt)/6));Tt.forEach((ht,fe)=>{let jt=ht[0][0],St=ht[ht.length-1][0];for(let At=0;At<Jt;At++){let Qt=Ut(xt,It,At/Jt),ge=Ut(xt,It,(At+1)/Jt),Ae=(Qt+ge)/2,Ie=Math.abs((Ae%18+18)%18-9)/9,Ue=Math.max(0,1-Math.min(Ae-pt[0],pt[1]-Ae)/40);for(let _e=0;_e<ht.length-1;_e++){let be=ht[_e],qe=ht[_e+1],nn=(be[1]+qe[1])/2,hn=.24+.5*(1-Ie)*Math.max(.35,1-Math.abs(nn-4.2)/6)+Ue*.3;_t.quad(se(y,Qt,...be),se(y,Qt,...qe),se(y,ge,...qe),se(y,ge,...be),nt(nn<2.2?hi([.82,.78,.66],[.8,.84,.88],Ue):hi([.6,.55,.46],[.75,.8,.85],Ue),hn*(.94+.1*Oe(Math.round(Ae),_e))))}_t.up(se(y,Qt,jt,.015),se(y,Qt,St,.015),se(y,ge,St,.015),se(y,ge,jt,.015),nt([.34,.33,.32],.35+.45*(1-Ie)+Ue*.4));for(let _e of fe?[T.OL+.14,T.OE-.14]:[T.L+.14,rt?T.OR-.14:T.OE-.14])_t.up(se(y,Qt,_e-.06,.04),se(y,Qt,_e+.06,.04),se(y,ge,_e+.06,.04),se(y,ge,_e-.06,.04),[.5,.48,.42])}for(let At=1;At<T.A.n;At++)for(let Qt of rt?[(fe?T.OL:T.L)+At*T.w]:[T.L+At*T.w,T.OL+At*T.w])for(let ge=Math.ceil(xt/9)*9;ge<It;ge+=9)_t.up(se(y,ge,Qt-.07,.04),se(y,ge,Qt+.07,.04),se(y,ge+3,Qt+.07,.04),se(y,ge+3,Qt-.07,.04),[.5,.48,.42]);for(let At=Math.ceil(xt/18)*18;At<It;At+=18)for(let Qt of[jt+.12,St-.12])_t.box(Fe(y,At,Qt,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),y.g.add(new wn(J(_t.geo()),at))}for(let[Jt,ht]of[[pt[0],-1],[pt[1],1]]){if(Jt<x||Jt>=w)continue;let fe=_e=>nt(M("#b0a898"),.92+Oe(_e,3)*.16),jt=Jt+ht*.35,St=(_e,be,qe=jt)=>se(y,qe,_e,be),At=(_e,be)=>A.quad(...ht<0?_e:[..._e].reverse(),be),Qt=T.XL-10,ge=T.XR+10;Tt.forEach(_e=>{let be=(_e[0][0]+_e[_e.length-1][0])/2;for(let qe=0;qe<_e.length-1;qe++){let nn=_e[qe],hn=_e[qe+1];Math.abs(nn[0]-hn[0])>.01&&At([St(...nn),St(...hn),St(hn[0],lt),St(nn[0],lt)],fe(qe));let bn=ki=>{let $r=ki[0]-be,Sr=Math.max(0,ki[1]-Et),Mi=Math.hypot($r,Sr)||1;return[ki[0]+$r/Mi*.5,ki[1]+Sr/Mi*.5]},vi=Jt+ht*.6;At([St(...nn,vi),St(...hn,vi),St(...bn(hn),vi),St(...bn(nn),vi)],qe&1?Bn:Bs);let As=[St(...nn,Jt),St(...hn,Jt),St(...hn,vi),St(...nn,vi)];A.quad(...ht<0?As:As.reverse(),nt(Gn,.7))}});let Ae=[Qt,...ot.flat(),ge];for(let _e=0;_e<Ae.length;_e+=2)for(let be=-.5;be<lt;be+=(lt+.5)/5)for(let qe=0;qe<3;qe++)At([St(Ut(Ae[_e],Ae[_e+1],qe/3),be),St(Ut(Ae[_e],Ae[_e+1],(qe+1)/3),be),St(Ut(Ae[_e],Ae[_e+1],(qe+1)/3),be+(lt+.5)/5),St(Ut(Ae[_e],Ae[_e+1],qe/3),be+(lt+.5)/5)],fe(qe*7+Math.round(be*9)+_e));let Ie=Fe(y,Jt,(Qt+ge)/2,0),Ue=(ge-Qt)/2;A.box(Ie,-Ue-.6,Ue+.6,lt,lt+.8,...ht<0?[-.6,.9]:[-.9,.6],Gn),At([St(Qt,lt+.7),St(ge,lt+.7),St(ge,18.4),St(Qt,18.4)],M("#6b5f52")),pt[2]&&Re(S1(pt[2],pt[3]>=1?pt[3].toFixed(1)+" km":Math.round(pt[3]*100)*10+" m"),7.5,1.25,Jt+ht*.66,rt?(ot[0][0]+ot[0][1])/2:(Qt+ge)/2,lt-.75,ht<0?0:Math.PI)}}for(let pt of tt){let T=bt(pt),rt=Math.max(pt.s-_,x),ot=Math.min(pt.s+_,w),xt=An(pt.s),It=ht=>ht>=x&&ht<w,Et=c.city||K.cty,_t=M("#c9c2b4"),vt=M("#b8312f"),Tt=M("#efe6d0"),lt=M("#dfe6ea");if(T==="toll"){let ht=Fe(y,pt.s,0,0);if(It(pt.s)){let fe=xt.XL-2.2,jt=xt.XR+2.2;A.box(ht,fe,jt,5.5,6.9,-7,7,lt),A.box(ht,fe-.1,jt+.1,5.9,6.5,-7.1,7.1,M("#1f5fa8"));for(let At=fe+2;At<jt-1;At+=4)v.box(ht,At-.8,At+.8,5.42,5.5,-4,4,[1,.96,.85]),it.push(...se(y,pt.s,At,5.3));let St=[];for(let At=0;At<=xt.A.n;At++)St.push(At?xt.L+At*xt.w:xt.L-.35);for(let At=0;At<=xt.A.n;At++)St.push(At<xt.A.n?xt.OL+At*xt.w:xt.OE+.35);for(let At of St)A.box(ht,At-.2,At+.2,0,.26,-9,9,Wn),A.box(ht,At-.18,At+.18,0,5.5,-5.2,-4.9,mi),A.box(ht,At-.18,At+.18,0,5.5,4.9,5.2,mi),A.box(ht,At-.2,At+.2,.26,2.5,-1.1,1.1,lt),ts(v,ht,At+.22,1,1.2,2.1,-.8,.8,1),ts(v,ht,At-.22,-1,1.2,2.1,-.8,.8,1),A.box(ht,At-.06,At+.06,.2,1.2,-2.6,-2.45,Wn),A.box(ht,At-.05,At+.05,1.1,4,-2.56,-2.48,vt),v.box(ht,At-.16,At+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);Re(Na([pt.mr&&pt.mr!==pt.en?pt.mr:pt.en,pt.en===pt.mr?"TOLL PLAZA":pt.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(jt-fe)*.6),1.2,pt.s-7.15,(xt.XL+xt.OR)/2+1,6.2,0),A.box(Fe(y,pt.s-4,fe-9,0),-3.5,3.5,-.4,3.4,-7,7,Tt)}continue}if(ot>rt){if(le(T==="bus"&&Et?-9:-40,fe=>fe.XL,fe=>T==="bus"&&Et?-.02:-.05,M(T==="bus"?"#8e8c86":"#a3988a"),rt,ot),T==="bus"&&Et)le(-8.6,-1.95,.16,_t,rt,ot),Nt(-1.95,-1.95,.16,-.03,nt(_t,.8),rt,ot),le(-2.15,-1.95,.17,Wn,rt,ot),Nt(-8.6,-8.6,-.05,.16,nt(_t,.8),rt,ot);else if(T==="bus"){let fe=Math.max(rt,pt.s-26),jt=Math.min(ot,pt.s+6);jt>fe&&(le(-22.5,-18.4,.16,_t,fe,jt),Nt(-18.4,-18.4,.16,-.03,nt(_t,.8),fe,jt),le(-18.6,-18.4,.17,Wn,fe,jt),Nt(-22.5,-22.5,-.05,.16,nt(_t,.8),fe,jt))}}if(T==="bus"){let ht=Ge/2-1.6;for(let jt=0;jt<(Et?2:0);jt++){let St=pt.s+ht-16+jt*8;if(!It(St))continue;let At=Fe(y,St,0,.16),Qt=Et?lt:vt;A.box(At,-8.3,-3.5,2.95,3.1,-4,4,Qt),A.box(At,-3.56,-3.44,2.75,3.15,-4,4,Et?M("#1f6fb2"):Tt);for(let ge of[-3.6,3.6])A.box(At,-7.95,-7.8,0,3,ge-.06,ge+.06,mi);A.box(At,-7.95,-7.85,Et?1.9:0,Et?2.95:2.2,-4,4,Et?lt:Tt),A.box(At,-7.6,-7.1,.4,.48,-2.8,2.8,M("#8a5a35"));for(let ge of[-2.4,2.4])A.box(At,-7.4,-7.3,0,.4,ge-.05,ge+.05,mi);v.box(At,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),it.push(...se(y,St,-5.9,2.9)),jt===0&&A.box(At,-7.7,-4.6,.3,2.4,4.02,4.12,mi)}if(!Et&&It(pt.s-10)){let jt=Fe(y,pt.s-10,-20.5,.16);A.box(jt,-2.6,2.6,3.2,3.42,-16.5,16.5,vt),A.box(jt,2.45,2.65,2.75,3.2,-16.5,16.5,Tt);for(let St=-16;St<=16;St+=4)A.box(jt,-1.95,-1.8,0,3.2,St-.08,St+.08,mi);A.box(jt,-2.05,-1.95,0,2.2,-16,16,Tt);for(let St=-14;St<14;St+=4)A.box(jt,-1.7,-1.2,.42,.5,St,St+2.6,M("#8a5a35"));for(let St=-15;St<=15;St+=6)v.box(jt,-.5,.5,3.14,3.2,St-.8,St+.8,[1,.95,.82]),it.push(...se(y,pt.s-10+St,-20.5,3.1));for(let St=0;St<6;St++){let At=-15+St*5.5;A.box(jt,2.66,2.7,2.8,3.15,At,At+1,Wn)}}if(!Et)for(let jt of Te(pt))It(jt.q)&&Ce(A,v,Fe(y,jt.q,jt.x,jt.y),jt.k,R);if((jt=>!!It(jt))(pt.s+ht-22.5)){let jt=pt.s+ht-22.5,St=-6;for(let At of[-2,2])ee(jt,St+At,-.06,.06,0,3.9,-.06,.06,mi);ee(jt,St,-2.3,2.3,2.5,3.95,.02,.08,vt),Re(Na([pt.mr||pt.en,...pt.mr&&pt.mr!==pt.en?[pt.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,jt,St,3.22,0);{let At=y.g.children[y.g.children.length-1].clone(),Qt=Fe(y,jt+.1,St,0);At.rotation.y+=Math.PI,At.position.set(Qt.x,3.22,Qt.z),y.g.add(At)}}if(!Et&&It(pt.s)){let jt=Fe(y,pt.s-2,-40,-.1);A.box(jt,-5,5,0,4.6,-15,15,Tt),A.box(jt,-5.4,9,4.6,4.95,-15.6,15.6,vt);for(let St=-13;St<=13;St+=5.2)A.box(jt,8,8.3,0,4.6,St-.15,St+.15,Tt),ts(v,jt,5.04,1,1,3,St-1.6,St+1.6,R()<.8?1:.35);v.box(jt,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),Re(Na([(pt.mr||pt.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,pt.s-2,-30.9,5.7,Math.PI/2),A.box(jt,8.8,9,5.05,6.35,-6.6,6.6,vt);for(let St=0;St<3;St++){let At=pt.s+[-54,-45,-36][St];It(At)&&$c(A,Fe(y,At,-27,-.04,.5),R,"bus")}}}else{if(It(pt.s)){let ht=Fe(y,pt.s,-30,-.1),fe=M(T==="truck"?"#d98a3a":"#e9d9b8"),jt=T==="food";A.box(ht,-6,6,0,jt?5.5:3.6,-13,13,fe),A.box(ht,-6.6,jt?9:10.5,jt?5.5:3.6,jt?5.9:3.8,-13.8,13.8,M(jt?"#c0392b":"#7d7468"));for(let St=-11;St<=11;St+=4.4)A.box(ht,8.2,8.4,0,jt?5.5:3.6,St-.1,St+.1,mi),ts(v,ht,6.04,1,.6,jt?3.4:2.5,St-1.6,St+1.6,1),jt||(A.box(ht,7,9.4,.7,.76,St-.5,St+.5,M("#8a5a35")),cs(A,Fe(y,pt.s-St-1,-21.4,-.05,R()*6),R));for(let St=-12;St<=12;St+=1.2)v.box(ht,10.4,10.5,jt?5.2:3.4,jt?5.32:3.52,St-.05,St+.05,rn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],R));it.push(...se(y,pt.s-8,-20,3.4),...se(y,pt.s+8,-20,3.4)),Re(Na([pt.mr&&pt.mr!==pt.en?pt.mr:pt.en,T==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],T==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,pt.s,-19.2,jt?7:4.9,Math.PI/2),A.box(ht,10.5,10.7,jt?5.9:3.8,jt?8:5.9,-4.7,4.7,mi)}for(let ht of Te(pt))It(ht.q)&&Ce(A,v,Fe(y,ht.q,ht.x,ht.y),ht.k,R);for(let ht=0;ht<6;ht++){let fe=pt.s-36+ht*12+R()*4;It(fe)&&Math.abs(fe-pt.s)>5&&$c(A,Fe(y,fe,-13.5-R()*2,-.03,(R()<.5?0:Math.PI)+.2),R,rn(T==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],R))}}let Jt=T==="truck"?3:ot>rt?Math.round((ot-rt)/(Et?6:7)*(e.saver?.5:1)):0;for(let ht=0;ht<Jt;ht++){let fe=rt+R()*Math.max(0,ot-rt);if(T==="bus"&&!Et){let jt=pt.s-26+R()*32;It(jt)&&cs(A,Fe(y,jt,-19.4-R()*2.8,.16,R()*6.28),R);continue}if(Math.abs(fe-pt.s-Ge*.3)<9&&T==="bus"){cs(A,Fe(y,fe,-6-R()*1.1,.16,R()*6.28),R);continue}cs(A,Fe(y,fe,T==="bus"?-4.6-R()*3:-11-R()*8,T==="bus"?.16:-.04,R()*6.28),R)}}if(K.cty||K.hs>1.5&&tt.length)for(let pt of[1,0])for(let T=x+6;T<w-4;){let rt=8+R()*5,ot=T+rt/2,xt=An(ot);if(T+=rt+(R()<.25?6:.6),xt.ty==="acx"||un(ot,60)||xn(ot)||Fn(ot)&&pt||R()<.12)continue;let It=1+(R()*(K.cty?4:2)|0),Et=3.5+It*3.1-3.1,_t=8+R()*3,vt=pt?xt.XL-(xt.ty==="city"?13.5:15):xt.XR+(xt.ty==="city"?4.6:8),Tt=Fe(y,ot,vt,mn(ot,vt)),lt=pt?-1:1,Jt=M(rn(C1,R)),ht=(St,At)=>lt>0?[St,At]:[-At,-St];if(K.ct){let St=v1[K.ct];M1(A,v,Tt,lt,rt,_t,Math.max(2,Math.min(9,St.f[0]+(R()*(St.f[1]-St.f[0]+1)|0))),St,R,1);continue}A.box(Tt,...ht(0,_t),-.5,Et+.4,-rt/2,rt/2,Jt,nt(Jt,.8));let fe=-lt,jt=lt>0?-.03:.03;for(let St=-rt/2+.4,At=0;St+3<rt/2+.2;St+=3.4,At++)ts(v,Tt,jt,fe,.25,2.5,St,St+2.9,R()<.8?1:.2),A.box(Tt,...ht(-.9,0),2.75,2.85,St-.1,St+3,M(rn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],R))),A.box(Tt,...ht(-.14,0),2.9,3.6,St,St+2.9,M(rn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],R)));for(let St=1;St<It;St++)for(let At=-rt/2+1;At<rt/2-1.4;At+=2.6)ts(v,Tt,jt,fe,.9+St*3.1,2.3+St*3.1,At,At+1.3,R()<.6?1:.25);for(let St=1;St<It;St++)R()<.6&&A.box(Tt,...ht(-.9,0),St*3.1+.35,St*3.1+.45,-rt/2+.6,rt/2-.6,nt(Jt,.85))}}function qt(){let y=c.K,x=y.truck?yv(y,c,Un):_v(y,c),w=Je(xv(y,c,Un&&!e.phone)),A=Je(new Is({map:w,alphaTest:.45,roughness:.4,metalness:.05,envMap:Mt.envMap}));Yt=A;for(let v of x){let et=v.o,it=new gi,tt=(K,j,J)=>{let st=new wn(Je(K),j);return st.castShadow=J>0,st.receiveShadow=J>=0,it.add(st),st};for(let[K,j,J]of[[et.body,Mt,1],[et.det,Mt,0],[et.tx,A,1],[et.gls,Ot,0],[et.glow,Pt,-1],[et.lamp,Dt,-1],[et.tail,Gt,-1],[et.amb,Xt,-1]])K.empty||tt(K.geo(),j,J);if(et.led){let K=new Zn,j=[];for(let J of[0,1,2,0,2,3])j.push(...et.led[J]);K.setAttribute("position",new dn(j,3)),K.setAttribute("uv",new dn([0,0,1,0,1,1,0,0,1,1,0,1],2)),tt(K,ut,-1)}let R={g:it,off:v.off,h:v.h,leaf:[]};for(let[K,j,J]of et.doors||[]){let st=tt(j.geo(),Mt,0);st.position.set(-y.W-.06,0,K),st.userData.k=J,R.leaf.push(st)}for(let K of et.gate||[])zn.push(R.off-K);I.add(it),tn.push(R);for(let K of et.wh)for(let j of[1,-1])Ns.push({c:R,z:K.z,x:j*(K.x-(K.dual?.13:0)),r:y.r,w:K.dual?1.9:1})}Oi=new qs(Je(dv(Un?30:16).geo()),ei,Ns.length),Oi.frustumCulled=!1,Oi.castShadow=!0,I.add(Oi),ti.push(Oi)}function Zt(y){let x={i:y,s0:y*Jn,cx:ko(y*Jn),g:new gi,own:[],T:[]},w=x.s0,A=w+Jn,v=new He,et=new He,it=[],tt=[],R=(x.g.userData.ch71=1,Lf(te+y*7919)),K=ui(w+Jn/2),j=R()<K[2]?K[1]:K[0],J=H.filter(T=>T.s+_+60>w&&T.s-_-60<A),st=T=>(x.own.push(T),T);Be(x,v,et,w,A);let dt=M("#e2cf9c"),Nt=M("#7d7866"),le=M("#6b5f52"),ee=M("#f3f7fb"),Re=M("#8d8560"),pe=[];for(let T=0;T<=si;T++)pe.push(w+Jn*T/si);let Pe=D.filter(T=>T[1]>w-40&&T[0]<A+40);for(let T of Pe)for(let rt of[T[0],T[1]])rt>w+.1&&rt<A-.1&&pe.push(rt-.002,rt+.002);pe.sort((T,rt)=>T-rt);let un=pe.map(T=>{let rt=ui(T);return u.map(ot=>se(x,T,ot,mn(T,ot,rt)))});for(let T=0;T<pe.length-1;T++){if(pe[T+1]-pe[T]<.01)continue;let rt=(pe[T]+pe[T+1])/2,ot=pe[T+1]-pe[T],xt=Math.min(si-1,Math.floor((rt-w)/Jn*si)),It=ui(rt),Et=oi(rt),_t=Et>.15&&gr.some(lt=>(lt[2]>20||lt[3]==="f")&&rt>lt[0]-lt[5]&&rt<lt[1]+lt[5]),vt=Dn(It,"sea"),Tt=Dn(It,"lag");for(let lt=0;lt<u.length-1;lt++){let Jt=(u[lt]+u[lt+1])/2,ht=un[T][lt],fe=un[T][lt+1],jt=un[T+1][lt+1],St=un[T+1][lt],At=Oe(y*si+xt,lt+50)<It[2]?It[1]:It[0],Qt=At.fld&&Math.abs(Jt)>28&&Oe(Math.floor(rt/45),lt*3+1)<At.fld?Oe(Math.floor(rt/60),lt+9):Oe(y*si+xt,lt),ge=(ht[1]+fe[1]+jt[1]+St[1])/4,Ae=Math.max(Math.abs(ht[1]-fe[1])/(u[lt+1]-u[lt]),Math.abs(ht[1]-St[1])/ot),Ie=nt(M(At.g[Qt*At.g.length|0]),.93+Oe(y*si+xt,lt+7)*.14);(!At.fld||At.mt>300)&&(Ie=hi(Ie,M(At.g[0]),.82)),vt>.5&&(Se?4.7-Jt:Jt)>28&&ge<-1.3-h?Ie=nt(dt,.95+Oe(xt,lt)*.08):Tt>.5&&(Se?4.7-Jt:Jt)<-30&&ge<-2-h||Et>.15&&!_t?Ie=Re:Ae>.95?Ie=hi(At.mt>200||At.tc?le:Nt,Ie,.15+Oe(xt+y*si,lt)*.35):Jt>-14&&Jt<18&&ge<2&&(Ie=nt(Ie,.9)),At.sn&&ge>At.sn*(.8+.4*Oe(y*si+xt,lt+3))&&(Ie=Ae>1.3?hi(Ie,ee,.45):nt(ee,.93+Oe(xt,lt)*.07)),v.up(ht,fe,jt,St,Ie)}}if(Dn(K,"est")>.05)for(let T=0;T<si;T++)for(let[rt,ot]of[[-340,-120],[-120,-30],[-30,38]]){let xt=w+Jn*T/si,It=xt+Jn/si;v.up(se(x,xt,rt,-2.5-h),se(x,xt,ot,-2.5-h),se(x,It,ot,-2.5-h),se(x,It,rt,-2.5-h),nt(M(rt<-200?"#2f93a8":"#3f9cae"),.94+Oe(y*si+T,rt)*.13))}if(Dn(K,"sea")>.05){for(let T=0;T<si;T++)for(let[rt,ot]of[[38,80],[80,200],[200,420],[420,900]]){let xt=w+Jn*T/si,It=xt+Jn/si;v.up(se(x,xt,rt,-2.5-h),se(x,xt,ot,-2.5-h),se(x,It,ot,-2.5-h),se(x,It,rt,-2.5-h),nt(M(rt<50?"#58b3b4":rt<120?"#2f93a8":"#1f7596"),.94+Oe(y*si+T,rt)*.13))}if(R()<.45){let T=Fe(x,w+R()*Jn,170+R()*260,-2.5-h,R()*6),rt=[ne(T,0,1.2,-2.5),ne(T,0,1.2,3),ne(T,0,8,0)],ot=M("#f5f0e4");v.box(T,-1.1,1.1,0,1,-4,4,M(rn(["#b8433a","#2f5f8f","#e0a63a"],R))),v.tri(rt[0],rt[1],rt[2],ot),v.tri(rt[1],rt[0],rt[2],ot)}}if(Dn(K,"vr")&&(y%7+7)%7===3){let T=Fe(x,w+40,Se?-325:330,-2.5-h),rt=M("#6e6157");for(let xt=0;xt<7;xt++){let It=ne(T,(R()-.5)*70,0,(R()-.5)*60);Xn(v,It[0],It[1],It[2],16+R()*12,6+R()*4,rt,R)}Ds.temple(v,{...T,y:T.y+7},R);let ot={...ne(T,30,0,10)};v.box(T,24,34,0,14,-5,5,M("#9a8f82")),v.box(T,27,31,14,38,-2,2,M("#8e8070"));{let xt=ne(T,29,40,0);Xn(v,...xt,2.2,2.6,M("#8e8070"),R)}}if(Dn(K,"lag")>.05&&Dn(K,"est")<.5){for(let T=0;T<si;T+=2){let rt=w+Jn*T/si,ot=rt+Jn/si*2;v.up(se(x,rt,-230,-2.1-h),se(x,rt,-34,-2.1-h),se(x,ot,-34,-2.1-h),se(x,ot,-230,-2.1-h),nt(M("#5d9a96"),.94+Oe(y,T)*.12))}if(R()<.35){let T=Fe(x,w+R()*Jn,-80-R()*50,-2.1-h,R()*.6),rt=M("#8a6a45");v.box(T,-2,2,0,1,-8,8,M("#4a3524")),v.box(T,-1.7,1.7,1,2.6,-5.5,6,rt),v.gable(T,-2.1,2.1,2.6,1,-6,6.5,M("#b08d5c"),rt)}}for(let T of $){let rt=T[5],ot=T[2],xt=T[3],It=Math.max(T[0]-rt,w),Et=Math.min(T[1]+rt,A);if(Et<=It)continue;if(xt!=="f")if(ot<20)for(let[ht,fe]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])v.up(se(x,It,ht,-ot*.8),se(x,It,fe,-ot*.8),se(x,Et,fe,-ot*.8),se(x,Et,ht,-ot*.8),nt(M("#3f86a0"),.95+Oe(y,ht)*.1));else{let ht=(T[0]+T[1])/2,fe=Math.min(16,(T[1]-T[0])*.16);for(let jt=0;jt<2;jt++){let St=Math.max(It,ht-fe+jt*fe),At=Math.min(Et,ht+jt*fe);if(At>St)for(let[Qt,ge]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])v.up(se(x,St,Qt,-ot+Math.max(Math.abs(Qt),0)*.11+1.4),se(x,St,ge,-ot+Math.abs(ge)*.11+1.4),se(x,At,ge,-ot+Math.abs(ge)*.11+1.4),se(x,At,Qt,-ot+Math.abs(Qt)*.11+1.4),nt(M("#6fa9b4"),.95+jt*.06))}}if(h||c)continue;let _t=xt==="m"?4:30,vt=Math.max(T[0]-_t,w),Tt=Math.min(T[1]+_t,A),lt=M(xt==="a"?"#8f9aa4":"#6f7c8a"),Jt=M("#bdb6a8");if(!(Tt<=vt))if(xt==="v"){let ht=(fe,jt,St,At,Qt)=>{ze(v,x,vt,Tt,[jt,St],[jt,At],Qt),ze(v,x,vt,Tt,[fe,At],[fe,St],Qt),ze(v,x,vt,Tt,[jt,At],[fe,At],nt(Qt,1.08))};if(ht(-3.6,-3.3,-1.1,.5,Jt),ht(8,8.3,-1.1,.5,Jt),ze(v,x,vt,Tt,[8,-.95],[-3.3,-.95],nt(Jt,.8)),T[2]>50){ze(v,x,vt,Tt,[8.3,-3.4],[8.3,-1.1],Jt),ze(v,x,vt,Tt,[-3.6,-1.1],[-3.6,-3.4],Jt),ze(v,x,vt,Tt,[-3.6,-3.4],[8.3,-3.4],nt(Jt,.7));for(let fe=Math.ceil((vt-T[0])/40)*40+T[0];fe<Tt;fe+=40){let jt=mn(fe,2,0);if(jt>-6)continue;let St=Fe(x,fe,2.35,0);for(let At=0;At<4;At++){let Qt=Ut(jt-2,-3.4,At/4),ge=Ut(jt-2,-3.4,(At+1)/4),Ae=3.6-At*.45;v.box(St,-Ae,Ae,Qt,ge,-Ae*.55,Ae*.55,Jt)}}}else for(let St=Math.floor((vt-T[0])/16)*16+T[0];St<Tt;St+=16)for(let At=0;At<8;At++){let Qt=St+16*At/8,ge=St+16*(At+1)/8;if(Qt<vt-.01||Qt>=Tt)continue;let Ae=nn=>{let hn=Ke((nn*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-hn*hn))},Ie=Math.min(mn(Qt,0),mn(ge,0))-2,Ue=At===0||At===7,_e=Ue?Math.min(Ie,-4):Ae(At/8),be=Ue?Math.min(Ie,-4):Ae((At+1)/8),qe=nt(M("#8d7f6d"),.92+Oe(Math.round(Qt),At)*.14);if(v.quad(se(x,Qt,8.3,_e),se(x,ge,8.3,be),se(x,ge,8.3,-1.1),se(x,Qt,8.3,-1.1),qe),v.quad(se(x,ge,-3.6,be),se(x,Qt,-3.6,_e),se(x,Qt,-3.6,-1.1),se(x,ge,-3.6,-1.1),qe),!Ue)v.quad(se(x,Qt,-3.6,_e),se(x,ge,-3.6,be),se(x,ge,8.3,be),se(x,Qt,8.3,_e),nt(qe,.75));else{let nn=At?Qt:ge,hn=At?1:-1,bn=[se(x,nn,-3.6,Ie),se(x,nn,8.3,Ie),se(x,nn,8.3,Ae(At?At/8:1/8)),se(x,nn,-3.6,Ae(At?At/8:1/8))];v.quad(...At?bn:bn.reverse(),nt(qe,.8))}}}else{for(let ht of[0,4.7])ze(v,x,vt,Tt,[ht+2,-2.6],[ht+2,-.3],lt),ze(v,x,vt,Tt,[ht-2,-.3],[ht-2,-2.6],lt),ze(v,x,vt,Tt,[ht-2,-2.6],[ht+2,-2.6],lt);for(let ht of[-2.6,7.3])ze(v,x,vt,Tt,[ht+.06,.75],[ht-.06,.75],M("#c7ced6")),ze(v,x,vt,Tt,[ht+.05,.65],[ht+.05,.75],lt),ze(v,x,vt,Tt,[ht-.05,.75],[ht-.05,.65],lt);if(xt==="m")for(let ht of[T[0]+1,(T[0]+T[1])/2,T[1]-1])ht>=w&&ht<A&&v.box(Fe(x,ht,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,M("#b9b2a4"));else if(xt==="r"||xt==="o")for(let ht=Math.ceil(vt/30)*30;ht<Tt;ht+=30)v.box(Fe(x,ht,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,M("#b9b2a4"));else{let ht=(T[0]+T[1])/2,fe=(T[1]-T[0])*.36,jt=St=>-4-(ot-26)*Math.pow(Math.min(1,Math.abs(St-ht)/fe),2);for(let St=Math.max(w,Math.ceil((ht-fe)/10)*10);St<Math.min(A,ht+fe);St+=10)for(let At of[-3,7.7]){let Qt=Math.min(St+10,ht+fe),ge=se(x,St,At,jt(St)),Ae=se(x,Qt,At,jt(Qt)),Ie=1.6,Ue=nn=>[nn[0],nn[1]+Ie,nn[2]],_e=nn=>[nn[0],nn[1]-Ie,nn[2]],be=.9,qe=(nn,hn)=>[nn[0]+hn,nn[1],nn[2]];v.quad(qe(_e(ge),be),qe(_e(Ae),be),qe(Ue(Ae),be),qe(Ue(ge),be),lt),v.quad(qe(_e(Ae),-be),qe(_e(ge),-be),qe(Ue(ge),-be),qe(Ue(Ae),-be),lt),v.up(qe(Ue(ge),-be),qe(Ue(ge),be),qe(Ue(Ae),be),qe(Ue(Ae),-be),nt(lt,1.1)),v.quad(qe(_e(ge),-be),qe(_e(Ae),-be),qe(_e(Ae),be),qe(_e(ge),be),nt(lt,.7))}for(let St=Math.ceil(vt/30)*30;St<Tt;St+=30){let At=Math.abs(St-ht)<fe,Qt=At?jt(St):mn(St,2,0)-2;if(Qt<-3.5)for(let ge of[-3,7.7])v.box(Fe(x,St,ge,0),-.7,.7,Qt,-2.6,-.7,.7,lt);At&&Qt<-6&&v.box(Fe(x,St,2.35,0),-5.3,5.3,Qt-.5,Qt+.5,-.5,.5,lt)}}if(xt==="r"&&T[1]-T[0]>=160){let ht=T[0]-5,fe=T[1]+5,jt=Math.max(ht,w),St=Math.min(fe,A),At=Yn?9.4:8.6;if(St>jt)for(let Qt of[-2.9,7.6])ze(v,x,jt,St,[Qt+.2,At],[Qt-.2,At],lt),ze(v,x,jt,St,[Qt+.2,At-.45],[Qt+.2,At],lt),ze(v,x,jt,St,[Qt-.2,At],[Qt-.2,At-.45],lt),ze(v,x,jt,St,[Qt-.2,At-.45],[Qt+.2,At-.45],lt);for(let Qt=ht,ge=0;Qt<=fe+.1;Qt+=10,ge++)if(!(Qt<w||Qt>=A)){for(let Ae of[-2.9,7.6])if(v.box(Fe(x,Qt,Ae,0),-.14,.14,-.6,At,-.16,.16,lt),Qt+10<=fe+.1)for(let Ie of[1,-1]){let Ue=ge%2?[-.3,At-.2]:[At-.2,-.3],_e=se(x,Qt,Ae,Ue[0]),be=se(x,Qt+10,Ae,Ue[1]),qe=.17,nn=[[_e[0],_e[1]-qe,_e[2]],[be[0],be[1]-qe,be[2]],[be[0],be[1]+qe,be[2]],[_e[0],_e[1]+qe,_e[2]]];v.quad(...Ie>0?nn:nn.reverse(),lt)}v.box(Fe(x,Qt,2.35,0),-5.2,5.2,At-.5,At-.1,-.12,.12,lt)}}else if(xt==="m")for(let ht=Math.ceil(vt/5)*5;ht<Tt;ht+=5)for(let fe of[-2.6,7.3])v.box(Fe(x,ht,fe,0),-.05,.05,-.4,.75,-.05,.05,lt)}}for(let T of c?[]:Pe){let rt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Et=1;Et<10;Et++){let _t=Math.PI*(1-Et/10);rt.push([2.35+5.85*Math.cos(_t),3.8+5*Math.sin(_t)])}rt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let ot=Math.max(T[0],w),xt=Math.min(T[1],A),It=new He;if(xt>ot){let Et=Math.max(1,Math.ceil((xt-ot)/6));for(let _t=0;_t<Et;_t++){let vt=Ut(ot,xt,_t/Et),Tt=Ut(ot,xt,(_t+1)/Et),lt=(vt+Tt)/2,Jt=Math.abs((lt%24+24)%24-12)/12,ht=Math.min(lt-T[0],T[1]-lt),fe=Math.max(0,1-ht/40);for(let jt=0;jt<rt.length-1;jt++){let St=rt[jt],At=rt[jt+1],Qt=1-Math.abs((St[1]+At[1])/2-4.4)/6,ge=.16+.5*(1-Jt)*Math.max(.25,Qt)+fe*.3;It.quad(se(x,vt,...St),se(x,vt,...At),se(x,Tt,...At),se(x,Tt,...St),nt(hi([.62,.55,.44],[.75,.8,.85],fe),ge*(.94+.1*Oe(Math.round(lt),jt))))}It.up(se(x,vt,-3.5,-.9),se(x,vt,8.2,-.9),se(x,Tt,8.2,-.9),se(x,Tt,-3.5,-.9),nt([.4,.36,.3],.3+.4*(1-Jt)+fe*.4))}for(let[_t,vt]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])(_t<0?1:-1)>0?ze(It,x,ot,xt,[_t,vt+.1],[_t,vt],[.05,.05,.06]):ze(It,x,ot,xt,[_t,vt],[_t,vt+.1],[.05,.05,.06]);for(let _t=Math.ceil(ot/24)*24;_t<xt;_t+=24)for(let[vt,Tt]of[[-3.4,.14],[7.96,.14]])It.box(Fe(x,_t,vt,0),0,Tt,4.3,4.5,-.7,.7,[1,.9,.66]);x.g.add(new wn(st(It.geo()),at))}for(let[Et,_t]of[[T[0],-1],[T[1],1]]){if(Et<w||Et>=A)continue;let vt=St=>nt(M("#a2988a"),.9+Oe(St,3)*.2),Tt=Et+_t*.35,lt=(St,At,Qt=Tt)=>se(x,Qt,St,At),Jt=(St,At)=>v.quad(..._t<0?St:[...St].reverse(),At),ht=12.2;for(let St=0;St<rt.length-1;St++){let At=rt[St],Qt=rt[St+1];Math.abs(At[0]-Qt[0])>.01&&Jt([lt(...At),lt(...Qt),lt(Qt[0],ht),lt(At[0],ht)].map((Ue,_e)=>Ue),vt(St));let ge=Ue=>{let _e=Ue[0]-2.35,be=Math.max(0,Ue[1]-3.8),qe=Math.hypot(_e,be)||1;return[Ue[0]+_e/qe*.9,Ue[1]+be/qe*.9]},Ae=Et+_t*.6;Jt([lt(...At,Ae),lt(...Qt,Ae),lt(...ge(Qt),Ae),lt(...ge(At),Ae)],nt(M("#c9c0b0"),St%2?1:.9));let Ie=[lt(...At,Et),lt(...Qt,Et),lt(...Qt,Ae),lt(...At,Ae)];v.quad(..._t<0?Ie:Ie.reverse(),nt(M("#8d8474"),.8))}if(h)for(let St=0;St<7;St++)for(let At=0;At<6;At++){let Qt=Ut(-14.5,18.5,At/6),ge=Ut(-14.5,18.5,(At+1)/6),Ae=Ut(-2-h,-1.2,St/7),Ie=Ut(-2-h,-1.2,(St+1)/7);Jt([lt(Qt,Ae),lt(ge,Ae),lt(ge,Ie),lt(Qt,Ie)],vt(At*5+St*3))}for(let[St,At]of[[-14.5,-3.5],[8.2,18.5]])for(let Qt=-1.2;Qt<ht;Qt+=1.675)for(let ge=0;ge<4;ge++)Jt([lt(Ut(St,At,ge/4),Qt),lt(Ut(St,At,(ge+1)/4),Qt),lt(Ut(St,At,(ge+1)/4),Qt+1.675),lt(Ut(St,At,ge/4),Qt+1.675)],vt(ge*7+Math.round(Qt*9)));let fe=Fe(x,Et,2.35,0),jt=_t<0?[-.4,.9]:[-.9,.4];if(v.box(fe,-17.2,16.6,ht,ht+.8,..._t<0?[-.6,.9]:[-.9,.6],M("#bdb4a4")),v.box(fe,-14,14,ht+.8,ht+2.6,..._t<0?[-.1,.9]:[-.9,.1],M("#9a9082")),Jt([lt(-14.5,ht+.7),lt(18.5,ht+.7),lt(18.5,18),lt(-14.5,18)].map((St,At)=>St),le),T[2]){let St=st(S1(T[2],T[3]>=1?T[3].toFixed(1)+" km":Math.round(T[3]*1e3/10)*10+" m")),At=st(new xs({map:St,emissive:"#ffffff",emissiveMap:St,emissiveIntensity:0})),Qt=st(new ss(9,1.5)),ge=new wn(Qt,At),Ae=se(x,Et+_t*.72,2.35,10.95);Wt.push(At),ge.position.set(...Ae),ge.rotation.y=-Math.atan2(fe.rz,fe.rx)+(_t<0?0:Math.PI),x.g.add(ge)}}}for(let T of Lt){if(T<w||T>=A)continue;let rt=M("#4b4b50"),ot=_t=>(Dn(K,"lag")>.05?Math.max(mn(T-3,_t),mn(T+3,_t),-1.4):mn(T,_t))+.1,xt=[];for(let _t=-260;_t<-14;_t+=12)xt.push(_t);xt.push(-14,-6.4);for(let _t=0;_t<xt.length-1;_t++)v.up(se(x,T-3.2,xt[_t],ot(xt[_t])),se(x,T-3.2,xt[_t+1],ot(xt[_t+1])),se(x,T+3.2,xt[_t+1],ot(xt[_t+1])),se(x,T+3.2,xt[_t],ot(xt[_t])),rt);let It=[11.2,18,30,60,100,170,260];for(let _t=0;_t<(Dn(ui(T),"sea")>.3?1:It.length-1);_t++)v.up(se(x,T-3.2,It[_t],ot(It[_t])),se(x,T-3.2,It[_t+1],ot(It[_t+1])),se(x,T+3.2,It[_t+1],ot(It[_t+1])),se(x,T+3.2,It[_t],ot(It[_t])),rt);for(let[_t,vt,Tt,lt]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])v.up(se(x,T-3.2,_t,Tt),se(x,T-3.2,vt,lt),se(x,T+3.2,vt,lt),se(x,T+3.2,_t,Tt),M("#5a5752"));for(let[_t,vt]of[[-5.2,1],[10,-1]]){let Tt=Fe(x,T,_t,-.8);v.box(Tt,-.25,.25,0,1.2,vt*4-.25,vt*4+.25,M("#d8d4c8"));for(let lt=0;lt<8;lt++)v.box(Tt,-.05,.05,1,1.12,vt*4-(vt>0?(lt+1)*1.02:-lt*1.02),vt*4-(vt>0?lt*1.02:-(lt+1)*1.02),M(lt%2?"#f4f2ec":"#c62828"));v.box(Tt,-.06,.06,0,3,vt*-4.6-.06,vt*-4.6+.06,el);for(let lt of[-.3,.3])v.box(Tt,-.16,.16,2.5,2.8,vt*-4.6+lt-.14,vt*-4.6+lt+.14,M("#e8382c"))}let Et=Fe(x,T+9,-11,-.9);v.box(Et,-1.8,1.8,0,2.9,-1.8,1.8,M("#e8dfc8")),v.gable(Et,-2.2,2.2,2.9,1.1,-2.2,2.2,M("#9a4a2a"),M("#e8dfc8")),ts(et,Et,1.84,1,1.1,2.1,-1.2,-.1,1),cs(v,Fe(x,T+5.5,-7.6,-.85),R);for(let[_t,vt]of Dn(ui(T),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let Tt=_t;for(let lt=0,Jt=2+R()*3|0;lt<Jt;lt++){let ht=Tt+vt*2.4,fe=Fe(x,T+(vt<0?1.5:-1.5),ht,ot(ht),vt<0?0:Math.PI);b1(v,fe,R),Tt+=vt*7}for(let lt=0;lt<3;lt++)cs(v,Fe(x,T+(R()-.5)*5,_t+vt*(R()*1.2-.8),ot(_t)-.05,R()*6),R)}}if(!h&&!c){let T=[],rt=[],ot=[],It=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let vt of[0,4.7])for(let Tt=0;Tt<8;Tt++){let lt=w+Jn*Tt/8,Jt=lt+Jn/8;for(let ht=0;ht<3;ht++){let fe=It[ht],jt=It[ht+1];for(let[St,At]of[[lt,fe],[lt,jt],[Jt,jt],[lt,fe],[Jt,jt],[Jt,fe]])T.push(...se(x,St,vt+At[0],At[1])),rt.push(ht===0?-.5:ht===2?.5:0,ht===1?1:.86,0),ot.push(At[2],(St-w)/2.4)}}let Et=st(new Zn);Et.setAttribute("position",new dn(T,3)),Et.setAttribute("normal",new dn(rt,3)),Et.setAttribute("uv",new dn(ot,2));let _t=new wn(Et,ct);_t.receiveShadow=!0,x.g.add(_t)}if(n.unit&&n.unit.rack&&Dn(K,"rk")>.5)for(let T of[0,4.7]){v.box(Fe(x,w,T,0),-.001,.001,-.3,-.29,0,.01,M("#555555")),ze(v,x,w,A,[T+.07,-.1],[T-.07,-.1],M("#6a7078")),ze(v,x,w,A,[T+.07,-.3],[T+.07,-.1],M("#4e545c")),ze(v,x,w,A,[T-.07,-.1],[T-.07,-.3],M("#4e545c"));for(let rt=w;rt<A;rt+=.8)v.box(Fe(x,rt,T,0),-.07,.07,-.1,.03,-.2,.2,M("#8a9098"))}let xn=M("#9aa0a6"),Fn=M("#6e5a4a"),Bn=M("#8d959e"),Wn=M("#7a3b2c");for(let T of c?[]:[-.84,.84,3.86,5.54])ze(v,x,w,A,[T+.04,0],[T-.04,0],xn),ze(v,x,w,A,[T+.04,-.17],[T+.04,0],Fn),ze(v,x,w,A,[T-.04,0],[T-.04,-.17],Fn);for(let T of c?[]:[w+30,w+90]){if(Ai(T,3)||h&&H.some(ot=>Math.abs(ot.s-T)<_+4))continue;let rt=H.some(ot=>Math.abs(ot.s-T)<_+8);for(let[ot,xt]of[[rt?-9.3:-3.3,0],[rt?13.6:8,4.7]]){let It=Fe(x,T,ot,0),Et=Math.sign(xt-ot),_t=Math.abs(xt-ot),vt=(Tt,lt)=>v.box(It,Et>0?.1:-_t-.2,Et>0?_t+.2:-.1,Tt,Tt+lt,-.04,.04,Bn);v.box(It,-.13,.13,-1.4,Nn+.8,-.13,.13,Bn),vt(Nn-.05,.08),vt(On+.32,.06),v.box(It,Et>0?.2:-.65,Et>0?.65:-.2,Nn-.16,Nn+.14,-.09,.09,Wn)}}for(let T of c?[]:[0,4.7])for(let rt of[w+30,w+90])for(let ot=0;ot<6;ot++){let xt=ot/6,It=(ot+1)/6,Et=rt+60*xt,_t=rt+60*It,vt=lt=>Nn-4*lt*(1-lt)*1.05,Tt=(xt+It)/2;it.push(...se(x,Et,T,vt(xt)),...se(x,_t,T,vt(It)),...se(x,Et,T,On),...se(x,_t,T,On),...se(x,(Et+_t)/2,T,vt(Tt)),...se(x,(Et+_t)/2,T,On))}if(h){let T=M("#cfcabf"),rt=nt(T,.72),ot=-.9-h,xt=M("#45454b"),It=_t=>oi(_t)>.02;ze(v,x,w,A,[7.9,-.28],[-3.2,-.28],nt(T,.8));for(let[_t,vt,Tt,lt]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])ze(v,x,w,A,[vt,Tt],[vt,lt],T),ze(v,x,w,A,[_t,lt],[_t,Tt],T),ze(v,x,w,A,[vt,lt],[_t,lt],nt(T,1.07));ze(v,x,w,A,[8.2,-1.45],[8.2,-1.1],T),ze(v,x,w,A,[-3.5,-1.1],[-3.5,-1.45],T),ze(v,x,w,A,[5,-3.1],[8.2,-1.45],rt),ze(v,x,w,A,[-3.5,-1.45],[-.3,-3.1],rt),ze(v,x,w,A,[-.3,-3.1],[5,-3.1],nt(rt,.85));for(let _t of[-.84,.84,3.86,5.54])for(let vt=w;vt<A;vt+=3)v.box(Fe(x,vt+1.5,_t,0),-.3,.3,-.3,-.16,-1.05,1.05,nt(T,.7));for(let _t=Math.ceil(w/30)*30;_t<A;_t+=30){let vt=Fe(x,_t,2.35,0),Tt=It(_t)?mn(_t,2.35)-2:ot-.4;for(let lt=0;lt<2;lt++){let Jt=lt?.85:1.25,ht=lt?1.45:1.1;v.box(vt,-ht,ht,Tt,-4.5,-Jt,Jt,T)}for(let lt=0;lt<3;lt++){let Jt=1.7+lt*.85;v.box(vt,-Jt,Jt,-4.5+lt*.48,-4.02+lt*.48,-1.25,1.25,nt(T,.97+lt*.03))}v.box(vt,-1.15,1.15,ot,ot+1.1,-1.35,1.35,M("#e5c33c"))}let Et=(_t,vt,Tt,lt)=>ze(v,x,w,A,[vt,ot+Tt],[_t,ot+Tt],lt,15);if(l)!Ai(w+Jn/2,40)&&oi(w+Jn/2)<.02&&oi(w)<.02&&oi(A)<.02&&Et(-9.2,-5.4,.1,M("#a3967c"));else{for(let[_t,vt]of[[-9.6,.6],[4.1,14.3]])Et(_t,vt,.1,xt);Et(.6,4.1,.3,M("#8f9a6a"));for(let _t of[.6,4.1])ze(v,x,w,A,_t<2?[_t,ot+.3]:[_t,ot+.1],_t<2?[_t,ot+.1]:[_t,ot+.3],M("#d9d4c6"),15);for(let[_t,vt]of[[-12.6,-9.6],[14.3,17.3]]){Et(_t,vt,.26,M("#b9b1a1"));let Tt=_t<0?vt:_t;ze(v,x,w,A,_t<0?[Tt,ot+.1]:[Tt,ot+.26],_t<0?[Tt,ot+.26]:[Tt,ot+.1],M("#d9d4c6"),15)}for(let _t=Math.ceil(w/8)*8;_t<A;_t+=8)for(let vt of[-6.2,-2.8,7.5,10.9])v.up(se(x,_t,vt-.08,ot+.13),se(x,_t,vt+.08,ot+.13),se(x,_t+3,vt+.08,ot+.13),se(x,_t+3,vt-.08,ot+.13),M("#ece8da"));for(let[_t,vt]of[[-11.2,1],[15.9,-1]])for(let Tt=Math.ceil(w/40)*40;Tt<A;Tt+=40){let lt=Fe(x,Tt+10,_t,ot+.2);v.box(lt,-.08,.08,0,7,-.08,.08,M("#7d858e")),v.box(lt,vt>0?0:-2.4,vt>0?2.4:0,6.9,7.02,-.05,.05,M("#7d858e")),et.box(lt,vt>0?1.5:-2.5,vt>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),tt.push(...se(x,Tt+10,_t+vt*2,ot+7))}for(let _t=0;_t<(e.saver?2:6);_t++){let vt=R()<.5?-10.2-R()*2:14.8+R()*2;cs(v,Fe(x,w+R()*Jn,vt,ot+.26,R()*6.28),R)}}for(let _t of J){let vt=_t.s-_,Tt=_t.s+_,lt=Math.max(vt,w),Jt=Math.min(Tt,A),ht=M("#d3cfc6"),fe=M("#aab0b7"),jt=M(l?l.line:(d&&d.c||["#2A7AD0"])[0]),St=M("#e9ecef"),At=M("#c9d0d6"),Qt=M("#8a929b");if(Jt>lt){for(let[Ae,Ie,Ue]of[[-9.2,-1.78,1],[6.48,13.9,0]]){ze(v,x,lt,Jt,[Ie,.82],[Ae,.82],ht),ze(v,x,lt,Jt,[Ie,-1.2],[Ie,.82],fe),ze(v,x,lt,Jt,[Ae,.82],[Ae,-1.2],fe);let _e=Ue?Ie-.75:Ae+.6;ze(v,x,lt,Jt,[_e+.18,.835],[_e,.835],M("#f2c230"));let be=Ue?Ae:Ie,qe=Ue?-1:1,nn=(bn,vi,As)=>{ze(v,x,lt,Jt,[be+.07,bn],[be+.07,vi],As),ze(v,x,lt,Jt,[be-.07,vi],[be-.07,bn],As)};nn(.82,1.9,St),nn(1.9,2.1,jt),nn(4.5,4.75,jt),ze(et,x,lt,Jt,[be+.03,2.1],[be+.03,4.5],[.5,.62,.7]),ze(et,x,lt,Jt,[be-.03,4.5],[be-.03,2.1],[.5,.62,.7]);let hn=[];for(let bn=0;bn<=7;bn++){let vi=bn/7;hn.push([Ue?Ut(be-1.1,.2,vi):Ut(4.5,be+1.1,vi),Ue?4.55+4.3*Math.sin(vi*1.45):4.55+4.3*Math.sin((1-vi)*1.45)])}for(let bn=0;bn<7;bn++)ze(v,x,lt,Jt,hn[bn+1],hn[bn],nt(St,.94+bn%2*.04)),ze(v,x,lt,Jt,[hn[bn][0],hn[bn][1]-.14],[hn[bn+1][0],hn[bn+1][1]-.14],nt(At,.9));for(let bn=Math.ceil(lt/12)*12;bn<Jt;bn+=12){let vi=Fe(x,bn,be,0);v.box(vi,-.14,.14,-1.2,4.8,-.14,.14,Qt);for(let ki=0;ki<7;ki++){let $r=hn[ki],Sr=hn[ki+1],Mi=se(x,bn,$r[0],$r[1]-.4),Ts=se(x,bn,Sr[0],Sr[1]-.4),jr=.07;v.quad([Mi[0],Mi[1],Mi[2]+jr],[Ts[0],Ts[1],Ts[2]+jr],[Ts[0],Ts[1]+.3,Ts[2]+jr],[Mi[0],Mi[1]+.3,Mi[2]+jr],Qt),v.quad([Ts[0],Ts[1],Ts[2]-jr],[Mi[0],Mi[1],Mi[2]-jr],[Mi[0],Mi[1]+.3,Mi[2]-jr],[Ts[0],Ts[1]+.3,Ts[2]-jr],Qt)}let As=Ue?be+3:be-3;et.box(Fe(x,bn+4,As,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),tt.push(...se(x,bn+4,As,5.5)),Math.round(bn/12)%3===1&&v.box(Fe(x,bn+6,Ue?be+1.1:be-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,jt)}}if(n.unit&&n.unit.ft){let Ae=M("#7a7264");for(let[Ie,Ue]of[[-9.2,-1],[13.9,1]]){ze(v,x,lt,Jt,Ue>0?[Ie+.5,-5.8]:[Ie-.5,3.1],Ue>0?[Ie+.5,3.1]:[Ie-.5,-5.8],Ae),ze(v,x,lt,Jt,Ue>0?[Ie-.12,3.1]:[Ie+.12,.8],Ue>0?[Ie-.12,.8]:[Ie+.12,3.1],nt(Ae,1.1)),ze(v,x,lt,Jt,Ue>0?[Ie+.5,3.1]:[Ie+.12,3.1],Ue>0?[Ie-.12,3.1]:[Ie-.5,3.1],nt(Ae,1.2));for(let _e=Math.ceil(lt/2.4)*2.4;_e<Jt-1.4;_e+=2.4)v.box(Fe(x,_e+.7,Ie+Ue*.19,0),-.31,.31,3.1,4.1,-.7,.7,nt(Ae,.95+Oe(Math.round(_e),3)*.15));for(let _e of[vt+3,_t.s,Tt-3])if(_e>=w&&_e<A){let be=Fe(x,_e,Ie+Ue*1.6,0),qe=ne(be,0,ot,0);$n(v,...qe,6.2-ot,3.4,2.8,Ae),v.box(be,-2,2,6.1,6.3,-2,2,nt(Ae,1.1));for(let nn=0;nn<8;nn++){let hn=nn*.785;v.box(Ks(be,Math.cos(hn)*2.6,0,Math.sin(hn)*2.6),-.5,.5,6,7.3,-.5,.5,nt(Ae,1.08))}v.box(be,-.07,.07,6.2,14,-.07,.07,M("#4a3a2a")),v.box(be,-.03,.03,11.2,13.8,.07,3.4,M("#f26a1b"))}}}ze(v,x,lt,Jt,[13.9,-5.6],[13.9,-1.2],ht),ze(v,x,lt,Jt,[-9.2,-1.2],[-9.2,-5.6],ht),ze(v,x,lt,Jt,[-9.2,-5.6],[13.9,-5.6],nt(ht,.6)),ze(v,x,lt,Jt,[13.97,-1.6],[13.97,-1.2],jt),ze(v,x,lt,Jt,[-9.27,-1.2],[-9.27,-1.6],jt);for(let[Ae,Ie]of[[-9.2,-1],[13.9,1]]){for(let Ue=Math.ceil(lt/5)*5;Ue<Jt-4;Ue+=5){let _e=se(x,Ue+.4,Ae+Ie*.04,-4.7),be=se(x,Ue+4.4,Ae+Ie*.04,-4.7),qe=[_e,be,[be[0],-2.1,be[2]],[_e[0],-2.1,_e[2]]];et.quad(...Ie>0?qe:qe.reverse(),[.86,.8,.62])}for(let Ue=Math.ceil(lt/24)*24;Ue<Jt;Ue+=24)v.box(Fe(x,Ue,Ae-Ie*1.1,0),-.55,.55,ot,-5.6,-.55,.55,T)}let ge=Math.round((Jt-lt)/5*(e.saver?.5:1));for(let Ae=0;Ae<ge;Ae++){let Ie=lt+R()*(Jt-lt),Ue=R()<.65?-7-R()*1.8:8.2+R()*5;cs(v,Fe(x,Ie,Ue,.82,R()*6.28),R)}}for(let[ge,Ae]of[[vt,-1],[Tt,1]])if(ge>=w&&ge<A){let Ie=Fe(x,ge,2.35,0);for(let[Ue,_e]of[[-11.55,-4.2],[4.2,11.55]])v.box(Ie,Ue,_e,-5.6,.82,-.12,.12,ht);v.box(Ie,-11.55,11.55,-5.6,-3.1,-.12,.12,ht)}for(let[ge,Ae]of[[-9.2,-1],[13.9,1]])for(let Ie=0;Ie<12;Ie++){let Ue=_t.s-10-Ie*1.5;if(Ue<w||Ue>=A)continue;let _e=Ut(-4.6,ot,Ie/12),be=Fe(x,Ue,ge+Ae*1.5,0);v.box(be,-1.3,1.3,_e-.7,_e,-.8,.8,fe);for(let qe of[-1.3,1.3])v.box(be,qe-.05,qe+.05,_e,_e+1.1,-.8,.8,jt);Ie%3===0&&v.box(be,-1.5,1.5,_e+2.6,_e+2.75,-2.4,2.4,St)}}}c&&Kt(x,w,A,v,et,it,tt,J,R,j,K,st,Pe),mt();let Gn=c||h?[]:me.filter(T=>T.s+T.ph+200>w&&T.s-T.ph-200<A&&!Ai(T.s,T.ph)&&oi(T.s)<.02&&oi(T.s-T.ph)<.02&&oi(T.s+T.ph)<.02);for(let T of c?[]:J.concat(Gn)){let rt=T.ph||_,ot=he[T.tp]||he.mid;if(!h){let It=Math.max(T.s-rt,w),Et=Math.min(T.s+rt,A),_t=T.tp==="small",vt=ae(ui(T.s),T),Tt=lt=>lt>=w&&lt<A;{let lt=T.in||rt,Jt=T.s-lt-95,ht=T.s-lt-35,fe=T.s+rt+35,jt=T.s+rt+95,St=M("#7d746a"),At=M("#6b625a");for(let Qt of ce[T.tp]||[]){let ge=Qt>9?4.7:0,Ae=Qt-ge,Ie=Math.max(ht,w),Ue=Math.min(fe,A);if(Ue>Ie){ze(v,x,Ie,Ue,[Qt+2.2,-.16],[Qt-2.2,-.16],St);for(let _e of[-.84,.84]){let be=Qt+_e;ze(v,x,Ie,Ue,[be+.04,0],[be-.04,0],xn),ze(v,x,Ie,Ue,[be+.04,-.15],[be+.04,0],Fn),ze(v,x,Ie,Ue,[be-.04,0],[be-.04,-.15],Fn)}for(let _e=Math.ceil(Ie/.9)*.9;_e<Ue;_e+=.9)v.box(Fe(x,_e,Qt,-.16),-1.3,1.3,0,.06,-.12,.12,At)}for(let[_e,be,qe]of[[Jt,ht,1],[fe,jt,0]])for(let nn=_e+Math.max(0,Math.ceil((w-_e)/1.5))*1.5;nn<Math.min(be,A);nn+=1.5){let hn=Math.min(nn+1.5,be),bn=Sr=>{let Mi=fn(_e,be,Sr);return ge+Ae*(qe?Mi:1-Mi)},vi=bn(nn),As=bn(hn),ki=hn-nn,$r=-Math.atan2(As-vi,ki);for(let Sr of[-.84,.84]){let Mi=Fe(x,nn+ki/2,(vi+As)/2+Sr,0,$r);v.box(Mi,-.05,.05,-.15,0,-ki/2-.06,ki/2+.06,xn)}v.box(Fe(x,nn+ki/2,(vi+As)/2,-.17,$r),-1.5,1.5,0,.05,-ki/2,ki/2,St)}}}if(Et>It){let lt=M(vt.pv),Jt=M("#9d968a"),ht=M(vt.cn),fe=M("#dfe6ea"),jt=M("#f2c230");for(let[Qt,ge,Ae]of ot){if(ze(v,x,It,Et,[ge,.82],[Qt,.82],lt),ze(v,x,It,Et,[ge,-1],[ge,.82],Jt),ze(v,x,It,Et,[Qt,.82],[Qt,-1],Jt),Ae!==0){let hn=ge-.75;ze(v,x,It,Et,[hn+.16,.835],[hn,.835],jt)}if(Ae!==1){let hn=Qt+.6;ze(v,x,It,Et,[hn+.16,.835],[hn,.835],jt)}let Ie=Ae===1?Qt-.4:Qt+.75,Ue=Ae===0?ge+.4:ge-.75,_e=(Ie+Ue)/2,be=_t?10:T.tp==="mid"?95:Math.min(rt,170),qe=Math.max(It,T.s-be),nn=Math.min(Et,T.s+be);nn>qe&&(ze(v,x,qe,nn,[Ue,4.75],[_e,5.25],ht),ze(v,x,qe,nn,[_e,5.25],[Ie,4.75],ht),ze(v,x,qe,nn,[_e,5.13],[Ue,4.63],fe),ze(v,x,qe,nn,[Ie,4.63],[_e,5.13],fe),ze(v,x,qe,nn,[Ue+.01,4.5],[Ue+.01,4.78],fe),ze(v,x,qe,nn,[Ie-.01,4.78],[Ie-.01,4.5],fe));for(let hn=Math.ceil(It/15)*15;hn<Et;hn+=15)if(Math.abs(hn-T.s)<be+1){let bn=Fe(x,hn,_e,.82);v.box(bn,-.14,.14,0,4.3,-.14,.14,fe),v.box(bn,-2.6,2.6,3.75,3.87,-.06,.06,fe),et.box(bn,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),tt.push(...se(x,hn,_e-1.3,4.3)),Math.round(hn/15)%2&&!_t&&v.box(Fe(x,hn+6,_e,.82),-.35,.35,.05,.5,-1.2,1.2,M("#3f6f8f"))}else if(Ae!==1||hn<T.s||hn>T.s+120){let bn=Fe(x,hn,(Qt+ge)/2,.82);v.box(bn,-.07,.07,0,4.6,-.07,.07,Bn),et.box(bn,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),tt.push(...se(x,hn,(Qt+ge)/2,5.2))}}let St={small:.45,mid:1,giant:1.5,term:2.3}[T.tp]*(e.saver?.5:1),At=Math.round((Et-It)/5*St);for(let Qt=0;Qt<At;Qt++){let ge=ot[R()*ot.length|0],Ae=It+R()*(Et-It),Ie=Ut(ge[0]+.6,ge[1]-(ge[2]===0?.6:1.3),R());ge[0]<0&&Ae>=T.s+84||cs(v,Fe(x,Ae,Ie,.82,R()*6.28),R)}for(let Qt of Te(T))Tt(Qt.q)&&Ce(v,et,Fe(x,Qt.q,Qt.x,.82),Qt.k,R)}T.s>=w&&T.s<A&&kn(v,et,x,T,ot[0][0],vt,R)}let xt=(h?[[T.s-34,-8.7,1],[T.s-34,13.4,-1],[T.s+20,-8.7,1],[T.s+20,13.4,-1]]:(()=>{let It=he[T.tp]||he.mid,Et=It[0],_t=It[It.length-1],vt=T.ph||_,Tt=Et[0]+.9,lt=_t[1]-.8,Jt=(Et[0]+Et[1])/2,ht=Math.min(46,vt*.35);return[[T.s-vt*.68,Tt,1],[T.s-vt*.68,lt,-1],[T.s-20,lt,-1],[T.s+ht,Tt,1],[T.s+ht,lt,-1],[T.s-vt+8,Jt,0],[T.s+vt-4,Jt,0]]})()).filter(It=>It[0]>=w&&It[0]<A);if(xt.length){let It=st(av(T.en,T.mr)),Et=st(new xs({map:It,emissive:"#ffffff",emissiveMap:It,emissiveIntensity:0})),_t=st(new ss(4.6,1.44));Wt.push(Et);for(let[vt,Tt,lt]of xt){let Jt=Fe(x,vt,Tt,.82);for(let ht of[0,Math.PI]){let fe=new wn(_t,Et);fe.rotation.y=lt*Math.PI/2-Math.atan2(Jt.rz,Jt.rx)+ht,fe.position.set(Jt.x+Math.sin(fe.rotation.y)*.02,2.95,Jt.z+Math.cos(fe.rotation.y)*.02),x.g.add(fe)}for(let ht of[-2.1,2.1])lt?v.box(Jt,-.06,.06,0,2.8,ht-.06,ht+.06,Bn):v.box(Jt,ht-.06,ht+.06,0,2.8,-.16,-.05,Bn)}}}let Bs=Dn(K,"sea")>.1,mi=(T,rt,ot)=>{if(oi(T)>.02&&!(Math.abs(rt)>40&&gr.some(xt=>xt[3]==="f"||xt[2]>20&&Math.abs(T-(xt[0]+xt[1])/2)>26))||kr.some(xt=>Math.abs(xt-T)<9+ot)||j.lag&&(Se?4.7-rt:rt)<-32&&(Se?4.7-rt:rt)>-190)return!1;if(c){let xt=An(T);return rt>-43-ot&&rt<xt.XR+16+ot&&J.some(It=>Math.abs(It.s-T)<_+25)?!1:rt<-16-ot-(xt.ty==="city"&&ot>3?16:0)||rt>xt.XR+3+ot+(xt.ty==="city"&&ot>3?14:0)}return rt>-34-ot&&rt<36+ot&&J.concat(me).some(xt=>T>xt.s-(xt.in||xt.ph||_)-110&&T<xt.s+(xt.ph||_)+110)?!1:rt<-33-ot||rt>14.5+ot},ks=(T,rt)=>{for(let ot=0;ot<6;ot++){let xt=w+R()*Jn,It=R(),Et=c?R()<.5?-(16.1+T+It*It*rt):An(xt).XR+3.1+T+It*It*(Bs?16:rt):R()<.5?-(33.1+T+It*It*rt):14.6+T+It*It*(Bs?16:rt);if(mi(xt,Et,T))return[xt,Et]}return null},wo=Math.round(Dn(K,"tr")*g*(J.length?.7:1));for(let T=0;T<wo;T++){let rt=ks(1.5,j.tr>100?330:260);if(rt){let ot=mn(...rt);if(j.sn&&ot>j.sn*.8)continue;y1(v,...se(x,rt[0],rt[1],ot-.15),j,R()<j.palm,R,Math.abs(rt[1])>90)}}for(let T=0;T<26*g;T++){let rt=ks(0,50);rt&&Qy(v,...se(x,rt[0],rt[1],mn(...rt)-.1),j,R)}for(let T=0;T<70*g;T++){let rt=w+R()*Jn,ot=c?R()<.6?An(rt).XL-1.6-(An(rt).ty==="city"?3:0)-R()*14:An(rt).XR+1.6+(An(rt).ty==="city"?3:0)+R()*6:R()<.75?-6.6-R()*24:11.4+R()*5;if(oi(rt)>.02||Ai(rt,1)||kr.some(Tt=>Math.abs(Tt-rt)<5)||J.some(Tt=>Math.abs(Tt.s-rt)<_+25))continue;let[xt,It,Et]=se(x,rt,ot,mn(rt,ot)-.05),_t=nt(M(rn(j.lf,R)),1+R()*.5),vt=.3+R()*.5;for(let Tt=0;Tt<3;Tt++){let lt=R()*6.28,Jt=Math.cos(lt)*.35,ht=Math.sin(lt)*.35,fe=[xt+Jt*1.4,It+vt,Et+ht*1.4];v.tri([xt-ht*.4,It,Et+Jt*.4],[xt+ht*.4,It,Et-Jt*.4],fe,_t,[0,1,0]),v.tri([xt+ht*.4,It,Et-Jt*.4],[xt-ht*.4,It,Et+Jt*.4],fe,_t,[0,1,0])}}for(let T=0,rt=j.hs*(.5+R());T<rt;T++){let ot=ks(6,120);ot&&nv(v,et,Fe(x,ot[0],ot[1],mn(...ot),(R()-.5)*.9+(R()<.5?0:1.57)),R)}let ci={tearow:[8,70,1],teafac:[22,120,1],sholawood:[11,120,1],toda:[4,40,1],hutk:[6,90,1],flags:[9,50,1],terrace:[14,120,1],niger:[11,70,1],boulders:[12,130,1],mandapa:[10,90],monolith:[4,40,1],mangrove:[1.5,60,1],salt:[9,70],flamingo:[7,50],pylon:[6,120],buffalo:[1,28],paddy:[11,60],fort:[128,110,1],sheep:[8,60],cane:[9,55],mill:[30,110],banana:[5,40,1],bullock:[3,40],vine:[8,50],onionshed:[7,60],onionrow:[7,30],laterite:[4,40,1],cotton:[7,40],factory:[24,90],wtank:[8,80],fboat:[3,12],mangorow:[9,50],crates:[3,20],deepmala:[4,30],cave:[62,60,1],strawrow:[9,40],poly:[14,60],stall:[5,14],flowers:[11,60,1],wada:[17,50],buruj:[19,45],palace:[42,70],chhatri:[5,50],bamboo:[3,45,1],chital:[8,30],tigers:[2,14],safari:[3,16]},Li={lakepalace:[-105,-12],seafort:[300,90],trawler:[95,150],ghats:[-40,0]};for(let[T,rt,ot]of j.ex||[])for(let xt=0,It=rt>4&&ci[T]?rt*Math.max(.5,g):rt,Et=It*(.4+1.2*R())+R()|0;xt<Et;xt++){let _t=ci[T],vt=T==="turbine",Tt=Li[T];if(Tt){if(T==="ghats"&&c)continue;let ht=w+R()*Jn,fe=(T==="trawler"&&j.est&&R()<.5?-1:1)*Tt[0]+(Tt[1]?R()*Tt[1]*(T==="trawler"&&j.est?.5:1):0);if(oi(ht)>.02||Ai(ht,40)||T==="ghats"&&J.some(jt=>Math.abs(jt.s-ht)<_+30))continue;Ds[T](v,Fe(x,ht,Se?4.7-fe:fe,T==="ghats"?.2:-2.5-h,T==="ghats"||T==="lakepalace"?0:R()*6),R,ot);continue}if(_t){let ht=null;if(rv.has(T)&&j.lag){for(let St=0;St<6&&!ht;St++){let At=w+R()*Jn,Qt=(Se?-1:1)*-(T==="mangrove"?31+R()*9:T==="salt"?178+R()*40:46+R()*26);oi(At)<.02&&!Ai(At,5)&&!J.some(ge=>Math.abs(ge.s-At)<_+25)&&!(c&&Qt>-45)&&(ht=[At,Qt])}if(!ht&&T!=="mangrove")continue}if(ht||(ht=ks(_t[0],_t[1])),!ht)continue;let fe=mn(...ht);if(T==="fort"){if([-92,-46,46,92].some(At=>oi(ht[0]+At)>.02))continue;let St=Fe(x,ht[0],ht[1],fe,0);St.gy=At=>{let Qt=0,ge=1e9;for(let Ue=-60;Ue<=60;Ue+=5){let _e=se(x,ht[0]+Ue*2,ht[1],0),be=(_e[0]-At[0])**2+(_e[2]-At[2])**2;be<ge&&(ge=be,Qt=ht[0]+Ue*2)}let Ae=se(x,Qt,0,0),Ie=se(x,Qt,1,0);return mn(Qt,(At[0]-Ae[0])*(Ie[0]-Ae[0])+(At[2]-Ae[2])*(Ie[2]-Ae[2]))},Ds.fort(v,St,R,ot);continue}if(!_t[2]&&Math.abs(fe-mn(ht[0],ht[1]+4))>1.8)continue;let jt=T==="cane"||T==="tearow"||T==="niger"||T==="vine"||T==="cotton"||T==="onionrow"||T==="laterite"||T==="paddy"||T==="strawrow"||T==="poly";Ds[T](v,Fe(x,ht[0],ht[1],T==="flamingo"&&j.lag?-1.8-h:fe,jt?(R()-.5)*.12:T==="cave"?ht[1]>0?Math.PI:0:T==="fort"?R()*.6:(R()-.5)*.3+(R()<.5?0:1.57)),R,ot);continue}let lt=ks(T==="rock"||T==="cow"||T==="camel"?1:T==="gopuram"||T==="dome"?14:vt?120:9,vt?240:T==="cow"?28:T==="rock"?70:60);if(!lt)continue;let Jt=mn(...lt);Math.abs(Jt-mn(lt[0],lt[1]+3))>2.4&&T!=="rock"||Ds[T](v,Fe(x,lt[0],lt[1],Jt,vt?(R()-.5)*.5:T==="cow"||T==="camel"||T==="rock"?R()*6.28:R()<.5?0:1.57),R,ot)}for(let T of ue)T[0]>=w&&T[0]<A&&Ds[T[2]](v,Fe(x,T[0],T[1],mn(T[0],T[1])-1),R);if(R()<Dn(K,"wf")&&!J.length){let T=w+20+R()*80;if(!oi(T)&&!Ai(T,40)){let rt=[200,170,145,120,100,86,74,62,52,42,34],ot=mn(T,200),xt=1.6+R()*1.6;for(let It=0;It<rt.length-1;It++){let Et=mn(T,rt[It])+.5,_t=mn(T,rt[It+1])+.5;Et-_t>Math.max(1.5,(rt[It]-rt[It+1])*.36)&&v.up(se(x,T-xt,rt[It],Et),se(x,T+xt,rt[It],Et),se(x,T+xt*1.2,rt[It+1],_t),se(x,T-xt*1.2,rt[It+1],_t),nt([.86,.93,.97],.9+R()*.12))}}}for(let T=0;T<j.tw*(e.saver?.5:1);T++){let rt=ks(12,260);rt&&iv(v,et,Fe(x,rt[0],rt[1],mn(...rt),(R()-.5)*.3),R)}if(j.ct){let T=v1[j.ct],rt=()=>T.f[0]+(R()*(T.f[1]-T.f[0]+1)|0);for(let ot of[1,0])for(let xt=c?1:0;xt<(e.saver||e.phone?2:3);xt++)for(let It=w+R()*8;It<A-6;){let Et=9+R()*7,_t=It+Et/2;if(It+=Et+(R()<.35?8+R()*8:1.5),_t>A-3)break;let vt=9+R()*4,Tt=(h?[21,42,74]:[19,40,72])[xt]+R()*5,lt=c?An(_t):null,Jt=ot?-(Tt+17)-(c?14:0):c?lt.XR+24+Tt*.6+R()*6:Tt;if(R()<.1||oi(_t)>.02||Ai(_t,30)||kr.some(jt=>Math.abs(jt-_t)<Et/2+8)||(!xt||c)&&J.some(jt=>Math.abs(jt.s-_t)<_+28))continue;let ht=Jt+(ot?-vt:vt),fe=Math.min(mn(_t,Jt),mn(_t,ht));Math.abs(mn(_t,Jt)-mn(_t,ht))>5||M1(v,et,Fe(x,_t,Jt,fe),ot?-1:1,Et,vt,Math.max(1,xt?rt():Math.min(6,rt())),T,R,0)}if(T.lm&&R()<.26){let ot=ks(T.lm==="gopuram"?10:36,60);(ot&&Math.abs(ot[1])>50||ot&&T.lm==="gopuram")&&Ds[T.lm](v,Fe(x,ot[0],ot[1],mn(...ot),(R()-.5)*.3),R)}}if(j.cty&&!h&&!c&&!J.length&&!$.some(T=>T[1]+80>w&&T[0]-80<A))for(let T of[-31,13.2]){let rt=M("#b3a994");ze(v,x,w,A,[T+.12,-1],[T+.12,1.1],rt,30),ze(v,x,w,A,[T-.12,1.1],[T-.12,-1],rt,30),ze(v,x,w,A,[T+.12,1.1],[T-.12,1.1],nt(rt,1.1),30)}x.T=x.T.map(([T,rt])=>{if(!Vo){let xt=new He;Ds.rotor(xt),ti.push(Vo=xt.geo())}let ot=new wn(Vo,yt);return ot.castShadow=!0,ot.position.set(T.x,T.y+63,T.z),ot.rotation.y=-Math.atan2(T.rz,T.rx),ot.userData.a=rt,x.g.add(ot),ot});{let T=new wn(st(v.geo()),yt);T.castShadow=T.receiveShadow=!0,x.g.add(T)}et.empty||x.g.add(new wn(st(et.geo()),wt));let pt=(T,rt,ot)=>{let xt=st(new Zn);xt.setAttribute("position",new dn(T,3)),x.g.add(new rt(xt,ot))};pt(it,ya,Rt),tt.length&&!e.saver&&pt(tt,va,Z),I.add(x.g),vs.set(y,x)}function De(y){I.remove(y.g);for(let x of y.own){x.dispose();let w=Wt.indexOf(x);w>=0&&Wt.splice(w,1)}vs.delete(y.i)}function Ye(y,x){let w=Math.floor((y-F)/Jn),A=Math.floor((y+N)/Jn),v=Math.floor(y/Jn);for(let et of[...vs.values()])(et.i<w-1||et.i>A+1)&&De(et);for(let et=0,it=0;et<=A-v&&it<x;et++)for(let tt of et?[v+et,v-et]:[v])tt>=w&&tt<=A&&!vs.has(tt)&&it<x&&(Zt(tt),it++)}let oe=n.rake||null,Ne=d?d.L:0,We=d?d.n:oe?oe.cars.length+1:16,an=oe&&oe.goods?R1:Zi,Mn=oe&&oe.goods?Hy:as,$e=oe&&oe.goods?.64:Ed,Sn=oe&&oe.dual?$s*2+.02:$s,Yn=oe&&oe.dual,On=Yn?7.03:5.53,Nn=Yn?8.2:7.1,Ge=c?(Da[c.kind]||Da.ord).L:d?We*Ne+(We-1)*as:oe?Sn+$e-Mn+(We-1)*(an+Mn)+(oe.rear?Ed+$s:0):We*Qi+(We-1)*Go,Ze=c?(Da[c.kind]||Da.ord).fl:oe||d?go:1.1,Fi=n.livery&&n.livery.vb&&!oe&&!d&&!c?2.2:c?.85:d?1.9:oe?{hood:3.5,dual:2.25}[oe.eng.k]||2.45:wi?Ci+jn*.2:1.7,tn=[],ti=[],Je=y=>(ti.push(y),y),yo=null,Oi=null,Ns=[],Cn=0,Un=!e.saver,_i=[],zn=[],ei=new Is({vertexColors:!0,roughness:.6,metalness:.2}),hs=oe||d||c?[1,1,1]:Uf(n.livery)(1-.285),sl=hs[0]*.3+hs[1]*.59+hs[2]*.11,Nd=!(n.livery&&n.livery.vb)&&!oe&&!d&&!c&&(l?!!l.text:n.livery.wy2==null&&1-n.livery.wy-n.livery.wh>.36),rl=new Is({map:oe?Je(oe.goods?(yo=qy(oe.cars)).t:Ky(oe.name)):Nd?Je(hv(sl>.35?"#10204a":"#f6f8fb",l&&l.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(c)qt();else if(d)L1();else if(oe)D1();else{let y=n.livery,x=y.vb&&(()=>{let j=e.saver||e.phone?2048:4096,J=Qi/jn*146,st=22,dt=j/8,Nt=ee=>{let Re=Je(ys(j,dt,pe=>{pe.setTransform(j/J,0,0,dt/146,-(ee?st:0)*j/J,-60*dt/146);let Pe=ee?[st+(mo+1.5)/jn*146,st+J-1.8/jn*146]:[1.8/jn*146,J-1.8/jn*146];y.pt(pe,y,ee,(ee?st:0)+J,Pe,1.44/jn*146,un=>un)}));return Re.anisotropy=8,new Is({vertexColors:!0,map:Re,roughness:.42,metalness:.08})},le=Je(ys(1024,256,ee=>{ee.fillStyle=y.txt,ee.textAlign="center",ee.textBaseline="alphabetic",ee.font='700 128px "Nirmala UI","Noto Sans Devanagari",sans-serif',ee.fillText("\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924",256,140,500),ee.font=`600 54px ${Ba}`,ee.fillText("E X P R E S S",256,212,470),ee.fillStyle="#f4f1ec",ee.beginPath(),ee.arc(640,128,124,0,7),ee.fill(),ee.fillStyle="#26272b",ee.setTransform(7.3,0,0,7.3,640-372*7.3,128-122*7.3),ee.fill(new Path2D("M362 125q4-9 12-7l7-2 1 8-3 5h-14z")),ee.setTransform(1,0,0,1,0,0);for(let[Re,pe]of[["#c8372b",60],["#f5d58a",34]])ee.fillStyle=Re,ee.beginPath(),ee.arc(896,192,pe,0,7),ee.fill();ee.fillStyle="#0a0d10",ee.fillRect(768,0,256,64),ee.fillStyle="#ffb03a",ee.font=`700 50px ${Ba}`,ee.fillText("22225",896,50)}));return le.anisotropy=8,{a:Nt(!0),c:Nt(!1),s:new Is({map:le,transparent:!0,depthWrite:!1,roughness:.5,side:Ki,emissive:"#ffffff",emissiveMap:le,emissiveIntensity:.12})}})(),w=j=>{let J=j.geo(),st=[];for(let dt=0;dt<j.p.length;dt+=3)st.push(Ke((j.p[dt+2]+Qi/2)/Qi),Ke((j.p[dt+1]-Ci)/jn,.002,.998));return J.setAttribute("uv",new dn(st,2)),Je(J)},A=j=>{let J=new Zn,st=[],dt=[],Nt=[];for(let le of j)st.push(le[0],le[1],le[2]),dt.push(le[3],le[4],le[5]),Nt.push(le[6],le[7]);for(let[le,ee,Re]of[["position",st,3],["normal",dt,3],["uv",Nt,2]])J.setAttribute(le,new dn(ee,Re));return Je(J)},v=(j,J)=>{let st=(dt,Nt,le)=>dt.empty?null:[Je(dt.geo()),Nt,le];return{m:[J?[w(j.body),J,1]:st(j.body,Mt,1),st(j.det,Mt,0),st(j.gls,Ot,0),st(j.glow,Pt,-1),j.stk.length?[A(j.stk),x.s,-1]:null,j.led.length?[Je(Ad(j.led,.024)),ut,-1]:null,Nd&&j.name.length?[Je(Ad([1,-1].map(dt=>[dt,j.name[0][0],j.name[0][1],Ci+.24*jn,Ci+.33*jn]),.012)),rl,-1]:null].filter(Boolean),r:Je(j.doorR.geo()),l:Je(j.doorL.geo()),h:j.lamp.empty?null:Je(j.lamp.geo()),t:j.tail.empty?null:Je(j.tail.geo()),bg:j.bg,dz:j.dz}},et=v(m1(n.livery,!0,Un),x&&x.a),it=v(m1(n.livery,!1,Un),x&&x.c),tt=Je(Td().geo()),R=Je(Gy(Un).geo()),K=Je(new ss(3.2,Qi-2));K.rotateX(-Math.PI/2);for(let j=0;j<We;j++){let J=j===We-1,st=j===0||J?et:it,dt=new gi,Nt=new gi,le=(Pe,un,xn)=>{let Fn=new wn(Pe,un);return Fn.castShadow=xn>0,Fn.receiveShadow=xn>=0,Nt.add(Fn),Fn};for(let Pe of st.m)le(...Pe);let ee=le(st.r,Mt,1),Re=le(st.l,Mt,1);if(st.h&&le(st.h,j?zt:Dt,-1),st.t&&le(st.t,j?zt:Ft,-1),(j===2||j===5)&&le(tt,Mt,1),J&&(Nt.rotation.y=Math.PI),dt.add(Nt),!J){let Pe=new wn(R,Mt);Pe.castShadow=Pe.receiveShadow=!0,Pe.position.z=Qi/2+Go/2,dt.add(Pe)}for(let Pe of[-3.5,3.5]){let un=new wn(K,ft);un.position.set(Pe,-.12,0),dt.add(un)}I.add(dt);let pe={g:dt,d:J?ee:Re,off:Ge/2-Qi/2-j*(Qi+Go)};tn.push(pe);for(let Pe of st.bg)_i.push({c:pe,z:J?-Pe:Pe,ax:[-js,js],k:1});for(let Pe of st.dz)zn.push(pe.off-(J?-Pe:Pe))}}function L1(){let y=d,x={},w=Je(g1(Un).geo()),A=Je(Td("#8a3a30").geo()),v=Je(new ss(3.2,Ne-2)),et=We-1;v.rotateX(-Math.PI/2);for(let it=0;it<We;it++){let tt=it===0?-1:it===et?1:0,R=y.dz?!1:y.me?it===1||We>3&&it===We-2:it%3===1,K=tt+"|"+(R?1:0)+"|"+(tt?0:it%2),j=new gi,J=(Nt,le,ee)=>{let Re=new wn(Nt,le);return Re.castShadow=ee>0,Re.receiveShadow=ee>=0,j.add(Re),Re},st=x[K]||(x[K]=(()=>{let Nt=Jy(y,tt,Un,R,it+2),le=ee=>ee.empty?null:Je(ee.geo());return{...Nt,G:[[le(Nt.body),Mt,1],[le(Nt.det),Mt,0],[le(Nt.gls),Ot,0],[le(Nt.glow),Pt,-1],[le(Nt.lamp),tt<0?Dt:Ft,-1],[le(Nt.tail),tt>0?zt:Ft,-1]].filter(ee=>ee[0]),A:le(Nt.lA),B2:le(Nt.lB)}})());for(let Nt of st.G)J(...Nt);if(st.ledP){let Nt=new Zn,le=[];for(let ee of[0,1,2,0,2,3])le.push(...st.ledP[ee]);Nt.setAttribute("position",new dn(le,3)),Nt.setAttribute("uv",new dn([0,0,1,0,1,1,0,0,1,1,0,1],2)),J(Je(Nt),ut,-1)}R&&J(A,Mt,1),it<et&&(J(w,Mt,1).position.z=Ne/2+as/2);for(let Nt of[-3.5,3.5])J(v,ft,-1).position.set(Nt,-.12,0);let dt={g:j,off:Ge/2-Ne/2-it*(Ne+as),sl:st.A?[J(st.A,Mt,0),J(st.B2,Mt,0)]:null};I.add(j),tn.push(dt);for(let Nt of st.bg)_i.push({c:dt,z:Nt,ax:[-js,js],k:1});for(let Nt of st.DC)zn.push(dt.off-Nt)}}function D1(){let y={},x=Je(new ss(3.2,Zi-2)),w=Je(g1(Un).geo()),A=(tt,R,K,j)=>{let J=new wn(R,K);return J.castShadow=j>0,J.receiveShadow=j>=0,tt.add(J),J},v=(tt,R,K)=>{for(let[j,J,st]of K)if(j&&!j.empty){let dt=R+K.indexOf(K.find(Nt=>Nt[0]===j));A(tt,y[dt]||(y[dt]=Je(j.geo())),J,st)}};x.rotateX(-Math.PI/2);let et=$y(oe.eng,Un);for(let tt of oe.rear?[0,1]:Yn?[0,2]:[0]){let R=new gi,K=R;if(tt===1&&(R.rotation.y=Math.PI),v(K,"e",[[et.body,Mt,1],[et.det,Mt,1],[et.gls,Ot,0],[et.lamp,tt?Ft:Dt,-1],[et.tail,tt===1?zt:Ft,-1],[et.lampB,Ft,-1]]),et.elec){let st=Je(Td("#b8362a",On).geo()),dt=A(K,st,Mt,1);dt.position.z=$s/2-4.2;{let Nt=new He,le=M("#b8362a"),ee=os+po;Nt.box(gt,-.75,.75,ee-.05,ee+.2,-.9,.9,le);for(let Re of[-.45,.45])Nt.box(gt,Re-.05,Re+.05,ee+.24,ee+.32,-.8,.75,le),Nt.box(gt,Re-.03,Re+.03,ee+.34,ee+.4,-.75,.4,le);for(let Re of[-.15,.15])Nt.box(gt,-.9,.9,ee+.42,ee+.48,Re-.05,Re+.05,le);A(K,Je(Nt.geo()),Mt,1).position.z=-$s/2+4.2}}let j=new gi;j.add(R),I.add(j);let J={g:j,off:tt===1?$s/2-Ge/2:Ge/2-$s/2-(tt?$s+.02:0),h:8};tn.push(J);for(let st of et.bg)_i.push({c:J,z:st,ax:[-Fa,0,Fa],k:Ld/mr,e:1})}if(oe.goods){oe.cars.forEach((tt,R)=>{let K=Xy(tt,Un,R===oe.cars.length-1),j=new gi,J=Yy(K.mk,yo.at);v(j,"w"+R,[[K.body,Mt,1],[K.det,Mt,1],[K.gls,Ot,0],[K.glow,Pt,-1],[K.tail,zt,-1]]),J&&A(j,Je(J),rl,-1);let st={g:j,off:Ge/2-Sn-$e-an/2-R*(an+Mn)};I.add(j),tn.push(st);for(let dt of K.bg)_i.push({c:st,z:dt,ax:[-Nf,Nf],k:1})});return}let it={};oe.cars.forEach((tt,R)=>{let K=R===oe.cars.length-1,j=K&&!oe.rear,J=R%2,st=tt.id+(j?"L":"")+(tt.van?"":J),dt=it[st]||(it[st]=Vy(tt,Un,j,R+3)),Nt=new gi;if(v(Nt,"c"+st,[[dt.body,Mt,1],[dt.det,Mt,0],[dt.gls,Ot,0],[dt.glow,Pt,-1],[dt.tail,zt,-1]]),dt.name.length){let ee="n"+dt.ny;A(Nt,y[ee]||(y[ee]=Je(Ad([1,-1].map(Re=>[Re,...dt.name[0],...dt.ny]),0,Df+.02))),rl,-1)}K||(A(Nt,w,Mt,1).position.z=Zi/2+as/2);for(let ee of[-3.5,3.5])A(Nt,x,ft,-1).position.set(ee,-.12,0);let le={g:Nt,off:Ge/2-$s-Ed-Zi/2-R*(Zi+as),leaf:[]};if(dt.leaf){let ee="l"+st;y[ee]=y[ee]||Je(dt.leaf.geo());for(let Re of dt.DD){let pe=A(Nt,y[ee],Mt,0);pe.position.set(-Df+.06,0,Re-Fr),le.leaf.push(pe)}}I.add(Nt),tn.push(le);for(let ee of dt.bg)_i.push({c:le,z:ee,ax:[-js,js],k:1});for(let ee of dt.DD)zn.push(le.off-ee)})}let ol=new qs(Je((oe&&oe.goods?Wy:zy)(Un).geo()),ei,Math.max(1,_i.filter(y=>!y.e).length)),al=oe?new qs(Je(jy(Un).geo()),ei,oe.rear||Yn?4:2):null,cl=new qs(Je(ky(Un?28:14).geo()),ei,Math.max(1,_i.reduce((y,x)=>y+x.ax.length,0))),ni=new Rn,di=new Rn,Ff=0;for(let y of[ol,cl,al])y&&(y.frustumCulled=!1,y.receiveShadow=!0,I.add(y),ti.push(y));c&&(ol.visible=cl.visible=!1),ti.push(ei,rl,Ot,ut,Ft,Gt,Xt);let N1=()=>{let y=t&&(t.halt>=0||t.red||t.kmh<Ti*3.6/(Ct/1e3)-4);Gt.color.set(y?"#ff2a20":"#7a1512")};function U1(y){y>0&&y<20&&(Ff=(Ff+Math.min(y/mr,.42))%6.2832);let x=0,w=0,A=0;if(Oi){Cn+=Ke(y,-.2,.2),Ns.forEach((v,et)=>{let it=v.c.g.rotation.y,tt=Math.sin(it),R=Math.cos(it),K=v.c.g.position;di.makeRotationX(-(Cn/v.r)%6.2832).scale({x:v.w,y:v.r*2,z:v.r*2}),ni.makeRotationY(it).setPosition(K.x+R*v.x+tt*v.z,v.r,K.z-tt*v.x+R*v.z).multiply(di),Oi.setMatrixAt(et,ni)}),Oi.instanceMatrix.needsUpdate=!0;return}for(let v of _i){let et=v.c.g.rotation.y,it=Math.sin(et),tt=Math.cos(et),R=v.c.g.position;ni.makeRotationY(et).setPosition(R.x+it*v.z,0,R.z+tt*v.z),v.e?al.setMatrixAt(A++,ni):ol.setMatrixAt(w++,ni),di.makeRotationX(-Ff),v.k!==1&&di.scale({x:1,y:v.k,z:v.k});for(let K of v.ax){let j=v.z+K;ni.makeRotationY(et).setPosition(R.x+it*j,mr*v.k,R.z+tt*j).multiply(di),cl.setMatrixAt(x++,ni)}}al&&(al.instanceMatrix.needsUpdate=!0),ol.instanceMatrix.needsUpdate=cl.instanceMatrix.needsUpdate=!0}let Of=3.4,ll=[],za=()=>Math.max(1,ll.length);{let y=Math.max(1,Math.ceil(zn.length/(e.saver?14:34)));for(let x=0;x<zn.length;x+=y)for(let w=0;w<7;w++)ll.push([x,w])}let tr=y=>{let x=new He;return y(x),Je(x.geo())},xr=[1,1,1],Ud=new xs({vertexColors:!0}),is=(y,x)=>{let w=new qs(y,Ud,x);return w.frustumCulled=!1,w.castShadow=!e.saver,w.visible=!1,w.setColorAt(0,new sn),I.add(w),ti.push(w),w},Ga=is(tr(y=>{y.box(gt,-.2,.2,.8,1.4,-.12,.12,xr),y.box(gt,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),za()),Va=is(tr(y=>{Hn(y,0,0,1.46,1.66,.105,8,xr),Hn(y,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),za()),Ho=is(tr(y=>y.box(gt,-.075,.075,-.8,.02,-.085,.085,xr)),za()*2),Wo=is(tr(y=>{y.box(gt,-.05,.05,-.56,0,-.06,.06,xr)}),za()*2),Ha=is(tr(y=>{y.box(gt,-.17,.17,.1,.62,-.11,.11,xr),y.box(gt,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),za()),Fd=[Ga,Va,Ho,Wo,Ha];ti.push(Ud);let Bf=is(tr(y=>{y.box(gt,-.21,.21,0,.62,-.13,.13,xr),y.box(gt,-.06,.06,.6,.68,-.06,.06,[.7,.6,.5])}),60),kf=is(tr(y=>{Hn(y,0,0,.66,.88,.105,8,xr),Hn(y,0,.02,.82,.93,.115,8,[.09,.07,.07])}),60),zf=is(tr(y=>{y.box(gt,-.19,.19,-.06,.08,-.5,.05,xr),y.box(gt,-.17,.17,-.5,0,-.55,-.4,xr)}),60),hl=[Bf,kf,zf],Od=-1,Wa=new Rn,fl=new Rn;function F1(){let y=on===5&&!(oe&&oe.goods);for(let j of hl)j.visible=y;if(!y)return;let x=nr,w=c?Ge/2-2.4:(d?Ne:oe?an:Qi)/2-1.6,A=vl-1.2,v=c?[-(bs-.45),-(bs-1),bs-1,bs-.45]:[-(bs-.45),-(bs-1),bs-1.05,bs-.5],et=Ss*(bs-.5),it=0;x.g.updateMatrixWorld();let tt=new sn,R=j=>{let J=M(j);return tt.setRGB(J[0],J[1],J[2])},K=Od!==tn.indexOf(x);for(let j=-w+.8;j<w-.4&&it<60;j+=1.7)for(let J of v){if(it>=60)break;let st=Nt=>Oe(it*13+(j*10|0)+tn.indexOf(x)*101,Nt);if(Math.abs(j-tc)<1&&Math.sign(J)===Math.sign(et)||st(1)<.18){for(let Nt of hl)Nt.setMatrixAt(it,Us);it++;continue}K&&(Bf.setColorAt(it,R(ri[st(2)*ri.length|0])),kf.setColorAt(it,R(Ui[st(3)*Ui.length|0])),zf.setColorAt(it,R(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][st(4)*4|0])));let dt=Math.sin(Ji*(.6+st(5))+it)*.04;fl.makeRotationY(Math.PI+(st(6)-.5)*.3).setPosition(J,A,j),Wa.multiplyMatrices(x.g.matrixWorld,fl),Bf.setMatrixAt(it,Wa),zf.setMatrixAt(it,Wa),fl.makeRotationX(dt),Wa.multiply(fl),kf.setMatrixAt(it,Wa),it++}for(;it<60;it++)for(let j of hl)j.setMatrixAt(it,Us);Od=tn.indexOf(x);for(let j of hl)j.instanceMatrix.needsUpdate=!0,K&&(j.instanceColor.needsUpdate=!0)}let zr=c?.16:.82,yi={i:-1,ti:-1e3,T:0},Wi=new Rn,Us=new Rn().makeScale(0,0,0),Gf=-1;function O1(y){if(t.halt>=0||t.done){let R=t.done?t.st.length-1:t.halt,K=t.done?1e3:t.wait?t.wait*3600:60;yi.i!==R||!yi.in?yi={i:R,ti:t.done?Ti>1?0:1e3:K-t.left*3600,T:K,in:1}:yi.ti=t.done?yi.ti+y:K-t.left*3600}else{yi.in=0;let R=-1,K=520;H.forEach((j,J)=>{let st=Math.abs(j.s-ke);st<K&&(!t.stops||t.stops[J])&&(K=st,R=J)}),R!==yi.i?yi={i:R,ti:R>=0&&H[R].s<ke-2?1e3:-1e3,T:60}:yi.ti>-999&&(yi.ti+=y)}let x=ll.length>0&&yi.i>=0&&Math.abs(H[yi.i].s-ke)<520&&on!==3&&!(c&&bt(H[yi.i])==="toll");for(let R of Fd)R.visible=x;if(!x)return;let w=yi.i,A=H[w].s,v=yi.ti,et=Gf!==w,it=new sn,tt=R=>{let K=M(R);return it.setRGB(K[0],K[1],K[2])};ll.forEach(([R,K],j)=>{let J=ci=>Oe(w*131+R*17+K*5,ci),st=H.length-1,dt=w===0?0:w===st?4+Math.floor(Oe(w*7+R,3)*4):1+Math.floor(Oe(w*7+R,3)*3),Nt=w===st?0:w===0?4+Math.floor(Oe(w*5+R,8)*4):1+Math.floor(Oe(w*5+R,8)*4),le=w===st?!0:w===0?!1:K<3,ee=w===0||w===st||le?K:K-3,Re=Ke((yi.T-Of-4)/(1+dt+Nt*1.1+1),.25,1),pe=ho(A,zn[R]),Pe=Oe(w,R)<.5?1:-1;if(et){Ga.setColorAt(j,tt(ri[J(1)*ri.length|0])),Va.setColorAt(j,tt(Ui[J(2)*Ui.length|0]));let ci=tt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][J(3)*4|0]);Ho.setColorAt(j*2,ci),Ho.setColorAt(j*2+1,ci);let Li=tt(ri[J(1)*ri.length|0]).multiplyScalar(.88);Wo.setColorAt(j*2,Li),Wo.setColorAt(j*2+1,Li),Ha.setColorAt(j,tt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][J(4)*4|0]))}let un=ci=>{if(le){if(ee>=dt)return null;let It=ci-Of-.3-ee*Re;if(It<0)return null;let Et=A-(c?14:18)+(J(5)-.5)*9,_t=-3.7-J(6)*.6,vt=1.15+J(7)*.4;if(It<1){let St=It;return[pe+(J(8)-.5)*.3,Ut(-1,-2.7,St),St<.42?Ze:zr]}let Tt=2.2/vt,lt=It-1;if(lt<Tt){let St=lt/Tt;return[Ut(pe,pe+Math.sign(Et-pe)*1.4,St),Ut(-2.7,_t,St),zr]}let Jt=pe+Math.sign(Et-pe)*1.4,ht=Math.abs(Et-Jt),fe=(lt-Tt)*vt;if(fe<ht)return[Jt+Math.sign(Et-Jt)*fe,_t,zr];let jt=fe-ht;return jt<5?[Et,_t-jt,zr]:null}if(ee>=Nt)return null;let Li=(ci-Of-.3-(dt+.4)*Re)/(1.1*Re),pt=Li<=0?0:Math.floor(Li)+fn(0,.5,Li%1),T=It=>[pe+Pe*(.75+It*.68),-2.75-It%2*.1,zr],rt=ee-Math.min(pt,ee);if(Li>ee){let It=Li-ee;if(It>=1)return null;let Et=T(0);return It<.45?[Ut(Et[0],pe,It/.45),Ut(Et[1],-2.45,It/.45),zr]:[pe,Ut(-2.45,-.9,(It-.45)/.55),It>.62?Ze:zr]}let ot=fn(-3,2.2,ci),xt=T(rt);return[Ut(pe+(J(9)-.5)*5,xt[0],ot),Ut(-3.1-J(10)*1.5,xt[1],ot),zr]},xn=un(v);if(!xn||Math.abs(xn[0]-ke)>420){for(let ci of[Ga,Va,Ha])ci.setMatrixAt(j,Us);for(let ci of[Ho,Wo])ci.setMatrixAt(j*2,Us),ci.setMatrixAt(j*2+1,Us);return}let Fn=un(v+.12),Bn=Tn(xn[0],xn[1],xn[2]+tn[0].g.position.y*0),Wn=Fn&&Tn(Fn[0],Fn[1],0),Gn=Wn?Math.hypot(Wn.x-Bn.x,Wn.z-Bn.z)/.12:1,Bs=Gn>.15,mi=.9+J(11)*.16,ks=Wn&&Bs?Math.atan2(Wn.x-Bn.x,Wn.z-Bn.z):Math.PI/2+(v<-2?(J(12)-.5)*2.4:0),wo=Bs?Math.sin(Ji*7.5+j)*.5:0;ni.makeRotationY(ks).scale({x:mi,y:mi,z:mi}).setPosition(Bn.x,Bn.y,Bn.z),Ga.setMatrixAt(j,ni),Va.setMatrixAt(j,ni);for(let ci of[0,1]){let Li=ci?-1:1;di.makeRotationX(wo*Li).setPosition(Li*.1,.8,0),Wi.multiplyMatrices(ni,di),Ho.setMatrixAt(j*2+ci,Wi),di.makeRotationX(-wo*Li*.8).setPosition(Li*.255,1.37,0),Wi.multiplyMatrices(ni,di),Wo.setMatrixAt(j*2+ci,Wi)}J(13)<.5?(di.makeTranslation(.36,0,Bs?-.25:0),Wi.multiplyMatrices(ni,di),Ha.setMatrixAt(j,Wi)):Ha.setMatrixAt(j,Us)}),Gf=w;for(let R of Fd)R.instanceMatrix.needsUpdate=!0,et&&(R.instanceColor.needsUpdate=!0)}let ul=c?e.saver?12:30:0,dl=c?e.saver?8:16:0,Xo=h?0:e.saver?16:34,qo=c||Xo>0,vo=Math.max(1,ul+dl+Xo),pl=qo?is(Ga.geometry,vo):null,ml=qo?is(Va.geometry,vo):null,gl=qo?is(Ho.geometry,vo*2):null,Xa=qo?is(Wo.geometry,vo*2):null,qa=qo?is(tr(y=>{y.box(gt,-.09,.09,-.02,.02,-.09,.09,[.95,.95,.92]),y.box(gt,-.06,.06,.02,.09,-.06,.06,[.85,.58,.2])}),vo):null,Ya=qo?is(tr(y=>{Hn(y,0,0,0,.07,.62,8,[1,1,1]),Hn(y,0,0,.07,.15,.36,8,[1,1,1]),Hn(y,0,0,-.8,0,.016,4,[.15,.15,.15])}),vo):null,Vf=[pl,ml,gl,Xa,qa,Ya],Bd=!1,kd=(y,x)=>!(An(y).ty!=="city"||Ai(y,10)||oi(y)>.02);function zd(){let y=on!==3||e.saver===!1;for(let R of Vf)R.visible=y;if(!y)return;let x=new sn,w=R=>{let K=M(R);return x.setRGB(K[0],K[1],K[2])},A=["#2b3240","#3d3a36","#4a5568","#6a3a4a"],v=R=>{for(let K of[pl,ml,qa,Ya])K.setMatrixAt(R,Us);for(let K of[gl,Xa])K.setMatrixAt(R*2,Us),K.setMatrixAt(R*2+1,Us)},et=(R,K,j,J,st,dt,Nt)=>{let le=Fs(K,j,J),ee=.9+Oe(R,61)*.16,Re=dt>2,pe=Re?11:7.2,Pe=dt?Math.sin(Ji*pe+R*1.7)*(Re?.95:.5):0,un=Re?Math.abs(Math.sin(Ji*pe+R*1.7))*.09:0,xn=Ua(K);ni.makeRotationY(st==null?0:st+Math.atan2(xn,-1)-Math.PI).scale({x:ee,y:ee,z:ee}).setPosition(le.x,le.y+un,le.z),pl.setMatrixAt(R,ni),ml.setMatrixAt(R,ni),Pi>.3&&!Nt&&Oe(R,63)<.85?(di.makeTranslation(.16,2.02,.05),Wi.multiplyMatrices(ni,di),Ya.setMatrixAt(R,Wi)):Ya.setMatrixAt(R,Us);let Fn=Nt?fn(-.2,.7,Math.sin(Ji*1.5+R*2.3)):0;for(let Bn of[0,1]){let Wn=Bn?-1:1;if(di.makeRotationX(Pe*Wn).setPosition(Wn*.1,.8,0),Wi.multiplyMatrices(ni,di),gl.setMatrixAt(R*2+Bn,Wi),Nt&&!Bn){let Gn=-.95-Fn*1.15;di.makeRotationX(Gn).scale({x:1,y:.72,z:1}).setPosition(.2,1.36,.03),Wi.multiplyMatrices(ni,di),Xa.setMatrixAt(R*2,Wi),di.makeTranslation(.2,1.36-Math.cos(Gn)*.4+.03,.03-Math.sin(Gn)*.4),Wi.multiplyMatrices(ni,di),qa.setMatrixAt(R,Wi)}else di.makeRotationX(Re?-.9-Pe*Wn*.8:Nt?-.75:-Pe*Wn*.8).setPosition(Wn*.255,1.37,0),Wi.multiplyMatrices(ni,di),Xa.setMatrixAt(R*2+Bn,Wi)}Nt||qa.setMatrixAt(R,Us)};if(!Bd){Bd=!0;for(let R=0;R<vo;R++){let K=j=>Oe(R*97+31,j);pl.setColorAt(R,w(ri[K(1)*ri.length|0])),ml.setColorAt(R,w(Ui[K(2)*Ui.length|0])),qa.setColorAt(R,x.setRGB(1,1,1)),Ya.setColorAt(R,w(["#1b1b1f","#1b1b1f","#22305a","#7a1f2b","#2f5d3a","#3a3a44","#c9a227"][K(9)*7|0]));for(let j of[0,1])gl.setColorAt(R*2+j,w(A[K(3)*4|0])),Xa.setColorAt(R*2+j,w(ri[K(1)*ri.length|0]).multiplyScalar(.88))}for(let R of Vf)R.instanceColor.needsUpdate=!0}let it=210;for(let R=0;R<ul;R++){let K=Pe=>Oe(R*53+11,Pe),j=R%6===5,J=R%6===2,st=K(1)<.5?1:-1,dt=j?2.7+K(2)*.8:1.05+K(2)*.5,Nt=ke-70+((K(3)*it+st*dt*Ji-ke)%it+it)%it,le=K(4)<.55;if(!kd(Nt)){v(R);continue}let ee=An(Nt),Re=le?ee.XL-.5-K(5)*.85:ee.XR+.5+K(5)*.85,pe=.17;if(le){let Pe=0;for(let un of H)bt(un)==="bus"&&(Pe=Math.max(Pe,fn(_+16,_,Math.abs(un.s-Nt))));Pe>0&&(Re=Ut(Re,-8.3,Pe),Re<ee.XL-3&&(pe=Pe>=1?.16:-.06))}et(R,Nt,Re,pe,st>0?0:Math.PI,dt,J)}let tt=Math.round(ke/Pf);for(let R=0;R<dl/4;R++){let K=tt-1+R,j=w1(K),J=(K%4+4)%4;for(let st=0;st<4;st++){let dt=ul+(J*4+st)%dl;if(!j||!kd(j.s)||j.l&&H.some(pe=>Math.abs(pe.s-j.s)<_+16)||H.some(pe=>bt(pe)==="toll"&&Math.abs(pe.s-j.s)<70)){v(dt);continue}let Nt=An(j.s),le=j.l?-1:1,ee=j.l?Nt.XL:Nt.XR,Re=j.l?Math.PI/2:-Math.PI/2;st===0?et(dt,j.s,ee+le*3.35,0,-Re,0,1):et(dt,j.s+(st-2)*.95,ee+le*(1.55+Oe(K,st+50)*.25),.17,Re+(st-2)*.45*le,0,1)}}{let R=ul+dl,K=null,j=600;for(let st of H.concat(me))if(c?bt(st)!=="toll":st.tp!=="small"){let dt=Math.abs(st.s-ke);dt<j&&(j=dt,K=st)}let J=R;if(K&&!h)for(let st of Te(K)){if(J+4>R+Xo)break;et(J++,st.q,st.x-.8,st.y,-Math.PI/2,0,1);for(let dt=0;dt<3;dt++)et(J,st.q+(dt-1)*.95,st.x+1.55+Oe(J,9)*.35,st.y,Math.PI/2+(dt-1)*.45,0,1),J++}if(K&&!c&&!h){let st=he[K.tp],dt=K.ph||_;for(;J<R+Xo;J++){let Nt=Fn=>Oe(J*29+(K.s|0),Fn),le=st[Nt(1)*st.length|0],ee=dt*1.6,Re=1+Nt(2)*.5,pe=(Nt(3)*2*ee+Re*Ji)%(2*ee),Pe=pe<ee?pe:2*ee-pe,un=K.s<1?K.s+5+Pe*.55:K.s-dt*.8+Pe,xn=Ut(le[0]+.8,le[1]-1.3,Nt(4));if(le[0]<0&&un>K.s+84&&K.s>=1){v(J);continue}et(J,un,xn,.82,pe<ee?0:Math.PI,Re,0)}}for(;J<R+Xo;J++)v(J)}for(let R of Vf)R.instanceMatrix.needsUpdate=!0}let Za=[],B1=7;if(c){let y=new xs({vertexColors:!0});ti.push(y);let x={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},w=e.saver?8:22,A=c.kind==="city"||c.kind==="ecity";for(let v=0;v<w+3;v++){let et=0,it=()=>Oe(v*13+7+B1,++et),tt=v>=w?x.x:A?x.city:v%3?x.x:x.v,R=tt[v%8],K=new He,j=$c(K,{...gt},it,R),J=new gi,st=new wn(Je(K.geo()),y),dt=new He,Nt=new He;st.castShadow=!0,J.add(st);for(let Re of j[1]?[j[1],-j[1]]:[0])dt.box(gt,j[0],j[0]+.03,j[2],j[2]+.14,Re-.12,Re+.12,[1,1,1]);J.add(new wn(Je(dt.geo()),Dt)),I.add(J);let le=v>=w,ee=le||v%5>2;Za.push({m:J,ty:R,own:le?v-w+1:0,fw:ee,j:v%3+(v%7===3?1:0),v:(ee?1:-1)*((R==="auto"||R==="scoot"?9:R==="truck"||R==="bus"?13:18)+Oe(v,4)*5),q:Oe(v,9)*700,gap:0})}}else if(n.metro){let y=new xs({vertexColors:!0}),x=w=>{let A=0;return()=>Oe(w*13+7,++A)};ti.push(y);for(let w=0;w<(e.saver?8:18);w++){let A=new He;b1(A,{...gt},x(w));let v=new wn(Je(A.geo()),y),et=w%2===0;v.castShadow=!0,I.add(v),Za.push({m:v,x:(et?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(w>>1)%3],v:(et?1:-1)*(8+Oe(w,4)*6),q:Oe(w,9)*640})}}function k1(y){let x=Yo&&t.jam,w=t.halt>=0||t.done||Ti<1.5;z1(y);for(let A of Za){let v,et;if(A.own){if(x){A.m.visible=!1,A.gap=420,A.back=220;continue}A.own===3&&(A.back=Math.max(0,(A.back||0)-5*y));let R=[0,62,128,-70][A.own]+18*Math.sin(Ji*.045+A.own*2);A.own<3?(A.gap=Ke(A.gap+(w?10:-3)*y,0,420),v=Ge/2+R+A.gap):v=-Ge/2+R-(A.back||0),et=0;let K=An(ke+v);if(A.gap>300||A.own===3&&Hr()>.2||K.A===zo.kaccha){A.m.visible=!1;continue}}else{if(A.cv==null&&(A.cv=A.v),A.q+=A.cv*y,v=((A.q-ke)%700+700)%700-240,x&&(v>x.x*Ct-8&&v<Mo+30||v<8-x.y*Ct&&v>-bo-30||!A.fw&&ke+v>x.a*Ct-40&&ke+v<x.b*Ct+Mo)?A.hid=1:Math.abs(v)>200&&(A.hid=0),A.hid){A.m.visible=!1;continue}let R=An(ke+v),K=R.A.n;if(/auto|scoot/.test(A.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(R.ty)||A.fw&&(K<2||R.t>.2)||!A.fw&&A.j>=K){A.m.visible=!1;continue}(A.k==null||A.k>=K)&&(A.k=A.fw?1+A.j%(K-1):A.j),et=A.fw?R.L+R.w*(A.k+.5):R.OL+R.w*(K-1-A.k+.5),A.xo=A.xo==null||Math.abs(A.xo-et)>6?et:A.xo+Ke(et-A.xo,-1.7*y,1.7*y),et=A.xo,A.dd=v,A.n=K,A.lw=R.w,A.lL=A.fw?R.L:R.OL}let it=Fs(ke+v,et,0),tt=Fs(ke+v+4,et,0);A.m.visible=!0,A.m.position.copy(it),A.m.rotation.y=Math.atan2(-(tt.z-it.z),tt.x-it.x)+(A.fw?0:Math.PI)}}let Ja={truck:10,bus:12,van:5,jeep:4.6,car:4.6,auto:3,scoot:2.2};function z1(y){let x=Za.filter(v=>!v.own&&v.m.visible&&v.dd!=null&&v.xo!=null);for(let v of x){let et=Math.sign(v.v)||1,it=Math.abs(v.v),tt=Ja[v.ty]||5,R=tt/2+6+it*.8,K=null,j=1e9;for(let st of x)if(st!==v&&st.fw===v.fw&&Math.abs(st.xo-v.xo)<1.9){let dt=(st.dd-v.dd)*et-(Ja[st.ty]||5)/2;dt>-tt/2&&dt<j&&(j=dt,K=st)}if(v.fw&&et>0&&Math.abs(v.xo-Ht)<1.9){let st=-v.dd-Ge/2;st>-tt/2&&st<j&&(j=st,K={cv:Ti,us:1})}let J=K?Math.abs(K.cv):it;if(K&&j<R*1.8&&J<it-.4&&v.n>1&&!v.chg){let st=dt=>v.fw?v.lL+v.lw*(dt+.5):v.lL+v.lw*(v.n-1-dt+.5);for(let dt of[v.k+1,v.k-1]){if(dt<0||dt>=v.n)continue;let Nt=st(dt),le=!x.some(ee=>ee!==v&&ee.fw===v.fw&&Math.abs(ee.xo-Nt)<1.9&&(ee.dd-v.dd)*et>-tt-8&&(ee.dd-v.dd)*et<R+10);if(le&&v.fw&&Math.abs(Nt-Ht)<1.9&&Math.abs(v.dd)<Ge/2+tt+10&&(le=!1),le){v.k=dt,v.chg=3;break}}}v.chg&&(v.chg=Math.max(0,v.chg-y)),v.cv=et*(K&&j<R?Math.max(0,Math.min(it,J*(j<R*.45?.5:.95))):Math.min(it,Math.abs(v.cv||0)+2.5*y))}let w=An(ke);if(w.A.n<2||Hr()>.05)ie=0;else{let v=x.find(tt=>tt.fw&&Math.abs(tt.xo-Ht)<1.9&&tt.dd>Ge/2&&tt.dd<Ge/2+45&&tt.cv<Ti-1),et=tt=>!x.some(R=>R.fw&&Math.abs(R.xo-tt)<1.9&&Math.abs(R.dd)<Ge/2+(Ja[R.ty]||5)/2+12),it=(tt,R)=>x.find(K=>K.fw&&Math.abs(K.xo-tt)<1.9&&K.dd>0&&K.dd-(Ja[K.ty]||5)/2-Ge/2<R&&Math.abs(K.cv)<Ti+.5);v&&ie===0&&et(w.w)&&!it(w.w,110)?ie=w.w:ie&&(!x.some(tt=>tt.fw&&Math.abs(tt.xo)<1.9&&tt.dd>-Ge/2-14&&tt.dd<Ge/2+30)||it(Ht,30))&&et(0)&&(ie=0)}for(let v of x)if(v.fw&&Math.abs(v.xo-Ht)<2.2&&v.dd>0&&v.dd-(Ja[v.ty]||5)/2-Ge/2<22){if(v.n>1&&!v.chg){let et=v.k===0?1:v.k-1,it=v.lL+v.lw*(et+.5);if(Math.abs(it-ie)>1.9&&!x.some(tt=>tt!==v&&tt.fw&&Math.abs(tt.xo-it)<1.9&&Math.abs(tt.dd-v.dd)<14)){v.k=et,v.chg=3;continue}}v.cv=Math.max(v.cv,Ti+1.5)}Ht+=Ke(ie-Ht,-1.1*y,1.1*y)}let _r=[],Mo=e.saver?95:190,bo=e.saver?45:85,Hf=e.saver?14:28,Yo=null,Wf=null,Xf=0,qf=0;if(c){let y=new xs({vertexColors:!0});ti.push(y),["car","auto","scoot","bus","car","van","truck","jeep","car","auto","scoot","truck","bus","car","van","scoot","car","bus","jeep","truck"].forEach((x,w)=>{let A=0,v=new He,et=new He,it=$c(v,{...gt},()=>++A<4?(w*.381+A*.13+.07)%1:Oe(w*29+5,A),x);for(let j of it[1]?[it[1],-it[1]]:[0])et.box(gt,it[0],it[0]+.03,it[2],it[2]+.14,j-.12,j+.12,[1,1,1]);let tt=Je(v.geo());tt.computeBoundingBox();let R=(j,J)=>{let st=new qs(j,J,Hf);return st.frustumCulled=!1,st.visible=!1,I.add(st),ti.push(st),st},K=R(tt,y);K.castShadow=!e.saver,_r.push({ty:x,m:K,l:R(Je(et.geo()),Dt),a:tt.boundingBox.min.x,e:tt.boundingBox.max.x})})}function G1(y){Wf=y,Yo=[],Xf=qf=0;let x=0,w=/acx|nh8/.test(An(ke).ty),A=_r.map(()=>0),v=Mo+bo,et=()=>Oe(y*7+13,++x);for(let it=0;it<(e.saver?4:8);it++){let tt=it%2===0,R=it>>1,K=tt&&R===0;for(let j of K?[1,-1]:[0]){let J=K?Ge/2+3.2:0,st=K?j>0?Mo:bo:v;for(let dt=0;dt<60;dt++){let Nt=-1;for(let Re=0;Re<12;Re++){let pe=et()*_r.length|0,Pe=_r[pe];if(!(A[pe]>=(/bus|truck/.test(Pe.ty)?Hf*.3:Hf)||w&&/auto|scoot/.test(Pe.ty)||K&&j<0&&dt===0&&/bus|truck/.test(Pe.ty))){Nt=pe;break}}if(Nt<0)break;let le=_r[Nt],ee=le.e-le.a;if(J+ee>st)break;A[Nt]++,Yo.push({v:Nt,fw:tt,j:R,own:K?j:0,p:J+ee/2,sh:(et()-.5)*.35,c:(le.a+le.e)/2}),J+=ee+1.3+et()*1.9}}}}function V1(y){let x=t.jam;if(!(!!x&&t.halt<0&&!t.done)){if(Yo){Yo=null,Wf=null;for(let K of _r)K.m.visible=K.l.visible=!1}return}Wf!==x.id&&G1(x.id);let A=x.x*Ct,v=x.y*Ct,et=x.a*Ct,it=x.b*Ct,tt=Mo+bo,R=_r.map(()=>0);Xf+=Math.sin(Ji*.17)*1.1*y,qf+=(Ti+2.2+Math.sin(Ji*.4))*y;for(let K of Yo){let j;if(K.own)j=K.own*(K.p+.45*(1+Math.sin(Ji*.5-K.p*.09)))+(K.own>0?A:-v);else if(K.fw){let Pe=((K.p+Xf*(K.j&1?1:-1))%tt+tt)%tt-bo;j=Pe>=0?Pe+A:Pe-v}else if(j=((K.p-qf)%tt+tt)%tt-bo,ke+j<et-25||ke+j>it+Mo*.8)continue;if(j>Mo+25||j<-bo-25)continue;let J=An(ke+j);if(K.j>=J.A.n||J.t>.5)continue;let st=(K.own?0:K.fw?J.L+J.w*(K.j+.5):J.OL+J.w*(J.A.n-1-K.j+.5))+K.sh,dt=K.fw?1:-1,Nt=Fs(ke+j,st,0),le=Fs(ke+j+4,st,0),ee=_r[K.v],Re=R[K.v]++,pe=Math.atan2(-(le.z-Nt.z),le.x-Nt.x)+(K.fw?0:Math.PI);ni.makeRotationY(pe).setPosition(Nt.x-Math.cos(pe)*K.c,Nt.y,Nt.z+Math.sin(pe)*K.c),ee.m.setMatrixAt(Re,ni),ee.l.setMatrixAt(Re,ni)}_r.forEach((K,j)=>{K.m.count=K.l.count=R[j],K.m.visible=K.l.visible=R[j]>0,K.m.instanceMatrix.needsUpdate=K.l.instanceMatrix.needsUpdate=!0})}let Gr=new gi,$a=null,Gd=!1,Yf=["#ff3b30","#2ee36a"].map(y=>Je(new li({color:y})));if(c){let y=new He,x=M("#39414b");for(let w of[-2.9])y.box(gt,w-.07,w+.07,-.3,5.6,-.07,.07,x),y.box(gt,w,.9,5.4,5.52,-.05,.05,x);for(let[w,A]of[[-2.9,3.1],[.6,5]])y.box(gt,w-.2,w+.2,A-.5,A+.55,-.14,.1,M("#15181c"));Gr.add(new wn(Je(y.geo()),yt));for(let[w,A]of[[0,.28],[1,-.28]])for(let[v,et]of[[-2.9,3.1],[.6,5]]){let it=new He;Hn(it,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let tt=Je(it.geo());tt.rotateX(Math.PI/2);let R=new wn(tt,Yf[w]);R.position.set(v,et+A,.11),R.userData.i=w,Gr.add(R)}Gr.visible=!1,I.add(Gr)}function H1(){let y=!!t.red;if(y&&!Gd&&($a=ho(ke,Ge/2+Ke(Ti*1.9,5,34))),Gd=y,Gr.visible=$a!=null&&$a>ke-120,!Gr.visible)return;let x=Fs($a,0,0),w=Fs($a+2,0,0);Gr.position.copy(x),Gr.rotation.y=Math.atan2(x.x-w.x,x.z-w.z),Yf[0].color.set(y?"#ff3b30":"#3a1210"),Yf[1].color.set(y?"#0d3318":"#2ee36a")}function W1(y){for(let x of Za){x.q+=x.v*y;let w=((x.q-ke)%640+640)%640-260,A=Fs(ke+w,x.x,-.8-h),v=Fs(ke+w+4,x.x,0);x.m.position.copy(A),x.m.rotation.y=Math.atan2(-(v.z-A.z),v.x-A.x)+(x.v<0?Math.PI:0)}}let er=new wn(Je(new ss(c?4.5:9,c?4.5:9)),Je(new li({map:q,color:"#fff1cf",transparent:!0,opacity:0,blending:Lr,depthWrite:!1})));I.add(er);let ke=0,Ti=0,Zo=0,on=0,fs=1,ja=null,Bi="auto",Pn=null,yr=0,xl=0,Zf=0,_l=!1,Vd=0,Ji=0,Ka=0,Qa=0,Hd=0,Vr=!0,Wd=-1,Xd=0,So=0,qd=0,yl=0,vr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];vr.push({yaw:0,pit:0,d:0}),c||(vr[3].d=Math.max(170,Ge*.5)),c&&(vr[0].d=Ge*1.15+6,vr[3].d=95,vr[4].d=Ge*1.1+5);let Ms=vr.map(y=>({...y})),Fs=(y,x,w)=>{let A=Ua(y),v=Math.hypot(1,A);return new Vt(ko(y)-ko(ke)+x/v,w,-(y-ke)+x*A/v)},Tn=(y,x,w)=>Fs(y,x+de(y)+(c?Ht:0),w),Hr=()=>{let y=1e9;for(let x of H)(!c||bt(x)!=="toll")&&(y=Math.min(y,Math.abs(x.s-ke)));return c?1-fn(45,130,y):1-fn(120,340,y)},X1=y=>{let x=1e9;for(let w of H)(!c||bt(w)==="bus")&&(x=Math.min(x,Math.abs(w.s-y)));return x<_-4?1:0},Jo=y=>{let x=Ai(y,12);return x?fn(-12,6,Math.min(y-x[0],x[1]-y)):0},Jf=0,Yd=c?c.K.H+.3:Yn?6.45:4.35,Zd=c||oe&&oe.goods?tn[0]:tn[Math.min(2,tn.length-1)],nr=Zd,Mr=-1,bs=c?c.K.W:oe&&oe.goods?1.5:1.6,vl=c?c.K.truck?c.K.ey:(c.K.wy[0]+c.K.wy[1])/2+.1:Ze+1.28,tc=c?c.K.truck?-nr.off*0-(c.K.tr?6.1:Ge)/2+1.15:-Ge*.12:oe&&oe.goods?-5:2.2,Ss=0,Jd=0,$f=new li({vertexColors:!0,side:2,fog:!1}),Ml=new li({vertexColors:!0,side:2,transparent:!0,opacity:.1,blending:Lr,depthWrite:!1,fog:!1}),jf=Ml.clone(),ws=new gi,$d=[];ti.push($f,Ml,jf);let jd=1;{let y=c?c.K.bars:oe&&!oe.goods&&oe.cars.some(it=>/sl|gs|mail|icf/i.test(it.id||"")),x=c?c.truck?"cab":y?"bus":/city/.test(c.kind)?"cbus":"coach":oe?oe.goods?"cab":y?"slp":"ac":n.unit?n.unit.kind==="metro"?"metro":"emu":"vb",w=Sv(x,bs,vl,c&&!c.K.truck?c.K.wy:null),A=Je(w.b.geo()),v=w.g.empty?null:Je(w.g.geo()),et=w.d.empty?null:Je(w.d.geo());jd=w.H;for(let it of[1,-1]){let tt=new gi;if(tt.add(new wn(A,$f)),v){tt.add(new wn(v,Ml));let R=new wn(et,jf);$d.push(R),tt.add(R)}tt.scale.x=it,ws.add(tt)}ws.visible=!1,I.add(ws)}let Wr=null;function q1(y){return(Wr===null||y-Wr>Ge+30+Ti*1.2||Wr-y>320)&&(Wr=y+Ke(Ti*4.5,12,150)),Wr}function Y1(y){let x=Z1(y);if(y===0||y===4){let w=x.p,A=ke-w.z,v=w.x-Tn(A,0,0).x,et=(1-fn(1.5,2.6,Math.abs(v)))*(1-fn(Ge/2+.5,Ge/2+4,Math.abs(A-ke)));et>0&&w.y<Yd+.9&&(Jo(A)>.5?w.x+=(v<0?-1:1)*Math.max(0,2.4-Math.abs(v))*et:w.y=Ut(w.y,Yd+.9,et))}return x}function Z1(y){let x=J1(y===3&&Jf?0:y),w=ke-x.p.z,A=y===1||y===5||y===7||y===8?0:Jo(w);if(h&&(y===0||y===4&&Ms[4].d<60)){let tt=H.reduce((j,J)=>Math.min(j,Math.abs(J.s-w)),1e9),R=1-fn(_+16,_+50,tt),K=Tn(w,0,0);R&&(x.p.x=Ut(x.p.x,K.x+Ke(x.p.x-K.x,-7.6,12.2),R),x.p.y=Ut(x.p.y,Ke(x.p.y,2,4.3),R))}if(!h&&!c&&(y===0||y===4)){let tt=null,R=1e9;for(let j of H.concat(me)){let J=Math.abs(j.s-w);J<R&&(R=J,tt=j)}let K=tt&&tt.tp!=="small"?1-fn((tt.ph||_)+12,(tt.ph||_)+45,R):0;if(K>0){let j=Tn(w,0,0),J=x.p.x-j.x;Math.abs(J)>1.7&&(x.p.y=Ut(x.p.y,Math.min(x.p.y,4.1),K)),J>5.6&&(x.p.x=Ut(x.p.x,j.x+5.6,K))}}if(!A)return x;let v=x.p,et=Tn(w,0,0),it=v.x-et.x;if(c&&y!==2){let tt=An(w),R=tt.OL-tt.OR>2?tt.OR+.2:tt.XR-.2;return v.x=Ut(v.x,et.x+Ke(it,tt.XL+.2,R),A),v.y=Ut(v.y,Ke(v.y,.9,4.4),A),x}if(y===2){let tt=Tn(w-6,-2.55,2.7),R=Tn(w+30,-1.7,2.2);return v.lerp(tt,A),x.t.lerp(R,A),x.f=Ut(x.f,62,A),x}return v.x=Ut(v.x,et.x+Ke(it,-2.5,6.8),A),v.y=Ut(v.y,Ke(v.y,.9,5.6),A),x}function J1(y){let x=ho(ke,Ge/2),w=Ka<Qa,A=Hr(),v=Ms[y];if(y===0&&A>0&&v.yaw===vr[0].yaw&&v.pit===vr[0].pit&&(v={yaw:Ut(v.yaw,c?2.72:2.86,A),pit:Ut(v.pit,c?.13:.05,A),d:Ut(v.d,c?Ge*1.1+6:27,A)}),y===5){let st=nr.g,dt=st.rotation.y,Nt=Math.cos(dt),le=Math.sin(dt),ee=(Pe,un,xn)=>new Vt(st.position.x+Nt*Pe+le*xn,un,st.position.z-le*Pe+Nt*xn),Re=(w?.2:.38)+v.yaw*Ss*-1,pe=Ss*(bs-Math.min(w?.68:.95,bs-.3));return{p:ee(pe,vl,tc+.12),t:ee(pe+Ss*Math.cos(Re)*20,vl-1.1-v.pit*26,tc+.12-Math.sin(Re)*20),f:w?74:60}}if(y===6){let st=q1(x),dt=X1(st),Nt=c?dt>.5?-2.75:An(st).XL-2.4:h?-6:dt>.5?-3.6:-6.4,le=Tn(st,Nt,0);le.y=c?dt>.5?1.75:Math.max(1.5,mn(st,Nt)+1.6):h||dt>.5?2.6:Math.max(1.5,mn(st,Nt)+1.7);let ee=x-st,Re=Ut(x,x-Ge,fn(-30,Ge+30,ee)),pe=Tn(Re+v.yaw*-Math.max(8,Math.abs(Re-st)),0,(c?1.3:1.9)-v.pit*14),Pe=Math.hypot(Re-st,6);return{p:le,t:pe,f:Ke(2*Math.atan((c?5:7)*v.d/Pe)*57.3,20,w?80:66)}}if(y===7){if(c){let dt=c.K;return{p:Tn(ke-Ge*.1,-dt.W-1.25,.62),t:Tn(x-dt.ax[0]+6+v.yaw*-9,-dt.W+.5,.62-v.pit*9),f:w?74:60}}let st=ke+nr.off-(oe&&!oe.goods||d?11:8);return{p:Tn(st,2.75,.72),t:Tn(st+9+v.yaw*9,1.15,.55-v.pit*9),f:w?72:56}}if(y===8){let st=ho(ke,-Ge/2),dt=Tn(st+(c?.45:.2),c&&!c.K.tr?-.2:0,c?Math.max(1.3,c.K.ey):3.05),Nt=Tn(st-70,0,(c?c.K.ey-2.4:2.2)-v.pit*40),le=Math.atan2(Nt.x-dt.x,dt.z-Nt.z)+v.yaw;return{p:dt,t:new Vt(dt.x+Math.sin(le)*70,Nt.y,dt.z-Math.cos(le)*70),f:w?74:60}}if(c&&y===1){let st=Tn(x-.45,.36,c.K.ey),dt=Tn(x+70,0,c.K.ey-2.4-v.pit*40),Nt=Math.atan2(dt.x-st.x,st.z-dt.z)+v.yaw;return{p:st,t:new Vt(st.x+Math.sin(Nt)*70,dt.y,st.z-Math.cos(Nt)*70),f:w?74:60}}if(c&&y===2){let st=Math.max(2.5,(Ge*.55+4.5)*v.d),dt=Ut(1.2,2.3,Ke(v.d)),Nt=Tn(ke,-st,dt),le=Tn(ke+v.yaw*40,0,1.55-v.pit*14),ee=Tn(x+3.4,-3.05,1.85),Re=Tn(x-5.5+v.yaw*12,-1.5,1.5-v.pit*8);return{p:Nt.lerp(ee,A),t:le.lerp(Re,A),f:Ut(w?72:56,w?76:64,A)}}if(y===1){let st=Tn(x-.2,0,3.05),dt=Tn(x+70,0,2.2-v.pit*40),Nt=Math.atan2(dt.x-st.x,st.z-dt.z)+v.yaw;return{p:st,t:new Vt(st.x+Math.sin(Nt)*70,dt.y,st.z-Math.cos(Nt)*70),f:w?72:58}}if(y===2){let st=1-A,dt=Ke(v.d),Nt=ke+Ut(d?Ge/2-Ne-as-3.4:oe?Ge/2-Sn-Mn-an-Mn-(oe.goods?2.9:1.12*Ls)-1.5:Ge/2-53,Ut(d?Ge/2-Ne*1.5-as-(d.me?2:0):oe?Ge/2-Sn-Mn*1.5-an-1:Ge/2-2*Qi-1.5*Go-1,Ge*(w?.36:.28),st),fn(.25,.9,v.d));return{p:Tn(Nt+Ut(2,Ut(-2.5,4,st),dt),-Math.max(3.4,Ut(6.3,17,st)*v.d),Ut(1.5,Ut(2.75,3.3,st),dt)),t:Tn(Nt+Ut(2,Ut(1.2,w?1:8,st),dt)+v.yaw*40,0,Ut(1.2,1.9,dt)-v.pit*14),f:w?Ut(74,66,st):Ut(66,52,st)}}let et=y===4&&Jo(x-10);et>.01&&(v={...v,d:Ut(v.d,Math.min(v.d,26),et)});let it=y===3?Tn(ke+Ge*.18,0,0):c?Tn(y===4?ke:x-Math.min(13,Ge*.5),0,y===4?1.7:1.3):y===4?Mr>=0&&tn[Mr]?Tn(ho(ke,tn[Mr].off),0,1.9):Tn(Ut(x-10,ke,fn(60,230,v.d)),0,1.9):Tn(x-13,0,2.4),tt=Math.atan2(Ua(x-13),1)+v.yaw+Math.PI,R=v.d*(w?y===3?1.25:1.12:1),K=Math.cos(v.pit),j=new Vt(it.x+Math.sin(tt)*K*R,it.y+Math.sin(v.pit)*R,it.z-Math.cos(tt)*K*R),J=ke-j.z;if(j.y=Math.max(j.y,(y!==3&&Ai(J,0)?-9:mn(J,j.x+ko(ke)-ko(J)))+1.6,A>.5&&y===4?2.6:.75),y===0){it.y+=1.2;let st=c?4:7;it.x-=Math.sin(tt)*st*K,it.z+=Math.cos(tt)*st*K}return it.y-=R*(w?.12:.05),{p:j,t:it,f:w?60:48}}let ir=new Vt,ai=new sn,Kf=new sn;function $1(y){let x=t.T||{dl:1,gw:0,fr:.5},w=Bi==="day"?1:Bi==="night"?0:x.dl,A=Bi==="auto"?x.gw*Math.min(1,x.dl*3+.25):0;if(Pn===null)Pn=w,yr=A;else{let tt=e.reduced?1:1-Math.exp(-y*2.2);Pn+=(w-Pn)*tt,yr+=(A-yr)*tt}let v=1-Pn,et=(Bi==="auto"?Ke(x.fr,.04,.96):.36)*Math.PI;P.top.value.set("#050a1f").lerp(ai.set("#2f7fd0"),Pn).lerp(ai.set("#4a5f9c"),yr*.6),P.hor.value.set("#1b2a4a").lerp(ai.set("#c6dff0"),Pn).lerp(ai.set("#f3b184"),yr*.75),P.sunC.value.set("#fff0d0").lerp(ai.set("#ff9a4a"),yr).multiplyScalar(Pn),P.nt.value=v,P.tm.value=Ji,P.sd.value.set(-Math.cos(et)*.9,Math.max(.06,Math.sin(et)*.95),.42).normalize(),I.fog.color.copy(P.hor.value),G.material.color.copy(P.hor.value).lerp(ai.set("#050a1f").lerp(Kf.set("#5f86a0"),Pn),.42);let it=Pn>.5;Q.color.set(it?"#fff1da":"#9fb6ff").lerp(ai.set("#ffb070"),yr*.7*Pn),Q.intensity=it?2.7*fn(.5,.9,Pn)+.05:.75*fn(.5,.1,Pn)+.05,Q.target.position.copy(ir),Q.position.copy(ir).addScaledVector(it?P.sd.value:P.md.value,320),E.intensity=Ut(.55,1.55,Pn),E.color.set("#7f97d8").lerp(ai.set("#dcecff"),Pn),E.groundColor.set("#1d2238").lerp(ai.set("#8f8a68"),Pn);{let tt=Hr();E.intensity+=tt*(.35+.75*v),E.color.lerp(ai.set("#ffe2b4"),tt*v*.6),E.groundColor.lerp(ai.set("#a89a80"),tt*.5)}wt.color.setRGB(Ut(1,.13,Pn),Ut(1,.2,Pn),Ut(1,.36,Pn)),Pt.color.setRGB(Ut(1,.03,Pn),Ut(1,.035,Pn),Ut(1,.045,Pn)),Mt.envMapIntensity=Ut(.04,.42,Pn)*(1-yr*.35),Ot.envMapIntensity=Ut(.05,.95,Pn)*(1-yr*.3),ut.color.setScalar(Ut(1,.8,Pn)),ft.opacity=.13*v;for(let tt of Wt)tt.emissiveIntensity=.55*v;Rt.color.set("#59627a").lerp(ai.set("#3a4048"),Pn),Z.opacity=.5*v,B.material.opacity=fn(.55,1,v),B.visible=v>.5,Y.intensity=v*300,er.material.opacity=(.15+.75*v)*(wi?.5:1)}let pi=0;function j1(y){let x=Jo(ke-b.position.z);pi=Vr?x:pi+(x-pi)*Math.min(1,y*5),L.material.color.copy(P.hor.value).lerp(ai.set("#1d2740").lerp(Kf.set("#ffffff"),Pn),.7),!(pi<.01)&&(Q.intensity*=1-pi,E.intensity=Ut(E.intensity,.85,pi),E.color.lerp(ai.set("#ffe6bf"),pi),E.groundColor.lerp(ai.set("#6a5c48"),pi),I.fog.color.lerp(ai.set("#1c1915"),pi),Pt.color.lerp(ai.setRGB(1,1,1),pi),Mt.envMapIntensity*=1-pi*.8,Ot.envMapIntensity*=1-pi*.85,ft.opacity=Math.max(ft.opacity,.13*pi),Y.intensity=Math.max(Y.intensity,240*pi),er.material.opacity=Math.max(er.material.opacity,.7*pi))}function Kd(){qd=bl?0:s(".r3-b").offsetHeight;let y=t,x=(R,K)=>{let j=s(R);j.textContent!==K&&(j.textContent=K)},w=R=>String(R).padStart(2,"0"),A,v;if(y.done)A="Arrived",v=y.st[y.st.length-1][0];else if(y.halt>=0){let R=Math.max(0,Math.round(y.left*3600));A="Stopped, leaves in "+(R>=3600?Math.floor(R/3600)+" h "+Math.floor(R%3600/60)+" min":Math.floor(R/60)+":"+w(R%60)),v=y.st[y.halt][0]}else{let R=Math.max(0,y.nx[2]-y.km);A=`Next stop in ${R<10?R.toFixed(1):Math.round(R)} km`,v=y.nx[0]}{let R=Ai(ke+Ge/2-20),K=ke+Ge/2-20,j=$.find(st=>st[4]&&K>st[0]&&K<st[1]),J=st=>st>=1?st.toFixed(1)+" km":Math.round(st*100)*10+" m";x("[data-rt]",R?(R[2]||"Tunnel")+", "+J(R[3]):j?j[4]:$t),x("[data-ld]",y.land||"")}x("[data-v]",String(Math.round(y.kmh))),x("[data-nl]",A),x("[data-nx]",v),x("[data-q]",(y.pct*100).toFixed(1)+"%");let et=y.info||{},it=et.max||160,tt=Ke(y.kmh/it);x("[data-a]",(et.done||Math.round(y.km))+" km done"),x("[data-b]",(et.left||Math.round(Math.max(0,y.tot-y.km)))+" km left"),tu(),x("[data-mx]","up to "+it),s("[data-g]").setAttribute("stroke-dasharray",(tt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*tt-90).toFixed(1)}deg)`,x("[data-st]",et.status||""),x("[data-tr]",et.trip||""),x("[data-al]",et.all||""),s("[data-f]").style.width=(y.km/y.tot*100).toFixed(3)+"%"}let ec=n.details!=null?n.details:i.clientWidth>900,bl=!1,Qd=0,tp=y=>{bl=y,i.classList.toggle("z",y);let x=s(".r3-h");clearTimeout(Qd),x.classList.toggle("y",y),y&&(r.focus({preventScroll:!0}),Qd=setTimeout(()=>x.classList.remove("y"),2200))},ep=()=>{s("[data-dt]").hidden=!ec,s("[data-i]").setAttribute("aria-pressed",ec)},Cv=()=>Bi==="auto"?(t.T?t.T.dl:1)<.5:Bi==="night",br="auto",Pi=0,Os=0,us=0,Xr=0,Sl=0,Iv=!1,K1=()=>br==="auto"?t.wx||"clear":br;function np(){let y=s("[data-wx]"),x={auto:"Auto",clear:"Clear",rain:"Rain",heavy:"Heavy rain",fog:"Fog"}[br],w={auto:"clear",clear:"rain",rain:"heavy rain",heavy:"fog",fog:"the ride's own weather"}[br];y.innerHTML=wv[br]+`<span>${x}</span>`,y.title=br==="auto"?"Weather of this ride today":"Weather: "+x.toLowerCase(),y.setAttribute("aria-label",`Weather: ${x.toLowerCase()}. Switch to ${w}`)}let Q1=e.saver?450:e.phone?800:1500,qr={cp:{value:new Vt},of:{value:new Vt},vl:{value:new Vt},op:{value:0},sd:{value:0},c:{value:new sn}},ip=new gs({uniforms:qr,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),sp=(()=>{let y=new Zn,x=[],w=[];for(let v=0;v<Q1;v++){let et=Oe(v,1),it=Oe(v,2),tt=Oe(v,3);x.push(et,it,tt,et,it,tt),w.push(0,1)}y.setAttribute("position",new dn(x,3)),y.setAttribute("e",new dn(w,1));let A=new ya(y,ip);return A.frustumCulled=!1,A.visible=!1,I.add(A),ti.push(y,ip),A})(),tm=y=>{let x=ui(y),w=A=>A===ns.bhorghat||A===ns.jambha?1:0;return Ut(w(x[0]),w(x[1]),x[2])},wl=e.saver?36:70,Qf=new Is({color:"#5d6f7c",roughness:.08,metalness:.35,transparent:!0,opacity:.8,depthWrite:!1}),rp=new Rc(.5,14).rotateX(-Math.PI/2),Yr=new qs(rp,Qf,wl);Yr.frustumCulled=!1,Yr.visible=!1,Yr.renderOrder=1,I.add(Yr),ti.push(rp,Qf);let Al=new Rn,op=new Cs,ap=new Vt,Pv=new Vt,em=new Vt(0,1,0);function nm(){let y=Xr>.15&&on!==3||Xr>.15&&!e.saver;if(Yr.visible=y,!y)return;Qf.opacity=.82*Math.min(1,Xr*1.4);let x=c?16:20,w=Math.floor((ke-150)/x),A=0;for(let v=0;v<wl*2&&A<wl;v++){let et=w+v,it=et*x+Oe(et,71)*x*.6;if(Oe(et,72)>Xr*.9+.1||Ai(it,6)||oi(it)>.02)continue;let R,K=2.5+Oe(et,73)*7,j=1.6+Oe(et,74)*4;if(c){let st=An(it);Oe(et,75)<.35&&st.A.n>1?(R=0,K=2+Oe(et,76)*3,j=1.4+Oe(et,77)*1.2):R=(Oe(et,78)<.5?-1:1)*(Math.abs(st.OL)+4+Oe(et,79)*30)}else if(R=(Oe(et,78)<.5?-1:1)*(8+Oe(et,79)*48),K*=1.7,j*=1.7,[...H,...me].some(st=>Math.abs(st.s-it)<(st.ph||_)+50)&&Math.abs(R)<30||re&&Math.abs(R)<12)continue;let J=Fs(it,R+(c?Ht*0:0),0);J.y=(c&&R===0?J.y:mn(it,R))+.05,op.setFromAxisAngle(em,Oe(et,80)*3),ap.set(K,1,j),Al.compose(J,op,ap),Yr.setMatrixAt(A++,Al)}for(Al.makeScale(0,0,0);A<wl;A++)Yr.setMatrixAt(A,Al);Yr.instanceMatrix.needsUpdate=!0}let Tl=(()=>{let y=document.createElement("canvas");y.width=y.height=256;let x=y.getContext("2d");for(let A=0;A<70;A++){let v=Oe(A,91)*256,et=Oe(A,92)*256,it=1.6+Oe(A,93)*4.2,tt=x.createRadialGradient(v-it*.3,et-it*.3,0,v,et,it);tt.addColorStop(0,"rgba(255,255,255,.95)"),tt.addColorStop(.6,"rgba(200,215,230,.45)"),tt.addColorStop(1,"rgba(120,140,160,0)"),x.fillStyle=tt,x.beginPath(),x.ellipse(v,et,it,it*1.25,0,0,7),x.fill(),Oe(A,94)<.35&&(x.strokeStyle="rgba(220,230,240,.35)",x.lineWidth=it*.6,x.beginPath(),x.moveTo(v,et),x.lineTo(v-6*Oe(A,95),et-20-40*Oe(A,96)),x.stroke())}let w=new Po(y);return w.wrapS=w.wrapT=Co,w.repeat.set(2.2,1.6),w})(),El=new li({map:Tl,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),Zr=new wn(new ss(1,1),El);Zr.renderOrder=999,Zr.frustumCulled=!1,Zr.position.z=-.4,b.add(Zr),b.parent||I.add(b),ti.push(Zr.geometry,El,Tl);function im(y){let x=Ms[on]||{},w=on===5?1-fn(.7,1.3,Math.abs(x.yaw||0)):on===1?.6:0,A=Pi*w*(1-Jo(ke-b.position.z));if(El.opacity=Math.min(.6,A*(.55+.3*us)),Zr.visible=El.opacity>.02,!Zr.visible)return;let v=2*.4*Math.tan(b.fov*Math.PI/360);Zr.scale.set(v*b.aspect,v,1),Tl.offset.y+=y*(.05+.06*us),Tl.offset.x+=y*Ke(Ti,0,30)*.0035*(on===5?Ss||1:0)}let nc=(()=>{let y=null,x=null,w=0,A=!1;try{A=localStorage.getItem("mq3dSnd")==="1"}catch{}let v={get on(){return A},set(it){A=it;try{localStorage.setItem("mq3dSnd",it?"1":"0")}catch{}if(A&&!y)try{y=new(window.AudioContext||window.webkitAudioContext),x=y.createBuffer(1,y.sampleRate*.06|0,y.sampleRate);let tt=x.getChannelData(0);for(let R=0;R<tt.length;R++)tt[R]=(Math.random()*2-1)*Math.pow(1-R/tt.length,3)}catch{y=null}y&&(A?y.resume():y.suspend()),et()},click(it,tt){let R=y.createBufferSource();R.buffer=x;let K=y.createBiquadFilter();K.type="bandpass",K.frequency.value=900+Math.random()*500,K.Q.value=1.4;let j=y.createOscillator();j.frequency.setValueAtTime(110,it),j.frequency.exponentialRampToValueAtTime(55,it+.07);let J=y.createGain();J.gain.setValueAtTime(tt*.6,it),J.gain.exponentialRampToValueAtTime(.001,it+.09);let st=y.createGain();st.gain.value=tt,R.connect(K).connect(st).connect(y.destination),j.connect(J).connect(y.destination),R.start(it),j.start(it),j.stop(it+.1)},step(it){if(!A||!y||c)return;let tt=Math.abs(Ti)*1e3/Ct;if(tt<1||t.halt>=0||t.done)return;w+=tt*it;let R=13;if(w<R)return;w%=R;let K=on===5||on===1||on===8?1:on===7?1.2:Ke(1-(sm()-10)/300,.15,.8),j=.32*K*(Ai(ke,0)?1.6:1)*(1-.3*Pi),J=y.currentTime+.01,st=2.6/tt,dt=(d?Ne:oe?an:Qi)/tt;for(let Nt=0;Nt<2;Nt++)v.click(J+Nt*dt*.5,j),v.click(J+Nt*dt*.5+st,j*.85)},close(){if(y)try{y.close()}catch{}}};function et(){let it=i.querySelector("[data-snd]");it&&(it.setAttribute("aria-pressed",A),it.title=A?"Track sound on":"Track sound off",it.setAttribute("aria-label",A?"Track sound on. Turn off":"Track sound off. Turn on"),it.innerHTML=(A?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>')+`<span>${A?"Sound":"Muted"}</span>`)}return v.ui=et,v})(),sm=()=>b.position.distanceTo(Tn(ke,0,1.5));function rm(y){let x=Vr||e.reduced?1:Math.min(1,y*.9),w=K1(),A=new Date().getHours(),v=tm(ke),et=t.sea||"",it=br==="auto"?v*(et==="monsoon"||w==="rain"||w==="heavy"?.85:et==="winter"&&A<10?.75:.3):0;Pi+=((w==="rain"||w==="heavy"?1:0)-Pi)*x,us+=((w==="heavy"?1:0)-us)*x,Os+=(Math.max(w==="fog"?1:0,it)-Os)*x;{let J=Math.max(Pi,et==="monsoon"?.6:et==="post"?.25:0);Xr+=(J-Xr)*Math.min(1,Vr||!Xr?1:y*(J>Xr?.7:.05))}us>.5&&!e.reduced&&Math.random()<y*.07&&(Sl=1),Sl=Math.max(0,Sl-y*3.5);let tt=Math.max(Pi*.8,Os*.9);I.fog.near=Ut(220,Os>Pi?14:70-40*us,Math.max(Pi,Os)),I.fog.far=Ut(e.saver?680:1080,Os>Pi?230:560-220*us,Math.max(Pi,Os));let R={summer:[1.04,.97,.86],winter:[1.02,.99,.93],monsoon:[.84,1.05,.84],post:[.94,1.03,.9]}[et]||[1,1,1],K=1-.2*Pi-.12*us;if(yt.color.setRGB(R[0]*K,R[1]*K,R[2]*K),tt<.01)return;ai.set("#1a2233").lerp(Kf.set(Os>Pi?"#cfd6da":"#9aa7b0"),Pn).multiplyScalar(1-.3*us),P.hor.value.lerp(ai,tt),P.top.value.lerp(ai.multiplyScalar(Os>Pi?.97:.8),tt),P.sunC.value.multiplyScalar(1-tt),I.fog.color.copy(P.hor.value),G.material.color.lerp(P.hor.value,Os>Pi?.96*tt:.75*tt),Q.intensity*=1-.85*tt,E.intensity*=1-.08*tt-.2*us,E.intensity+=Sl*1.6,E.color.lerp(ai.set("#c4ccd4").multiplyScalar(Ut(.6,1,Pn)),tt*.6),B.material.opacity*=1-tt,Ot.envMapIntensity*=1-.5*tt;let j=.35*tt*Pn;Pt.color.lerp(ai.setRGB(1,1,1),j),er.material.opacity=Math.max(er.material.opacity,.55*tt)}function om(){let y=Pi*(1-pi)*(1-Jo(ke-b.position.z));if(sp.visible=y>.02,!sp.visible)return;let x=qr.vl.value.set(1.2+2*us,-11-7*us,Ke(Ti,0,16)),w=Math.min(.1,cp);qr.of.value.addScaledVector(x,w);let A=qr.of.value;A.set(A.x%34,A.y%20,A.z%34),qr.cp.value.copy(b.position),qr.op.value=.62*y*(1+.45*us),qr.sd.value=on===5?Ss:0,qr.c.value.set("#7f8ca0").lerp(ai.set("#e6eef4"),Pn)}let cp=0;function tu(){let y=s("[data-dn]"),x=new Date,w=String(x.getHours()).padStart(2,"0")+":"+String(x.getMinutes()).padStart(2,"0"),A=Bi+w;y.dataset.k!==A&&(y.dataset.k=A,y.innerHTML=(Bi==="auto"?Av:Bi==="day"?Tv:Ev)+`<span>${Bi==="auto"?"Live "+w:Bi==="day"?"Day":"Night"}</span>`,y.title=Bi==="auto"?"Light follows the real time of day":Bi==="day"?"Always day":"Always night",y.setAttribute("aria-label",Bi==="auto"?`Light: live time, ${w}. Switch to day`:Bi==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}let lp=null,hp=()=>lp||(lp=tn.reduce((y,x)=>x.off<y.off?x:y,tn[0]));function fp(y){if(So=3,N=y===8?O+60:C+(Ge>300?120:0),F=y===8?C+(Ge>300?120:0):O,y===5&&(on===5||!Ss)&&(Ss=Ss?-Ss:Dn(ui(ke),"sea")>.4&&!(h&&!c)?1:-1),y===6&&(Wr=null),y===on){Object.assign(Ms[y],vr[y]);return}ja={p:b.position.clone(),t:ir.clone(),f:b.fov},fs=e.reduced?1:0,on=y,y>4&&fs<1&&y!==6&&(fs=1),y===4&&Hr()>.5&&(Ms[4].yaw=2.86,Ms[4].pit=.06),i.querySelectorAll("[data-c]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.c===y)),am()}function am(){let y=i.querySelector(".r3-fl"),x=i.querySelector(".r3-foc");if(!(!y||!x)){if(!x.options.length){let w=[["-1",c?"Whole bus":"Whole train"]];c||tn.forEach((A,v)=>w.push([v,v===0?oe?"Engine":"Front coach":v===tn.length-1?"Last coach":"Coach "+(v+1)])),x.innerHTML=w.map(([A,v])=>`<option value="${A}">${v}</option>`).join(""),x.onchange=()=>{Mr=+x.value,nr=Mr>=0&&tn[Mr]?tn[Mr]:Zd,So=0,on===4&&Mr>=0&&(Ms[4].d=Math.min(Ms[4].d,22))}}y.hidden=c||!(on===4||on===5)}}function cm(){let y=i.clientWidth,x=i.clientHeight,w=e.dpr();!y||!x||y===Ka&&x===Qa&&w===Hd||(Ka=y,Qa=x,Hd=w,o.setPixelRatio(w),o.setSize(y,x,!1),b.aspect=y/x)}function up(y){if(_l)return;Zf=requestAnimationFrame(up);let x=e.fps();if(!x||y-xl<1e3/x-3)return;let w=xl?Math.min(.5,(y-xl)/1e3):0,A=Math.min(.1,w);xl=y,Ji+=A;let v=n.get();if(!v){n.close();return}t=v,t.key!==kt&&(fi(),Vr=!0);let et=t.km*Ct;if(Ti+=(t.kmh/3.6*(Ct/1e3)-Ti)*Math.min(1,A*4),Vr||Math.abs(et-ke)>400){if(Vr)for(let dt of[...vs.values()])De(dt);ke=et,Ye(ke,99),s(".r3-l").classList.add("x"),Vr=!1}else t.halt>=0||t.done?ke+=(et-ke)*Math.min(1,A*3):(ke+=Ti*A,ke+=(et-ke)*Math.min(1,A*1.5));Ye(ke,1),cm();for(let dt of vs.values())dt.g.position.set(dt.cx-ko(ke),0,ke-dt.s0);Zo+=((t.halt>=0?t.doors:t.done&&yi.in&&yi.ti>2&&yi.ti<60?1:0)-Zo)*Math.min(1,A*6);for(let dt of tn){let Nt=ho(ke,dt.off),le=dt.h||8,ee=Tn(Nt+le,0,0),Re=Tn(Nt-le,0,0);if(dt.g.position.set((ee.x+Re.x)/2,Ti>1?Math.sin(Ji*6+dt.off)*.012:0,(ee.z+Re.z)/2),dt.g.rotation.y=Math.atan2(Re.x-ee.x,Re.z-ee.z),dt.sl)dt.sl[0].position.z=-Zo*d.DH*.94,dt.sl[1].position.z=Zo*d.DH*.94;else if(dt.d)dt.d.position.z=Zo*1.24;else if(dt.leaf)for(let pe of dt.leaf)pe.rotation.y=Zo*1.45*(pe.userData.k||1)}U1(ke-Xd),Xd=ke;for(let dt of vs.values())for(let Nt of dt.T)Nt.rotation.z=Nt.userData.a+Ji*.2094;if(O1(w),F1(),n.metro&&W1(w),!c&&Xo&&zd(),c&&(zd(),V1(w),k1(w),H1(),N1()),on===4&&(So+=w,!e.reduced&&!Jr.size&&So>(Hr()>.5?15:3))){let dt=Ms[4],Nt=Hr(),le=Math.min(1,w*1.2)*Nt;dt.yaw+=w*.16*fn(3,5,So)*(1-Nt)+(Math.round((dt.yaw-2.86)/6.2832)*6.2832+2.86-dt.yaw)*le,dt.pit+=(.06-dt.pit)*le}{let dt=Ai(ke+Ge/2,0),Nt=on===3&&dt&&ke-Ge/2>dt[0]+10&&ke+Ge/2<dt[1]-70?1:0;Nt!==Jf&&(Jf=Nt,fs=1)}let it=Y1(on);if(fs<1&&ja){fs=Math.min(1,fs+w/1.3);let dt=fs*fs*(3-2*fs);b.position.lerpVectors(ja.p,it.p,dt),ir.lerpVectors(ja.t,it.t,dt),b.fov=Ut(ja.f,it.f,dt)}else b.position.copy(it.p),ir.copy(it.t),b.fov=it.f;yl+=((on===2?Hr()*fn(.25,.9,Ms[2].d)*qd:0)-yl)*(Vr||e.reduced?1:Math.min(1,w*3)),b.lookAt(ir),yl>1?b.setViewOffset(Ka,Qa,0,yl,Ka,Qa):(b.clearViewOffset(),b.updateProjectionMatrix()),X.position.set(b.position.x,0,b.position.z),B.position.copy(X.position),G.position.copy(X.position);let tt=ui(ke),R=(tt[0].sn?1-tt[2]:0)+(tt[1].sn?tt[2]:0);L.visible=R>.4,L.position.copy(b.position).setY(0);let K=30+Dn(tt,"far")*1.5;if(G.scale.y=G.scale.y<5?K:G.scale.y+(K-G.scale.y)*Math.min(1,A*.4),L.scale.y=G.scale.y,$1(w),cp=w,rm(w),nm(),im(A),nc.step(A),j1(w),Q.castShadow&&Wd!==on){Wd=on;let dt=Q.shadow.camera,Nt=on===3?210:75;dt.up.set(0,0,1),dt.left=-Nt,dt.right=Nt,dt.bottom=-Math.max(Nt,210),dt.top=Math.max(Nt,210),dt.updateProjectionMatrix()}let j=ho(ke,Ge/2),J=Tn(j+.1,0,Fi),st=Tn(j+60,0,-1);Y.position.copy(J),Y.target.position.copy(st),er.position.copy(J),er.lookAt(b.position),er.visible=on!==1&&b.position.clone().sub(J).dot(st.sub(J))>0,tn[0].g.visible=on!==1||fs<.85;{let dt=hp();dt!==tn[0]?dt.g.visible=on!==8||fs<.85:on===8&&(dt.g.visible=fs<.85)}if(on===8){let dt=ho(ke,-Ge/2);Y.position.copy(Tn(dt-.2,0,3)),Y.target.position.copy(Tn(dt-60,0,-.5)),Y.intensity*=.45}if((nr!==tn[0]&&nr!==hp()||on===5)&&(nr.g.visible=on!==5),ws.visible=on===5,on===5){ws.position.copy(nr.g.position),ws.rotation.y=nr.g.rotation.y,ws.position.x+=Math.sin(ws.rotation.y)*tc,ws.position.z+=Math.cos(ws.rotation.y)*tc,ws.children[0].visible=Ss>0,ws.children[1].visible=Ss<0;let dt=Ut(.42,.86,Pn)*(1-.3*pi);$f.color.setRGB(dt,dt*Ut(.92,.98,Pn),dt*Ut(.78,.94,Pn)),Ml.opacity=.025+.04*Pn*(1-pi);let Nt=Pi*(1-pi);for(let le of $d)le.visible=Nt>.02,le.position.y=-((Jd=(Jd+.0016*(1+Ti*.04))%1)*jd);jf.opacity=.5*Nt}(on===5||on===1||on===8)&&(er.visible=!1),om(),S(),o.render(I,b),y-Vd>120&&(Vd=y,Kd(),n.cam&&n.cam({mode:on,deep:pi,rain:Pi*(1-pi),fog:Os,away:on===6&&Wr!=null?Math.max(0,Math.abs(ke-Wr)-Ge/2):0}))}let Jr=new Map,ic=0,$o=null,lm=()=>on===0||on===3||on===4,dp=(y,x)=>{let w=Ms[on];So=0,lm()?(w.yaw+=y,w.pit=Ke(w.pit+x,on===3?.2:on===4?-.04:.03,1.5)):on===5?(w.yaw=Ke(w.yaw-y*.5,-2.7,2.7),w.pit=Ke(w.pit-x*.4,-.3,.3)):(w.yaw=Ke(w.yaw-y*.5,-.9,.9),w.pit=Ke(w.pit-x*.4,-.16,.14))},eu=y=>{let x=Ms[on];So=0,on===0?x.d=Ke(x.d*y,9,90):on===4?x.d=Ke(x.d*y,Mr>=0?3:6.5,1500):on===6?x.d=Ke(x.d*y,.5,2):on===2?x.d=Ke(x.d*y,.24,1.8):on===3&&(x.d=Ke(x.d*y,c?35:70,Math.max(330,Ge*1.1)))};r.addEventListener("pointerdown",y=>{try{r.setPointerCapture(y.pointerId)}catch{}Jr.set(y.pointerId,[y.clientX,y.clientY]),ic=0,$o=Jr.size===1&&y.button===0?[y.clientX,y.clientY,y.timeStamp]:null}),r.addEventListener("pointermove",y=>{let x=Jr.get(y.pointerId);if(!x)return;let w=y.clientX-x[0],A=y.clientY-x[1];if(Jr.set(y.pointerId,[y.clientX,y.clientY]),Jr.size===2){let[v,et]=[...Jr.values()],it=Math.hypot(v[0]-et[0],v[1]-et[1]);ic&&eu(ic/it),ic=it}else dp(w*.006,A*.005)});let pp=y=>{Jr.delete(y.pointerId),ic=0};r.addEventListener("pointerup",y=>{pp(y),$o&&y.timeStamp-$o[2]<350&&Math.hypot(y.clientX-$o[0],y.clientY-$o[1])<8&&tp(!bl),$o=null}),r.addEventListener("pointercancel",pp),r.addEventListener("wheel",y=>{y.preventDefault(),eu(Math.exp(y.deltaY*.001))},{passive:!1}),i.addEventListener("click",y=>{let x=y.target.closest("button");x&&(x.dataset.c!=null?fp(+x.dataset.c):x.hasAttribute("data-tt")?n.timetable():x.hasAttribute("data-i")?(ec=!ec,ep(),n.onDetails&&n.onDetails(ec)):x.hasAttribute("data-x")?n.close():x.hasAttribute("data-wx")?(br={auto:"clear",clear:"rain",rain:"heavy",heavy:"fog",fog:"auto"}[br],np()):x.hasAttribute("data-snd")?nc.set(!nc.on):x.hasAttribute("data-dn")&&(Bi={auto:"day",day:"night",night:"auto"}[Bi],tu()))});function mp(y){if(document.querySelector("dialog[open]"))return;let x=document.activeElement,w={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[y.key];if(bl&&(y.key==="Escape"||y.key==="Tab"))y.preventDefault(),tp(!1);else if(y.key==="Escape")y.preventDefault(),n.close();else if(/^[1-9]$/.test(y.key))fp(A1[+y.key-1][0]);else if(w&&x===r)y.preventDefault(),dp(...w);else if(x===r&&/^[+=-]$/.test(y.key))eu(y.key==="-"?1.1:.9);else if(y.key==="Tab"){let A=[...i.querySelectorAll("button,canvas")],v=A.indexOf(x);y.preventDefault(),A[(v+(y.shiftKey?A.length-1:1)+A.length)%A.length].focus()}y.stopImmediatePropagation()}addEventListener("keydown",mp,!0),r.addEventListener("webglcontextlost",y=>{y.preventDefault(),_l||n.close("lost")}),ep(),tu(),fi(),np(),nc.ui(),Kd(),s("[data-x]").focus({preventScroll:!0});let hm=setTimeout(()=>{Zf=requestAnimationFrame(up)},60);return{el:i,close(){if(!_l){_l=!0,clearTimeout(hm),cancelAnimationFrame(Zf),nc.close(),removeEventListener("keydown",mp,!0);for(let y of[...vs.values()])De(y);for(let y of ti)y.dispose();for(let y of[X,B,G,L])y.geometry.dispose(),y.material.dispose();for(let y of[at,yt,wt,ct,Rt,Mt,Pt,Z,ft,Dt,zt,V,q])y.dispose();Q.shadow.dispose(),k&&k.shadow.dispose(),o.dispose(),o.forceContextLoss(),i.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:vs.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{o5 as open};
