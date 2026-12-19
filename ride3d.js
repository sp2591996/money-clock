/*! Money Quest 3D ride view. Source: 3d/ride3d.src.js 64722d971092. Includes three.js 0.187.0, MIT licence, Copyright 2010-2026 three.js authors, https://threejs.org */
var dd=0,du=1,pd=2;var jr=1,md=2,Ho=3,Ir=0,bi=1,Ui=2,Qr=0,Wo=1,Pr=2,pu=3,mu=4,gd=5;var to=100,xd=101,_d=102,yd=103,vd=104,Md=200,bd=201,Sd=202,wd=203,gu=204,xu=205,Ad=206,Td=207,Ed=208,Rd=209,Cd=210,Id=211,Pd=212,Ld=213,Dd=214,Xc=0,qc=1,Yc=2,Co=3,Zc=4,Jc=5,$c=6,Kc=7,bl=0,Nd=1,Ud=2,Ns=0,_u=1,yu=2,vu=3,Mu=4,bu=5,Su=6,wu=7;var Au=300,eo=301,Xo=302,qo=303,Sl=304,Io=1e3,Rs=1001,jc=1002,di=1003,Fd=1004;var Ya=1005;var Pi=1006,wl=1007;var ar=1008;var Fi=1009,Tu=1010,Eu=1011,Yo=1012,Al=1013,ys=1014,is=1015,vs=1016,Tl=1017,El=1018,no=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,Ms=1023,ir=1026,cr=1027,Rl=1028,Cl=1029,Lr=1030,Il=1031;var Pl=1033,Za=33776,Ja=33777,$a=33778,Ka=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,kl=37488,zl=37489,ja=37490,Gl=37491,Vl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,jl=37818,Ql=37819,th=37820,eh=37821,nh=36492,ih=36494,sh=36495,rh=36283,oh=36284,Qa=36285,ah=36286;var Sa=2300,Qc=2301,Hc=2302,su=2303,ru=2400,ou=2401,au=2402;var Od=3200;var tc=0,Bd=1,lr="",Mi="srgb",wa="srgb-linear",Aa="linear",En="srgb";var Wc=7680;var kd=519,zd=512,Gd=513,Vd=514,Lu=515,Hd=516,Wd=517,Du=518,Nu=519,Xd=35044;var Uu="300 es",es=2e3,Po=2001;function h0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Ta("canvas");return i.style.display="block",i}var Ff={},Lo=null;function Fu(...i){let t="THREE."+i.shift();Lo?Lo("log",t,...i):console.log(t,...i)}function Yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Yd(i);let t="THREE."+i.shift();if(Lo)Lo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $e(...i){i=Yd(i);let t="THREE."+i.shift();if(Lo)Lo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ba(...i){let t=i.join(" ");t in Ff||(Ff[t]=!0,Ye(...i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jd={[Xc]:Xc,[Yc]:$c,[Zc]:Zc,[Co]:Jc,[qc]:qc,[$c]:Yc,[Kc]:Kc,[Jc]:Co},Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uh=Math.PI/180,Ea=180/Math.PI;function ec(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]+"-"+Si[t&255]+Si[t>>8&255]+"-"+Si[t>>16&15|64]+Si[t>>24&255]+"-"+Si[e&63|128]+Si[e>>8&255]+"-"+Si[e>>16&255]+Si[e>>24&255]+Si[n&255]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function f0(i,t){return(i%t+t)%t}function Fh(i,t,e){return(1-e)*i+e*t}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(i,t){if(t.constructor===Float32Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function p0(i,t){if(t.constructor===Float32Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vu=class Vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var gn=Vu,Is=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+d*x;p<0&&(f=-f,u=-u,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),D=Math.sin(v);m=Math.sin(m*v)/D,a=Math.sin(a*v)/D,l=l*m+f*a,c=c*m+u*a,h=h*m+g*a,d=d*m+x*a}else{l=l*m+f*a,c=c*m+u*a,h=h*m+g*a,d=d*m+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this.z=_n(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this.z=_n(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var Bt=Hu,Oh=new Bt,Of=new Is,Wu=class Wu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],D=s[4],E=s[7],k=s[2],L=s[5],M=s[8];return r[0]=o*x+a*v+l*k,r[3]=o*p+a*D+l*L,r[6]=o*m+a*E+l*M,r[1]=c*x+h*v+d*k,r[4]=c*p+h*D+d*L,r[7]=c*m+h*E+d*M,r[2]=f*x+u*v+g*k,r[5]=f*p+u*D+g*L,r[8]=f*m+u*E+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var Qe=Wu,Bh=new Qe,Bf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===En&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===En&&(s.r=Ro(s.r),s.g=Ro(s.g),s.b=Ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lr?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wa]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:Bf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:n,transfer:En,toXYZ:Bf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),i}var mn=m0();function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var po,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{po===void 0&&(po=Ta("canvas")),po.width=t.width,po.height=t.height;let s=po.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=po}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=nr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(nr(e[n]/255)*255):e[n]=nr(e[n]);return{data:e,width:t.width,height:t.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,Do=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ec(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kh(s[o].image)):r.push(kh(s[o]))}else r=kh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var x0=0,zh=new Bt,Li=class i extends Cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=Pi,o=ar,a=Ms,l=Fi,c=i.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ec(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gn(0,0),this.repeat=new gn(1,1),this.center=new gn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=Au;Li.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(c+1)/2,E=(u+1)/2,k=(m+1)/2,L=(h+f)/4,M=(d+x)/4,C=(g+p)/4;return D>E&&D>k?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=L/n,r=M/n):E>k?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=L/s,r=C/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=M/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_n(this.x,t.x,e.x),this.y=_n(this.y,t.y,e.y),this.z=_n(this.z,t.z,e.z),this.w=_n(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_n(this.x,t,e),this.y=_n(this.y,t,e),this.z=_n(this.z,t,e),this.w=_n(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var On=Xu,el=class extends Cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new On(0,0,t,e),this.scissorTest=!1,this.viewport=new On(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Li({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Do(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ra=class extends Li{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Li{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/mo.setFromMatrixColumn(t,0).length(),r=1/mo.setFromMatrixColumn(t,1).length(),o=1/mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,y0)}lookAt(t,e,n){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),vr.crossVectors(n,Xi),vr.lengthSq()===0&&(Math.abs(n.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),vr.crossVectors(n,Xi)),vr.normalize(),_c.crossVectors(Xi,vr),s[0]=vr.x,s[4]=_c.x,s[8]=Xi.x,s[1]=vr.y,s[5]=_c.y,s[9]=Xi.y,s[2]=vr.z,s[6]=_c.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],D=n[7],E=n[11],k=n[15],L=s[0],M=s[4],C=s[8],tt=s[12],J=s[1],q=s[5],z=s[9],W=s[13],_=s[2],I=s[6],Y=s[10],R=s[14],O=s[3],w=s[7],P=s[11],B=s[15];return r[0]=o*L+a*J+l*_+c*O,r[4]=o*M+a*q+l*I+c*w,r[8]=o*C+a*z+l*Y+c*P,r[12]=o*tt+a*W+l*R+c*B,r[1]=h*L+d*J+f*_+u*O,r[5]=h*M+d*q+f*I+u*w,r[9]=h*C+d*z+f*Y+u*P,r[13]=h*tt+d*W+f*R+u*B,r[2]=g*L+x*J+p*_+m*O,r[6]=g*M+x*q+p*I+m*w,r[10]=g*C+x*z+p*Y+m*P,r[14]=g*tt+x*W+p*R+m*B,r[3]=v*L+D*J+E*_+k*O,r[7]=v*M+D*q+E*I+k*w,r[11]=v*C+D*z+E*Y+k*P,r[15]=v*tt+D*W+E*R+k*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*u-c*f,D=a*u-c*d,E=a*f-l*d,k=o*u-c*h,L=o*f-l*h,M=o*d-a*h;return e*(x*v-p*D+m*E)-n*(g*v-p*k+m*L)+s*(g*D-x*k+m*M)-r*(g*E-x*L+p*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*a-n*o,D=e*l-s*o,E=e*c-r*o,k=n*l-s*a,L=n*c-r*a,M=s*c-r*l,C=h*x-d*g,tt=h*p-f*g,J=h*m-u*g,q=d*p-f*x,z=d*m-u*x,W=f*m-u*p,_=v*W-D*z+E*q+k*J-L*tt+M*C;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/_;return t[0]=(a*W-l*z+c*q)*I,t[1]=(s*z-n*W-r*q)*I,t[2]=(x*M-p*L+m*k)*I,t[3]=(f*L-d*M-u*k)*I,t[4]=(l*J-o*W-c*tt)*I,t[5]=(e*W-s*J+r*tt)*I,t[6]=(p*E-g*M-m*D)*I,t[7]=(h*M-f*E+u*D)*I,t[8]=(o*z-a*J+c*C)*I,t[9]=(n*J-e*z-r*C)*I,t[10]=(g*L-x*E+m*v)*I,t[11]=(d*E-h*L-u*v)*I,t[12]=(a*tt-o*q-l*C)*I,t[13]=(e*q-n*tt+s*C)*I,t[14]=(x*D-g*k-p*v)*I,t[15]=(h*k-d*D+f*v)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,x=o*h,p=o*d,m=a*d,v=l*c,D=l*h,E=l*d,k=n.x,L=n.y,M=n.z;return s[0]=(1-(x+m))*k,s[1]=(u+E)*k,s[2]=(g-D)*k,s[3]=0,s[4]=(u-E)*L,s[5]=(1-(f+m))*L,s[6]=(p+v)*L,s[7]=0,s[8]=(g+D)*M,s[9]=(p-v)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=mo.set(s[0],s[1],s[2]).length(),a=mo.set(s[4],s[5],s[6]).length(),l=mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ds.copy(this);let c=1/o,h=1/a,d=1/l;return ds.elements[0]*=c,ds.elements[1]*=c,ds.elements[2]*=c,ds.elements[4]*=h,ds.elements[5]*=h,ds.elements[6]*=h,ds.elements[8]*=d,ds.elements[9]*=d,ds.elements[10]*=d,e.setFromRotationMatrix(ds),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=es,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===es)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Po)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=es,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===es)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Po)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ml.prototype.isMatrix4=!0;var yn=Ml,mo=new Bt,ds=new yn,_0=new Bt(0,0,0),y0=new Bt(1,1,1),vr=new Bt,_c=new Bt,Xi=new Bt,zf=new yn,Gf=new Is,Ps=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v0=0,Vf=new Bt,go=new Is,Ks=new yn,yc=new Bt,ma=new Bt,M0=new Bt,b0=new Is,Hf=new Bt(1,0,0),Wf=new Bt(0,1,0),Xf=new Bt(0,0,1),qf={type:"added"},S0={type:"removed"},xo={type:"childadded",child:null},Gh={type:"childremoved",child:null},si=class i extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ec(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Bt,e=new Ps,n=new Is,s=new Bt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yn},normalMatrix:{value:new Qe}}),this.matrix=new yn,this.matrixWorld=new yn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.multiply(go),this}rotateOnWorldAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.premultiply(go),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(Xf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(Xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ks.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yc.copy(t):yc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ks.lookAt(ma,yc,this.up):Ks.lookAt(yc,ma,this.up),this.quaternion.setFromRotationMatrix(Ks),s&&(Ks.extractRotation(s.matrixWorld),go.setFromRotationMatrix(Ks),this.quaternion.premultiply(go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),xo.child=t,this.dispatchEvent(xo),xo.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ks.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ks.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ks),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),xo.child=t,this.dispatchEvent(xo),xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new Bt(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Bt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Bt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Bt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Bt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Vh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,mn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=mn.workingColorSpace){return this.r=t,this.g=e,this.b=n,mn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=mn.workingColorSpace){if(t=f0(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vh(o,r,t+1/3),this.g=Vh(o,r,t),this.b=Vh(o,r,t-1/3)}return mn.colorSpaceToWorking(this,s),this}setStyle(t,e=Mi){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){let n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return mn.workingToColorSpace(wi.copy(this),t),Math.round(_n(wi.r*255,0,255))*65536+Math.round(_n(wi.g*255,0,255))*256+Math.round(_n(wi.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=mn.workingColorSpace){mn.workingToColorSpace(wi.copy(this),e);let n=wi.r,s=wi.g,r=wi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=mn.workingColorSpace){return mn.workingToColorSpace(wi.copy(this),e),t.r=wi.r,t.g=wi.g,t.b=wi.b,t}getStyle(t=Mi){mn.workingToColorSpace(wi.copy(this),t);let e=wi.r,n=wi.g,s=wi.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mr),this.setHSL(Mr.h+t,Mr.s+e,Mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mr),t.getHSL(vc);let n=Fh(Mr.h,vc.h,e),s=Fh(Mr.s,vc.s,e),r=Fh(Mr.l,vc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new Xe;Xe.NAMES=Kd;var Ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pa=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ps=new Bt,js=new Bt,Hh=new Bt,Qs=new Bt,_o=new Bt,yo=new Bt,Yf=new Bt,Wh=new Bt,Xh=new Bt,qh=new Bt,Yh=new On,Zh=new On,Jh=new On,Ar=class i{constructor(t=new Bt,e=new Bt,n=new Bt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ps.subVectors(t,e),s.cross(ps);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ps.subVectors(s,e),js.subVectors(n,e),Hh.subVectors(t,e);let o=ps.dot(ps),a=ps.dot(js),l=ps.dot(Hh),c=js.dot(js),h=js.dot(Hh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qs)===null?!1:Qs.x>=0&&Qs.y>=0&&Qs.x+Qs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qs.x),l.addScaledVector(o,Qs.y),l.addScaledVector(a,Qs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yh.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),Yh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,n),Jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yh,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(t,e,n,s){return ps.subVectors(n,e),js.subVectors(t,e),ps.cross(js).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ps.subVectors(this.c,this.b),js.subVectors(this.a,this.b),ps.cross(js).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_o.subVectors(s,n),yo.subVectors(r,n),Wh.subVectors(t,n);let l=_o.dot(Wh),c=yo.dot(Wh);if(l<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let h=_o.dot(Xh),d=yo.dot(Xh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(_o,o);qh.subVectors(t,r);let u=_o.dot(qh),g=yo.dot(qh);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(yo,a);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Yf.subVectors(r,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Yf,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(_o,o).addScaledVector(yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ls=class{constructor(t=new Bt(1/0,1/0,1/0),e=new Bt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ms.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ms.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ms.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ms):ms.fromBufferAttribute(r,o),ms.applyMatrix4(t.matrixWorld),this.expandByPoint(ms);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(t.matrixWorld),this.union(Mc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ms),ms.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),bc.subVectors(this.max,ga),vo.subVectors(t.a,ga),Mo.subVectors(t.b,ga),bo.subVectors(t.c,ga),br.subVectors(Mo,vo),Sr.subVectors(bo,Mo),Yr.subVectors(vo,bo);let e=[0,-br.z,br.y,0,-Sr.z,Sr.y,0,-Yr.z,Yr.y,br.z,0,-br.x,Sr.z,0,-Sr.x,Yr.z,0,-Yr.x,-br.y,br.x,0,-Sr.y,Sr.x,0,-Yr.y,Yr.x,0];return!$h(e,vo,Mo,bo,bc)||(e=[1,0,0,0,1,0,0,0,1],!$h(e,vo,Mo,bo,bc))?!1:(Sc.crossVectors(br,Sr),e=[Sc.x,Sc.y,Sc.z],$h(e,vo,Mo,bo,bc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ms).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ms).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},tr=[new Bt,new Bt,new Bt,new Bt,new Bt,new Bt,new Bt,new Bt],ms=new Bt,Mc=new Ls,vo=new Bt,Mo=new Bt,bo=new Bt,br=new Bt,Sr=new Bt,Yr=new Bt,ga=new Bt,bc=new Bt,Sc=new Bt,Zr=new Bt;function $h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zr.fromArray(i,r);let a=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),l=t.dot(Zr),c=e.dot(Zr),h=n.dot(Zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ni=new Bt,wc=new gn,A0=0,xs=class extends Cs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=is,this.version=0,this._normalizationScale=t!==void 0?Ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wc.fromBufferAttribute(this,e),wc.applyMatrix3(t),this.setXY(e,wc.x,wc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):p0(t,this.array)}};var La=class extends xs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Da=class extends xs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends xs{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=new Ls,xa=new Bt,Kh=new Bt,Ds=class{constructor(t=new Bt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(Kh)),this.expandByPoint(xa.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},E0=0,ts=new yn,jh=new si,So=new Bt,qi=new Ls,_a=new Ls,fi=new Bt,Bn=class i extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ec(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ts.makeRotationFromQuaternion(t),this.applyMatrix4(ts),this}rotateX(t){return ts.makeRotationX(t),this.applyMatrix4(ts),this}rotateY(t){return ts.makeRotationY(t),this.applyMatrix4(ts),this}rotateZ(t){return ts.makeRotationZ(t),this.applyMatrix4(ts),this}translate(t,e,n){return ts.makeTranslation(t,e,n),this.applyMatrix4(ts),this}scale(t,e,n){return ts.makeScale(t,e,n),this.applyMatrix4(ts),this}lookAt(t){return jh.lookAt(t),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Bt(-1/0,-1/0,-1/0),new Bt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,qi.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Bt,1/0);return}if(t){let n=this.boundingSphere.center;if(qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(fi.addVectors(qi.min,_a.min),qi.expandByPoint(fi),fi.addVectors(qi.max,_a.max),qi.expandByPoint(fi)):(qi.expandByPoint(_a.min),qi.expandByPoint(_a.max))}qi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fi.fromBufferAttribute(a,c),l&&(So.fromBufferAttribute(t,c),fi.add(So)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let tt=0;tt<n.count;tt++)a[tt]=new Bt,l[tt]=new Bt;let h=new Bt,d=new Bt,f=new Bt,u=new gn,g=new gn,x=new gn,p=new Bt,m=new Bt;function v(tt,J,q){c[tt]=c[J]=c[q]=1,h.fromBufferAttribute(n,tt),d.fromBufferAttribute(n,J),f.fromBufferAttribute(n,q),u.fromBufferAttribute(r,tt),g.fromBufferAttribute(r,J),x.fromBufferAttribute(r,q),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let z=1/(g.x*x.y-x.x*g.y);isFinite(z)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(z),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(z),a[tt].add(p),a[J].add(p),a[q].add(p),l[tt].add(m),l[J].add(m),l[q].add(m))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let tt=0,J=D.length;tt<J;++tt){let q=D[tt],z=q.start,W=q.count;for(let _=z,I=z+W;_<I;_+=3)v(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let E=new Bt,k=new Bt,L=new Bt,M=new Bt;function C(tt){L.fromBufferAttribute(s,tt),M.copy(L);let J=a[tt];E.copy(J),E.sub(L.multiplyScalar(L.dot(J))).normalize(),k.crossVectors(M,J);let z=k.dot(l[tt])<0?-1:1;o.setXYZW(tt,E.x,E.y,E.z,z)}for(let tt=0,J=n.count;tt<J;++tt)c[tt]&&C(tt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new Bt,r=new Bt,o=new Bt,a=new Bt,l=new Bt,c=new Bt,h=new Bt,d=new Bt;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new xs(f,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qh=new Bt,R0=new Bt,C0=new Qe,gs=class{constructor(t=new Bt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I0=0,_s=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ec(),this.name="",this.type="Material",this.blending=Wo,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=to,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gn().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gn().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var er=new Bt,tu=new Bt,Ac=new Bt,Tc=new Bt,Uo=class{constructor(t=new Bt,e=new Bt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,er)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=er.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(er.copy(this.origin).addScaledVector(this.direction,e),er.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tu.copy(t).add(e).multiplyScalar(.5),Ac.copy(e).sub(t).normalize(),Tc.copy(this.origin).sub(tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ac),a=Tc.dot(this.direction),l=-Tc.dot(Ac),c=Tc.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tu).addScaledVector(Ac,f),u}intersectSphere(t,e){if(t.radius<0)return null;er.subVectors(t.center,this.origin);let n=er.dot(this.direction),s=er.dot(er)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,er)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=n.x-o.x,v=n.y-o.y,D=n.z-o.z,E=Math.abs(l),k=Math.abs(c),L=Math.abs(h),M,C,tt,J,q,z,W,_,I,Y,R,O;if(E>=k&&E>=L?(tt=l,z=d,I=g,O=m,l>=0?(M=c,C=h,J=f,q=u,W=x,_=p,Y=v,R=D):(M=h,C=c,J=u,q=f,W=p,_=x,Y=D,R=v)):k>=L?(tt=c,z=f,I=x,O=v,c>=0?(M=h,C=l,J=u,q=d,W=p,_=g,Y=D,R=m):(M=l,C=h,J=d,q=u,W=g,_=p,Y=m,R=D)):(tt=h,z=u,I=p,O=D,h>=0?(M=l,C=c,J=d,q=f,W=g,_=x,Y=m,R=v):(M=c,C=l,J=f,q=d,W=x,_=g,Y=v,R=m)),tt===0)return null;let w=M/tt,P=C/tt,B=1/tt,lt=J-w*z,xt=q-P*z,it=W-w*I,Pt=_-P*I,At=Y-w*O,Ft=R-P*O,Gt=At*Pt-Ft*it,at=lt*Ft-xt*At,Nt=it*xt-Pt*lt;if(s){if(Gt<0||at<0||Nt<0)return null}else if((Gt<0||at<0||Nt<0)&&(Gt>0||at>0||Nt>0))return null;let X=Gt+at+Nt;if(X===0)return null;let G=B*(Gt*z+at*I+Nt*O);return(X>0?G<0:G>0)?null:this.at(G/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zf=new yn,Jr=new Uo,Ec=new Ds,Jf=new Bt,Rc=new Bt,Cc=new Bt,Ic=new Bt,eu=new Bt,Pc=new Bt,$f=new Bt,Lc=new Bt,un=class extends si{constructor(t=new Bn,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(eu.fromBufferAttribute(d,t),o?Pc.addScaledVector(eu,h):Pc.addScaledVector(eu.sub(e),h))}e.add(Pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(r),Jr.copy(t.ray).recast(t.near),!(Ec.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Ec,Jf)===null||Jr.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),Jr.copy(t.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&Jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),D=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=v,k=D;E<k;E+=3){let L=a.getX(E),M=a.getX(E+1),C=a.getX(E+2);s=Dc(this,m,t,n,c,h,d,L,M,C),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),D=a.getX(p+1),E=a.getX(p+2);s=Dc(this,o,t,n,c,h,d,v,D,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),D=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let E=v,k=D;E<k;E+=3){let L=E,M=E+1,C=E+2;s=Dc(this,m,t,n,c,h,d,L,M,C),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let v=p,D=p+1,E=p+2;s=Dc(this,o,t,n,c,h,d,v,D,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function P0(i,t,e,n,s,r,o,a){let l;if(t.side===bi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ir,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lc);return c<e.near||c>e.far?null:{distance:c,point:Lc.clone(),object:i}}function Dc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Rc),i.getVertexPosition(l,Cc),i.getVertexPosition(c,Ic);let h=P0(i,t,e,n,Rc,Cc,Ic,$f);if(h){let d=new Bt;Ar.getBarycoord($f,Rc,Cc,Ic,d),s&&(h.uv=Ar.getInterpolatedAttribute(s,a,l,c,d,new gn)),r&&(h.uv1=Ar.getInterpolatedAttribute(r,a,l,c,d,new gn)),o&&(h.normal=Ar.getInterpolatedAttribute(o,a,l,c,d,new Bt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Bt,materialIndex:0};Ar.getNormal(Rc,Cc,Ic,f.normal),h.face=f,h.barycoord=d}return h}var Na=class extends Li{constructor(t=null,e=1,n=1,s,r,o,a,l,c=di,h=di,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ua=class extends xs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new yn,Kf=new yn,Nc=[],jf=new Ls,L0=new yn,ya=new un,va=new Ds,sr=class extends un{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),jf.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),va.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wo),Kf.multiplyMatrices(n,wo),ya.matrixWorld=Kf,ya.raycast(t,Nc);for(let o=0,a=Nc.length;o<a;o++){let l=Nc[o];l.instanceId=r,l.object=this,e.push(l)}Nc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,Rl,is));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$r=new Ds,D0=new gn(.5,.5),Uc=new Bt,Tr=class{constructor(t=new gs,e=new gs,n=new gs,s=new gs,r=new gs,o=new gs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=es,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],D=r[13],E=r[14],k=r[15];if(s[0].setComponents(c-o,u-h,m-g,k-v).normalize(),s[1].setComponents(c+o,u+h,m+g,k+v).normalize(),s[2].setComponents(c+a,u+d,m+x,k+D).normalize(),s[3].setComponents(c-a,u-d,m-x,k-D).normalize(),n)s[4].setComponents(l,f,p,E).normalize(),s[5].setComponents(c-l,u-f,m-p,k-E).normalize();else if(s[4].setComponents(c-l,u-f,m-p,k-E).normalize(),e===es)s[5].setComponents(c+l,u+f,m+p,k+E).normalize();else if(e===Po)s[5].setComponents(l,f,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(t){$r.center.set(0,0,0);let e=D0.distanceTo(t.center);return $r.radius=.7071067811865476+e,$r.applyMatrix4(t.matrixWorld),this.intersectsSphere($r)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uc.x=s.normal.x>0?t.max.x:t.min.x,Uc.y=s.normal.y>0?t.max.y:t.min.y,Uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new yn,il=class i{constructor(){this.coordinateSystem=es,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Tr),n[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Tr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fo=class extends _s{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new Bt,rl=new Bt,td=new yn,Ma=new Uo,Fc=new Ds,nu=new Bt,ed=new Bt,ol=class extends si{constructor(t=new Bn,e=new Fo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new sn(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(s),Fc.radius+=r,t.ray.intersectsSphere(Fc)===!1)return;td.copy(s).invert(),Ma.copy(t.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,p=g-1;x<p;x+=c){let m=h.getX(x),v=h.getX(x+1),D=Oc(this,t,Ma,l,m,v,x);D&&e.push(D)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(u),m=Oc(this,t,Ma,l,x,p,g-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=u,p=g-1;x<p;x+=c){let m=Oc(this,t,Ma,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Oc(this,t,Ma,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(sl.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,r),e.distanceSqToSegment(sl,rl,nu,ed)>n)return;nu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:ed.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nd=new Bt,id=new Bt,Oo=class extends ol{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nd.fromBufferAttribute(e,s),id.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nd.distanceTo(id);t.setAttribute("lineDistance",new sn(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends _s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sd=new yn,cu=new Uo,Bc=new Ds,kc=new Bt,Bo=class extends si{constructor(t=new Bn,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,t.ray.intersectsSphere(Bc)===!1)return;sd.copy(s).invert(),cu.copy(t.ray).applyMatrix4(sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,x=u;g<x;g++){let p=c.getX(g);kc.fromBufferAttribute(d,p),rd(kc,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,x=u;g<x;g++)kc.fromBufferAttribute(d,g),rd(kc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rd(i,t,e,n,s,r,o){let a=cu.distanceSqToPoint(i);if(a<e){let l=new Bt;cu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fa=class extends Li{constructor(t=[],e=eo,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ko=class extends Li{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rr=class extends Li{constructor(t,e,n=ys,s,r,o,a=di,l=di,c,h=ir,d=1){if(h!==ir&&h!==cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Do(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends rr{constructor(t,e=ys,n=eo,s,r,o=di,a=di,l,c=ir){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zo=class i extends Bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(d,2));function g(x,p,m,v,D,E,k,L,M,C,tt){let J=E/M,q=k/C,z=E/2,W=k/2,_=L/2,I=M+1,Y=C+1,R=0,O=0,w=new Bt;for(let P=0;P<Y;P++){let B=P*q-W;for(let lt=0;lt<I;lt++){let xt=lt*J-z;w[x]=xt*v,w[p]=B*D,w[m]=_,c.push(w.x,w.y,w.z),w[x]=0,w[p]=0,w[m]=L>0?1:-1,h.push(w.x,w.y,w.z),d.push(lt/M),d.push(1-P/C),R+=1}}for(let P=0;P<C;P++)for(let B=0;B<M;B++){let lt=f+B+I*P,xt=f+B+I*(P+1),it=f+(B+1)+I*(P+1),Pt=f+(B+1)+I*P;l.push(lt,xt,Pt),l.push(xt,it,Pt),O+=6}a.addGroup(u,O,tt),u+=O,f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zi=class i extends Bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let D=0;D<c;D++){let E=D*d-r;g.push(E,-v,0),x.push(0,0,1),p.push(D/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let D=v+c*m,E=v+c*(m+1),k=v+1+c*(m+1),L=v+1+c*m;u.push(D,E,L),u.push(E,k,L)}this.setIndex(u),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ka=class i extends Bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Bt,f=new Bt,u=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],D=m/n,E=o+D*a,k=t*Math.cos(E),L=Math.sqrt(t*t-k*k),M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let tt=C/e,J=s+tt*r;d.x=-L*Math.cos(J),d.y=k,d.z=L*Math.sin(J),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(tt+M,1-D),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let D=h[m][v+1],E=h[m][v],k=h[m+1][v],L=h[m+1][v+1];(m!==0||o>0)&&u.push(D,E,L),(m!==n-1||l<Math.PI)&&u.push(E,k,L)}this.setIndex(u),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(od(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ti(i){let t={};for(let e=0;e<i.length;e++){let n=io(i[e]);for(let s in n)t[s]=n[s]}return t}function od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function N0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var jd={clone:io,merge:Ti},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=N0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new gn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new On().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},or=class extends _s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new gn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ns=class extends _s{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new gn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends Er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ou:r=t,a=2*e-n;break;case au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:o=t,l=2*n-e;break;case au:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,D=(-1-u)*p+(1.5+u)*x+.5*g,E=u*p-u*x;for(let k=0;k!==a;++k)r[k]=m*o[h+k]+v*o[c+k]+D*o[l+k]+E*o[d+k];return r}},ul=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},fl=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends Er{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let f=a*2,u=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=u*f+g*2,v=d[m],D=d[m+1],E=t*f+g*2,k=h[E],L=h[E+1],M=B0(n,e,v,k,s);r[g]=Qd(M,x,D,L,p)}return r}};function Qd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function O0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function B0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=O0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var $i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zc(t.settings)&&(n.settings={inTangents:Ao(t.settings.inTangents,Array),outTangents:Ao(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Qc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break;case su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zc(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zc(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&u0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=Qc;var Rr=class extends $i{constructor(t,e,n){super(t,e,n)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Sa;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Is.slerpFlat(r,0,o,c-a,o,c,l);return r}},za=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends $i{constructor(t,e,n){super(t,e,n)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=Sa;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new _l,yl=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ga=class extends Go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},iu=new yn,ld=new Bt,hd=new Bt,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gn(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new yn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new gn(1,1),this._viewportCount=1,this._viewports=[new On(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(iu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gc=new Bt,Vc=new Is,Es=new Bt,Ha=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yn,this.projectionMatrix=new yn,this.projectionMatrixInverse=new yn,this.coordinateSystem=es,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gc,Vc,Es),Es.x===1&&Es.y===1&&Es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Vc,Es.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Gc,Vc,Es),Es.x===1&&Es.y===1&&Es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Vc,Es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wr=new Bt,ud=new gn,fd=new gn,Ai=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wr.x,wr.y).multiplyScalar(-t/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wr.x,wr.y).multiplyScalar(-t/wr.z)}getViewSize(t,e){return this.getViewBounds(t,ud,fd),e.subVectors(fd,ud)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lu=class extends Va{constructor(){super(new Ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ea*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Wa=class extends Go{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Xa=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hu=class extends Va{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var To=-90,Eo=1,Vo=class extends si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ai(To,Eo,t,e);s.layers=this.layers,this.add(s);let r=new Ai(To,Eo,t,e);r.layers=this.layers,this.add(r);let o=new Ai(To,Eo,t,e);o.layers=this.layers,this.add(o);let a=new Ai(To,Eo,t,e);a.layers=this.layers,this.add(a);let l=new Ai(To,Eo,t,e);l.layers=this.layers,this.add(l);let c=new Ai(To,Eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===es)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vl=class extends Ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",k0=new RegExp("["+ku+"]","g"),zu="[^"+ku+"]",z0="[^"+ku.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",zu),V0=/(WCOD+)?/.source.replace("WCOD",z0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),X0=new RegExp("^"+G0+V0+H0+W0+"$"),q0=["material","materials","bones","map"],uu=class{constructor(t,e,n){let s=n||Un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Un.Composite=uu;Un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Un.prototype.GetterByBindingType=[Un.prototype._getValue_direct,Un.prototype._getValue_array,Un.prototype._getValue_arrayElement,Un.prototype._getValue_toArray];Un.prototype.SetterByBindingTypeAndVersioning=[[Un.prototype._setValue_direct,Un.prototype._setValue_direct_setNeedsUpdate,Un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Un.prototype._setValue_array,Un.prototype._setValue_array_setNeedsUpdate,Un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Un.prototype._setValue_arrayElement,Un.prototype._setValue_arrayElement_setNeedsUpdate,Un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Un.prototype._setValue_fromArray,Un.prototype._setValue_fromArray_setNeedsUpdate,Un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var qu=class qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var fu=qu;function Gu(i,t,e,n){let s=Y0(n);switch(e){case Iu:return i*t;case Rl:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case Lr:return i*t*2/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case Ms:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:case kl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case ja:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nh:case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rh:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y0(i){switch(i){case Fi:case Tu:return{byteLength:1,components:1};case Yo:case Eu:case vs:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case ys:case Al:case is:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function J0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`uniform sampler2D dfgLUT;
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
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
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`uniform float backgroundBlurriness;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,hn={alphahash_fragment:$0,alphahash_pars_fragment:K0,alphamap_fragment:j0,alphamap_pars_fragment:Q0,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:cm,iridescence_fragment:lm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:_m,common:ym,defaultnormal_vertex:vm,displacementmap_pars_vertex:Mm,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:wm,colorspace_fragment:Am,colorspace_pars_fragment:Tm,envmap_fragment:Em,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Gm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Nm,fog_pars_fragment:Um,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:$m,lightprobes_pars_fragment:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:e1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:c1,morphcolor_vertex:l1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:_1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:b1,opaque_fragment:S1,packing:w1,premultiplied_alpha_fragment:A1,project_vertex:T1,dithering_fragment:E1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:N1,skinbase_vertex:U1,skinning_pars_vertex:F1,skinning_vertex:O1,skinnormal_vertex:B1,specularmap_fragment:k1,specularmap_pars_fragment:z1,tonemapping_fragment:G1,tonemapping_pars_fragment:V1,transmission_fragment:H1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:Z1,background_vert:J1,background_frag:$1,backgroundCube_vert:K1,backgroundCube_frag:j1,cube_vert:Q1,cube_frag:tg,depth_vert:eg,depth_frag:ng,distance_vert:ig,distance_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:cg,meshbasic_vert:lg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:wg,shadow_vert:Ag,shadow_frag:Tg,sprite_vert:Eg,sprite_frag:Rg},Ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new gn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new gn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Fs={basic:{uniforms:Ti([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:hn.meshbasic_vert,fragmentShader:hn.meshbasic_frag},lambert:{uniforms:Ti([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:hn.meshlambert_vert,fragmentShader:hn.meshlambert_frag},phong:{uniforms:Ti([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hn.meshphong_vert,fragmentShader:hn.meshphong_frag},standard:{uniforms:Ti([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag},toon:{uniforms:Ti([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:hn.meshtoon_vert,fragmentShader:hn.meshtoon_frag},matcap:{uniforms:Ti([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:hn.meshmatcap_vert,fragmentShader:hn.meshmatcap_frag},points:{uniforms:Ti([Ce.points,Ce.fog]),vertexShader:hn.points_vert,fragmentShader:hn.points_frag},dashed:{uniforms:Ti([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hn.linedashed_vert,fragmentShader:hn.linedashed_frag},depth:{uniforms:Ti([Ce.common,Ce.displacementmap]),vertexShader:hn.depth_vert,fragmentShader:hn.depth_frag},normal:{uniforms:Ti([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:hn.meshnormal_vert,fragmentShader:hn.meshnormal_frag},sprite:{uniforms:Ti([Ce.sprite,Ce.fog]),vertexShader:hn.sprite_vert,fragmentShader:hn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hn.background_vert,fragmentShader:hn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:hn.backgroundCube_vert,fragmentShader:hn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hn.cube_vert,fragmentShader:hn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hn.equirect_vert,fragmentShader:hn.equirect_frag},distance:{uniforms:Ti([Ce.common,Ce.displacementmap,{referencePosition:{value:new Bt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hn.distance_vert,fragmentShader:hn.distance_frag},shadow:{uniforms:Ti([Ce.lights,Ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:hn.shadow_vert,fragmentShader:hn.shadow_frag}};Fs.physical={uniforms:Ti([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new gn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new gn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new gn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag};var ch={r:0,b:0,g:0},Cg=new yn,Sp=new Qe;Sp.set(-1,0,0,0,1,0,0,0,1);function Ig(i,t,e,n,s,r){let o=new Xe(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(v){let D=v.isScene===!0?v.background:null;if(D&&D.isTexture){let E=v.backgroundBlurriness>0;D=t.get(D,E)}return D}function g(v){let D=!1,E=u(v);E===null?p(o,a):E&&E.isColor&&(p(E,1),D=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?e.buffers.color.setClear(0,0,0,1,r):k==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,D){let E=u(D);E&&E.isCubeTexture?(c===void 0&&(c=new un(new zo(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:io(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(D.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sp),c.material.toneMapped=mn.getTransfer(E.colorSpace)!==En,(h!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new un(new Zi(2,2),new Ji({name:"BackgroundMaterial",uniforms:io(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=mn.getTransfer(E.colorSpace)!==En,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,D){v.getRGB(ch,Bu(i)),e.buffers.color.setClear(ch.r,ch.g,ch.b,D,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,D=1){o.set(v),a=D,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(q,z,W,_,I){let Y=!1,R=d(q,_,W,z);r!==R&&(r=R,c(r.object)),Y=u(q,_,W,I),Y&&g(q,_,W,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,E(q,z,W,_),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function h(q){return i.deleteVertexArray(q)}function d(q,z,W,_){let I=_.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let R=q.isInstancedMesh===!0?q.id:0,O=Y[R];O===void 0&&(O={},Y[R]=O);let w=O[W.id];w===void 0&&(w={},O[W.id]=w);let P=w[I];return P===void 0&&(P=f(l()),w[I]=P),P}function f(q){let z=[],W=[],_=[];for(let I=0;I<e;I++)z[I]=0,W[I]=0,_[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:_,object:q,attributes:{},index:null}}function u(q,z,W,_){let I=r.attributes,Y=z.attributes,R=0,O=W.getAttributes();for(let w in O)if(O[w].location>=0){let B=I[w],lt=Y[w];if(lt===void 0&&(w==="instanceMatrix"&&q.instanceMatrix&&(lt=q.instanceMatrix),w==="instanceColor"&&q.instanceColor&&(lt=q.instanceColor)),B===void 0||B.attribute!==lt||lt&&B.data!==lt.data)return!0;R++}return r.attributesNum!==R||r.index!==_}function g(q,z,W,_){let I={},Y=z.attributes,R=0,O=W.getAttributes();for(let w in O)if(O[w].location>=0){let B=Y[w];B===void 0&&(w==="instanceMatrix"&&q.instanceMatrix&&(B=q.instanceMatrix),w==="instanceColor"&&q.instanceColor&&(B=q.instanceColor));let lt={};lt.attribute=B,B&&B.data&&(lt.data=B.data),I[w]=lt,R++}r.attributes=I,r.attributesNum=R,r.index=_}function x(){let q=r.newAttributes;for(let z=0,W=q.length;z<W;z++)q[z]=0}function p(q){m(q,0)}function m(q,z){let W=r.newAttributes,_=r.enabledAttributes,I=r.attributeDivisors;W[q]=1,_[q]===0&&(i.enableVertexAttribArray(q),_[q]=1),I[q]!==z&&(i.vertexAttribDivisor(q,z),I[q]=z)}function v(){let q=r.newAttributes,z=r.enabledAttributes;for(let W=0,_=z.length;W<_;W++)z[W]!==q[W]&&(i.disableVertexAttribArray(W),z[W]=0)}function D(q,z,W,_,I,Y,R){R===!0?i.vertexAttribIPointer(q,z,W,I,Y):i.vertexAttribPointer(q,z,W,_,I,Y)}function E(q,z,W,_){x();let I=_.attributes,Y=W.getAttributes(),R=z.defaultAttributeValues;for(let O in Y){let w=Y[O];if(w.location>=0){let P=I[O];if(P===void 0&&(O==="instanceMatrix"&&q.instanceMatrix&&(P=q.instanceMatrix),O==="instanceColor"&&q.instanceColor&&(P=q.instanceColor)),P!==void 0){let B=P.normalized,lt=P.itemSize,xt=t.get(P);if(xt===void 0)continue;let it=xt.buffer,Pt=xt.type,At=xt.bytesPerElement,Ft=Pt===i.INT||Pt===i.UNSIGNED_INT||P.gpuType===Al;if(P.isInterleavedBufferAttribute){let Gt=P.data,at=Gt.isInterleavedBuffer===!0?Gt.stride:Gt.itemSize,Nt=P.offset;if(Gt.isInstancedInterleavedBuffer||Gt.isInstancedBufferAttribute){for(let X=0;X<w.locationSize;X++)m(w.location+X,Gt.meshPerAttribute);q.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=Gt.meshPerAttribute*Gt.count)}else for(let X=0;X<w.locationSize;X++)p(w.location+X);i.bindBuffer(i.ARRAY_BUFFER,it);for(let X=0;X<w.locationSize;X++)D(w.location+X,lt/w.locationSize,Pt,B,at*At,(Nt+lt/w.locationSize*X)*At,Ft)}else{if(P.isInstancedBufferAttribute){for(let Gt=0;Gt<w.locationSize;Gt++)m(w.location+Gt,P.meshPerAttribute);q.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Gt=0;Gt<w.locationSize;Gt++)p(w.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Gt=0;Gt<w.locationSize;Gt++)D(w.location+Gt,lt/w.locationSize,Pt,B,lt*At,lt/w.locationSize*Gt*At,Ft)}}else if(R!==void 0){let B=R[O];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(w.location,B);break;case 3:i.vertexAttrib3fv(w.location,B);break;case 4:i.vertexAttrib4fv(w.location,B);break;default:i.vertexAttrib1fv(w.location,B)}}}}v()}function k(){tt();for(let q in n){let z=n[q];for(let W in z){let _=z[W];for(let I in _){let Y=_[I];for(let R in Y)h(Y[R].object),delete Y[R];delete _[I]}}delete n[q]}}function L(q){if(n[q.id]===void 0)return;let z=n[q.id];for(let W in z){let _=z[W];for(let I in _){let Y=_[I];for(let R in Y)h(Y[R].object),delete Y[R];delete _[I]}}delete n[q.id]}function M(q){for(let z in n){let W=n[z];for(let _ in W){let I=W[_];if(I[q.id]===void 0)continue;let Y=I[q.id];for(let R in Y)h(Y[R].object),delete Y[R];delete I[q.id]}}}function C(q){for(let z in n){let W=n[z],_=q.isInstancedMesh===!0?q.id:0,I=W[_];if(I!==void 0){for(let Y in I){let R=I[Y];for(let O in R)h(R[O].object),delete R[O];delete I[Y]}delete W[_],Object.keys(W).length===0&&delete n[z]}}}function tt(){J(),o=!0,r!==s&&(r=s,c(r.object))}function J(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:tt,resetDefaultState:J,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ms&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let C=M===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Fi&&M!==is&&!C&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:D,maxFragmentUniforms:E,maxSamples:k,samples:L}}function Ng(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gs,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,D=v*4,E=m.clippingState||null;l.value=E,E=h(g,f,D,u);for(let k=0;k!==D;++k)E[k]=e[k];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=u+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let D=0,E=u;D!==x;++D,E+=4)o.copy(d[D]).applyMatrix4(v,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var sc=class extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zo(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bi,blending:Qr});r.uniforms.tEquirect.value=e;let o=new un(s,r),a=e.minFilter;return e.minFilter===ar&&(e.minFilter=Pi),new Vo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ep=256,Ug=3,Fg=20,wp=256,Ap=16,Og=3,Bg=new Bt,kg=new Xe,hh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new un(new zo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(kg));let p=new Vo(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ep,$d(t))}_fromTexture(t,e){t.mapping===eo||t.mapping===Xo?this._setSize(t.image.length===0?ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=np(t,!1,!1),n=Math.log2(t)-Ug;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===eo||t.mapping===Xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=Gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ap);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Og)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(wp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function np(i,t,e){return new sc(i,{minFilter:ar,generateMipmaps:t,type:vs,colorSpace:wa,depthBuffer:e})}function rc(i,t,e){return new Ji({name:i,uniforms:t,vertexShader:hn.cube_vert,fragmentShader:e,side:bi,blending:Qr,depthTest:!1,depthWrite:!1})}function zg(){return rc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function Gg(){return rc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function Vg(){return rc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fg}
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
	`)}function ip(){return rc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(){return rc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===qo||u===Sl)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new sc(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===qo||u===Sl,x=u===eo||u===Xo;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new hh(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new hh(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===qo?f.mapping=eo:u===Sl&&(f.mapping=Xo),f}function l(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ba("WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,D=p.count>=65535?Da:La,E=new D(Math.ceil(v/3)*6,1),k=E.array;if(x!==null){let M=x.array;m=x.version;for(let C=0,tt=0;C<v;C+=3){let J=M[C+0],q=M[C+1],z=M[C+2];k[tt++]=J,k[tt++]=q,k[tt++]=q,k[tt++]=z,k[tt++]=z,k[tt++]=J}}else{m=p.version;for(let M=0,C=0;M<v;M+=3){let tt=M+0,J=M+1,q=M+2;k[C++]=tt,k[C++]=J,k[C++]=J,k[C++]=q,k[C++]=q,k[C++]=tt}}E.version=m;let L=r.get(g);L&&t.remove(L),r.set(g,E)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function qg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let p=0;p<u;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,t,e){let n=new WeakMap,s=new On;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let tt=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",tt)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],D=0;u===!0&&(D=1),g===!0&&(D=2),x===!0&&(D=3);let E=a.attributes.position.count*D,k=1;E>t.maxTextureSize&&(k=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let L=new Float32Array(E*k*4*d),M=new Ra(L,E,k,d);M.type=is,M.needsUpdate=!0;let C=D*4;for(let J=0;J<d;J++){let q=p[J],z=m[J],W=v[J],_=E*k*4*J;for(let I=0;I<q.count;I++){let Y=I*C;u===!0&&(s.fromBufferAttribute(q,I),L[_+Y+0]=s.x,L[_+Y+1]=s.y,L[_+Y+2]=s.z,L[_+Y+3]=0),g===!0&&(s.fromBufferAttribute(z,I),L[_+Y+4]=s.x,L[_+Y+5]=s.y,L[_+Y+6]=s.z,L[_+Y+7]=0),x===!0&&(s.fromBufferAttribute(W,I),L[_+Y+8]=s.x,L[_+Y+9]=s.y,L[_+Y+10]=s.z,L[_+Y+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:M,size:new gn(E,k)},n.set(a,f),a.addEventListener("dispose",tt)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $g={[_u]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,r){let o=new Yi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Bn;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new un(h,d),u=new Xa(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,D=[],E=!1;this.setSize=function(k,L){o.setSize(k,L),a!==null&&a.setSize(k,L),l!==null&&l.setSize(k,L);for(let M=0;M<D.length;M++){let C=D[M];C.setSize&&C.setSize(k,L)}},this.setEffects=function(k){D=k,E=D.length>0&&D[0].isRenderPass===!0;let L=o.width,M=o.height;D.length>0&&a===null&&(a=new Yi(L,M,{type:vs,depthBuffer:!1,stencilBuffer:!1}),l=new Yi(L,M,{type:vs,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&D.some(tt=>tt.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new rr(L,M),r===!0&&(c.format=cr,c.type=no)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let tt=0;tt<D.length;tt++){let J=D[tt];J.setSize&&J.setSize(L,M),C&&J.needsDepthTexture===!0&&J.setDepthTexture&&J.setDepthTexture(c)}},this.begin=function(k,L){if(p||k.toneMapping===Ns&&D.length===0)return!1;if(v=L,L!==null){let M=L.width,C=L.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return E===!1&&k.setRenderTarget(o),m=k.toneMapping,k.toneMapping=Ns,!0},this.hasRenderPass=function(){return E},this.end=function(k,L){k.toneMapping=m,p=!0;let M=o,C=a;for(let tt=0;tt<D.length;tt++){let J=D[tt];J.enabled!==!1&&(J.render(k,C,M,L),J.needsSwap!==!1&&(M=C,C=C===a?l:a))}if(g!==k.outputColorSpace||x!==k.toneMapping){g=k.outputColorSpace,x=k.toneMapping,d.defines={},mn.getTransfer(g)===En&&(d.defines.SRGB_TRANSFER="");let tt=$g[x];tt&&(d.defines[tt]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,k.setRenderTarget(v),k.render(f,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Tp=new Li,Ep=new rr(1,1),Rp=new Oa(1),Cp=new Ra,Ip=new nl,Pp=new Fa,rp=[],op=[],ap=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function Jo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ci(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function li(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fh(i,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ci(e,t))return;i.uniform2fv(this.addr,t),li(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ci(e,t))return;i.uniform3fv(this.addr,t),li(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ci(e,t))return;i.uniform4fv(this.addr,t),li(e,t)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ci(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),li(e,t)}else{if(ci(e,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),li(e,n)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ci(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),li(e,t)}else{if(ci(e,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),li(e,n)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ci(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),li(e,t)}else{if(ci(e,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),li(e,n)}}function rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ci(e,t))return;i.uniform2iv(this.addr,t),li(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ci(e,t))return;i.uniform3iv(this.addr,t),li(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ci(e,t))return;i.uniform4iv(this.addr,t),li(e,t)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ci(e,t))return;i.uniform2uiv(this.addr,t),li(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ci(e,t))return;i.uniform3uiv(this.addr,t),li(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ci(e,t))return;i.uniform4uiv(this.addr,t),li(e,t)}}function dh(i){return i.version===0&&(i.compareFunction=Nu,i.needsUpdate=!0),i}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(Ep):r=Tp,e.setTexture2D(t||r,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ip,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(Rp):r=Pp,e.setTextureCube(t||r,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function xx(i){switch(i){case 5126:return jg;case 35664:return Qg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function _x(i,t){i.uniform1fv(this.addr,t)}function yx(i,t){let e=Jo(t,this.size,2);i.uniform2fv(this.addr,e)}function vx(i,t){let e=Jo(t,this.size,3);i.uniform3fv(this.addr,e)}function Mx(i,t){let e=Jo(t,this.size,4);i.uniform4fv(this.addr,e)}function bx(i,t){let e=Jo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sx(i,t){let e=Jo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wx(i,t){let e=Jo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ax(i,t){i.uniform1iv(this.addr,t)}function Tx(i,t){i.uniform2iv(this.addr,t)}function Ex(i,t){i.uniform3iv(this.addr,t)}function Rx(i,t){i.uniform4iv(this.addr,t)}function Cx(i,t){i.uniform1uiv(this.addr,t)}function Ix(i,t){i.uniform2uiv(this.addr,t)}function Px(i,t){i.uniform3uiv(this.addr,t)}function Lx(i,t){i.uniform4uiv(this.addr,t)}function Dx(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);ci(n,r)||(i.uniform1iv(this.addr,r),li(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dh(Ep):o=Tp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Nx(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);ci(n,r)||(i.uniform1iv(this.addr,r),li(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ip,r[o])}function Ux(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);ci(n,r)||(i.uniform1iv(this.addr,r),li(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dh(Rp):o=Pp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Fx(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);ci(n,r)||(i.uniform1iv(this.addr,r),li(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cp,r[o])}function Ox(i){switch(i){case 5126:return _x;case 35664:return yx;case 35665:return vx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Ax;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Ix;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}var Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}},$u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ox(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function hp(i,t){i.seq.push(t),i.map[t.id]=t}function Bx(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hp(e,c===void 0?new Ju(a,i,t):new $u(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ku(a),hp(e,d)),e=d}}}var Zo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Bx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kx=37297,zx=0;function Gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fp=new Qe;function Vx(i){mn._getMatrix(fp,mn.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case En:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gx(i.getShaderSource(t),a)}else return r}function Hx(i,t){let e=Vx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[_u]:"Linear",[yu]:"Reinhard",[vu]:"Cineon",[Mu]:"ACESFilmic",[Su]:"AgX",[wu]:"Neutral",[bu]:"Custom"};function Xx(i,t){let e=Wx[t];return e===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new Bt;function qx(){mn.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ic).join(`
`)}function Zx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ic(i){return i!==""}function pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace($x,Kx)}function Kx(i,t){let e=hn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(jx,Qx)}function Qx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var t2={[jr]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function e2(i){return t2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n2={[Xo]:"ENVMAP_MODE_REFRACTION"};function i2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s2={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function r2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s2[i.combine]||"ENVMAP_BLENDING_NONE"}function o2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i2(e),d=r2(e),f=Yx(e),u=Zx(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ic).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ic).join(`
`),p.length>0&&(p+=`
`)):(x=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ic).join(`
`),p=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ns?"#define TONE_MAPPING":"",e.toneMapping!==Ns?hn.tonemapping_pars_fragment:"",e.toneMapping!==Ns?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",hn.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ic).join(`
`)),o=ju(o),o=pp(o,e),o=mp(o,e),a=ju(a),a=pp(a,e),a=mp(a,e),o=gp(o),a=gp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+o,D=m+p+a,E=up(s,s.VERTEX_SHADER,v),k=up(s,s.FRAGMENT_SHADER,D);s.attachShader(g,E),s.attachShader(g,k),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(J){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(k)||"",_=q.trim(),I=z.trim(),Y=W.trim(),R=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,k);else{let w=dp(s,E,"vertex"),P=dp(s,k,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+_+`
`+w+`
`+P)}else _!==""?Ye("WebGLProgram: Program Info Log:",_):(I===""||Y==="")&&(O=!1);O&&(J.diagnostics={runnable:R,programLog:_,vertexShader:{log:I,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(k),M=new Zo(s,g),C=Jx(s,g)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let tt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=s.getProgramParameter(g,kx)),tt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=k,this}var a2=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tf(t),e.set(t,n)),n}},tf=class{constructor(t){this.id=a2++,this.code=t,this.usedTimes=0}};function c2(i){return i===Lr||i===ja||i===Qa}function l2(i,t,e,n,s,r){let o=new Ca,a=new Qu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,C,tt,J,q,z){let W=J.fog,_=q.geometry,I=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?J.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,R=t.get(M.envMap||I,Y),O=f[M.type],w=n.precision;M.precision!==null&&(w=n.getMaxPrecision(M.precision),w!==M.precision&&Ye("WebGLProgram.getParameters:",M.precision,"not supported, using",w,"instead."));let P=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,B=P!==void 0?P.length:0,lt=0;_.morphAttributes.position!==void 0&&(lt=1),_.morphAttributes.normal!==void 0&&(lt=2),_.morphAttributes.color!==void 0&&(lt=3);let xt,it,Pt,At;if(O){let we=Fs[O];xt=we.vertexShader,it=we.fragmentShader}else{xt=M.vertexShader,it=M.fragmentShader;let we=a.getVertexShaderStage(M),pn=a.getFragmentShaderStage(M);a.update(M,we,pn),Pt=we.id,At=pn.id}let Ft=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),at=q.isInstancedMesh===!0,Nt=q.isBatchedMesh===!0,X=!!M.map,G=!!M.matcap,st=!!R,ct=st&&R.isPMREMTexture===!0,Rt=!!M.aoMap,St=!!M.lightMap,_t=!!M.bumpMap&&M.wireframe===!1,Et=!!M.normalMap,ft=!!M.displacementMap,Ut=!!M.emissiveMap,ee=!!M.metalnessMap,wt=!!M.roughnessMap,Lt=M.anisotropy>0,H=M.clearcoat>0,he=M.diffuseRoughness>0,Se=M.dispersion>0,ue=M.retroreflectivity>0,ie=M.iridescence>0,Ge=M.sheen>0,fe=M.transmission>0,Re=Lt&&!!M.anisotropyMap,Z=H&&!!M.clearcoatMap,S=H&&!!M.clearcoatNormalMap,pt=H&&!!M.clearcoatRoughnessMap,rt=he&&!!M.diffuseRoughnessMap,yt=ie&&!!M.iridescenceMap,Xt=ie&&!!M.iridescenceThicknessMap,Me=Ge&&!!M.sheenColorMap,Qt=Ge&&!!M.sheenRoughnessMap,ne=!!M.specularMap,xe=!!M.specularColorMap,Q=!!M.specularIntensityMap,re=fe&&!!M.transmissionMap,$t=fe&&!!M.thicknessMap,ve=!!M.gradientMap,ge=!!M.alphaMap,_e=M.alphaTest>0,Oe=!!M.alphaHash,en=!!M.extensions,Zt=Ns;M.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Ne=ct?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,We={shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:xt,fragmentShader:it,defines:M.defines,customVertexShaderID:Pt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:w,batching:Nt,batchingColor:Nt&&q._colorsTexture!==null,instancing:at,instancingColor:at&&q.instanceColor!==null,instancingMorph:at&&q.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:X,matcap:G,envMap:st,envMapMode:st&&R.mapping,envMapPMREM:ct,envMapMaxLod:ct?Ne.length-1:null,envMapSize:ct?Ne[0].width:null,aoMap:Rt,lightMap:St,bumpMap:_t,normalMap:Et,displacementMap:ft,emissiveMap:Ut,normalMapObjectSpace:Et&&M.normalMapType===Bd,normalMapTangentSpace:Et&&M.normalMapType===tc,packedNormalMap:Et&&M.normalMapType===tc&&c2(M.normalMap.format),metalnessMap:ee,roughnessMap:wt,anisotropy:Lt,anisotropyMap:Re,clearcoat:H,clearcoatMap:Z,clearcoatNormalMap:S,clearcoatRoughnessMap:pt,diffuseRoughness:he,diffuseRoughnessMap:rt,dispersion:Se,retroreflection:ue,iridescence:ie,iridescenceMap:yt,iridescenceThicknessMap:Xt,sheen:Ge,sheenColorMap:Me,sheenRoughnessMap:Qt,specularMap:ne,specularColorMap:xe,specularIntensityMap:Q,transmission:fe,transmissionMap:re,thicknessMap:$t,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Wo&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:_e,alphaHash:Oe,combine:M.combine,mapUv:X&&u(M.map.channel),aoMapUv:Rt&&u(M.aoMap.channel),lightMapUv:St&&u(M.lightMap.channel),bumpMapUv:_t&&u(M.bumpMap.channel),normalMapUv:Et&&u(M.normalMap.channel),displacementMapUv:ft&&u(M.displacementMap.channel),emissiveMapUv:Ut&&u(M.emissiveMap.channel),metalnessMapUv:ee&&u(M.metalnessMap.channel),roughnessMapUv:wt&&u(M.roughnessMap.channel),anisotropyMapUv:Re&&u(M.anisotropyMap.channel),clearcoatMapUv:Z&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&u(M.sheenRoughnessMap.channel),specularMapUv:ne&&u(M.specularMap.channel),specularColorMapUv:xe&&u(M.specularColorMap.channel),specularIntensityMapUv:Q&&u(M.specularIntensityMap.channel),transmissionMapUv:re&&u(M.transmissionMap.channel),thicknessMapUv:$t&&u(M.thicknessMap.channel),alphaMapUv:ge&&u(M.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(Et||Lt),vertexNormals:!!_.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!_.attributes.uv&&(X||ge),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||_.attributes.normal===void 0&&Et===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Gt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:lt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:z.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&tt.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:X&&M.map.isVideoTexture===!0&&mn.getTransfer(M.map.colorSpace)===En,decodeVideoTextureEmissive:Ut&&M.emissiveMap.isVideoTexture===!0&&mn.getTransfer(M.emissiveMap.colorSpace)===En,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ui,flipSided:M.side===bi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:en&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(en&&M.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let tt in M.defines)C.push(tt),C.push(M.defines[tt]);return M.isRawShaderMaterial===!1&&(p(C,M),m(C,M),C.push(i.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function p(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function m(M,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let C=f[M.type],tt;if(C){let J=Fs[C];tt=jd.clone(J.uniforms)}else tt=M.uniforms;return tt}function D(M,C){let tt=h.get(C);return tt!==void 0?++tt.usedTimes:(tt=new o2(i,C,M,s),c.push(tt),h.set(C,tt)),tt}function E(M){if(--M.usedTimes===0){let C=c.indexOf(M);c[C]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function k(M){a.remove(M)}function L(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:D,releaseProgram:E,releaseShaderCache:k,programs:c,dispose:L}}function h2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,g,x,p,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function l(f,u,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let D=a(f,u,g,x,p,m);g.transmission>0?n.push(D):g.transparent===!0?s.push(D):e.push(D)}function c(f,u,g,x,p,m){let v=a(f,u,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||u2),n.length>1&&n.sort(u||_p),s.length>1&&s.sort(u||_p)}function d(){for(let f=t,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function f2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Bt,color:new Xe};break;case"SpotLight":e={position:new Bt,direction:new Bt,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Bt,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Bt,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":e={color:new Xe,position:new Bt,halfWidth:new Bt,halfHeight:new Bt};break}return i[t.id]=e,e}}}function p2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m2=0;function g2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x2(i){let t=new d2,e=p2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Bt);let s=new Bt,r=new yn,o=new yn;function a(c){let h=0,d=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let u=0,g=0,x=0,p=0,m=0,v=0,D=0,E=0,k=0,L=0,M=0,C=0,tt=0,J=0;c.sort(g2);for(let z=0,W=c.length;z<W;z++){let _=c[z],I=_.color,Y=_.intensity,R=_.distance,O=null;if(_.shadow&&_.shadow.map&&(_.shadow.map.texture.format===Lr?O=_.shadow.map.texture:O=_.shadow.map.depthTexture||_.shadow.map.texture),_.isAmbientLight)h+=I.r*Y,d+=I.g*Y,f+=I.b*Y;else if(_.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(_.sh.coefficients[w],Y);J++}else if(_.isSunLight){let w=t.get(_);if(w.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let P=_.shadow,B=e.get(_);B.shadowIntensity=P.intensity,B.shadowBias=P.bias,B.shadowNormalBias=P.normalBias,B.shadowRadius=P.radius,B.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=O;let lt=P.getViewportCount();for(let xt=0;xt<lt;xt++)n.sunShadowMatrix[x+xt]=P.getMatrix(xt),n.sunShadowCascade[x+xt]=P._cascadeData[xt];x+=lt,g++}n.sun[u]=w,u++}else if(_.isDirectionalLight){let w=t.get(_);if(w.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let P=_.shadow,B=e.get(_);B.shadowIntensity=P.intensity,B.shadowBias=P.bias,B.shadowNormalBias=P.normalBias,B.shadowRadius=P.radius,B.shadowMapSize=P.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=_.shadow.matrix,k++}n.directional[p]=w,p++}else if(_.isSpotLight){let w=t.get(_);w.position.setFromMatrixPosition(_.matrixWorld),w.color.copy(I).multiplyScalar(Y),w.distance=R,w.coneCos=Math.cos(_.angle),w.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),w.decay=_.decay,n.spot[v]=w;let P=_.shadow;if(_.map&&(n.spotLightMap[C]=_.map,C++,P.updateMatrices(_),_.castShadow&&tt++),n.spotLightMatrix[v]=P.matrix,_.castShadow){let B=e.get(_);B.shadowIntensity=P.intensity,B.shadowBias=P.bias,B.shadowNormalBias=P.normalBias,B.shadowRadius=P.radius,B.shadowMapSize=P.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=O,M++}v++}else if(_.isRectAreaLight){let w=t.get(_);w.color.copy(I).multiplyScalar(Y),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),n.rectArea[D]=w,D++}else if(_.isPointLight){let w=t.get(_);if(w.color.copy(_.color).multiplyScalar(_.intensity),w.distance=_.distance,w.decay=_.decay,_.castShadow){let P=_.shadow,B=e.get(_);B.shadowIntensity=P.intensity,B.shadowBias=P.bias,B.shadowNormalBias=P.normalBias,B.shadowRadius=P.radius,B.shadowMapSize=P.mapSize,B.shadowCameraNear=P.camera.near,B.shadowCameraFar=P.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=_.shadow.matrix,L++}n.point[m]=w,m++}else if(_.isHemisphereLight){let w=t.get(_);w.skyColor.copy(_.color).multiplyScalar(Y),w.groundColor.copy(_.groundColor).multiplyScalar(Y),n.hemi[E]=w,E++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let q=n.hash;(q.sunLength!==u||q.directionalLength!==p||q.pointLength!==m||q.spotLength!==v||q.rectAreaLength!==D||q.hemiLength!==E||q.numSunShadows!==g||q.numDirectionalShadows!==k||q.numPointShadows!==L||q.numSpotShadows!==M||q.numSpotMaps!==C||q.numLightProbes!==J)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=D,n.point.length=m,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+C-tt,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=tt,n.numLightProbes=J,q.sunLength=u,q.directionalLength=p,q.pointLength=m,q.spotLength=v,q.rectAreaLength=D,q.hemiLength=E,q.numSunShadows=g,q.numDirectionalShadows=k,q.numPointShadows=L,q.numSpotShadows=M,q.numSpotMaps=C,q.numLightProbes=J,n.version=m2++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,D=c.length;v<D;v++){let E=c[v];if(E.isSunLight){let k=n.sun[d];k.direction.setFromMatrixPosition(E.matrixWorld),k.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let k=n.directional[f];k.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(m),f++}else if(E.isSpotLight){let k=n.spot[g];k.position.setFromMatrixPosition(E.matrixWorld),k.position.applyMatrix4(m),k.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let k=n.rectArea[x];k.position.setFromMatrixPosition(E.matrixWorld),k.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),k.halfWidth.applyMatrix4(o),k.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let k=n.point[u];k.position.setFromMatrixPosition(E.matrixWorld),k.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let k=n.hemi[p];k.direction.setFromMatrixPosition(E.matrixWorld),k.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function vp(i){let t=new x2(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vp(i),t.set(s,[a])):r>=o.length?(a=new vp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`,M2=[new Bt(1,0,0),new Bt(-1,0,0),new Bt(0,1,0),new Bt(0,-1,0),new Bt(0,0,1),new Bt(0,0,-1)],b2=[new Bt(0,-1,0),new Bt(0,-1,0),new Bt(0,0,1),new Bt(0,0,-1),new Bt(0,-1,0),new Bt(0,-1,0)],Mp=new yn,nc=new Bt,Zu=new Bt;function S2(i,t,e){let n=new Tr,s=new gn,r=new gn,o=new On,a=new cl,l=new ll,c={},h=e.maxTextureSize,d={[Ir]:bi,[bi]:Ir,[Ui]:Ui},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gn},radius:{value:4}},vertexShader:y2,fragmentShader:v2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Bn;g.setAttribute("position",new xs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new un(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let m=this.type;this.render=function(L,M,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===md&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let tt=i.getRenderTarget(),J=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Qr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=m!==this.type;W&&M.traverse(function(_){_.material&&(Array.isArray(_.material)?_.material.forEach(I=>I.needsUpdate=!0):_.material.needsUpdate=!0)});for(let _=0,I=L.length;_<I;_++){let Y=L[_],R=Y.shadow;if(R===void 0){Ye("WebGLShadowMap:",Y,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let O=R.getFrameExtents();s.multiply(O),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,R.mapSize.y=r.y));let w=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=w,R.map===null||W===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Ho){if(Y.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Yi(s.x,s.y,{format:Lr,type:vs,minFilter:Pi,magFilter:Pi,generateMipmaps:!1}),R.map.texture.name=Y.name+".shadowMap",R.map.depthTexture=new rr(s.x,s.y,is),R.map.depthTexture.name=Y.name+".shadowMapDepth",R.map.depthTexture.format=ir,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=di,R.map.depthTexture.magFilter=di}else Y.isPointLight?(R.map=new sc(s.x),R.map.depthTexture=new Oa(s.x,ys)):(R.map=new Yi(s.x,s.y),R.map.depthTexture=new rr(s.x,s.y,ys)),R.map.depthTexture.name=Y.name+".shadowMap",R.map.depthTexture.format=ir,this.type===jr?(R.map.depthTexture.compareFunction=w?Du:Lu,R.map.depthTexture.minFilter=Pi,R.map.depthTexture.magFilter=Pi):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=di,R.map.depthTexture.magFilter=di);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let P=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();Y.isPointLight!==!0&&R.updateMatrices(Y,C);let B=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:C.layers;for(let lt=0;lt<P;lt++){let xt=R.getCamera(lt);if(Y.isPointLight){let it=R.camera,Pt=R.matrix,At=Y.distance||it.far;At!==it.far&&(it.far=At,it.updateProjectionMatrix()),nc.setFromMatrixPosition(Y.matrixWorld),it.position.copy(nc),Zu.copy(it.position),Zu.add(M2[lt]),it.up.copy(b2[lt]),it.lookAt(Zu),it.updateMatrixWorld(),Pt.makeTranslation(-nc.x,-nc.y,-nc.z),Mp.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Mp,it.coordinateSystem,it.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(R.map),i.clear());let it=R.getViewport(lt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),z.viewport(o)}n=R.getFrustum(lt),E(M,C,xt,Y,B,this.type)}R.isPointLightShadow!==!0&&this.type===Ho&&v(R,C),R.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(tt,J,q)};function v(L,M){let C=t.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null?L.mapPass=new Yi(s.x,s.y,{format:Lr,type:vs}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(M,null,C,f,x,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(M,null,C,u,x,null)}function D(L,M,C,tt){let J=null,q=C.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(q!==void 0)J=q;else if(J=C.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let z=J.uuid,W=M.uuid,_=c[z];_===void 0&&(_={},c[z]=_);let I=_[W];I===void 0&&(I=J.clone(),_[W]=I,M.addEventListener("dispose",k)),J=I}if(J.visible=M.visible,J.wireframe=M.wireframe,tt===Ho?J.side=M.shadowSide!==null?M.shadowSide:M.side:J.side=M.shadowSide!==null?M.shadowSide:d[M.side],J.alphaMap=M.alphaMap,J.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,J.map=M.map,J.clipShadows=M.clipShadows,J.clippingPlanes=M.clippingPlanes,J.clipIntersection=M.clipIntersection,J.displacementMap=M.displacementMap,J.displacementScale=M.displacementScale,J.displacementBias=M.displacementBias,J.wireframeLinewidth=M.wireframeLinewidth,J.linewidth=M.linewidth,C.isPointLight===!0&&J.isMeshDistanceMaterial===!0){let z=i.properties.get(J);z.light=C}return J}function E(L,M,C,tt,J,q){if(L.visible===!1)return;if(L.layers.test(J)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&q===Ho)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,L.matrixWorld);let _=t.update(L),I=L.material;if(Array.isArray(I)){let Y=_.groups;for(let R=0,O=Y.length;R<O;R++){let w=Y[R],P=I[w.materialIndex];if(P&&P.visible){let B=D(L,P,tt,q);L.onBeforeShadow(i,L,M,C,_,B,w),i.renderBufferDirect(C,null,_,B,L,w),L.onAfterShadow(i,L,M,C,_,B,w)}}}else if(I.visible){let Y=D(L,I,tt,q);L.onBeforeShadow(i,L,M,C,_,Y,null),i.renderBufferDirect(C,null,_,Y,L,null),L.onAfterShadow(i,L,M,C,_,Y,null)}}let W=L.children;for(let _=0,I=W.length;_<I;_++)E(W[_],M,C,tt,J,q)}function k(L){L.target.removeEventListener("dispose",k);for(let C in c){let tt=c[C],J=L.target.uuid;J in tt&&(tt[J].dispose(),delete tt[J])}}}function w2(i,t){function e(){let Q=!1,re=new On,$t=null,ve=new On(0,0,0,0);return{setMask:function(ge){$t!==ge&&!Q&&(i.colorMask(ge,ge,ge,ge),$t=ge)},setLocked:function(ge){Q=ge},setClear:function(ge,_e,Oe,en,Zt){Zt===!0&&(ge*=en,_e*=en,Oe*=en),re.set(ge,_e,Oe,en),ve.equals(re)===!1&&(i.clearColor(ge,_e,Oe,en),ve.copy(re))},reset:function(){Q=!1,$t=null,ve.set(-1,0,0,0)}}}function n(){let Q=!1,re=!1,$t=null,ve=null,ge=null;return{setReversed:function(_e){if(re!==_e){let Oe=t.get("EXT_clip_control");_e?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),re=_e;let en=ge;ge=null,this.setClear(en)}},getReversed:function(){return re},setTest:function(_e){_e?Gt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(_e){$t!==_e&&!Q&&(i.depthMask(_e),$t=_e)},setFunc:function(_e){if(re&&(_e=Jd[_e]),ve!==_e){switch(_e){case Xc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Co:i.depthFunc(i.LEQUAL);break;case Zc:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case $c:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=_e}},setLocked:function(_e){Q=_e},setClear:function(_e){ge!==_e&&(ge=_e,re&&(_e=1-_e),i.clearDepth(_e))},reset:function(){Q=!1,$t=null,ve=null,ge=null,re=!1}}}function s(){let Q=!1,re=null,$t=null,ve=null,ge=null,_e=null,Oe=null,en=null,Zt=null;return{setTest:function(Ne){Q||(Ne?Gt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Ne){re!==Ne&&!Q&&(i.stencilMask(Ne),re=Ne)},setFunc:function(Ne,We,we){($t!==Ne||ve!==We||ge!==we)&&(i.stencilFunc(Ne,We,we),$t=Ne,ve=We,ge=we)},setOp:function(Ne,We,we){(_e!==Ne||Oe!==We||en!==we)&&(i.stencilOp(Ne,We,we),_e=Ne,Oe=We,en=we)},setLocked:function(Ne){Q=Ne},setClear:function(Ne){Zt!==Ne&&(i.clearStencil(Ne),Zt=Ne)},reset:function(){Q=!1,re=null,$t=null,ve=null,ge=null,_e=null,Oe=null,en=null,Zt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,p=!1,m=null,v=null,D=null,E=null,k=null,L=null,M=null,C=new Xe(0,0,0),tt=0,J=!1,q=null,z=null,W=null,_=null,I=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,O=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(w)[1]),R=O>=1):w.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),R=O>=2);let P=null,B={},lt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),it=new On().fromArray(lt),Pt=new On().fromArray(xt);function At(Q,re,$t,ve){let ge=new Uint8Array(4),_e=i.createTexture();i.bindTexture(Q,_e),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<$t;Oe++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(re+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return _e}let Ft={};Ft[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Gt(i.DEPTH_TEST),o.setFunc(Co),_t(!1),Et(du),Gt(i.CULL_FACE),Rt(Qr);function Gt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function at(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function Nt(Q,re){return f[Q]!==re?(i.bindFramebuffer(Q,re),f[Q]=re,Q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=re),Q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=re),!0):!1}function X(Q,re){let $t=g,ve=!1;if(Q){$t=u.get(re),$t===void 0&&($t=[],u.set(re,$t));let ge=Q.textures;if($t.length!==ge.length||$t[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Oe=ge.length;_e<Oe;_e++)$t[_e]=i.COLOR_ATTACHMENT0+_e;$t.length=ge.length,ve=!0}}else $t[0]!==i.BACK&&($t[0]=i.BACK,ve=!0);ve&&i.drawBuffers($t)}function G(Q){return x!==Q?(i.useProgram(Q),x=Q,!0):!1}let st={[to]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};st[yd]=i.MIN,st[vd]=i.MAX;let ct={[Md]:i.ZERO,[bd]:i.ONE,[Sd]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(Q,re,$t,ve,ge,_e,Oe,en,Zt,Ne){if(Q===Qr){p===!0&&(at(i.BLEND),p=!1);return}if(p===!1&&(Gt(i.BLEND),p=!0),Q!==gd){if(Q!==m||Ne!==J){if((v!==to||k!==to)&&(i.blendEquation(i.FUNC_ADD),v=to,k=to),Ne)switch(Q){case Wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",Q);break}D=null,E=null,L=null,M=null,C.set(0,0,0),tt=0,m=Q,J=Ne}return}ge=ge||re,_e=_e||$t,Oe=Oe||ve,(re!==v||ge!==k)&&(i.blendEquationSeparate(st[re],st[ge]),v=re,k=ge),($t!==D||ve!==E||_e!==L||Oe!==M)&&(i.blendFuncSeparate(ct[$t],ct[ve],ct[_e],ct[Oe]),D=$t,E=ve,L=_e,M=Oe),(en.equals(C)===!1||Zt!==tt)&&(i.blendColor(en.r,en.g,en.b,Zt),C.copy(en),tt=Zt),m=Q,J=!1}function St(Q,re){Q.side===Ui?at(i.CULL_FACE):Gt(i.CULL_FACE);let $t=Q.side===bi;re&&($t=!$t),_t($t),Q.blending===Wo&&Q.transparent===!1?Rt(Qr):Rt(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let ve=Q.stencilWrite;a.setTest(ve),ve&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Ut(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?Gt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(Q){q!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),q=Q)}function Et(Q){Q!==dd?(Gt(i.CULL_FACE),Q!==z&&(Q===du?i.cullFace(i.BACK):Q===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),z=Q}function ft(Q){Q!==W&&(R&&i.lineWidth(Q),W=Q)}function Ut(Q,re,$t){Q?(Gt(i.POLYGON_OFFSET_FILL),(_!==re||I!==$t)&&(_=re,I=$t,o.getReversed()&&(re=-re,$t=-$t),i.polygonOffset(re,$t))):at(i.POLYGON_OFFSET_FILL)}function ee(Q){Q?Gt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function wt(Q){Q===void 0&&(Q=i.TEXTURE0+Y-1),P!==Q&&(i.activeTexture(Q),P=Q)}function Lt(Q,re,$t){$t===void 0&&(P===null?$t=i.TEXTURE0+Y-1:$t=P);let ve=B[$t];ve===void 0&&(ve={type:void 0,texture:void 0},B[$t]=ve),(ve.type!==Q||ve.texture!==re)&&(P!==$t&&(i.activeTexture($t),P=$t),i.bindTexture(Q,re||Ft[Q]),ve.type=Q,ve.texture=re)}function H(){let Q=B[P];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function ue(){try{i.texSubImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function ie(){try{i.texSubImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Re(){try{i.texStorage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Z(){try{i.texStorage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function S(){try{i.texImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function pt(){try{i.texImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function rt(Q){return d[Q]!==void 0?d[Q]:i.getParameter(Q)}function yt(Q,re){d[Q]!==re&&(i.pixelStorei(Q,re),d[Q]=re)}function Xt(Q){it.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),it.copy(Q))}function Me(Q){Pt.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),Pt.copy(Q))}function Qt(Q,re){let $t=c.get(re);$t===void 0&&($t=new WeakMap,c.set(re,$t));let ve=$t.get(Q);ve===void 0&&(ve=i.getUniformBlockIndex(re,Q.name),i.uniformBlockBinding(re,ve,ve),$t.set(Q,ve))}function ne(Q,re,$t){let ge=c.get(re).get(Q);l[ge]!==$t&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,$t),l[ge]=$t)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},P=null,B={},f={},l={},u=new WeakMap,g=[],x=null,p=!1,m=null,v=null,D=null,E=null,k=null,L=null,M=null,C=new Xe(0,0,0),tt=0,J=!1,q=null,z=null,W=null,_=null,I=null,it.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Gt,disable:at,bindFramebuffer:Nt,drawBuffers:X,useProgram:G,setBlending:Rt,setMaterial:St,setFlipSided:_t,setCullFace:Et,setLineWidth:ft,setPolygonOffset:Ut,setScissorTest:ee,activeTexture:wt,bindTexture:Lt,unbindTexture:H,compressedTexImage2D:he,compressedTexImage3D:Se,texImage2D:S,texImage3D:pt,pixelStorei:yt,getParameter:rt,updateUBOMapping:Qt,uniformBlockBinding:ne,texStorage2D:Re,texStorage3D:Z,texSubImage2D:ue,texSubImage3D:ie,compressedTexSubImage2D:Ge,compressedTexSubImage3D:fe,scissor:Xt,viewport:Me,reset:xe}}function A2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gn,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(Z=>g.delete(Z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(Z,S){return p?new OffscreenCanvas(Z,S):Ta("canvas")}function v(Z,S,pt){let rt=1,yt=Re(Z);if((yt.width>pt||yt.height>pt)&&(rt=pt/Math.max(yt.width,yt.height)),rt<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Xt=Math.floor(rt*yt.width),Me=Math.floor(rt*yt.height);f===void 0&&(f=m(Xt,Me));let Qt=S?m(Xt,Me):f;return Qt.width=Xt,Qt.height=Me,Qt.getContext("2d").drawImage(Z,0,0,Xt,Me),Ye("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Xt+"x"+Me+")."),Qt}else return"data"in Z&&Ye("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),Z;return Z}function D(Z){return Z.generateMipmaps}function E(Z){i.generateMipmap(Z)}function k(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(Z,S,pt,rt,yt,Xt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Me;rt&&(Me=t.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Qt=S;if(S===i.RED&&(pt===i.FLOAT&&(Qt=i.R32F),pt===i.HALF_FLOAT&&(Qt=i.R16F),pt===i.UNSIGNED_BYTE&&(Qt=i.R8),pt===i.UNSIGNED_SHORT&&Me&&(Qt=Me.R16_EXT),pt===i.SHORT&&Me&&(Qt=Me.R16_SNORM_EXT)),S===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Qt=i.R8UI),pt===i.UNSIGNED_SHORT&&(Qt=i.R16UI),pt===i.UNSIGNED_INT&&(Qt=i.R32UI),pt===i.BYTE&&(Qt=i.R8I),pt===i.SHORT&&(Qt=i.R16I),pt===i.INT&&(Qt=i.R32I)),S===i.RG&&(pt===i.FLOAT&&(Qt=i.RG32F),pt===i.HALF_FLOAT&&(Qt=i.RG16F),pt===i.UNSIGNED_BYTE&&(Qt=i.RG8),pt===i.UNSIGNED_SHORT&&Me&&(Qt=Me.RG16_EXT),pt===i.SHORT&&Me&&(Qt=Me.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Qt=i.RG8UI),pt===i.UNSIGNED_SHORT&&(Qt=i.RG16UI),pt===i.UNSIGNED_INT&&(Qt=i.RG32UI),pt===i.BYTE&&(Qt=i.RG8I),pt===i.SHORT&&(Qt=i.RG16I),pt===i.INT&&(Qt=i.RG32I)),S===i.RGB_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Qt=i.RGB8UI),pt===i.UNSIGNED_SHORT&&(Qt=i.RGB16UI),pt===i.UNSIGNED_INT&&(Qt=i.RGB32UI),pt===i.BYTE&&(Qt=i.RGB8I),pt===i.SHORT&&(Qt=i.RGB16I),pt===i.INT&&(Qt=i.RGB32I)),S===i.RGBA_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Qt=i.RGBA8UI),pt===i.UNSIGNED_SHORT&&(Qt=i.RGBA16UI),pt===i.UNSIGNED_INT&&(Qt=i.RGBA32UI),pt===i.BYTE&&(Qt=i.RGBA8I),pt===i.SHORT&&(Qt=i.RGBA16I),pt===i.INT&&(Qt=i.RGBA32I)),S===i.RGB&&(pt===i.UNSIGNED_SHORT&&Me&&(Qt=Me.RGB16_EXT),pt===i.SHORT&&Me&&(Qt=Me.RGB16_SNORM_EXT),pt===i.UNSIGNED_INT_5_9_9_9_REV&&(Qt=i.RGB9_E5),pt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Qt=i.R11F_G11F_B10F)),S===i.RGBA){let ne=Xt?Aa:mn.getTransfer(yt);pt===i.FLOAT&&(Qt=i.RGBA32F),pt===i.HALF_FLOAT&&(Qt=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(Qt=ne===En?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT&&Me&&(Qt=Me.RGBA16_EXT),pt===i.SHORT&&Me&&(Qt=Me.RGBA16_SNORM_EXT),pt===i.UNSIGNED_SHORT_4_4_4_4&&(Qt=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(Qt=i.RGB5_A1)}return(Qt===i.R16F||Qt===i.R32F||Qt===i.RG16F||Qt===i.RG32F||Qt===i.RGBA16F||Qt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Qt}function M(Z,S){let pt;return Z?S===null||S===ys||S===no?pt=i.DEPTH24_STENCIL8:S===is?pt=i.DEPTH32F_STENCIL8:S===Yo&&(pt=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ys||S===no?pt=i.DEPTH_COMPONENT24:S===is?pt=i.DEPTH_COMPONENT32F:S===Yo&&(pt=i.DEPTH_COMPONENT16),pt}function C(Z,S){return D(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==di&&Z.minFilter!==Pi?Math.log2(Math.max(S.width,S.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?S.mipmaps.length:1}function tt(Z){let S=new WeakRef(Z);n.get(Z).__ref=S,g.add(S),x.register(Z,S,S)}function J(Z){let S=n.get(Z).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function q(Z){W(Z.target)}function z(Z){_(Z.target)}function W(Z){Z.removeEventListener("dispose",q),J(Z),Y(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&d.delete(Z)}function _(Z){Z.removeEventListener("dispose",z),J(Z),O(Z)}function I(){for(let Z of g){let S=Z.deref();S!==void 0&&(S.isRenderTarget===!0?_(S):W(S))}g.clear(),d.clear()}function Y(Z){let S=n.get(Z);if(S.__webglInit===void 0)return;let pt=Z.source,rt=u.get(pt);if(rt){let yt=rt[S.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&R(Z),Object.keys(rt).length===0&&u.delete(pt)}n.remove(Z)}function R(Z){let S=n.get(Z);i.deleteTexture(S.__webglTexture);let pt=Z.source,rt=u.get(pt);delete rt[S.__cacheKey],o.memory.textures--}function O(Z){let S=n.get(Z);S.__depthDisposeCallback&&S.__depthDisposeCallback();let pt=Z.depthTexture;if(pt&&pt.renderTarget===Z&&W(pt),Z.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(S.__webglFramebuffer[yt]))for(let Xt=0;Xt<S.__webglFramebuffer[yt].length;Xt++)i.deleteFramebuffer(S.__webglFramebuffer[yt][Xt]);else i.deleteFramebuffer(S.__webglFramebuffer[yt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[yt])}else{if(Array.isArray(S.__webglFramebuffer))for(let yt=0;yt<S.__webglFramebuffer.length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[yt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let yt=0;yt<S.__webglColorRenderbuffer.length;yt++)S.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[yt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=Z.textures;for(let yt=0,Xt=rt.length;yt<Xt;yt++){let Me=n.get(rt[yt]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(rt[yt])}n.remove(Z)}let w=0;function P(){w=0}function B(){return w}function lt(Z){w=Z}function xt(){let Z=w;return Z>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,Z}function it(Z){let S=[];return S.push(Z.wrapS),S.push(Z.wrapT),S.push(Z.wrapR||0),S.push(Z.magFilter),S.push(Z.minFilter),S.push(Z.anisotropy),S.push(Z.internalFormat),S.push(Z.format),S.push(Z.type),S.push(Z.generateMipmaps),S.push(Z.mipmapsAutoUpdate),S.push(Z.premultiplyAlpha),S.push(Z.flipY),S.push(Z.unpackAlignment),S.push(Z.colorSpace),S.join()}function Pt(Z,S){let pt=n.get(Z);if(Z.isVideoTexture&&Ge(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&pt.__version!==Z.version){let rt=Z.image;if(rt===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{St(pt,Z,S);return}}else Z.isExternalTexture&&(pt.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+S)}function At(Z,S){let pt=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&pt.__version!==Z.version){St(pt,Z,S);return}else Z.isExternalTexture&&(pt.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+S)}function Ft(Z,S){let pt=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&pt.__version!==Z.version){St(pt,Z,S);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+S)}function Gt(Z,S){let pt=n.get(Z);if(Z.version>0&&pt.__version!==Z.version){_t(pt,Z,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+S)}let at={[Io]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},Nt={[di]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[Ya]:i.NEAREST_MIPMAP_LINEAR,[Pi]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},X={[zd]:i.NEVER,[Nu]:i.ALWAYS,[Gd]:i.LESS,[Lu]:i.LEQUAL,[Vd]:i.EQUAL,[Du]:i.GEQUAL,[Hd]:i.GREATER,[Wd]:i.NOTEQUAL};function G(Z,S){if(S.type===is&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pi||S.magFilter===wl||S.magFilter===Ya||S.magFilter===ar||S.minFilter===Pi||S.minFilter===wl||S.minFilter===Ya||S.minFilter===ar)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,at[S.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,at[S.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,at[S.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,Nt[S.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,Nt[S.minFilter]),S.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,X[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===di||S.minFilter!==Ya&&S.minFilter!==ar||S.type===is&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function st(Z,S){let pt=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,S.addEventListener("dispose",q),tt(S));let rt=S.source,yt=u.get(rt);yt===void 0&&(yt={},u.set(rt,yt));let Xt=it(S);if(Xt!==Z.__cacheKey){yt[Xt]===void 0&&(yt[Xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,pt=!0),yt[Xt].usedTimes++;let Me=yt[Z.__cacheKey];Me!==void 0&&(yt[Z.__cacheKey].usedTimes--,Me.usedTimes===0&&R(S)),Z.__cacheKey=Xt,Z.__webglTexture=yt[Xt].texture}return pt}function ct(Z,S,pt){return Math.floor(Math.floor(Z/pt)/S)}function Rt(Z,S,pt,rt){let Xt=Z.updateRanges;if(Xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,pt,rt,S.data);else{Xt.sort((Q,re)=>Q.start-re.start);let Me=0;for(let Q=1;Q<Xt.length;Q++){let re=Xt[Me],$t=Xt[Q],ve=re.start+re.count,ge=ct($t.start,S.width,4),_e=ct(re.start,S.width,4);$t.start<=ve+1&&ge===_e&&ct($t.start+$t.count-1,S.width,4)===ge?re.count=Math.max(re.count,$t.start+$t.count-re.start):(++Me,Xt[Me]=$t)}Xt.length=Me+1;let Qt=e.getParameter(i.UNPACK_ROW_LENGTH),ne=e.getParameter(i.UNPACK_SKIP_PIXELS),xe=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Q=0,re=Xt.length;Q<re;Q++){let $t=Xt[Q],ve=Math.floor($t.start/4),ge=Math.ceil($t.count/4),_e=ve%S.width,Oe=Math.floor(ve/S.width),en=ge,Zt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),e.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),e.texSubImage2D(i.TEXTURE_2D,0,_e,Oe,en,Zt,pt,rt,S.data)}Z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Qt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),e.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function St(Z,S,pt){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let yt=st(Z,S),Xt=S.source;e.bindTexture(rt,Z.__webglTexture,i.TEXTURE0+pt);let Me=n.get(Xt);if(Xt.version!==Me.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+pt),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Zt=mn.getPrimaries(mn.workingColorSpace),Ne=S.colorSpace===lr?null:mn.getPrimaries(S.colorSpace),We=S.colorSpace===lr||Zt===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ne=v(S.image,!1,s.maxTextureSize);ne=fe(S,ne);let xe=r.convert(S.format,S.colorSpace),Q=r.convert(S.type),re=L(S.internalFormat,xe,Q,S.normalized,S.colorSpace,S.isVideoTexture);G(rt,S);let $t,ve=S.mipmaps,ge=S.isVideoTexture!==!0,_e=Me.__version===void 0||yt===!0,Oe=Xt.dataReady,en=C(S,ne);if(S.isDepthTexture)re=M(S.format===cr,S.type),_e&&(ge?e.texStorage2D(i.TEXTURE_2D,1,re,ne.width,ne.height):e.texImage2D(i.TEXTURE_2D,0,re,ne.width,ne.height,0,xe,Q,null));else if(S.isDataTexture)if(ve.length>0){ge&&_e&&e.texStorage2D(i.TEXTURE_2D,en,re,ve[0].width,ve[0].height);for(let Zt=0,Ne=ve.length;Zt<Ne;Zt++)$t=ve[Zt],ge?Oe&&e.texSubImage2D(i.TEXTURE_2D,Zt,0,0,$t.width,$t.height,xe,Q,$t.data):e.texImage2D(i.TEXTURE_2D,Zt,re,$t.width,$t.height,0,xe,Q,$t.data);S.generateMipmaps=!1}else ge?(_e&&e.texStorage2D(i.TEXTURE_2D,en,re,ne.width,ne.height),Oe&&Rt(S,ne,xe,Q)):e.texImage2D(i.TEXTURE_2D,0,re,ne.width,ne.height,0,xe,Q,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ge&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,en,re,ve[0].width,ve[0].height,ne.depth);for(let Zt=0,Ne=ve.length;Zt<Ne;Zt++)if($t=ve[Zt],S.format!==Ms)if(xe!==null)if(ge){if(Oe)if(S.layerUpdates.size>0){let We=Gu($t.width,$t.height,S.format,S.type);for(let we of S.layerUpdates){let pn=$t.data.subarray(we*We/$t.data.BYTES_PER_ELEMENT,(we+1)*We/$t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Zt,0,0,we,$t.width,$t.height,1,xe,pn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Zt,0,0,0,$t.width,$t.height,ne.depth,xe,$t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Zt,re,$t.width,$t.height,ne.depth,0,$t.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Oe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Zt,0,0,0,$t.width,$t.height,ne.depth,xe,Q,$t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Zt,re,$t.width,$t.height,ne.depth,0,xe,Q,$t.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ge&&_e&&e.texStorage2D(i.TEXTURE_2D,en,re,ve[0].width,ve[0].height);for(let Zt=0,Ne=ve.length;Zt<Ne;Zt++)$t=ve[Zt],S.format!==Ms?xe!==null?ge?Oe&&e.compressedTexSubImage2D(i.TEXTURE_2D,Zt,0,0,$t.width,$t.height,xe,$t.data):e.compressedTexImage2D(i.TEXTURE_2D,Zt,re,$t.width,$t.height,0,$t.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Oe&&e.texSubImage2D(i.TEXTURE_2D,Zt,0,0,$t.width,$t.height,xe,Q,$t.data):e.texImage2D(i.TEXTURE_2D,Zt,re,$t.width,$t.height,0,xe,Q,$t.data)}else if(S.isDataArrayTexture)if(ge){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,en,re,ne.width,ne.height,ne.depth),Oe)if(S.layerUpdates.size>0){let Zt=Gu(ne.width,ne.height,S.format,S.type);for(let Ne of S.layerUpdates){let We=ne.data.subarray(Ne*Zt/ne.data.BYTES_PER_ELEMENT,(Ne+1)*Zt/ne.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,ne.width,ne.height,1,xe,Q,We)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,Q,ne.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ne.width,ne.height,ne.depth,0,xe,Q,ne.data);else if(S.isData3DTexture)ge?(_e&&e.texStorage3D(i.TEXTURE_3D,en,re,ne.width,ne.height,ne.depth),Oe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,Q,ne.data)):e.texImage3D(i.TEXTURE_3D,0,re,ne.width,ne.height,ne.depth,0,xe,Q,ne.data);else if(S.isFramebufferTexture){if(_e)if(ge)e.texStorage2D(i.TEXTURE_2D,en,re,ne.width,ne.height);else{let Zt=ne.width,Ne=ne.height;for(let We=0;We<en;We++)e.texImage2D(i.TEXTURE_2D,We,re,Zt,Ne,0,xe,Q,null),Zt>>=1,Ne>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Zt=i.canvas;if(Zt.hasAttribute("layoutsubtree")||Zt.setAttribute("layoutsubtree","true"),ne.parentNode!==Zt){Zt.appendChild(ne),d.add(S),Zt.onpaint=Ne=>{let We=Ne.changedElements;for(let we of d)We.includes(we.image)&&(we.needsUpdate=!0)},Zt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let We=i.RGBA,we=i.RGBA,pn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,We,we,pn,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(ge&&_e){let Zt=Re(ve[0]);e.texStorage2D(i.TEXTURE_2D,en,re,Zt.width,Zt.height)}for(let Zt=0,Ne=ve.length;Zt<Ne;Zt++)$t=ve[Zt],ge?Oe&&e.texSubImage2D(i.TEXTURE_2D,Zt,0,0,xe,Q,$t):e.texImage2D(i.TEXTURE_2D,Zt,re,xe,Q,$t);S.generateMipmaps=!1}else if(ge){if(_e){let Zt=Re(ne);e.texStorage2D(i.TEXTURE_2D,en,re,Zt.width,Zt.height)}Oe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Q,ne)}else e.texImage2D(i.TEXTURE_2D,0,re,xe,Q,ne);D(S)&&S.mipmapsAutoUpdate===!0&&E(rt),Me.__version=Xt.version,S.onUpdate&&S.onUpdate(S)}Z.__version=S.version}function _t(Z,S,pt){if(S.image.length!==6)return;let rt=st(Z,S),yt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+pt);let Xt=n.get(yt);if(yt.version!==Xt.__version||rt===!0){e.activeTexture(i.TEXTURE0+pt);let Me=mn.getPrimaries(mn.workingColorSpace),Qt=S.colorSpace===lr?null:mn.getPrimaries(S.colorSpace),ne=S.colorSpace===lr||Me===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,re=[];for(let we=0;we<6;we++)!xe&&!Q?re[we]=v(S.image[we],!0,s.maxCubemapSize):re[we]=Q?S.image[we].image:S.image[we],re[we]=fe(S,re[we]);let $t=re[0],ve=r.convert(S.format,S.colorSpace),ge=r.convert(S.type),_e=L(S.internalFormat,ve,ge,S.normalized,S.colorSpace),Oe=S.isVideoTexture!==!0,en=Xt.__version===void 0||rt===!0,Zt=yt.dataReady,Ne=C(S,$t);G(i.TEXTURE_CUBE_MAP,S);let We;if(S.isDepthTexture){if(_e=M(S.format===cr,S.type),en)if(Oe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,$t.width,$t.height);else for(let we=0;we<6;we++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,_e,$t.width,$t.height,0,ve,ge,null)}else if(xe){Oe&&en&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,_e,$t.width,$t.height);for(let we=0;we<6;we++){We=re[we].mipmaps;for(let pn=0;pn<We.length;pn++){let Yn=We[pn];S.format!==Ms?ve!==null?Oe?Zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn,0,0,Yn.width,Yn.height,ve,Yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn,_e,Yn.width,Yn.height,0,Yn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn,0,0,Yn.width,Yn.height,ve,ge,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn,_e,Yn.width,Yn.height,0,ve,ge,Yn.data)}}}else{if(We=S.mipmaps,Oe&&en){We.length>0&&Ne++;let we=Re(re[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,_e,we.width,we.height)}for(let we=0;we<6;we++)if(Q){Oe?Zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re[we].width,re[we].height,ve,ge,re[we].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,_e,re[we].width,re[we].height,0,ve,ge,re[we].data);for(let pn=0;pn<We.length;pn++){let zi=We[pn].image[we].image;Oe?Zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn+1,0,0,zi.width,zi.height,ve,ge,zi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn+1,_e,zi.width,zi.height,0,ve,ge,zi.data)}}else{Oe?Zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ve,ge,re[we]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,_e,ve,ge,re[we]);for(let pn=0;pn<We.length;pn++){let Yn=We[pn];Oe?Zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn+1,0,0,ve,ge,Yn.image[we]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,pn+1,_e,ve,ge,Yn.image[we])}}}D(S)&&S.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Xt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}Z.__version=S.version}function Et(Z,S,pt,rt,yt,Xt){let Me=r.convert(pt.format,pt.colorSpace),Qt=r.convert(pt.type),ne=L(pt.internalFormat,Me,Qt,pt.normalized,pt.colorSpace),xe=n.get(S),Q=n.get(pt);if(Q.__renderTarget=S,!xe.__hasExternalTextures){let re=Math.max(1,S.width>>Xt),$t=Math.max(1,S.height>>Xt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Xt,ne,re,$t,S.depth,0,Me,Qt,null):e.texImage2D(yt,Xt,ne,re,$t,0,Me,Qt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,yt,Q.__webglTexture,0,ue(S)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,yt,Q.__webglTexture,Xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(Z,S,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),S.depthBuffer){let rt=S.depthTexture,yt=rt&&rt.isDepthTexture?rt.type:null,Xt=M(S.stencilBuffer,yt),Me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(S),Xt,S.width,S.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(S),Xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Z)}else{let rt=S.textures;for(let yt=0;yt<rt.length;yt++){let Xt=rt[yt],Me=r.convert(Xt.format,Xt.colorSpace),Qt=r.convert(Xt.type),ne=L(Xt.internalFormat,Me,Qt,Xt.normalized,Xt.colorSpace);ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(S),ne,S.width,S.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(S),ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(Z,S,pt){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(S.depthTexture);yt.__renderTarget=S;let Xt=rt?S.depthTexture.image[0]:S.depthTexture.image;(!yt.__webglTexture||Xt.width!==S.width||Xt.height!==S.height)&&(Xt.width=S.width,Xt.height=S.height,S.depthTexture.needsUpdate=!0),rt?Gt(S.depthTexture,0):Pt(S.depthTexture,0);let Me=yt.__webglTexture,Qt=ue(S),ne=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+pt:i.TEXTURE_2D,xe=S.depthTexture.format===cr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ir)ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ne,Me,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ne,Me,0);else if(S.depthTexture.format===cr)ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ne,Me,0,Qt):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ne,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(Z){let S=n.get(Z),pt=Z.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==Z.depthTexture){let rt=Z.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let yt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",yt)};rt.addEventListener("dispose",yt),S.__depthDisposeCallback=yt}S.__boundDepthTexture=rt}if(Z.depthTexture&&!S.__autoAllocateDepthBuffer)if(pt)for(let rt=0;rt<6;rt++)Ut(S.__webglFramebuffer[rt],Z,rt);else Z.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],Z,0):Ut(S.__webglFramebuffer,Z,0);else if(pt){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),ft(S.__webglDepthbuffer[rt],Z,!1);else{let yt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Xt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ft(S.__webglDepthbuffer,Z,!1);else{let yt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(Z,S,pt){let rt=n.get(Z);S!==void 0&&Et(rt.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&ee(Z)}function Lt(Z){let S=Z.texture,pt=n.get(Z),rt=n.get(S);Z.addEventListener("dispose",z),tt(Z);let yt=Z.textures,Xt=Z.isWebGLCubeRenderTarget===!0,Me=yt.length>1;if(Me||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),Xt){pt.__webglFramebuffer=[];for(let Qt=0;Qt<6;Qt++)if(S.mipmaps.length>0){pt.__webglFramebuffer[Qt]=[];for(let ne=0;ne<S.mipmaps.length;ne++)pt.__webglFramebuffer[Qt][ne]=i.createFramebuffer()}else pt.__webglFramebuffer[Qt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){pt.__webglFramebuffer=[];for(let Qt=0;Qt<S.mipmaps.length;Qt++)pt.__webglFramebuffer[Qt]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Qt=0,ne=yt.length;Qt<ne;Qt++){let xe=n.get(yt[Qt]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(Z.samples>0&&ie(Z)===!1){pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let Qt=0;Qt<yt.length;Qt++){let ne=yt[Qt];pt.__webglColorRenderbuffer[Qt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[Qt]);let xe=r.convert(ne.format,ne.colorSpace),Q=r.convert(ne.type),re=L(ne.internalFormat,xe,Q,ne.normalized,ne.colorSpace,Z.isXRRenderTarget===!0),$t=ue(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,re,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Qt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(pt.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),G(i.TEXTURE_CUBE_MAP,S);for(let Qt=0;Qt<6;Qt++)if(S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)Et(pt.__webglFramebuffer[Qt][ne],Z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,ne);else Et(pt.__webglFramebuffer[Qt],Z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0);D(S)?E(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Me){for(let Qt=0,ne=yt.length;Qt<ne;Qt++){let xe=yt[Qt],Q=n.get(xe),re=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(re=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(re,Q.__webglTexture),G(re,xe),Et(pt.__webglFramebuffer,Z,xe,i.COLOR_ATTACHMENT0+Qt,re,0),D(xe)&&E(re)}e.unbindTexture()}else{let Qt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(Qt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Qt,rt.__webglTexture),G(Qt,S),S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)Et(pt.__webglFramebuffer[ne],Z,S,i.COLOR_ATTACHMENT0,Qt,ne);else Et(pt.__webglFramebuffer,Z,S,i.COLOR_ATTACHMENT0,Qt,0);D(S)?E(Qt):S.mipmaps.length>0&&i.texParameteri(Qt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&ee(Z)}function H(Z){let S=Z.textures;for(let pt=0,rt=S.length;pt<rt;pt++){let yt=S[pt];if(D(yt)&&yt.mipmapsAutoUpdate===!0){let Xt=k(Z),Me=n.get(yt).__webglTexture;e.bindTexture(Xt,Me),E(Xt),e.unbindTexture()}}}let he=[];function Se(Z){if(Z.samples>0){if(ie(Z)===!1){let S=Z.textures,pt=Z.width,rt=Z.height,yt=i.COLOR_BUFFER_BIT,Xt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(Z),Qt=S.length>1;if(Qt)for(let xe=0;xe<S.length;xe++)e.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Qt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);let Q=n.get(S[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,pt,rt,0,0,pt,rt,yt,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+xe),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&he.push(Xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Qt)for(let xe=0;xe<S.length;xe++){e.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);let Q=n.get(S[xe]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let S=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ue(Z){return Math.min(s.maxSamples,Z.samples)}function ie(Z){let S=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ge(Z){let S=o.render.frame;h.get(Z)!==S&&(h.set(Z,S),Z.update())}function fe(Z,S){let pt=Z.colorSpace,rt=Z.format,yt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||pt!==wa&&pt!==lr&&(mn.getTransfer(pt)===En?(rt!==Ms||yt!==Fi)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",pt)),S}function Re(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=P,this.getTextureUnits=B,this.setTextureUnits=lt,this.setTexture2D=Pt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=Gt,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ie,this.dispose=I}function T2(i,t){function e(n,s=lr){let r,o=mn.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===Yo)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===is)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===Ms)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===Lr)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===$a||n===Ka)if(o===En)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===ja||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return o===En?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return o===En?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===ih||n===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nh)return o===En?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===oh||n===Qa||n===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R2=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ji({vertexShader:E2,fragmentShader:R2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends Cs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",p=new ef,m={},v=e.getContextAttributes(),D=null,E=null,k=[],L=[],M=new gn,C=null,tt=null,J=new Ai;J.viewport=new On;let q=new Ai;q.viewport=new On;let z=[J,q],W=new vl,_=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Pt=k[it];return Pt===void 0&&(Pt=new No,k[it]=Pt),Pt.getTargetRaySpace()},this.getControllerGrip=function(it){let Pt=k[it];return Pt===void 0&&(Pt=new No,k[it]=Pt),Pt.getGripSpace()},this.getHand=function(it){let Pt=k[it];return Pt===void 0&&(Pt=new No,k[it]=Pt),Pt.getHandSpace()};function Y(it){let Pt=L.indexOf(it.inputSource);if(Pt===-1)return;let At=k[Pt];At!==void 0&&(At.update(it.inputSource,it.frame,c||o),At.dispatchEvent({type:it.type,data:it.inputSource}))}function R(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",O);for(let it=0;it<k.length;it++){let Pt=L[it];Pt!==null&&(L[it]=null,k[it].disconnect(Pt))}_=null,I=null,p.reset();for(let it in m)delete m[it];if(t.setRenderTarget(D),u=null,f=null,d=null,s=null,E=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(M.width,M.height,!1),tt!==null){let it=tt.camera;it.fov=tt.fov,it.zoom=tt.zoom,it.updateProjectionMatrix(),tt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",R),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,Gt=null;v.depth&&(Gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?cr:ir,Ft=v.stencil?no:ys);let at={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Yi(f.textureWidth,f.textureHeight,{format:Ms,type:Fi,depthTexture:new rr(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Yi(u.framebufferWidth,u.framebufferHeight,{format:Ms,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(it){for(let Pt=0;Pt<it.removed.length;Pt++){let At=it.removed[Pt],Ft=L.indexOf(At);Ft>=0&&(L[Ft]=null,k[Ft].disconnect(At))}for(let Pt=0;Pt<it.added.length;Pt++){let At=it.added[Pt],Ft=L.indexOf(At);if(Ft===-1){for(let at=0;at<k.length;at++)if(at>=L.length){L.push(At),Ft=at;break}else if(L[at]===null){L[at]=At,Ft=at;break}if(Ft===-1)break}let Gt=k[Ft];Gt&&Gt.connect(At)}}function w(it,Pt){Pt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Pt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Pt=it.near,At=it.far;p.texture!==null&&(p.depthNear>0&&(Pt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),W.near=q.near=J.near=Pt,W.far=q.far=J.far=At,(_!==W.near||I!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),_=W.near,I=W.far),W.layers.mask=it.layers.mask|6,J.layers.mask=W.layers.mask&-5,q.layers.mask=W.layers.mask&-3;let Ft=it.parent,Gt=W.cameras;w(W,Ft);for(let at=0;at<Gt.length;at++)w(Gt[at],Ft);W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),tt===null&&it.isPerspectiveCamera&&(tt={camera:it,fov:it.fov,zoom:it.zoom}),P(it,W,Ft)};function P(it,Pt,At){At===null?it.matrix.copy(Pt.matrixWorld):(it.matrix.copy(At.matrixWorld),it.matrix.invert(),it.matrix.multiply(Pt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Pt.projectionMatrix),it.projectionMatrixInverse.copy(Pt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ea*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(it){return m[it]};let B=null;function lt(it,Pt){if(h=Pt.getViewerPose(c||o),g=Pt,h!==null){let At=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let Ft=!1;At.length!==W.cameras.length&&(W.cameras.length=0,Ft=!0);for(let X=0;X<At.length;X++){let G=At[X],st=null;if(u!==null)st=u.getViewport(G);else{let Rt=d.getViewSubImage(f,G);st=Rt.viewport,X===0&&(t.setRenderTargetTextures(E,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(E))}let ct=z[X];ct===void 0&&(ct=new Ai,ct.layers.enable(X),ct.viewport=new On,z[X]=ct),ct.matrix.fromArray(G.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(G.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(st.x,st.y,st.width,st.height),X===0&&(W.matrix.copy(ct.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ft===!0&&W.cameras.push(ct)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let X=d.getDepthInformation(At[0]);X&&X.isValid&&X.texture&&p.init(X,s.renderState)}if(Gt&&Gt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let X=0;X<At.length;X++){let G=At[X].camera;if(G){let st=m[G];st||(st=new Ba,m[G]=st);let ct=d.getCameraImage(G);st.sourceTexture=ct}}}}for(let At=0;At<k.length;At++){let Ft=L[At],Gt=k[At];Ft!==null&&Gt!==void 0&&Gt.update(Ft,Pt,c||o)}B&&B(it,Pt),Pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pt}),g=null}let xt=new bp;xt.setAnimationLoop(lt),this.setAnimationLoop=function(it){B=it},this.dispose=function(){}}},C2=new yn,Lp=new Qe;Lp.set(-1,0,0,0,1,0,0,0,1);function I2(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,D,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,D):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),D=v.envMap,E=v.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(E)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,D){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=D*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P2(i,t,e,n){let s={},r={};function o(v,D){let E=D.program;n.uniformBlockBinding(v,E,s[v.id])}function a(v,D){let E=s[v.id];E===void 0&&(g(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",p));let k=D.program;n.updateUBOMapping(v,k);let L=t.render.frame;r[v.id]!==L&&(c(v),r[v.id]=L)}function l(v){let D=i.createBuffer(),E=v.__size,k=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,E,k),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(v){let D=s[v.id],E=v.uniforms,k=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let L=0,M=E.length;L<M;L++){let C=E[L];if(Array.isArray(C))for(let tt=0,J=C.length;tt<J;tt++)h(C[tt],L,tt,k);else h(C,L,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,D,E,k){if(f(v,D,E,k)===!0){let L=v.__offset,M=v.value;if(Array.isArray(M)){let C=0;for(let tt=0;tt<M.length;tt++){let J=M[tt],q=x(J,!0);d(J,v.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,v.__data)}}function d(v,D,E){typeof v=="number"||typeof v=="boolean"?D[E]=v:v.isMatrix3?(D[E]=v.elements[0],D[E+1]=v.elements[1],D[E+2]=v.elements[2],D[E+3]=0,D[E+4]=v.elements[3],D[E+5]=v.elements[4],D[E+6]=v.elements[5],D[E+7]=0,D[E+8]=v.elements[6],D[E+9]=v.elements[7],D[E+10]=v.elements[8],D[E+11]=0):ArrayBuffer.isView(v)?D.set(v.subarray(0,D.length-E),E):v.toArray(D,E)}function f(v,D,E,k){let L=v.value,M=D+"_"+E;if(Array.isArray(L)){k[M]===void 0&&(k[M]=[]);let C=k[M],tt=!1;for(let J=0;J<L.length;J++)u(L[J],C,J)===!0&&(tt=!0);return tt}return u(L,k,M)}function u(v,D,E){if(D[E]===void 0)return typeof v=="number"||typeof v=="boolean"?D[E]=v:ArrayBuffer.isView(v)?D[E]=v.slice():D[E]=v.clone(),!0;{let k=D[E];if(typeof v=="number"||typeof v=="boolean"){if(k!==v)return D[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(k.equals(v)===!1)return k.copy(v),!0}}return!1}function g(v){let D=v.uniforms,E=0,k=16;for(let M=0,C=D.length;M<C;M++){let tt=Array.isArray(D[M])?D[M]:[D[M]];for(let J=0,q=tt.length;J<q;J++){let z=tt[J],W=Array.isArray(z.value)?z.value:[z.value],_=Array.isArray(D[M])||Array.isArray(z.value),I=E;for(let R=0,O=W.length;R<O;R++){let w=W[R],P=x(w,_),B=E%k,lt=B%P.boundary,xt=B+lt;E+=lt,xt!==0&&k-xt<P.storage&&(E+=k-xt),R===0&&(I=E),E+=P.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((E-I)/Float32Array.BYTES_PER_ELEMENT),z.__offset=I}}let L=E%k;return L>0&&(E+=k-L),v.__size=E,v.__cache={},this}function x(v,D){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),D===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(v){let D=v.target;D.removeEventListener("dispose",p),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var L2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Us=null;function D2(){return Us===null&&(Us=new Na(L2,16,16,Lr,vs),Us.name="DFG_LUT",Us.minFilter=Pi,Us.magFilter=Pi,Us.wrapS=Rs,Us.wrapT=Rs,Us.generateMipmaps=!1,Us.needsUpdate=!0),Us}var uh=class{constructor(t={}){let{canvas:e=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Fi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=u,p=new Set([Pl,Il,Cl]),m=new Set([Fi,ys,Yo,no,Tl,El]),v=new Uint32Array(4),D=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},k=null,L=null,M=[],C=[],tt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let J=this,q=!1,z=null,W=null,_=null,I=null;this._outputColorSpace=Mi;let Y=0,R=0,O=null,w=-1,P=null,B=new On,lt=new On,xt=null,it=new Xe(0),Pt=0,At=e.width,Ft=e.height,Gt=1,at=null,Nt=null,X=new On(0,0,At,Ft),G=new On(0,0,At,Ft),st=!1,ct=new Tr,Rt=new il,St=!1,_t=!1,Et=new yn,ft=new Bt,Ut=new On,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Lt(){return O===null?Gt:1}let H=n;function he(N,ht){return e.getContext(N,ht)}let Se,ue,ie,Ge,fe,Re,Z,S,pt,rt,yt,Xt,Me,Qt,ne,xe,Q,re,$t,ve,ge,_e,Oe;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ne,!1),e.addEventListener("webglcontextrestored",We,!1),e.addEventListener("webglcontextcreationerror",we,!1),H===null){let ht="webgl2";if(H=he(ht,N),H===null)throw he(ht)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}en()}catch(N){throw e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",We,!1),e.removeEventListener("webglcontextcreationerror",we,!1),$e("WebGLRenderer: "+N.message),N}function en(){Se=new Wg(H),Se.init(),ge=new T2(H,Se),ue=new Dg(H,Se,t,ge),ie=new w2(H,Se),ue.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),W=H.createFramebuffer(),_=H.createFramebuffer(),I=H.createFramebuffer(),Ge=new Yg(H),fe=new h2,Re=new A2(H,Se,ie,fe,ue,ge,Ge),Z=new Hg(J),S=new J0(H),_e=new Pg(H,S),pt=new Xg(H,S,Ge,_e),rt=new Jg(H,pt,S,_e,Ge),re=new Zg(H,ue,Re),ne=new Ng(fe),yt=new l2(J,Z,Se,ue,_e,ne),Xt=new I2(J,fe),Me=new f2,Qt=new _2(Se),Q=new Ig(J,Z,ie,rt,g,l),xe=new S2(J,rt,ue),Oe=new P2(H,Ge,ue,ie),$t=new Lg(H,Se,Ge),ve=new qg(H,Se,Ge),Ge.programs=yt.programs,J.capabilities=ue,J.extensions=Se,J.properties=fe,J.renderLists=Me,J.shadowMap=xe,J.state=ie,J.info=Ge}x!==Fi&&(tt=new Kg(x,e.width,e.height,a,s,r));let Zt=new nf(J,H);this.xr=Zt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let N=Se.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Se.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(N){N!==void 0&&(Gt=N,this.setSize(At,Ft,!1))},this.getSize=function(N){return N.set(At,Ft)},this.setSize=function(N,ht,qt=!0){if(Zt.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}At=N,Ft=ht,e.width=Math.floor(N*Gt),e.height=Math.floor(ht*Gt),qt===!0&&(e.style.width=N+"px",e.style.height=ht+"px"),tt!==null&&tt.setSize(e.width,e.height),this.setViewport(0,0,N,ht)},this.getDrawingBufferSize=function(N){return N.set(At*Gt,Ft*Gt).floor()},this.setDrawingBufferSize=function(N,ht,qt){At=N,Ft=ht,Gt=qt,e.width=Math.floor(N*qt),e.height=Math.floor(ht*qt),this.setViewport(0,0,N,ht)},this.setEffects=function(N){if(x===Fi){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let ht=0;ht<N.length;ht++)if(N[ht].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(B)},this.getViewport=function(N){return N.copy(X)},this.setViewport=function(N,ht,qt,Ot){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,ht,qt,Ot),ie.viewport(B.copy(X).multiplyScalar(Lt()).round())},this.getScissor=function(N){return N.copy(G)},this.setScissor=function(N,ht,qt,Ot){N.isVector4?G.set(N.x,N.y,N.z,N.w):G.set(N,ht,qt,Ot),ie.scissor(lt.copy(G).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(N){ie.setScissorTest(st=N)},this.setOpaqueSort=function(N){at=N},this.setTransparentSort=function(N){Nt=N},this.getClearColor=function(N){return N.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(N=!0,ht=!0,qt=!0){let Ot=0;if(N){let kt=!1;if(O!==null){let ye=O.texture.format;kt=p.has(ye)}if(kt){let ye=O.texture.type,Te=m.has(ye),pe=Q.getClearColor(),Ee=Q.getClearAlpha(),Ue=pe.r,je=pe.g,cn=pe.b;Te?(v[0]=Ue,v[1]=je,v[2]=cn,v[3]=Ee,H.clearBufferuiv(H.COLOR,0,v)):(D[0]=Ue,D[1]=je,D[2]=cn,D[3]=Ee,H.clearBufferiv(H.COLOR,0,D))}else Ot|=H.COLOR_BUFFER_BIT}ht&&(Ot|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),qt&&(Ot|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ot!==0&&H.clear(Ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),z=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",We,!1),e.removeEventListener("webglcontextcreationerror",we,!1),Q.dispose(),Me.dispose(),Qt.dispose(),Re.dispose(),fe.dispose(),Z.dispose(),rt.dispose(),pt.dispose(),_e.dispose(),Oe.dispose(),yt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",nn),Zt.removeEventListener("sessionend",oo),qs.stop()};function Ne(N){N.preventDefault(),Fu("WebGLRenderer: Context Lost."),q=!0}function We(){Fu("WebGLRenderer: Context Restored."),q=!1;let N=Ge.autoReset,ht=xe.enabled,qt=xe.autoUpdate,Ot=xe.needsUpdate,kt=xe.type;en(),Ge.autoReset=N,xe.enabled=ht,xe.autoUpdate=qt,xe.needsUpdate=Ot,xe.type=kt}function we(N){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pn(N){let ht=N.target;ht.removeEventListener("dispose",pn),Yn(ht)}function Yn(N){zi(N),fe.remove(N)}function zi(N){let ht=fe.get(N).programs;ht!==void 0&&(ht.forEach(function(qt){yt.releaseProgram(qt)}),N.isShaderMaterial&&yt.releaseShaderCache(N))}this.renderBufferDirect=function(N,ht,qt,Ot,kt,ye){ht===null&&(ht=ee);let Te=kt.isMesh&&kt.matrixWorld.determinantAffine()<0,pe=zr(N,ht,qt,Ot,kt);ie.setMaterial(Ot,Te);let Ee=qt.index,Ue=1;if(Ot.wireframe===!0){if(Ee=pt.getWireframeAttribute(qt),Ee===void 0)return;Ue=2}let je=qt.drawRange,cn=qt.attributes.position,Pe=je.start*Ue,rn=(je.start+je.count)*Ue;ye!==null&&(Pe=Math.max(Pe,ye.start*Ue),rn=Math.min(rn,(ye.start+ye.count)*Ue)),Ee!==null?(Pe=Math.max(Pe,0),rn=Math.min(rn,Ee.count)):cn!=null&&(Pe=Math.max(Pe,0),rn=Math.min(rn,cn.count));let Pn=rn-Pe;if(Pn<0||Pn===1/0)return;_e.setup(kt,Ot,pe,qt,Ee);let Sn,Tn=$t;if(Ee!==null&&(Sn=S.get(Ee),Tn=ve,Tn.setIndex(Sn)),kt.isMesh)Ot.wireframe===!0?(ie.setLineWidth(Ot.wireframeLinewidth*Lt()),Tn.setMode(H.LINES)):Tn.setMode(H.TRIANGLES);else if(kt.isLine){let Hn=Ot.linewidth;Hn===void 0&&(Hn=1),ie.setLineWidth(Hn*Lt()),kt.isLineSegments?Tn.setMode(H.LINES):kt.isLineLoop?Tn.setMode(H.LINE_LOOP):Tn.setMode(H.LINE_STRIP)}else kt.isPoints?Tn.setMode(H.POINTS):kt.isSprite&&Tn.setMode(H.TRIANGLES);if(kt.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Tn.renderMultiDraw(kt._multiDrawStarts,kt._multiDrawCounts,kt._multiDrawCount);else{let Hn=kt._multiDrawStarts,Le=kt._multiDrawCounts,ti=kt._multiDrawCount,fn=Ee?S.get(Ee).bytesPerElement:1,Gi=fe.get(Ot).currentProgram.getUniforms();for(let Wn=0;Wn<ti;Wn++)Gi.setValue(H,"_gl_DrawID",Wn),Tn.render(Hn[Wn]/fn,Le[Wn])}else if(kt.isInstancedMesh)Tn.renderInstances(Pe,Pn,kt.count);else if(qt.isInstancedBufferGeometry){let Hn=qt._maxInstanceCount!==void 0?qt._maxInstanceCount:1/0,Le=Math.min(qt.instanceCount,Hn);Tn.renderInstances(Pe,Pn,Le)}else Tn.render(Pe,Pn)};function Ws(N,ht,qt,Ot){z!==null&&N.isNodeMaterial&&z.setObject(Ot,N),St===!0&&ne.setState(N,qt,!1),N.transparent===!0&&N.side===Ui&&N.forceSinglePass===!1?(N.side=bi,N.needsUpdate=!0,pr(N,ht,Ot),N.side=Ir,N.needsUpdate=!0,pr(N,ht,Ot),N.side=Ui):pr(N,ht,Ot)}this.compile=function(N,ht,qt=null){qt===null&&(qt=N),z!==null&&z.renderStart(N,ht,qt),L=Qt.get(qt),L.init(ht),C.push(L),qt.traverseVisible(function(kt){kt.isLight&&kt.layers.test(ht.layers)&&(L.pushLight(kt),kt.castShadow&&L.pushShadow(kt))}),N!==qt&&N.traverseVisible(function(kt){kt.isLight&&kt.layers.test(ht.layers)&&(L.pushLight(kt),kt.castShadow&&L.pushShadow(kt))}),L.setupLights(),z!==null&&z.updateLights(L.state.lightsArray),_t=this.localClippingEnabled,St=ne.init(this.clippingPlanes,_t),St===!0&&ne.setGlobalState(this.clippingPlanes,ht),z!==null&&xe.render(L.state.shadowsArray,qt,ht);let Ot=new Set;return N.traverse(function(kt){if(!(kt.isMesh||kt.isPoints||kt.isLine||kt.isSprite))return;let ye=kt.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let pe=ye[Te];Ws(pe,qt,ht,kt),Ot.add(pe)}else Ws(ye,qt,ht,kt),Ot.add(ye)}),L=C.pop(),z!==null&&z.renderEnd(),Ot},this.compileAsync=function(N,ht,qt=null){let Ot=this.compile(N,ht,qt);return new Promise(kt=>{function ye(){if(Ot.forEach(function(Te){let Ee=fe.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&Ot.delete(Te)}),Ot.size===0){kt(N);return}setTimeout(ye,10)}Se.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Xs=null;function Br(N){Xs&&Xs(N)}function nn(){qs.stop()}function oo(){qs.start()}let qs=new bp;qs.setAnimationLoop(Br),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(N){Xs=N,Zt.setAnimationLoop(N),N===null?qs.stop():qs.start()},Zt.addEventListener("sessionstart",nn),Zt.addEventListener("sessionend",oo),this.render=function(N,ht){if(ht!==void 0&&ht.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;z!==null&&z.renderStart(N,ht);let qt=Zt.enabled===!0&&Zt.isPresenting===!0,Ot=tt!==null&&(O===null||qt)&&tt.begin(J,O);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(ht),ht=Zt.getCamera()),N.isScene===!0&&N.onBeforeRender(J,N,ht,O),L=Qt.get(N,C.length),L.init(ht),L.state.textureUnits=Re.getTextureUnits(),C.push(L),Et.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),ht.isArrayCamera?Rt.setFromArrayCamera(ht):ct.setFromProjectionMatrix(Et,es,ht.reversedDepth),_t=this.localClippingEnabled,St=ne.init(this.clippingPlanes,_t),k=Me.get(N,M.length),k.init(),M.push(k),this.info.render.frame++,Zt.enabled===!0&&Zt.isPresenting===!0){let Te=J.xr.getDepthSensingMesh();Te!==null&&gi(Te,ht,-1/0,J.sortObjects)}gi(N,ht,0,J.sortObjects),k.finish(),z!==null&&z.updateLights(L.state.lightsArray),J.sortObjects===!0&&k.sort(at,Nt),wt=Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1,wt&&Q.addToRenderList(k,N),this.info.autoReset===!0&&this.info.reset(),St===!0&&ne.beginShadows();let kt=L.state.shadowsArray;if(xe.render(kt,N,ht),St===!0&&ne.endShadows(),(Ot&&tt.hasRenderPass())===!1){let Te=k.opaque,pe=k.transmissive;if(L.setupLights(),ht.isArrayCamera){let Ee=ht.cameras;if(pe.length>0)for(let Ue=0,je=Ee.length;Ue<je;Ue++){let cn=Ee[Ue];Ke(Te,pe,N,cn)}wt&&Q.render(N);for(let Ue=0,je=Ee.length;Ue<je;Ue++){let cn=Ee[Ue];Ni(k,N,cn,cn.viewport)}}else pe.length>0&&Ke(Te,pe,N,ht),wt&&Q.render(N),Ni(k,N,ht)}O!==null&&R===0&&(Re.updateMultisampleRenderTarget(O),Re.updateRenderTargetMipmap(O)),Ot&&tt.end(J),N.isScene===!0&&N.onAfterRender(J,N,ht),_e.resetDefaultState(),w=-1,P=null,C.pop(),C.length>0?(L=C[C.length-1],Re.setTextureUnits(L.state.textureUnits),St===!0&&ne.setGlobalState(J.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?k=M[M.length-1]:k=null,z!==null&&z.renderEnd()};function gi(N,ht,qt,Ot){if(N.visible===!1)return;if(N.layers.test(ht.layers)){if(N.isGroup)qt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ht);else if(N.isLight)L.pushLight(N),N.castShadow&&L.pushShadow(N);else if(N.isSprite){let Te=ht.isArrayCamera?Rt:ct;if(!N.frustumCulled||N.intersectsFrustum(Te)){Ot&&Ut.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Et);let pe=rt.update(N),Ee=N.material;Ee.visible&&k.push(N,pe,Ee,qt,Ut.z,null,ht)}}else if(N.isMesh||N.isLine||N.isPoints){let Te=ht.isArrayCamera?Rt:ct;if(!N.frustumCulled||N.intersectsFrustum(Te)){let pe=rt.update(N),Ee=N.material;if(Ot&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ut.copy(N.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ut.copy(pe.boundingSphere.center)),Ut.applyMatrix4(N.matrixWorld).applyMatrix4(Et)),Array.isArray(Ee)){let Ue=pe.groups;for(let je=0,cn=Ue.length;je<cn;je++){let Pe=Ue[je],rn=Ee[Pe.materialIndex];rn&&rn.visible&&k.push(N,pe,rn,qt,Ut.z,Pe,ht)}}else Ee.visible&&k.push(N,pe,Ee,qt,Ut.z,null,ht)}}}let ye=N.children;for(let Te=0,pe=ye.length;Te<pe;Te++)gi(ye[Te],ht,qt,Ot)}function Ni(N,ht,qt,Ot){let{opaque:kt,transmissive:ye,transparent:Te}=N;L.setupLightsView(qt),St===!0&&ne.setGlobalState(J.clippingPlanes,qt),Ot&&ie.viewport(B.copy(Ot)),kt.length>0&&kr(kt,ht,qt),ye.length>0&&kr(ye,ht,qt),Te.length>0&&kr(Te,ht,qt),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Ke(N,ht,qt,Ot){if((qt.isScene===!0?qt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Ot.id]===void 0){let Pe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Ot.id]=new Yi(1,1,{generateMipmaps:!0,type:Pe?vs:Fi,minFilter:ar,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let ye=L.state.transmissionRenderTarget[Ot.id],Te=Ot.viewport||B;ye.setSize(Te.z*J.transmissionResolutionScale,Te.w*J.transmissionResolutionScale);let pe=J.getRenderTarget(),Ee=J.getActiveCubeFace(),Ue=J.getActiveMipmapLevel();J.setRenderTarget(ye),J.getClearColor(it),Pt=J.getClearAlpha(),Pt<1&&J.setClearColor(16777215,.5),J.clear(),wt&&Q.render(qt);let je=J.toneMapping;J.toneMapping=Ns;let cn=Ot.viewport;if(Ot.viewport!==void 0&&(Ot.viewport=void 0),L.setupLightsView(Ot),St===!0&&ne.setGlobalState(J.clippingPlanes,Ot),kr(N,qt,Ot),Re.updateMultisampleRenderTarget(ye),Re.updateRenderTargetMipmap(ye),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let rn=0,Pn=ht.length;rn<Pn;rn++){let Sn=ht[rn],{object:Tn,geometry:Hn,material:Le,group:ti}=Sn;if(Le.side===Ui&&Tn.layers.test(Ot.layers)){let fn=Le.side;Le.side=bi,Le.needsUpdate=!0,os(Tn,qt,Ot,Hn,Le,ti),Le.side=fn,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(Re.updateMultisampleRenderTarget(ye),Re.updateRenderTargetMipmap(ye))}J.setRenderTarget(pe,Ee,Ue),J.setClearColor(it,Pt),cn!==void 0&&(Ot.viewport=cn),J.toneMapping=je}function kr(N,ht,qt){let Ot=ht.isScene===!0?ht.overrideMaterial:null;for(let kt=0,ye=N.length;kt<ye;kt++){let Te=N[kt],{object:pe,geometry:Ee,group:Ue}=Te,je=Te.material;je.allowOverride===!0&&Ot!==null&&(je=Ot),pe.layers.test(qt.layers)&&os(pe,ht,qt,Ee,je,Ue)}}function os(N,ht,qt,Ot,kt,ye){z!==null&&kt.isNodeMaterial&&z.setObject(N,kt),N.onBeforeRender(J,ht,qt,Ot,kt,ye),N.modelViewMatrix.multiplyMatrices(qt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),kt.onBeforeRender(J,ht,qt,Ot,N,ye),kt.transparent===!0&&kt.side===Ui&&kt.forceSinglePass===!1?(kt.side=bi,kt.needsUpdate=!0,J.renderBufferDirect(qt,ht,Ot,kt,N,ye),kt.side=Ir,kt.needsUpdate=!0,J.renderBufferDirect(qt,ht,Ot,kt,N,ye),kt.side=Ui):J.renderBufferDirect(qt,ht,Ot,kt,N,ye),N.onAfterRender(J,ht,qt,Ot,kt,ye)}function ao(N){let ht=0;for(let qt of N)qt.texture!==null&&ht++;return ht}function pr(N,ht,qt){ht.isScene!==!0&&(ht=ee);let Ot=fe.get(N),kt=L.state.lights,ye=L.state.shadowsArray,Te=kt.state.version,pe=yt.getParameters(N,kt.state,ye,ht,qt,L.state.lightProbeGridArray),Ee=yt.getProgramCacheKey(pe),Ue=Ot.programs;Ot.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?ht.environment:null,Ot.fog=ht.fog;let je=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;Ot.envMap=Z.get(N.envMap||Ot.environment,je),Ot.envMapRotation=Ot.environment!==null&&N.envMap===null?ht.environmentRotation:N.envMapRotation,Ue===void 0&&(N.addEventListener("dispose",pn),Ue=new Map,Ot.programs=Ue,Ot.programVariants=new Map);let cn=Ue.get(Ee);if(cn!==void 0){if(Ot.currentProgram===cn&&Ot.lightsStateVersion===Te)return Ys(N,pe),cn}else pe.uniforms=yt.getUniforms(N),z!==null&&N.isNodeMaterial&&z.build(N,qt,pe),N.onBeforeCompile(pe,J),cn=yt.acquireProgram(pe,Ee),Ue.set(Ee,cn),Ot.uniforms=pe.uniforms;let Pe=Ot.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Pe.clippingPlanes=ne.uniform),Ys(N,pe),Ot.needsLights=Rh(N),Ot.lightsStateVersion=Te,Ot.needsLights&&(Pe.ambientLightColor.value=kt.state.ambient,Pe.lightProbe.value=kt.state.probe,Pe.sunLights.value=kt.state.sun,Pe.sunLightShadows.value=kt.state.sunShadow,Pe.directionalLights.value=kt.state.directional,Pe.directionalLightShadows.value=kt.state.directionalShadow,Pe.spotLights.value=kt.state.spot,Pe.spotLightShadows.value=kt.state.spotShadow,Pe.rectAreaLights.value=kt.state.rectArea,Pe.ltc_1.value=kt.state.rectAreaLTC1,Pe.ltc_2.value=kt.state.rectAreaLTC2,Pe.pointLights.value=kt.state.point,Pe.pointLightShadows.value=kt.state.pointShadow,Pe.hemisphereLights.value=kt.state.hemi,Pe.sunShadowMatrix.value=kt.state.sunShadowMatrix,Pe.sunShadowCascade.value=kt.state.sunShadowCascade,Pe.directionalShadowMatrix.value=kt.state.directionalShadowMatrix,Pe.spotLightMatrix.value=kt.state.spotLightMatrix,Pe.spotLightMap.value=kt.state.spotLightMap,Pe.pointShadowMatrix.value=kt.state.pointShadowMatrix),Ot.numLightProbeGrids=ao(L.state.lightProbeGridArray),Ot.currentProgram=cn,Ot.uniformsList=null,cn}function xi(N,ht,qt,Ot,kt){let ye=fe.get(N),Te=ye.currentProgram.id+","+Ot+","+kt,pe=ye.programVariants.get(Te);return pe===void 0?(pe=pr(N,ht,qt),ye.programVariants.set(Te,pe)):(ye.currentProgram=pe,ye.uniformsList=null,ye.outputColorSpace=Ot,ye.toneMapping=kt),pe}function as(N){if(N.uniformsList===null){let ht=N.currentProgram.getUniforms();N.uniformsList=Zo.seqWithValue(ht.seq,N.uniforms)}return N.uniformsList}function Ys(N,ht){let qt=fe.get(N);qt.outputColorSpace=ht.outputColorSpace,qt.batching=ht.batching,qt.batchingColor=ht.batchingColor,qt.instancing=ht.instancing,qt.instancingColor=ht.instancingColor,qt.instancingMorph=ht.instancingMorph,qt.skinning=ht.skinning,qt.morphTargets=ht.morphTargets,qt.morphNormals=ht.morphNormals,qt.morphColors=ht.morphColors,qt.morphTargetsCount=ht.morphTargetsCount,qt.numClippingPlanes=ht.numClippingPlanes,qt.numIntersection=ht.numClipIntersection,qt.vertexAlphas=ht.vertexAlphas,qt.vertexTangents=ht.vertexTangents,qt.toneMapping=ht.toneMapping}function zr(N,ht,qt,Ot,kt){ht.isScene!==!0&&(ht=ee),Re.resetTextureUnits();let ye=ht.fog,Te=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial?ht.environment:null,pe=O===null?J.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mn.workingColorSpace,Ee=Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial&&!Ot.envMap||Ot.isMeshPhongMaterial&&!Ot.envMap,Ue=Z.get(Ot.envMap||Te,Ee),je=Ot.vertexColors===!0&&!!qt.attributes.color&&qt.attributes.color.itemSize===4,cn=!!qt.attributes.tangent&&(!!Ot.normalMap||Ot.anisotropy>0),Pe=!!qt.morphAttributes.position,rn=!!qt.morphAttributes.normal,Pn=!!qt.morphAttributes.color,Sn=Ns;Ot.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Sn=J.toneMapping);let Tn=qt.morphAttributes.position||qt.morphAttributes.normal||qt.morphAttributes.color,Hn=Tn!==void 0?Tn.length:0,Le=fe.get(Ot),ti=L.state.lights;if(St===!0&&(_t===!0||N!==P)){let Nn=N===P&&Ot.id===w;ne.setState(Ot,N,Nn)}let fn=!1,Gi=!1;Ot.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==ti.state.version||kt.isBatchedMesh&&Le.batching===!1||!kt.isBatchedMesh&&Le.batching===!0||kt.isBatchedMesh&&Le.batchingColor===!0&&kt._colorsTexture===null||kt.isBatchedMesh&&Le.batchingColor===!1&&kt._colorsTexture!==null||kt.isInstancedMesh&&Le.instancing===!1||!kt.isInstancedMesh&&Le.instancing===!0||kt.isSkinnedMesh&&Le.skinning===!1||!kt.isSkinnedMesh&&Le.skinning===!0||kt.isInstancedMesh&&Le.instancingColor===!0&&kt.instanceColor===null||kt.isInstancedMesh&&Le.instancingColor===!1&&kt.instanceColor!==null||kt.isInstancedMesh&&Le.instancingMorph===!0&&kt.morphTexture===null||kt.isInstancedMesh&&Le.instancingMorph===!1&&kt.morphTexture!==null||Le.envMap!==Ue||Ot.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==je||Le.vertexTangents!==cn||Le.morphTargets!==Pe||Le.morphNormals!==rn||Le.morphColors!==Pn||Le.morphTargetsCount!==Hn||Le.numLightProbeGrids!==ao(L.state.lightProbeGridArray)?fn=!0:(Le.outputColorSpace!==pe||Le.toneMapping!==Sn)&&(Gi=!0):(fn=!0,Le.__version=Ot.version);let Wn=Le.currentProgram;(fn===!0||Gi===!0)&&(Wn=Gi===!0?xi(Ot,ht,kt,pe,Sn):pr(Ot,ht,kt),z&&Ot.isNodeMaterial&&z.onUpdateProgram(Ot,Wn,Le));let Gr=!1,_i=!1,Cn=!1,ln=Wn.getUniforms(),Xn=Le.uniforms;if(ie.useProgram(Wn.program)&&(Gr=!0,_i=!0,Cn=!0),Ot.id!==w&&(w=Ot.id,_i=!0),Gr||P!==N){ie.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ln.setValue(H,"projectionMatrix",N.projectionMatrix),ln.setValue(H,"viewMatrix",N.matrixWorldInverse);let kn=ln.map.cameraPosition;kn!==void 0&&kn.setValue(H,ft.setFromMatrixPosition(N.matrixWorld)),ue.logarithmicDepthBuffer&&ln.setValue(H,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Ot.isMeshPhongMaterial||Ot.isMeshToonMaterial||Ot.isMeshLambertMaterial||Ot.isMeshBasicMaterial||Ot.isMeshStandardMaterial||Ot.isShaderMaterial)&&ln.setValue(H,"isOrthographic",N.isOrthographicCamera===!0),P!==N&&(P=N,_i=!0,Cn=!0)}if(Le.needsLights&&(ti.state.sunShadowMap.length>0&&ln.setValue(H,"sunShadowMap",ti.state.sunShadowMap,Re),ti.state.directionalShadowMap.length>0&&ln.setValue(H,"directionalShadowMap",ti.state.directionalShadowMap,Re),ti.state.spotShadowMap.length>0&&ln.setValue(H,"spotShadowMap",ti.state.spotShadowMap,Re),ti.state.pointShadowMap.length>0&&ln.setValue(H,"pointShadowMap",ti.state.pointShadowMap,Re)),kt.isSkinnedMesh){ln.setOptional(H,kt,"bindMatrix"),ln.setOptional(H,kt,"bindMatrixInverse");let Nn=kt.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),ln.setValue(H,"boneTexture",Nn.boneTexture,Re))}kt.isBatchedMesh&&(ln.setOptional(H,kt,"batchingTexture"),ln.setValue(H,"batchingTexture",kt._matricesTexture,Re),ln.setOptional(H,kt,"batchingIdTexture"),ln.setValue(H,"batchingIdTexture",kt._indirectTexture,Re),ln.setOptional(H,kt,"batchingColorTexture"),kt._colorsTexture!==null&&ln.setValue(H,"batchingColorTexture",kt._colorsTexture,Re));let Ri=qt.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&re.update(kt,qt,Wn),(_i||Le.receiveShadow!==kt.receiveShadow)&&(Le.receiveShadow=kt.receiveShadow,ln.setValue(H,"receiveShadow",kt.receiveShadow)),(Ot.isMeshStandardMaterial||Ot.isMeshLambertMaterial||Ot.isMeshPhongMaterial)&&Ot.envMap===null&&ht.environment!==null&&(Xn.envMapIntensity.value=ht.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=D2()),_i){if(ln.setValue(H,"toneMappingExposure",J.toneMappingExposure),Le.needsLights&&ia(Xn,Cn),ye&&Ot.fog===!0&&Xt.refreshFogUniforms(Xn,ye),Xt.refreshMaterialUniforms(Xn,Ot,Gt,Ft,L.state.transmissionRenderTarget[N.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Nn=E,kn=0;for(let cs of L.state.lightProbeGridArray)cs.texture!==null&&(Nn.textures[kn]=cs.texture,Nn.min[kn]=cs.boundingBox.min,Nn.max[kn]=cs.boundingBox.max,Nn.resolution[kn]=cs.resolution,kn++);for(let cs in Nn)Nn[cs].length=kn;Xn.probesSH.value=Nn.textures,Xn.probesMin.value=Nn.min,Xn.probesMax.value=Nn.max,Xn.probesResolution.value=Nn.resolution}Zo.upload(H,as(Le),Xn,Re)}if(Ot.isShaderMaterial&&Ot.uniformsNeedUpdate===!0&&(Zo.upload(H,as(Le),Xn,Re),Ot.uniformsNeedUpdate=!1),Ot.isSpriteMaterial&&ln.setValue(H,"center",kt.center),ln.setValue(H,"modelViewMatrix",kt.modelViewMatrix),ln.setValue(H,"normalMatrix",kt.normalMatrix),ln.setValue(H,"modelMatrix",kt.matrixWorld),Ot.uniformsGroups!==void 0){let Nn=Ot.uniformsGroups;for(let kn=0,cs=Nn.length;kn<cs;kn++){let fc=Nn[kn];Oe.update(fc,Wn),Oe.bind(fc,Wn)}}return Wn}function ia(N,ht){N.ambientLightColor.needsUpdate=ht,N.lightProbe.needsUpdate=ht,N.sunLights.needsUpdate=ht,N.sunLightShadows.needsUpdate=ht,N.directionalLights.needsUpdate=ht,N.directionalLightShadows.needsUpdate=ht,N.pointLights.needsUpdate=ht,N.pointLightShadows.needsUpdate=ht,N.spotLights.needsUpdate=ht,N.spotLightShadows.needsUpdate=ht,N.rectAreaLights.needsUpdate=ht,N.hemisphereLights.needsUpdate=ht}function Rh(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(N,ht,qt){let Ot=fe.get(N);Ot.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Ot.__autoAllocateDepthBuffer===!1&&(Ot.__useRenderToTexture=!1),fe.get(N.texture).__webglTexture=ht,fe.get(N.depthTexture).__webglTexture=Ot.__autoAllocateDepthBuffer?void 0:qt,Ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ht){let qt=fe.get(N);qt.__webglFramebuffer=ht,qt.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(N,ht=0,qt=0){O=N,Y=ht,R=qt;let Ot=null,kt=!1,ye=!1;if(N){let pe=fe.get(N);if(pe.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),B.copy(N.viewport),lt.copy(N.scissor),xt=N.scissorTest,ie.viewport(B),ie.scissor(lt),ie.setScissorTest(xt),w=-1;return}else if(pe.__webglFramebuffer===void 0)Re.setupRenderTarget(N);else if(pe.__hasExternalTextures)Re.rebindTextures(N,fe.get(N.texture).__webglTexture,fe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let je=N.depthTexture;if(pe.__boundDepthTexture!==je){if(je!==null&&fe.has(je)&&(N.width!==je.image.width||N.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(N)}}let Ee=N.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Ue=fe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ue[ht])?Ot=Ue[ht][qt]:Ot=Ue[ht],kt=!0):N.samples>0&&Re.useMultisampledRTT(N)===!1?Ot=fe.get(N).__webglMultisampledFramebuffer:Array.isArray(Ue)?Ot=Ue[qt]:Ot=Ue,B.copy(N.viewport),lt.copy(N.scissor),xt=N.scissorTest}else B.copy(X).multiplyScalar(Gt).floor(),lt.copy(G).multiplyScalar(Gt).floor(),xt=st;if(qt!==0&&(Ot=W),ie.bindFramebuffer(H.FRAMEBUFFER,Ot)&&ie.drawBuffers(N,Ot),ie.viewport(B),ie.scissor(lt),ie.setScissorTest(xt),kt){let pe=fe.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pe.__webglTexture,qt)}else if(ye){let pe=ht;for(let Ee=0;Ee<N.textures.length;Ee++){let Ue=fe.get(N.textures[Ee]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ee,Ue.__webglTexture,qt,pe)}}else if(N!==null&&qt!==0){let pe=fe.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,qt)}w=-1};function sa(N){let ht=fe.get(N);return(ht.__readFormat!==N.format||ht.__readType!==N.type)&&(ht.__readFormat=N.format,ht.__readType=N.type,ht.__formatReadable=ue.textureFormatReadable(N.format),ht.__typeReadable=ue.textureTypeReadable(N.type)),ht}this.readRenderTargetPixels=function(N,ht,qt,Ot,kt,ye,Te,pe=0){if(!(N&&N.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=fe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ie.bindFramebuffer(H.FRAMEBUFFER,Ee);try{let Ue=N.textures[pe],je=Ue.format,cn=Ue.type;N.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Pe=sa(Ue);if(Pe.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=N.width-Ot&&qt>=0&&qt<=N.height-kt&&H.readPixels(ht,qt,Ot,kt,ge.convert(je),ge.convert(cn),ye)}finally{let Ue=O!==null?fe.get(O).__webglFramebuffer:null;ie.bindFramebuffer(H.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(N,ht,qt,Ot,kt,ye,Te,pe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=fe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(ht>=0&&ht<=N.width-Ot&&qt>=0&&qt<=N.height-kt){ie.bindFramebuffer(H.FRAMEBUFFER,Ee);let Ue=N.textures[pe],je=Ue.format,cn=Ue.type;N.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Pe=sa(Ue);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,rn),H.bufferData(H.PIXEL_PACK_BUFFER,ye.byteLength,H.STREAM_READ),H.readPixels(ht,qt,Ot,kt,ge.convert(je),ge.convert(cn),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Pn=O!==null?fe.get(O).__webglFramebuffer:null;ie.bindFramebuffer(H.FRAMEBUFFER,Pn);let Sn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Zd(H,Sn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,rn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ye),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(rn),H.deleteSync(Sn),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ht=null,qt=0){let Ot=Math.pow(2,-qt),kt=Math.floor(N.image.width*Ot),ye=Math.floor(N.image.height*Ot),Te=ht!==null?ht.x:0,pe=ht!==null?ht.y:0;Re.setTexture2D(N,0),H.copyTexSubImage2D(H.TEXTURE_2D,qt,0,0,Te,pe,kt,ye),ie.unbindTexture()},this.copyTextureToTexture=function(N,ht,qt=null,Ot=null,kt=0,ye=0){let Te,pe,Ee,Ue,je,cn,Pe,rn,Pn,Sn=N.isCompressedTexture?N.mipmaps[ye]:N.image;if(qt!==null)Te=qt.max.x-qt.min.x,pe=qt.max.y-qt.min.y,Ee=qt.isBox3?qt.max.z-qt.min.z:1,Ue=qt.min.x,je=qt.min.y,cn=qt.isBox3?qt.min.z:0;else{let ln=Math.pow(2,-kt);Te=Math.floor(Sn.width*ln),pe=Math.floor(Sn.height*ln),N.isDataArrayTexture?Ee=Sn.depth:N.isData3DTexture?Ee=Math.floor(Sn.depth*ln):Ee=1,Ue=0,je=0,cn=0}Ot!==null?(Pe=Ot.x,rn=Ot.y,Pn=Ot.z):(Pe=0,rn=0,Pn=0);let Tn=ge.convert(ht.format),Hn=ge.convert(ht.type),Le;ht.isData3DTexture?(Re.setTexture3D(ht,0),Le=H.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(Re.setTexture2DArray(ht,0),Le=H.TEXTURE_2D_ARRAY):(Re.setTexture2D(ht,0),Le=H.TEXTURE_2D),ie.activeTexture(H.TEXTURE0),ie.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ht.flipY),ie.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),ie.pixelStorei(H.UNPACK_ALIGNMENT,ht.unpackAlignment);let ti=ie.getParameter(H.UNPACK_ROW_LENGTH),fn=ie.getParameter(H.UNPACK_IMAGE_HEIGHT),Gi=ie.getParameter(H.UNPACK_SKIP_PIXELS),Wn=ie.getParameter(H.UNPACK_SKIP_ROWS),Gr=ie.getParameter(H.UNPACK_SKIP_IMAGES);ie.pixelStorei(H.UNPACK_ROW_LENGTH,Sn.width),ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Sn.height),ie.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),ie.pixelStorei(H.UNPACK_SKIP_ROWS,je),ie.pixelStorei(H.UNPACK_SKIP_IMAGES,cn);let _i=N.isDataArrayTexture||N.isData3DTexture,Cn=ht.isDataArrayTexture||ht.isData3DTexture;if(N.isDepthTexture){let ln=fe.get(N),Xn=fe.get(ht),Ri=fe.get(ln.__renderTarget),Nn=fe.get(Xn.__renderTarget);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let kn=0;kn<Ee;kn++)_i&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fe.get(N).__webglTexture,kt,cn+kn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fe.get(ht).__webglTexture,ye,Pn+kn)),H.blitFramebuffer(Ue,je,Ue+Te,je+pe,Pe,rn,Pe+Te,rn+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(kt!==0||N.isRenderTargetTexture||fe.has(N)){let ln=fe.get(N),Xn=fe.get(ht);ie.bindFramebuffer(H.READ_FRAMEBUFFER,_),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let Ri=0;Ri<Ee;Ri++)_i?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,kt,cn+Ri):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,kt),Cn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xn.__webglTexture,ye,Pn+Ri):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xn.__webglTexture,ye),kt!==0?H.blitFramebuffer(Ue,je,Ue+Te,je+pe,Pe,rn,Pe+Te,rn+pe,H.COLOR_BUFFER_BIT,H.NEAREST):Cn?H.copyTexSubImage3D(Le,ye,Pe,rn,Pn+Ri,Ue,je,Te,pe):H.copyTexSubImage2D(Le,ye,Pe,rn,Ue,je,Te,pe);ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Cn?N.isDataTexture||N.isData3DTexture?H.texSubImage3D(Le,ye,Pe,rn,Pn,Te,pe,Ee,Tn,Hn,Sn.data):ht.isCompressedArrayTexture?H.compressedTexSubImage3D(Le,ye,Pe,rn,Pn,Te,pe,Ee,Tn,Sn.data):H.texSubImage3D(Le,ye,Pe,rn,Pn,Te,pe,Ee,Tn,Hn,Sn):N.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ye,Pe,rn,Te,pe,Tn,Hn,Sn.data):N.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ye,Pe,rn,Sn.width,Sn.height,Tn,Sn.data):H.texSubImage2D(H.TEXTURE_2D,ye,Pe,rn,Te,pe,Tn,Hn,Sn);ie.pixelStorei(H.UNPACK_ROW_LENGTH,ti),ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,fn),ie.pixelStorei(H.UNPACK_SKIP_PIXELS,Gi),ie.pixelStorei(H.UNPACK_SKIP_ROWS,Wn),ie.pixelStorei(H.UNPACK_SKIP_IMAGES,Gr),ye===0&&ht.generateMipmaps===!0&&ht.mipmapsAutoUpdate===!0&&H.generateMipmap(Le),ie.unbindTexture()},this.initRenderTarget=function(N){fe.get(N).__webglFramebuffer===void 0&&Re.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Re.setTextureCube(N,0):N.isData3DTexture?Re.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Re.setTexture2DArray(N,0):Re.setTexture2D(N,0),ie.unbindTexture()},this.resetState=function(){Y=0,R=0,O=null,ie.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(t),e.unpackColorSpace=mn._getUnpackColorSpace()}};var qe=(i,t=0,e=1)=>i<t?t:i>e?e:i,zt=(i,t,e)=>i+(t-i)*e,vn=(i,t,e)=>{let n=qe((e-i)/(t-i));return n*n*(3-2*n)},an=(i,t=0)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Sh=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},fr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return zt(zt(an(e,n),an(e+1,n),o),zt(an(e,n+1),an(e+1,n+1),o),a)},$o=(i,t)=>fr(i,t)*.6+fr(i*2.3+7,t*2.3+3)*.28+fr(i*5.1,t*5.1+9)*.12,so=i=>120*Math.sin(i/1150)+42*Math.sin(i/340+1),cc=i=>120/1150*Math.cos(i/1150)+42/340*Math.cos(i/340+1),oc=(i,t)=>{let e=r=>Math.hypot(1,cc(r)),n=e(i),s=i+t;for(let r=0;r<3;r++){let o=e(s);s+=(t-(s-i)/6*(n+4*e((i+s)/2)+o))/o}return s},Dp=new Map,V=i=>{let t=Dp.get(i);if(!t){let e=new Xe(i);t=[e.r,e.g,e.b],Dp.set(i,t)}return t},Dt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],jn=(i,t,e)=>[zt(i[0],t[0],e),zt(i[1],t[1],e),zt(i[2],t[2],e)],Rn=(i,t,e,n)=>[i.x+i.rx*t-i.rz*n,i.y+e,i.z+i.rz*t+i.rx*n],ot={x:0,y:0,z:0,rx:1,rz:0},Ie=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],f=a*d-l*h,u=l*c-o*d,g=o*h-a*c,x=Math.hypot(f,u,g)||1;r=[f/x,u/x,g/x]}this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let o=0;o<3;o++)this.n.push(r[0],r[1],r[2]),this.c.push(s[0],s[1],s[2])}quad(t,e,n,s,r,o){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}squad(t,e,n,s,r,o,a,l,c){let h=[t,e,n,t,n,s],d=[r,o,a,r,a,l];for(let f=0;f<6;f++)this.p.push(...h[f]),this.n.push(...d[f]),this.c.push(...c)}up(t,e,n,s,r){(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2])<0?this.quad(s,n,e,t,r):this.quad(t,e,n,s,r)}box(t,e,n,s,r,o,a,l,c){let h=(D,E,k)=>Rn(t,D,E,k),d=h(e,s,a),f=h(n,s,a),u=h(n,r,a),g=h(e,r,a),x=h(e,s,o),p=h(n,s,o),m=h(n,r,o),v=h(e,r,o);this.quad(d,f,u,g,l),this.quad(p,x,v,m,l),this.quad(f,p,m,u,l),this.quad(x,d,g,v,l),this.quad(g,u,m,v,c||l)}gable(t,e,n,s,r,o,a,l,c){let h=(v,D,E)=>Rn(t,v,D,E),d=(e+n)/2,f=h(e,s,a),u=h(n,s,a),g=h(d,s+r,a),x=h(e,s,o),p=h(n,s,o),m=h(d,s+r,o);this.quad(u,p,m,g,l),this.quad(x,f,g,m,l),this.tri(f,u,g,c),this.tri(p,x,m,c)}geo(){let t=new Bn;return t.setAttribute("position",new sn(this.p,3)),t.setAttribute("normal",new sn(this.n,3)),t.setAttribute("color",new sn(this.c,3)),t}get empty(){return!this.p.length}},Ki={city:{r:1.5,l:1.5,far:8,sea:0,tr:22,palm:.2,hs:5,tw:15,fld:0,g:["#7f8a64","#8a8871","#767f5e","#94907c"],lf:["#4f7d3a","#3f6d35","#5f8a44"],ex:[["temple",.12]]},plains:{r:2.5,l:2,far:10,sea:0,tr:30,palm:.12,hs:2.2,tw:0,fld:1,g:["#86a24c","#a7ad55","#6f9443","#c2b066","#7c9a48"],lf:["#4d8039","#3d6f33","#6a9447"],ex:[["cow",1.6],["temple",.12]]},deccan:{r:16,l:9,far:50,mt:150,tc:.95,sea:0,tr:26,palm:.04,hs:1.4,tw:0,fld:.75,g:["#a39a5c","#b39c62","#8d9350","#a98a58","#94985a"],lf:["#5f8240","#73904a","#4f7338"],ex:[["turbine",.22],["rock",3],["cow",.6]]},hills:{r:115,l:-34,far:210,mt:260,tc:.6,sea:0,tr:185,palm:.02,hs:.4,tw:0,fld:0,wf:.3,g:["#4f7d3c","#5d8a43","#467236","#6b8f4a","#58803f"],lf:["#2f6630","#3d7636","#4f8a3e","#2a5a2d"],ex:[["rock",4]]},coast:{r:0,l:26,far:40,sea:1,tr:64,palm:.72,hs:1.8,tw:0,fld:.35,g:["#6f9a4a","#84a655","#5f8c42","#9aa862"],lf:["#3f7d3a","#569145","#357034"]},desert:{r:13,l:11,far:20,sea:0,tr:7,palm:0,hs:.7,tw:0,fld:0,g:["#d3b27a","#c9a66c","#dcbd88","#c59f65"],lf:["#8a8a48","#77803f"],ex:[["camel",1.2],["rock",1]]},south:{r:7,l:8,far:60,sea:0,tr:52,palm:.6,hs:2,tw:0,fld:.9,g:["#6da045","#86b04e","#5d9040","#9bb45a","#6aa7a6"],lf:["#3f8038","#2f6e31","#579444"],ex:[["gopuram",.14],["cow",.8]]},east:{r:20,l:12,far:45,sea:0,tr:135,palm:.05,hs:.4,tw:0,fld:0,g:["#4e7a38","#5a843f","#436d33","#658c46"],lf:["#2d6630","#387234","#4b8540","#25562a"]},kashmir:{r:60,l:-16,far:300,mt:400,sn:175,sea:0,tr:120,palm:0,pine:.6,pop:.2,hs:1.2,tw:0,fld:.3,g:["#6e8e5a","#7fa05e","#5f8250","#9ab070","#6c8c50"],lf:["#2f5a3e","#3a6a44","#c8642e","#5e8a3e"],ex:[["rock",4]]},punjab:{r:1.5,l:1.5,far:8,sea:0,tr:26,palm:0,pop:.45,hs:2,tw:0,fld:1,g:["#e0c244","#e8cc4c","#7faf4a","#8fb855","#b8a060"],lf:["#4f7a3a","#5e8a3e","#6a9447"],ex:[["dome",.14],["cow",1.6,"#2c2b2e"]]},kerala:{r:30,l:6,far:110,mt:60,lag:1,sea:0,tr:150,palm:.8,hs:2.4,tw:0,fld:.5,g:["#4e9a4a","#5fae54","#3e8a44","#6bb05c"],lf:["#2f6e36","#3a7d3c","#5ea04a"],ex:[["church",.1],["temple",.08]]},cape:{r:0,l:8,far:20,sea:1,tr:40,palm:.9,hs:1.6,tw:0,fld:0,vr:1,g:["#c9b48a","#b8a478","#a8966a","#9aa066"],lf:["#3f7a3a","#4f8a44"],ex:[["rock",7]]}},N2={rcity:"city",rplains:"plains",rdeccan:"deccan",rcoast:"coast",rghat:"hills",rdesert:"desert",rsouth:"south",rtemple:"deccan",rnarmada:"plains",rforest:"east",rkerala:"kerala",rkashmir:"kashmir"},U2=(i,t)=>({...Ki[i],ex:[],...t}),Qn=(i,t,...e)=>{for(let n of e)Ki[n]=U2(i,t)};Qn("city",{},"wcity","mumbai");Qn("coast",{hs:1.2},"ocean","subsea");Ki.ocean.oc=1;Qn("kashmir",{pop:0,g:["#6e9a50","#7ea44e","#8eb45e","#6e9a48"],lf:["#2f5a3a","#3a6a3e","#4f8a3e"],ex:[["rock",3],["church",.06]]},"alpine");Qn("kashmir",{pine:.35,pop:.1,tr:40,hs:.4,g:["#6e7a62","#7e8a6a","#8e967a","#a49e88"],ex:[["rock",8]]},"mount","pass");Qn("kashmir",{r:40,tr:6,pine:0,pop:.8,hs:.5,sn:230,g:["#b8a47a","#c2ae82","#a8986e","#b4a276"],ex:[["rock",8]]},"plateau","leh","lahaul","barren");Qn("desert",{r:14,l:14,far:30,g:["#f0f4f8","#e6eef6","#dce8f2","#eef4fa"],tr:0,hs:0,ex:[["rock",1.5,"#c9dbe8"]]},"polar");Qn("desert",{r:26,l:22,far:60,g:["#e2b474","#e8be80","#deb070","#d8a866"],tr:2,hs:0,ex:[["camel",1.4]]},"dunes");Qn("desert",{ex:[["camel",1.4]]},"jodhpur");Qn("desert",{palm:.8,tr:10,tw:1.5,g:["#e0c894","#e6d0a0","#dcc490","#d2b884"]},"gulf");Qn("desert",{mt:150,tc:1,tr:5,g:["#c88a5a","#d2966a","#dca676","#bc7e52"],ex:[["rock",5]]},"mesa");Qn("desert",{tr:12,g:["#c0663a","#c8703e","#d2804a","#a85834"],ex:[["rock",3]]},"outback");Qn("desert",{tr:14,g:["#c8b46a","#d2be72","#c4b066","#dcc880"],lf:["#7f8a42","#6f7f3a"]},"savanna");Qn("desert",{g:["#c8946a","#d2a070","#dcac7c","#bc8a5e"],tr:8},"kalahari");Qn("south",{palm:.85,fld:.9,g:["#8fb458","#a8c46a","#7ea04a","#c9b07a"]},"nile");Qn("south",{palm:.3,g:["#6da045","#7cc453","#6ab0b8","#8fd068"]},"paddy");Qn("plains",{palm:0,ex:[["church",.1],["cow",1.6]],g:["#8eb45e","#a8c46a","#d8cc68","#7ea44e"]},"euro");Qn("plains",{palm:0,tr:8,g:["#e2c860","#d8bc56","#8eb45e","#c8b05e"],ex:[["cow",1.6]]},"prairie");Qn("plains",{palm:0,tr:4,hs:.5,fld:0,g:["#9aa460","#a8b06a","#b8b878","#98a05e"],ex:[["cow",1]]},"steppe");Qn("coast",{palm:.15,g:["#a8a46a","#b8b47a","#c8bc86","#9a9a62"],lf:["#5f7a42","#4f6a3a"]},"med");Qn("east",{palm:.35,tr:200,g:["#2e6a36","#3e8a3e","#2e7a34","#4e9a44"]},"jungle");Qn("east",{pine:.85,palm:0,tr:170,g:["#4e6e50","#5e7e5a","#6e8a64","#4e6e4e"]},"taiga");for(let i in Ki)for(let t of["oc","mt","tc","lag","pine","pop","wf"])Ki[i][t]=Ki[i][t]||0;var F2=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-54,-36,-22,-14,-6.4,11.2,18,28,42,60,82,108,138,172,212,262,322,392,475,580,710,900],qn=120,ri=8,dr=23,ji=3.5,lc=6.4,hi=null,ta=.7,sf=1.6,pi=.5,uc=i=>i<.1?zt(1.4,sf,i/.1):i<.76?sf:sf*Math.pow(Math.max(0,1-Math.pow((i-.76)/.24,2.5)),1/2.1),Np=i=>{let t=i.length,e=[],n=[],s=[];for(let r=0;r<t-1;r++)e.push(i[r+1][0]-i[r][0]),n.push((i[r+1][1]-i[r][1])/e[r]);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return r=>{let o=0;for(;o<t-2&&i[o+1][0]<r;)o++;let a=qe((r-i[o][0])/e[o]),l=a*a,c=l*a;return i[o][1]*(2*c-3*l+1)+e[o]*s[o]*(c-2*l+a)+i[o+1][1]*(3*l-2*c)+e[o]*s[o+1]*(c-l)}},Os=[[0,1],[.4,.985],[.7,.9],[.88,.74],[.97,.56],[1,.42]],Dr=[[0,1],[.3,.985],[.55,.9],[.75,.76],[.9,.58],[.98,.43],[1,.36]],O2={duck:{L:8.5,top:[[0,1],[.25,.965],[.5,.83],[.7,.65],[.85,.5],[.95,.4],[1,.31]],wid:Dr},arrow:{L:9.5,top:[[0,1],[.25,.95],[.5,.8],[.75,.58],[.93,.4],[1,.3]],wid:Dr},bullet:{L:5,top:[[0,1],[.3,.975],[.6,.87],[.8,.72],[.93,.55],[1,.38]],wid:Os},swan:{L:10.2,top:[[0,1],[.18,.96],[.36,.8],[.52,.6],[.68,.46],[.85,.37],[.96,.31],[1,.28]],wid:Dr},beak:{L:9,top:[[0,1],[.12,1.02],[.3,.97],[.48,.82],[.63,.63],[.8,.49],[.93,.4],[1,.3]],wid:Dr},wedge:{L:6.5,top:[[0,1],[.3,.9],[.65,.69],[.85,.53],[.95,.43],[1,.32]],wid:Os},needle:{L:10.5,top:[[0,1],[.25,.95],[.5,.81],[.72,.63],[.9,.46],[1,.33]],wid:Dr},shovel:{L:8,top:[[0,1],[.15,.98],[.32,.86],[.48,.66],[.62,.54],[.85,.44],[.96,.36],[1,.29]],wid:Dr},orca:{L:7,top:[[0,1],[.25,1],[.55,.9],[.78,.7],[.92,.5],[1,.34]],wid:Os},blunt:{L:4.2,top:[[0,1],[.4,.98],[.7,.86],[.88,.7],[.97,.55],[1,.44]],wid:Os},slope:{L:5,top:[[0,1],[.3,.88],[.65,.68],[.9,.52],[1,.38]],wid:Os},dome:{L:5.4,top:[[0,1],[.35,.98],[.65,.84],[.85,.64],[.95,.5],[1,.38]],wid:Os},box:{L:2.6,top:[[0,1],[.5,.97],[.8,.86],[.94,.7],[1,.52]],wid:[[0,1],[.5,.985],[.8,.93],[.95,.8],[1,.62]]},chin:{L:4.4,top:[[0,1],[.25,.97],[.5,.8],[.72,.56],[.92,.44],[1,.34]],wid:Os},aero:{L:6.6,top:[[0,1],[.3,.97],[.6,.82],[.82,.62],[.95,.45],[1,.34]],wid:Dr},prow:{L:5,top:[[0,1],[.3,.93],[.6,.74],[.85,.5],[1,.34]],wid:Dr},visor:{L:3.4,top:[[0,1],[.45,.985],[.72,.88],[.9,.7],[.98,.54],[1,.44]],wid:Os},step:{L:5.8,top:[[0,1],[.15,.98],[.34,.82],[.5,.64],[.75,.55],[.92,.46],[1,.36]],wid:Os},arc:{L:6,top:[[0,1],[.35,.95],[.65,.77],[.88,.54],[1,.35]],wid:Os}};function B2(i,t,e){let n=O2[i];if(dr=t?25:23,ji=e?4.2:3.5,lc=n?n.L:6.4,hi=null,!n)return;let s=Np(n.top),r=Np(n.wid),o=a=>{for(let l=0;l<1;l+=.005)if(s(l)<a)return Math.asin(l)*2/Math.PI;return .8};hi={top:s,wid:r,ls:qe(lc/5.2,1,1.75),w:[Math.max(.1,o(.965)-.02),Math.min(.8,o(lc<4.5?.78:.7))]}}var Ei=(i,t)=>{let e=i<=1?i:2-i,n=i<=1?1:-1,s=t*t,r=hi?Math.sin(t*Math.PI/2):0,o=ji*(hi?hi.top(r):Math.pow(1-Math.pow(t*.93,2.35),.53)),a=.16*s*s;return[n*uc(e)*(hi?hi.wid(r):Math.pow(1-Math.pow(t*.94,2.9),.42)),pi+a+e*(o-a)]};function Eh(i){let t=i.g.map(([n,s])=>[n,V(s)]),e=(i.bands||[]).map(([n,s,r])=>[n,n+s,V(r)]);return n=>{for(let a of e)if(n>=a[0]&&n<a[1])return a[2];let s=0;for(;s<t.length-1&&t[s+1][0]<=n;)s++;let r=t[s],o=t[Math.min(s+1,t.length-1)];return jn(r[1],o[1],o[0]>r[0]?qe((n-r[0])/(o[0]-r[0])):0)}}function ph(i,t){let e=[0,.05,.1,uf,.76,.8,.84,.88,.91,.94,.965,.985,.995,1];for(let[n]of i.g)e.push(1-n);for(let[n,s]of i.bands||[])e.push(1-n,1-n-s);if(t){e.push(.2,.5);for(let n=1;n<24;n++)e.push(n/24);for(let n=0;n<34;n++)e.push(.7+n*.0088)}return e.filter(n=>n>=0&&n<=1).sort((n,s)=>n-s).filter((n,s,r)=>!s||n-r[s-1]>.004)}function In(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,d=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),g=Math.sin(d),x=Math.cos(d),p=n+f*r,m=s+u*r,v=n+g*r,D=s+x*r;i.squad([t,p,m],[e,p,m],[e,v,D],[t,v,D],[0,f,u],[0,f,u],[0,g,x],[0,g,x],a),l&&(i.tri([e,n,s],[e,v,D],[e,p,m],l),i.tri([t,n,s],[t,p,m],[t,v,D],l))}}function Fn(i,t,e,n,s,r,o,a,l=a){for(let c=0;c<o;c++){let h=c/o*6.2832,d=(c+1)/o*6.2832,f=Math.sin(h),u=Math.cos(h),g=Math.sin(d),x=Math.cos(d),p=t+u*r,m=e+f*r,v=t+x*r,D=e+g*r;i.squad([p,n,m],[p,s,m],[v,s,D],[v,n,D],[u,0,f],[u,0,f],[x,0,g],[x,0,g],a),i.tri([t,s,e],[v,s,D],[p,s,m],l)}}function Vs(i,t,e,n,s){let r=(a,l)=>[a,l[1],l[0]],o=0;for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];o+=l[0]*c[1]-c[0]*l[1]}o>0&&(n=[...n].reverse()),i.quad(...n.map(a=>r(e,a)),s),i.quad(...[...n].reverse().map(a=>r(t,a)),s);for(let a=0;a<4;a++){let l=n[a],c=n[(a+1)%4];i.quad(r(t,l),r(t,c),r(e,c),r(e,l),s)}}var Hs=.46,bs=1.3,uf=.16;function k2(i){let t=new Ie,e=V("#a9b1bb"),n=V("#5d6672"),s=V("#14181d"),r=V("#8b949f");if(In(t,-.8,.8,0,0,.085,8,n,null),i>20)for(let o of[-.42,.3])In(t,o,o+.12,0,0,.3,i,r,V("#777f8a"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];In(t,...a(.765,.8),0,0,Hs+.032,i,e),In(t,...a(.8,.93),0,0,Hs,i,e,e),In(t,...a(.93,.938),0,0,Hs*.83,i,n);for(let l=0;l<6;l++){let c=l/6*6.2832;In(t,...a(.938,.946),Math.sin(c)*.255,Math.cos(c)*.255,.062,i>20?8:5,s)}In(t,...a(.938,.975),0,0,.15,i>20?12:6,r)}return t}function z2(i){let t=new Ie,e=V("#4b5461"),n=V("#7a8491"),s=V("#1b2026"),r=V("#c9962e"),o=i?14:6;for(let a of[1,-1]){let l=(h,d)=>a>0?[h,d]:[-d,-h],c=(h,d,f,u)=>Vs(t,...l(h,d),f,u);c(1.04,1.17,[[-.62,.44],[.62,.44],[.62,.64],[-.62,.64]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);c(1.04,1.17,d([[.62,.44],[.62,.64],[.98,.94],[.98,.78]]),e),c(1.04,1.17,d([[.98,.78],[.98,.94],[1.72,.94],[1.72,.82]]),e),c(1.06,1.15,d([[.5,.46],[.5,.56],[bs,.53],[bs,.4]]),n),In(t,...l(.99,1.17),Hs,h*bs,.145,o,e,n),In(t,...l(1.17,1.2),Hs,h*bs,.085,o,n,s);for(let f=0;f<(i?4:2);f++)Fn(t,a*1.1,h*bs,.6+f*.05,.63+f*.05,.095,o,f%2?n:r);t.box(ot,...l(.7,1),.86,.98,h*1.74-.05,h*1.74+.05,e),i&&t.box(ot,...l(.8,.9),.08,.5,h*1.86-.025,h*1.86+.025,s)}for(let h=0;h<4;h++)Fn(t,a*1.02,0,.64+h*.09,.715+h*.09,h%2?.24:.27,o,s);In(t,...l(1.17,1.2),.54,-.42,.05,8,n),t.box(ot,...l(1.18,1.25),.6,.66,-.95,.25,r),t.box(ot,...l(1.17,1.23),.58,.68,.25,.75,n)}t.box(ot,-1.04,1.04,.46,.7,-.28,.28,e);for(let a of[1,-1])t.box(ot,-.62,.28,.28,.66,a*.72-.24,a*.72+.24,s),t.box(ot,.3,.66,.4,.66,a*.86-.12,a*.86+.12,n);return t}function Up(i,t,e){let n=new Ie,s=new Ie,r=new Ie,o=new Ie,a=new Ie,l=new Ie,c=new Ie,h=new Ie,d=[],f=[],u=Eh(i),g=-dr/2,x=dr/2,p=t?g+lc:g,m=ph(i,!1),v=.2,D=V("#b9bfc8"),E=V("#12181f"),k=V("#0b1016"),L=V("#59616b"),M=G=>G>.93&&!i.rf?jn(u(1-G),D,.55):u(1-G),C=m.reduce((G,st)=>Math.abs(st-uf)<Math.abs(G-uf)?st:G,9),tt=pi+C*ji,J=[t?p+2.45:g+4,x-4],q=J.map(G=>[G-2.02,G+2.02]),z=G=>p-lc*Math.sin(G*Math.PI/2),W=G=>[...G,...G.slice(0,-1).reverse().map(st=>2-st)],_=(G,st)=>{let ct=Ei(qe(G-.004,0,2),st),Rt=Ei(qe(G+.004,0,2),st),St=Rt[1]-ct[1],_t=ct[0]-Rt[0],Et=0,ft=Math.hypot(St,_t)||1;if(St/=ft,_t/=ft,st>0){let ee=Math.min(1,st+.02),wt=Math.max(0,st-.02),Lt=Ei(G,ee),H=Ei(G,wt),he=z(ee)-z(wt)||-.01;Et=-(St*(Lt[0]-H[0])+_t*(Lt[1]-H[1]))/he}let Ut=Math.hypot(St,_t,Et)||1;return[St/Ut,_t/Ut,Et/Ut]};{let G=W(m),st=t?p:g+v,ct=x-v;for(let _t=0;_t<G.length-1;_t++){let Et=Ei(G[_t],0),ft=Ei(G[_t+1],0),Ut=(G[_t]+G[_t+1])/2,ee=Ut<=1?Ut:2-Ut,wt=_(G[_t],0),Lt=_(G[_t+1],0);for(let[H,he]of ee<C?[[st,q[0][0]],[q[0][1],q[1][0]],[q[1][1],ct]]:[[st,ct]])he>H&&n.squad([Et[0],Et[1],H],[ft[0],ft[1],H],[ft[0],ft[1],he],[Et[0],Et[1],he],wt,Lt,Lt,wt,M(ee))}let Rt=(_t,Et,ft,Ut,ee)=>{let wt=e?5:3,Lt=ue=>{let ie=ue/wt*Math.PI/2,Ge=1-Math.cos(ie),fe=Math.sin(ie);return H.map(Re=>{let Z=Ei(Re,ft),S=_(Re,ft),pt=Math.hypot(S[0],S[1])||1,rt=S[0]/pt,yt=S[1]/pt;return{p:[Z[0]-rt*Ut*Ge,Math.max(pi,Z[1]-yt*Ut*Ge),_t+Et*Ut*fe],n:[rt*Math.cos(ie),yt*Math.cos(ie),Et*fe]}})},H=ft?W(ph(i,!0)):G,he=Lt(0);for(let ue=1;ue<=wt;ue++){let ie=Lt(ue);for(let Ge=0;Ge<H.length-1;Ge++){let fe=(H[Ge]+H[Ge+1])/2,Re=ee(fe<=1?fe:2-fe),Z=he[Ge],S=he[Ge+1],pt=ie[Ge+1],rt=ie[Ge];Et>0?n.squad(Z.p,S.p,pt.p,rt.p,Z.n,S.n,pt.n,rt.n,Re):n.squad(rt.p,pt.p,S.p,Z.p,rt.n,pt.n,S.n,Z.n,Re)}he=ie}let Se=H.length-1;for(let ue=0;ue<Se/2;ue++){let ie=he[ue].p,Ge=he[ue+1].p,fe=he[Se-ue-1].p,Re=he[Se-ue].p,Z=(H[ue]+H[ue+1])/2,S=ee(Z);Et>0?n.quad(Re,ie,Ge,fe,S,[0,0,1]):n.quad(ie,Re,fe,Ge,S,[0,0,-1])}},St=_t=>Dt(M(_t),.8);if(Rt(x-v,1,0,v,St),!t)Rt(g+v,-1,0,v,St);else{let _t=W(ph(i,e)),Et=_t.length-1,ft=_t.map(Ut=>{let ee=Ei(Ut,1);return{p:[ee[0],ee[1],z(1)],n:_(Ut,1)}});for(let Ut=0;Ut<Et/2;Ut++){let ee=ft[Ut],wt=ft[Ut+1],Lt=ft[Et-Ut-1],H=ft[Et-Ut];n.squad(ee.p,H.p,Lt.p,wt.p,ee.n,H.n,Lt.n,wt.n,u(1-(_t[Ut]+_t[Ut+1])/2))}}}let I=(G,st,ct,Rt,St)=>n.quad([-G,st,ct],[G,st,ct],[G,st,Rt],[-G,st,Rt],St,[0,-1,0]);for(let[G,st]of q)I(1.58,tt,G,st,E),n.quad([-1.56,pi,G],[1.56,pi,G],[1.56,tt,G],[-1.56,tt,G],E,[0,0,1]),n.quad([1.56,pi,st],[-1.56,pi,st],[-1.56,tt,st],[1.56,tt,st],E,[0,0,-1]);I(1.4,pi,q[0][1],q[1][0],E);let Y=(G,st)=>uc(qe((G-pi)/ji,0,1))+st,R=(G,st,ct,Rt,St)=>{let _t=0,Et=0;for(let ft of ct)_t+=ft[0]/ct.length,Et+=ft[1]/ct.length;for(let ft=0;ft<ct.length;ft++){let Ut=ct[ft],ee=ct[(ft+1)%ct.length],wt=Lt=>[st*Y(Lt[1],Rt),Lt[1],Lt[0]];st>0?G.tri(wt([_t,Et]),wt(ee),wt(Ut),St,[1,0,0]):G.tri(wt([_t,Et]),wt(Ut),wt(ee),St,[-1,0,0])}},O=(G,st,ct,Rt,St,_t=e?4:2)=>{let Et=[];for(let[ft,Ut,ee]of[[st-St,Rt-St,0],[G+St,Rt-St,1],[G+St,ct+St,2],[st-St,ct+St,3]])for(let wt=0;wt<=_t;wt++){let Lt=(ee+wt/_t)*Math.PI/2;Et.push([ft+Math.cos(Lt)*St,Ut+Math.sin(Lt)*St])}return Et},w=(G,st,ct,Rt,St,_t,Et,ft)=>{let Ut=[St,...m.filter(ee=>ee>St+.002&&ee<_t-.002),_t];for(let ee=0;ee<Ut.length-1;ee++){let wt=Ei(Ut[ee],0),Lt=Ei(Ut[ee+1],0),H=st*(wt[0]+Et),he=st*(Lt[0]+Et);st>0?G.quad([H,wt[1],Rt],[H,wt[1],ct],[he,Lt[1],ct],[he,Lt[1],Rt],ft):G.quad([H,wt[1],ct],[H,wt[1],Rt],[he,Lt[1],Rt],[he,Lt[1],ct],ft)}},P=G=>pi+G*ji;if(t){let G=ph(i,e),st=W(G),ct=[];{let Et=e?44:20;for(let ft=0;ft<=Et;ft++)ct.push(1-Math.pow(1-ft/Et,1.25))}for(let Et=0;Et<ct.length-1;Et++){let ft=ct[Et],Ut=ct[Et+1],ee=(ft+Ut)/2;for(let wt=0;wt<st.length-1;wt++){let Lt=Ei(st[wt],ft),H=Ei(st[wt+1],ft),he=Ei(st[wt+1],Ut),Se=Ei(st[wt],Ut),ue=(st[wt]+st[wt+1])/2,ie=ue<=1?ue:2-ue;n.squad([Se[0],Se[1],z(Ut)],[he[0],he[1],z(Ut)],[H[0],H[1],z(ft)],[Lt[0],Lt[1],z(ft)],_(st[wt],Ut),_(st[wt+1],Ut),_(st[wt+1],ft),_(st[wt],ft),jn(M(ie),u(1-ie),vn(.02,.2,ft)))}}let Rt=(Et,ft,Ut,ee,wt,Lt)=>St(Et,(H,he)=>[zt(zt(ft[0][0],ft[1][0],H),zt(ft[3][0],ft[2][0],H),he),zt(zt(ft[0][1],ft[1][1],H),zt(ft[3][1],ft[2][1],H),he)],Ut,ee,wt,Lt),St=(Et,ft,Ut,ee,wt=6,Lt=3)=>{let H=(he,Se)=>{let[ue,ie]=ft(he,Se),Ge=Ei(ue,ie),fe=_(ue,ie);return[[Ge[0]+fe[0]*Ut,Ge[1]+fe[1]*Ut,z(ie)+fe[2]*Ut],fe]};for(let he=0;he<wt;he++)for(let Se=0;Se<Lt;Se++){let ue=H(he/wt,Se/Lt),ie=H((he+1)/wt,Se/Lt),Ge=H((he+1)/wt,(Se+1)/Lt),fe=H(he/wt,(Se+1)/Lt),Re=[0,1,2].map(pt=>ie[0][pt]-ue[0][pt]),Z=[0,1,2].map(pt=>Ge[0][pt]-ue[0][pt]);(Re[1]*Z[2]-Re[2]*Z[1])*ue[1][0]+(Re[2]*Z[0]-Re[0]*Z[2])*ue[1][1]+(Re[0]*Z[1]-Re[1]*Z[0])*ue[1][2]>0?Et.squad(ue[0],ie[0],Ge[0],fe[0],ue[1],ie[1],Ge[1],fe[1],ee):Et.squad(fe[0],Ge[0],ie[0],ue[0],fe[1],Ge[1],ie[1],ue[1],ee)}},_t=Et=>(ft,Ut)=>{let ee=(Ut-.5)*2,wt=zt(hi?hi.w[0]:.27,hi?hi.w[1]:.78,Ut)+ee*Et*.5,Lt=Math.pow(Math.max(0,1-Math.pow(Math.abs(ee),3.2)),.5)*(.245-.07*Math.abs(ee))+Et;return[1+(ft*2-1)*Lt,wt]};St(s,_t(.012),.012,L,e?28:12,e?48:20),St(r,_t(0),.022,k,e?28:12,e?48:20);for(let Et of[0,1]){let ft=Lt=>Et?2-Lt:Lt,Ut=Lt=>Lt.map(H=>[ft(H[0]),H[1]]),ee=Lt=>Ut(hi?Lt.map(H=>[H[0],1-(1-H[1])*hi.ls]):Lt),wt=Lt=>hi?zt(hi.w[0],hi.w[1],(Lt-.27)/.51):Lt;Rt(r,ee([[.5,.8],[.46,.985],[.6,.985],[.66,.8]]),.012,k,8,3),Rt(c,ee([[.535,.865],[.505,.97],[.57,.97],[.6,.865]]),.03,[1,1,1],5,2),Rt(c,ee([[.615,.83],[.585,.975],[.596,.975],[.63,.83]]),.03,[.8,.9,1],6,1),Rt(h,ee([[.515,.815],[.49,.965],[.5,.965],[.528,.815]]),.03,[1,1,1],6,1),Rt(r,Ut([[.5,.07],[.5,.2],[.7,.17],[.7,.07]]),.012,k,4,3),Rt(s,Ut([[.06,.02],[.06,.9],[.068,.9],[.068,.02]]),.008,L,14,1),Rt(s,Ut([[.1,.012],[.1,.016],[.72,.016],[.72,.012]]),.008,L,1,8);for(let[Lt,H]of[[[.955,.735],[.86,.56]]])Rt(s,Ut([[Lt[0],wt(Lt[1])],[H[0],wt(H[1])],[H[0]+.012,wt(H[1])+.008],[Lt[0]+.012,wt(Lt[1])+.008]]),.035,V("#2b3138"),6,1)}hi||Rt(s,[[.9,.8],[1.1,.8],[1.1,.806],[.9,.806]],.008,L,6,1);{let Et=z(1)-.005,ft=.78,Ut=1.18;for(let[ee,wt,Lt,H]of[[-.36,.36,ft,ft+.02],[-.36,.36,Ut,Ut+.02],[-.38,-.36,ft,Ut+.02],[.36,.38,ft,Ut+.02]])s.box(ot,ee,wt,Lt,H,Et-.02,Et+.1,L)}{let Et=[];for(let ee=0;ee<=10;ee++){let wt=.42+ee*.058,Lt=Ei(0,wt);Et.push([Lt[0]*.97,z(wt)])}let ft=[...Et,...Et.map(ee=>[-ee[0],ee[1]]).reverse()],Ut=V("#2a3038");ft.splice(11,0,[.4,z(1)-.17],[-.4,z(1)-.17]);for(let ee=0;ee<ft.length-1;ee++){let wt=ft[ee],Lt=ft[ee+1];s.quad([Lt[0],.14,Lt[1]+.12],[wt[0],.14,wt[1]+.12],[wt[0],.6,wt[1]],[Lt[0],.6,Lt[1]],Ut),s.quad([Lt[0],.2,Lt[1]+.09],[wt[0],.2,wt[1]+.09],[wt[0],.25,wt[1]+.06],[Lt[0],.25,Lt[1]+.06],V("#c9962e"))}}f.push([p+4.75,p+10.4])}let B=i.win!=="box",lt=1-i.wy,xt=1-i.wy-i.wh,it=[t?p+1.5:g+1.8,x-1.8],Pt=it[0]+1.1,At=it[1]-1.1,Ft=[1,.83,.55],Gt=[.98,.9,.72];for(let G of[1,-1]){let st=G>0?a:l;(i.wy2!=null?[[xt,lt],[1-i.wy2-i.wh,1-i.wy2]]:[[xt,lt]]).forEach(([ft,Ut],ee)=>{let wt=P(ft),Lt=P(Ut);B&&(R(s,G,O(Pt-.2,At+.2,wt-.1,Lt+.1,.16),.008,L),R(r,G,O(Pt-.17,At+.17,wt-.07,Lt+.07,.14),.014,k));let H=Math.max(4,Math.round((At-Pt)/1.75)),he=(At-Pt)/H;for(let Se=0;Se<H;Se++){let ue=Pt+Se*he+.09,ie=Pt+(Se+1)*he-.09;if(B?Se&&w(s,G,ue-.12,ue-.06,ft-.01,Ut+.01,.02,V("#262d35")):(R(s,G,O(ue-.07,ie+.07,wt-.07,Lt+.07,.14),.01,L),R(r,G,O(ue,ie,wt,Lt,.1),.016,k)),!ee&&Se===(G>0?0:H-1)&&B){d.push([G,ue+.04,ie-.04,wt+.3*(Lt-wt),wt+.78*(Lt-wt)]);continue}let Ge=Se%5===3?Gt:Ft,fe=zt(wt,Lt,.4),Re=.022;if(R(o,G,O(ue+.05,ie-.05,fe,Lt-.05,.07,2),Re,Ge),e&&!ee)for(let S of[1,3]){let pt=an(Se*7+S,G*3+(t?9:2));if(pt>.68)continue;let rt=zt(ue+.05,ie-.05,(S+.5)/5),yt=fe+.02,Xt=V(mi[(pt*97|0)%mi.length]);R(s,G,O(rt-.15,rt+.15,yt-.05,yt+.13,.05,2),.026,Dt(Xt,.5)),R(s,G,O(rt-.085,rt+.085,yt+.12,yt+.32,.08,3),.026,Dt(V(ki[(pt*61|0)%ki.length]),.6))}let Z=e?5:1;for(let S=0;S<Z;S++){let pt=zt(ue+.05,ie-.05,S/Z),rt=zt(ue+.05,ie-.05,(S+1)/Z);R(o,G,[[pt,wt+.05],[pt,fe+.07*(S%2?1:0)],[rt,fe+.07*(S%2?1:0)],[rt,wt+.05]].reverse(),Re,Dt(Ge,S%2?.26:.9))}}});let ct=C+.012,Rt=ji>4?.62:.74;for(let ft of it){w(s,G,ft-.72,ft+.72,ct-.012,Rt+.018,.006,L),w(s,G,ft-.64,ft+.64,ct,Rt,.012,E),w(o,G,ft-.6,ft+.6,ct,Rt,.016,[.9,.74,.5]);for(let Lt of[-.36,.36])w(s,G,ft+Lt-.02,ft+Lt+.02,ct,Rt,.02,V("#e0b13a"));let Ut=[ct,...m.filter(Lt=>Lt>ct+.003&&Lt<Rt-.003),Rt];for(let Lt=0;Lt<Ut.length-1;Lt++)w(st,G,ft-.62,ft+.62,Ut[Lt],Ut[Lt+1],.034,Dt(u(1-(Ut[Lt]+Ut[Lt+1])/2),.95));let ee=Rt-.29,wt=Rt-.05;R(st,G,O(ft-.31,ft+.31,P(ee),P(wt),.13),.04,E),R(st,G,O(ft-.27,ft+.27,P(ee+.01),P(wt-.01),.1),.046,V("#1d2a38")),R(st,G,O(ft+.4,ft+.47,P(.36),P(.5),.03,1),.05,V("#aeb6bf")),R(s,G,O(ft-.12,ft+.12,P(Rt+.025),P(Rt+.042),.02,1),.03,V("#d98a2b")),w(s,G,ft-.6,ft+.6,ct-.03,ct-.012,.07,V("#c7ccd2"))}w(s,G,t?p:g+v,x-v,.806,.811,.008,L);let St=q[0][1]+.35,_t=q[1][0]-.35,Et=5;for(let ft=0;ft<=Et;ft++){let Ut=zt(St,_t,ft/Et);w(s,G,Ut-.012,Ut+.012,.02,C+.03,.006,L)}if(w(s,G,St,_t,C+.028,C+.033,.006,L),e)for(let ft of[0,2,3]){let Ut=zt(St,_t,ft/Et)+.3,ee=zt(St,_t,(ft+1)/Et)-.3;w(s,G,Ut,ee,.045,C-.012,.008,V("#2a3139"));for(let wt=0;wt<5;wt++)w(s,G,Ut+.06,ee-.06,.052+wt*.018,.058+wt*.018,.016,V("#79828d"))}for(let[ft,Ut]of q)for(let[ee,wt]of[[ft,1],[Ut,-1]]){let Lt=Dt(M(C-.02),.97),H=.2,he=tt;R(n,G,wt>0?[[ee,he],[ee,he-H],[ee+H*.3,he-H*.3],[ee+H,he]]:[[ee,he],[ee-H,he],[ee-H*.3,he-H*.3],[ee,he-H]],0,Lt)}}let at=V("#a7aeb8"),Nt=pi+ji,X=V("#2c333c");for(let G of t?[1,7.5]:[-7.5,0,7.5]){let st=G-1.6,ct=G+1.6,Rt=Nt-.3,St=Nt+.14,_t=(wt,Lt,H)=>[wt,Lt,H],Et=1.12,ft=.94,Ut=.18,ee=Dt(at,1.1);if(n.quad(_t(-ft,St,ct-Ut),_t(ft,St,ct-Ut),_t(ft,St,st+Ut),_t(-ft,St,st+Ut),ee),n.quad(_t(Et,Rt,ct),_t(Et,Rt,st),_t(ft,St,st+Ut),_t(ft,St,ct-Ut),at),n.quad(_t(-Et,Rt,st),_t(-Et,Rt,ct),_t(-ft,St,ct-Ut),_t(-ft,St,st+Ut),at),n.quad(_t(-Et,Rt,ct),_t(Et,Rt,ct),_t(ft,St,ct-Ut),_t(-ft,St,ct-Ut),at),n.quad(_t(Et,Rt,st),_t(-Et,Rt,st),_t(-ft,St,st+Ut),_t(ft,St,st+Ut),at),e)for(let wt of[-.72,.72]){Fn(s,0,G+wt,St-.02,St+.035,.5,18,Dt(at,.8),Dt(at,.8)),Fn(s,0,G+wt,St,St+.04,.43,18,X);for(let Lt=0;Lt<3;Lt++){let H=Lt*1.047,he=Math.sin(H)*.43,Se=Math.cos(H)*.43,ue=.022;s.up([-Se-he*ue,St+.05,G+wt-he+Se*ue],[-Se+he*ue,St+.05,G+wt-he-Se*ue],[Se+he*ue,St+.05,G+wt+he-Se*ue],[Se-he*ue,St+.05,G+wt+he+Se*ue],V("#8d96a1"))}Fn(s,0,G+wt,St,St+.06,.1,10,at)}}for(let G of[-1.22,1.22])s.box(ot,G-.05,G+.05,P(uc(.94)>1.2?.955:.93)-.02,P(.965),t?p+.6:g+.6,x-.6,Dt(at,.82));if(t){s.box(ot,-.05,.05,Nt-.05,Nt+.3,p+.5,p+.75,X);for(let G of[-.16,.16])In(s,G-.05,G+.05,Nt+.03,p-.1,.06,8,V("#c7ccd2"))}{let G=q[0][1]+.4,st=q[1][0]-.4,ct=(G+st)/2;for(let[Rt,St,_t,Et]of[[G,ct-1.4,1.22,.2],[ct-1.1,ct+.9,1.1,.28],[ct+1.2,st,1.22,.18]])s.box(ot,-_t,_t,Et,pi+.04,Rt,St,X);if(e)for(let Rt of[1,-1])In(s,Rt>0?.5:-1.16,Rt>0?1.16:-.5,.3,ct+1.05,.12,10,V("#6c7682"))}for(let G of t?[x-1.1]:[g+1.1,x-1.1])s.box(ot,-.35,.35,.62,.95,G-.6,G+.6,X);return{body:n,det:s,gls:r,glow:o,doorR:a,doorL:l,lamp:c,tail:h,led:d,name:f,bg:J,dz:it}}function G2(i){let t=new Ie,e=V("#2b3138"),n=V("#454e59"),s=i?8:4,r=[.1,.2,.5,.76,.8,.84,.88,.92,.96,1],o=-ta/2-.04,a=ta/2+.04,l=(h,d)=>[uc(h)*d,1+(h*ji+pi-1)*d],c=h=>{let d=r.map(f=>l(f,h));return[...d,...d.slice(0,-1).reverse().map(f=>[-f[0],f[1]])]};for(let h=0;h<s;h++){let d=zt(o,a,h/s),f=zt(o,a,(h+1)/s),u=c(h%2?.93:.87),g=c(h%2?.87:.93);for(let x=0;x<u.length-1;x++)t.quad([u[x][0],u[x][1],d],[u[x+1][0],u[x+1][1],d],[g[x+1][0],g[x+1][1],f],[g[x][0],g[x][1],f],h%2?e:n)}t.box(ot,-.2,.2,.62,.86,o-.5,a+.5,e),t.box(ot,-.3,.3,.56,.92,-.1,.1,V("#6c7682"));for(let h of[-.85,-.6,.6,.85])for(let d=0;d<4;d++){let f=m=>.95-.28*Math.sin(m*Math.PI),u=d/4,g=(d+1)/4,x=zt(o,a,u),p=zt(o,a,g);Vs(t,h-.03,h+.03,[[x,f(u)],[p,f(g)],[p,f(g)-.06],[x,f(u)-.06]],V("#1b2026"))}return t}function rf(i,t,e){let n=[],s=[],r=[];for(let[a,l,c,h,d]of i){let f=p=>a*(e||uc((p-pi)/ji)+t),[u,g]=a>0?[c,l]:[l,c],x=[[f(h),h,u,0,0],[f(h),h,g,1,0],[f(d),d,g,1,1],[f(d),d,u,0,1]];for(let p of[0,1,2,0,2,3])n.push(x[p][0],x[p][1],x[p][2]),s.push(x[p][3],x[p][4]),r.push(a,0,0)}let o=new Bn;return o.setAttribute("position",new sn(n,3)),o.setAttribute("normal",new sn(r,3)),o.setAttribute("uv",new sn(s,2)),o}function of(i="#39424e",t=5.53){let e=new Ie,n=V(i),s=pi+ji,r=s+Math.max(.85,(t-s-.2)*.52),o=(a,l,c,h,d,f)=>{let u=[a-f,l,c],g=[a+f,l,c],x=[a+f,h,d],p=[a-f,h,d];e.quad(u,g,x,p,n,[0,1,0]),e.quad(g,u,p,x,n,[0,1,0])};e.box(ot,-.75,.75,s-.05,s+.2,-.9,.9,n);for(let a of[-.45,.45])o(a,s+.2,.7,r,-.8,.05),o(a*.8,r,-.8,t-.03,.15,.035);return e.box(ot,-.9,.9,t-.07,t,.02,.12,n),e.box(ot,-.9,.9,t-.07,t,.3,.4,n),e}var Di=23,rs=.64,af=.45,Bs=20.6,wh=1.62,Oi=1.05,Ur=2.95,ss=Di/5.4,Nr=.52*ss,hr=.46,Fr=1.25;function ze(i,t,e,n,s){let[r,o,a]=t,l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=(l[1]*c[2]-l[2]*c[1])*e[0]+(l[2]*c[0]-l[0]*c[2])*e[1]+(l[0]*c[1]-l[1]*c[0])*e[2],d=s||[e,e,e,e];h>=0?i.squad(...t,...d,n):i.squad(t[3],t[2],t[1],t[0],d[3],d[2],d[1],d[0],n)}var Dn=(i,t,e,n,s)=>{let r=o=>[t*e,o[1],o[0]];for(let o=1;o<n.length-1;o++){let a=n[0],l=n[o],c=n[o+1];((l[1]-a[1])*(c[0]-a[0])-(l[0]-a[0])*(c[1]-a[1]))*t>0?i.tri(r(a),r(l),r(c),s,[t,0,0]):i.tri(r(a),r(c),r(l),s,[t,0,0])}},Be=(i,t,e,n,s,r,o,a)=>Dn(i,t,e,[[n,r],[s,r],[s,o],[n,o]],a),ui=(i,t,e,n,s,r=2)=>{let o=[];for(let[a,l,c]of[[t-s,n-s,0],[i+s,n-s,1],[i+s,e+s,2],[t-s,e+s,3]])for(let h=0;h<=r;h++){let d=(c+h/r)*Math.PI/2;o.push([a+Math.cos(d)*s,l+Math.sin(d)*s])}return o},Hp=(i,t,e,n)=>{let s=(t-i-e*n)/(e+1);return Array.from({length:e},(r,o)=>i+s+o*(n+s))};function cf(i){let t=i.p.length;for(let e=0;e<t;e+=3)i.p.push(-i.p[e],i.p[e+1],-i.p[e+2]),i.n.push(-i.n[e],i.n[e+1],-i.n[e+2]),i.c.push(i.c[e],i.c[e+1],i.c[e+2]);return i}function na(i,t,e,n,s=1){let r=V("#6A6561"),o=V("#1C1D21"),a=n?12:7,l=(h,d)=>e>0?[t+h*s,t+d*s]:[t-d*s,t-h*s],c=(h,d,f,u,g,x)=>{let[p,m]=l(f,u);for(let v=0;v<a;v++){let D=v/a*6.2832,E=(v+1)/a*6.2832,k=[Math.cos(D),Math.sin(D)],L=[Math.cos(E),Math.sin(E)];ze(i,[[h+k[0]*g,d+k[1]*g,p],[h+k[0]*g,d+k[1]*g,m],[h+L[0]*g,d+L[1]*g,m],[h+L[0]*g,d+L[1]*g,p]],[k[0],k[1],0],x);let M=e>0?m:p;i.tri(...e>0?[[h,d,M],[h+k[0]*g,d+k[1]*g,M],[h+L[0]*g,d+L[1]*g,M]]:[[h,d,M],[h+L[0]*g,d+L[1]*g,M],[h+k[0]*g,d+k[1]*g,M]],x)}};for(let h of[-.87,.87])c(h,1.08,0,.36,.12,r),c(h,1.08,.36,.5,.085,V("#A8ACB2")),c(h,1.08,.49,.55,.23,o);i.box(ot,-.16,.16,.94,1.16,...l(0,.42),o),i.box(ot,-.06,.06,.72,1,...l(.3,.5),r);for(let h of[-.5,.5])i.box(ot,h-.035,h+.035,.55,1,...l(.08,.16),o)}function V2(i,t,e,n){let s=new Ie,r=new Ie,o=new Ie,a=new Ie,l=new Ie,c=new Ie,h=[],d=i.k==="dd",f=i.k||"g",u=d?.95:Oi,g=d?3.35:Ur,x=X=>u+(1-X)*g,p=-Di/2,m=Di/2,v=wh,D=(X,G=0)=>an(X*7+n*31,G+3),E=X=>V(X),k=E("#B9BCC1"),L=E("#15181d"),M=E("#2c3037"),C=E("#6a7078"),tt=E("#0d131a"),J=E("#aab1b9"),q=E(i.rail||"#D8DCE2"),z=i.g?Eh(i):null,W=E(i.door||i.g[Math.min(1,i.g.length-1)][1]),_=X=>X<.15?z?jn(z(.02),k,.7):k:z?z(X):E(f==="icf"?X<.33?i.body:X<.64?i.band:i.body2:f==="lhb"?X<.71?i.body:i.low:f==="vis"&&X>.78&&X<.85?i.teal:i.body),I=i.four?[Nr,Nr+(Di-2*Nr)/3,Di-Nr-(Di-2*Nr)/3,Di-Nr].map(X=>p+X):[p+Nr,m-Nr],Y=Fr-.06,R=x(d?.24:.2);{let X=new Set([.15,1,(u+g-Y)/g,(u+g-R)/g]);if(i.g){for(let[St]of i.g)X.add(St);for(let[St,_t]of i.bands||[])X.add(St),X.add(St+_t)}else for(let St of f==="icf"?[.33,.64]:f==="lhb"?[.71]:f==="vis"?[.78,.85]:[])X.add(St);let G=[...X].filter(St=>St>=.15&&St<=1).sort((St,_t)=>St-_t),st=[p,...I.flatMap(St=>[St-hr,St+hr]),m];for(let St of[1,-1])for(let _t=0;_t<G.length-1;_t++){let Et=x(G[_t+1]),ft=x(G[_t]),Ut=(G[_t]+G[_t+1])/2,ee=_(Ut);if(!(G[_t+1]-G[_t]<.001))for(let wt=0;wt<st.length-1;wt++)wt%2&&(Et+ft)/2>Y&&(Et+ft)/2<R||Be(s,St,v,st[wt],st[wt+1],Et,ft,ee)}let ct=t?9:5,Rt=[];for(let St=0;St<=ct*2;St++){let _t=St/(ct*2)*Math.PI,Et=Math.sin(_t),ft=Math.cos(_t);Rt.push([[Math.sign(ft)*Math.pow(Math.abs(ft),.72)*v,x(.15)+Math.pow(Et,.86)*g*.15],[ft*.9,Et+.12]])}for(let St=0;St<Rt.length-1;St++){let[_t,Et]=Rt[St],[ft,Ut]=Rt[St+1],ee=_(.15-Math.sin((St+.5)/(ct*2)*Math.PI)*.15);ze(s,[[_t[0],_t[1],p],[_t[0],_t[1],m],[ft[0],ft[1],m],[ft[0],ft[1],p]],[(Et[0]+Ut[0])/2,(Et[1]+Ut[1])/2,0],ee,[[...Et,0],[...Et,0],[...Ut,0],[...Ut,0]]);for(let[wt,Lt]of[[p,-1],[m,1]])ze(s,[[_t[0],_t[1],wt],[ft[0],ft[1],wt],[ft[0],u,wt],[_t[0],u,wt]],[0,0,Lt],Dt(_(.9),.85))}for(let St of[p+.02,m-.02])for(let _t of[-v,v])r.box(ot,_t-.03,_t+.03,u,x(.15),St-.05,St+.05,Dt(_(.3),.8));for(let St of[1,-1])r.box(ot,...St>0?[v-.02,v+.035]:[-v-.035,-v+.02],x(.15)-.03,x(.15)+.02,p,m,Dt(k,.75)),Be(r,St,v+.006,p,m,u,u+.05,M);ze(s,[[-v,u,p],[v,u,p],[v,u,m],[-v,u,m]],[0,-1,0],L)}let O=(X,G,st=.004)=>{for(let ct of[1,-1])for(let Rt of[1,-1])Dn(r,ct,v+st,X.map(([St,_t])=>[Rt*(Di/2-St*ss),x(_t)]),E(G))};if(f==="lhb"&&(O([[0,.15],[.37,.71],[.37,1],[0,1]],i.low),i.flash))for(let X of[0,.1])for(let G of[1,-1])Dn(r,G,v+.005,[[.82+X,.88],[.87+X,.88],[1.02+X,.7],[.97+X,.7]].map(([st,ct])=>[m-st*ss,x(ct)]),E(i.body));if(f==="vis"&&(O([[0,.2],[.12,.2],[.37,.66],[.37,.9],[0,.9]],i.teal),O([[.68,.46],[.98,.8],[1.2,.8],[1.2,.15],[.8,.15]],i.teal),O([[.95,.15],[1.12,.15],[1.4,.62],[1.2,.62]],i.body,.006)),d)for(let X of[1,-1])Dn(r,X,v+.004,[[1.28,.15],[4.12,.15],[4.54,.94],[.86,.94]].map(([G,st])=>[m-G*ss,x(st)]),E(i.mid));if(d){let X=1.66*ss;r.box(ot,-v,v,.42,u,p+X,m-X,E(i.mid))}let w=0,P=[.98,.92,.76],B=[1,.82,.52],lt=(X,G,st,ct,Rt)=>{let St=w++,_t=x(ct),Et=x(st),ft=X+G;for(let Ut of[1,-1]){let ee=St*2+(Ut>0?1:0);if(Dn(r,Ut,v+.008,ui(X-.06,ft+.06,_t-.06,Et+.06,Rt?.03:.12),Rt?J:C),Rt&&D(ee,9)<.1){for(let Lt=0;Lt<6;Lt++)Be(r,Ut,v+.014,X,ft,zt(_t,Et,Lt/6)+.012,zt(_t,Et,(Lt+1)/6),E(Lt%2?"#86a9b5":"#A4CFDD"));continue}Dn(o,Ut,v+.014,ui(X,ft,_t,Et,Rt?.02:.09),tt);let wt=Rt?B:P;if(D(ee,5)<.9&&Dn(a,Ut,v+.018,ui(X+.03,ft-.03,_t+.03,Et-.03,.04),Dt(wt,.8)),t){let Lt=G>1.2?2:1;for(let H=0;H<Lt;H++)if(D(ee,H)<.72){let he=zt(X,ft,(H+.5)/Lt)+(D(ee,H+20)-.5)*.2,Se=_t+.02,ue=Dt(V(mi[D(ee,H+40)*mi.length|0]),.55);Dn(r,Ut,v+.021,ui(he-.19,he+.19,Se,Se+.24,.07),ue),Dn(r,Ut,v+.021,ui(he-.095,he+.095,Se+.23,Se+.45,.09,3),Dt(V(ki[D(ee,H+60)*ki.length|0]),.65))}}if(Rt)for(let Lt=1;Lt<(t?6:3);Lt++){let H=zt(_t,Et,Lt/(t?6:3));Be(r,Ut,v+.028,X,ft,H-.011,H+.011,E("#c3cad1"))}else Be(o,Ut,v+.02,X+.05,X+.05,_t,Et,tt)}},xt=(X,G,st,ct,Rt,St,_t)=>Hp(X,G,st,ct).forEach(Et=>lt(Et,ct,Rt,St,_t)),it=hr+.28,Pt=I[0]+it,At=I[I.length-1]-it,Ft=X=>m-X*ss,Gt=X=>{for(let st of[1,-1]){let ct=x(.95),Rt=x(.2);Be(r,st,v+.006,X-1.12-.08,X+1.12+.08,ct-.04,Rt+.08,Dt(W,.5)),Be(r,st,v+.012,X-1.12,X+1.12,ct,Rt,jn(W,[1,1,1],.12));for(let St=1;St<(t?11:5);St++){let _t=zt(ct,Rt,St/(t?11:5));Be(r,st,v+.018,X-1.12,X+1.12,_t-.014,_t+.014,Dt(W,.6))}Be(r,st,v+.02,X-.02,X+.02,ct,Rt,L);for(let St of[-.2,.2])r.box(ot,...st>0?[v+.01,v+.06]:[-v-.06,-v-.01],1.95,2.3,X+St-.025,X+St+.025,E("#E4E6EA"));r.box(ot,...st>0?[v,v+.05]:[-v-.05,-v],Rt+.07,Rt+.12,X-1.12-1,X+1.12+1,C)}};if(i.van){let X=f==="icf"||f==="g",G=X?1:1.45;i.van===1?(Gt(Ft(1.95)),xt(Pt,Ft(2.42),X?6:4,G,.34,.6,X&&f==="icf"),lt(Ft(1.42),.8,.34,.6,0)):(Gt(Ft(1.5)),Gt(Ft(3.9)),xt(Ft(3.35),Ft(2.05),2,G,.34,.6,X))}else if(f==="icf")i.tin?xt(Pt,At,9,1.28,.36,.61,0):I.slice(1).forEach((X,G)=>xt(I[G]+it,X-it,i.four?3:11,i.four?1.15:1.02,.36,.61,1));else if(f==="lhb")xt(Pt,At,i.n,i.w*ss,.31,.59,0);else if(f==="vis"){xt(Pt+.6,At-.6,6,2.25,.2,.68,0);let X=Pt+.6,G=At-.6,st=6;for(let ct=0;ct<st;ct++){let Rt=zt(X,G,ct/st)+.12,St=zt(X,G,(ct+1)/st)-.12;for(let _t of[1,-1]){let Et=(Ut,ee,wt)=>[_t*Ut,ee,wt],ft=x(0);ze(o,[Et(1.42,ft-.16,Rt),Et(1.42,ft-.16,St),Et(.18,ft+.035,St),Et(.18,ft+.035,Rt)],[_t*.3,1,0],E("#2a5a68")),ze(a,[Et(1.4,ft-.13,Rt+.05),Et(1.4,ft-.13,St-.05),Et(.2,ft+.055,St-.05),Et(.2,ft+.055,Rt+.05)],[_t*.3,1,0],[.6,.5,.34])}}}else d?(xt(Pt+.4,At-.4,7,1.35,.2,.42,0),xt(p+1.75*ss,m-1.75*ss,6,1.3,.7,.93,0)):xt(Pt,At,9,1.3,i.wy||.28,(i.wy||.28)+(i.wh||.26),0);let at=E("#b9b3a4"),Nt=(X,G,st,ct,Rt)=>{let St=V(mi[D(ct,71)*mi.length|0]),_t=V(ki[D(ct,72)*ki.length|0]),Et=Fr;X.box(ot,G-.11,G+.11,Et,Et+.8,st-.15,st+.15,E("#2b3240")),X.box(ot,G-.13,G+.13,Et+.78,Et+1.38,st-.2,st+.2,St),X.box(ot,G-.1,G+.1,Et+1.42,Et+1.66,st-.095,st+.095,_t),X.box(ot,G-.11,G+.11,Et+1.6,Et+1.72,st-.105,st+.105,L),X.box(ot,...Rt>0?[G,G+.42]:[G-.42,G],Et+1.1,Et+1.2,st+.17,st+.26,_t)};if(I.forEach((X,G)=>{for(let st of[1,-1]){let ct=X-hr,Rt=X+hr,St=st*.55,_t=st*v,Et=[st,0,0];ze(r,[[St,Y,ct],[St,Y,Rt],[St,R,Rt],[St,R,ct]],Et,at),ze(a,[[St+st*.02,Y,ct],[St+st*.02,Y,Rt],[St+st*.02,R,Rt],[St+st*.02,R,ct]],Et,[.62,.5,.32]),ze(r,[[St,Y,ct],[_t,Y,ct],[_t,R,ct],[St,R,ct]],[0,0,1],Dt(at,.8)),ze(r,[[St,Y,Rt],[_t,Y,Rt],[_t,R,Rt],[St,R,Rt]],[0,0,-1],Dt(at,.8)),ze(r,[[St,Y,ct],[_t,Y,ct],[_t,Y,Rt],[St,Y,Rt]],[0,1,0],E("#6b655b")),ze(r,[[St,R,ct],[_t,R,ct],[_t,R,Rt],[St,R,Rt]],[0,-1,0],Dt(at,.6));for(let ft of[-1,1])Fn(r,st*(v+.055),X+ft*(hr+.09),1.35,2.75,.02,t?6:4,q);for(let[ft,Ut]of[[.98,0],[.68,-.06]])r.box(ot,...st>0?[v-.28+Ut,v+.02+Ut]:[-v-.02-Ut,-v+.28-Ut],ft-.03,ft,X-.42,X+.42,E("#9aa0a8"));for(let ft of[-.42,.42])r.box(ot,...st>0?[v-.1,v-.06]:[-v+.06,-v+.1],.66,u,X+ft-.02,X+ft+.02,M);i.four&&D(G*3+(st>0?1:0),77)<.5&&Nt(r,st*(v-.32),X+.2,G*3+(st>0?1:0),st)}}),!i.four){let X=(G,st,ct,Rt)=>{G.box({x:st,y:0,z:ct,rx:1,rz:0},-.025,.025,Y,R,0,hr*2,W);for(let St of[1,-1])Be(G,St,Rt*0+St*st+.03,ct+.22,ct+.7,2.3,2.95,C),Be(G,St,St*st+.034,ct+.26,ct+.66,2.34,2.91,tt),Be(G,St,St*st+.034,ct+.78,ct+.85,1.95,2.2,E("#d8dce2"))};X(l,0,0,1);for(let G of I)X(r,v-.06,G-hr,1)}{let X=x(0);if(i.ac||f==="lhb"||f==="g")for(let G of[-Di*.3,Di*.3]){let st=G<0?1:-1;if(r.box(ot,-1,1,X-.1,X+.2,G-1.7,G+1.7,E("#a5aab1")),r.box(ot,-.8,.8,X+.2,X+.25,G-1.5,G+1.5,E("#8b9098")),t)for(let ct of[-.8,.8])Fn(r,0,G+ct,X+.25,X+.28,.48,14,M)}else if(f==="icf")for(let G=0;G<6;G++)for(let st of[-.62,.62]){let ct=zt(p+2.4,m-2.4,G/5);r.box(ot,st-.16,st+.16,X-.14,X+.06,ct-.22,ct+.22,E("#8f949b"))}if(t&&f!=="vis")for(let G=1;G<9;G++){let st=zt(p,m,G/9);r.box(ot,-.9,.9,X-.06,X+.012,st-.02,st+.02,Dt(k,.8))}}if(!d){let X=E("#4b4f57");if(r.box(ot,-1.2,1.2,.46,u,-4.2,-2.5,E("#5A5E66")),r.box(ot,-1.25,1.25,.38,u,-1.9,.5,X),t)for(let G=0;G<5;G++)for(let st of[1,-1])Be(r,st,1.255,-1.75+G*.46,-1.45+G*.46,.46,.95,E("#343840"));r.box(ot,-1.2,1.2,.5,u,1.3,2.7,E("#61656D")),In(r,-1.1,1.1,.72,3.7,.26,10,E("#6B7078"))}for(let X of[-.95,.95])r.box(ot,X-.06,X+.06,.9,u,p+.1,m-.1,M);na(r,p,-1,t,.58),na(r,m,1,t,.58);for(let[X,G]of[[p,-1],[m,1]]){let st=G>0?[X,X+.06]:[X-.06,X];r.box(ot,-.62,.62,Fr-.1,3.3,...st,L)}if(e){r.box(ot,-.45,.45,Fr,3.2,m+.05,m+.1,Dt(_(.9),.8));for(let X of[-1.2,1.2])r.box(ot,X-.14,X+.14,1.6,1.92,m,m+.09,L),c.box(ot,X-.09,X+.09,1.67,1.85,m+.09,m+.11,[1,1,1]);r.box(ot,-1.42,-.82,2.35,2.85,m+.01,m+.05,E("#F2C230"));for(let[X,G,st,ct]of[[-1.34,-1.28,2.42,2.78],[-1.34,-1.16,2.42,2.48]])r.box(ot,X,G,st,ct,m+.05,m+.06,L);{let X=(G,st)=>[G,st,m+.06];ze(r,[X(-1.1,2.78),X(-1.04,2.78),X(-.96,2.42),X(-1,2.42)],[0,0,1],L),ze(r,[X(-.92,2.78),X(-.86,2.78),X(-.96,2.42),X(-1,2.42)],[0,0,1],L)}}return!i.van&&!d&&f!=="vis"&&h.push([-1.7,1.7]),{body:s,det:r,gls:o,glow:a,name:h,leaf:l.empty?null:l,tail:c,DD:I,bg:[p+1.12*ss,m-1.12*ss],ny:[x(.268),x(.172)],dcol:W}}var Wp=16.2,H2=1.28,mh=5.2,Ze=1.2,Ah=1.02;function lf(i,t,e,n,s){let r=e.map((o,a)=>{let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],d=c[1]-l[1],f=Math.hypot(h,d)||1;return[h/f,-d/f]});for(let o=0;o<n.length-1;o++){let a=Math.sin(n[o]),l=Math.cos(n[o]),c=Math.sin(n[o+1]),h=Math.cos(n[o+1]),d=(n[o]+n[o+1])/2;for(let f=0;f<e.length-1;f++){let[u,g]=[e[f],e[f+1]],[x,p]=[r[f],r[f+1]],m=[(x[0]+p[0])/2,(x[1]+p[1])/2];ze(i,[[l*u[1],t+a*u[1],u[0]],[l*g[1],t+a*g[1],g[0]],[h*g[1],t+c*g[1],g[0]],[h*u[1],t+c*u[1],u[0]]],[Math.cos(d)*m[0],Math.sin(d)*m[0],m[1]],s(Math.sin(d),(u[0]+g[0])/2),[[l*x[0],a*x[0],x[1]],[l*p[0],a*p[0],p[1]],[h*p[0],c*p[0],p[1]],[h*x[0],c*x[0],x[1]]])}}}function Ko(i,t,e,n,s,r,o,a,l=a,c=.8){let h=[];for(let d=0;d<=o;d++){let f=d/o*Math.PI,u=Math.sin(f),g=Math.cos(f);h.push([Math.sign(g)*Math.pow(Math.abs(g),c)*t,e+Math.pow(u,.9)*n,g*.7,u+.15])}for(let d=0;d<o;d++){let f=h[d],u=h[d+1],g=[f[2],f[3],0],x=[u[2],u[3],0];ze(i,[[f[0],f[1],s],[f[0],f[1],r],[u[0],u[1],r],[u[0],u[1],s]],[(g[0]+x[0])/2,(g[1]+x[1])/2,0],a,[g,g,x,x]);for(let[p,m]of[[s,-1],[r,1]])ze(i,[[f[0],f[1],p],[u[0],u[1],p],[u[0],e-.01,p],[f[0],e-.01,p]],[0,0,m],l)}}var gh=(i,t,e,n,s,r,o,a,l,c)=>{let h=Math.hypot(r-n,o-s)||1,d=-(o-s)/h*a,f=(r-n)/h*a;Vs(i,...t>0?[e,e+l]:[-e-l,-e],[[n+d,s+f],[r+d,o+f],[r-d,o-f],[n-d,s-f]],c)};function W2(i){let t=new Ie,e=V("#54463f"),n=V("#8a7a70"),s=V("#1d1b1a"),r=V("#8d6a3c"),o=i?12:6;for(let a of[1,-1]){let l=(h,d)=>a>0?[h,d]:[-d,-h],c=(h,d,f,u)=>Vs(t,...l(h,d),f,u);c(1.02,1.2,[[-.62,.66],[.62,.66],[.62,.84],[-.62,.84]],e),c(1.02,1.2,[[-.55,.2],[.55,.2],[.55,.34],[-.55,.34]],e);for(let h of[1,-1]){let d=f=>f.map(u=>[u[0]*h,u[1]]);c(1.02,1.2,d([[.6,.66],[.6,.84],[1.3,.72],[1.3,.58]]),e),c(1.02,1.2,d([[.42,.2],[.42,.68],[.6,.68],[.6,.3]]),e),c(1.02,1.18,d([[.5,.2],[.58,.34],[.86,.6],[.94,.5]]),e),In(t,...l(1,1.24),Hs,h*Ah,.15,o,e,n),In(t,...l(1.24,1.27),Hs,h*Ah,.09,o,n,s)}for(let h of[-.26,0,.26])for(let d=0;d<(i?4:2);d++)Fn(t,a*1.12,h,.35+d*.08,.39+d*.08,.11,o,d%2?n:r)}t.box(ot,-1.1,1.1,.5,.8,-.24,.24,e);for(let a of[1,-1])t.box(ot,-.85,.85,.36,.46,a*.5-.06,a*.5+.06,s);return t.box(ot,-.2,.2,.8,.95,-.2,.2,s),t}function X2(i,t,e){let n=new Ie,s=new Ie,r=new Ie,o=new Ie,a=new Ie,l=[],c=_=>V(_),h=i.t,d=Wp/2,f=.85,u=-d+f,g=d-f,x=1.52,p=g-u,m=h==="ds",v=c("#E9B622"),D=c("#33353B"),E=c(m?"#8E3A30":"#33353B"),k=c("#15181d"),L=t?14:8,M=[1,-1],C=_=>M.forEach(_),tt=(_,I,Y,R=[-1.36,-.5,.5,1.36])=>{for(let O of R)s.box(ot,O-.025,O+.025,Ze,Y,_-.025,_+.025,v);for(let O of[zt(Ze,Y,.5),Y])s.box(ot,R[0],R[R.length-1],O-.025,O+.025,_-.025,_+.025,v);C(O=>{for(let w of[zt(Ze,Y,.5),Y])s.box(ot,O*1.36-.025,O*1.36+.025,w-.025,w+.025,Math.min(_,I),Math.max(_,I),v)})},J=_=>{for(let I of[-1,1])tt(I*(d-.12),I*(g+.06),_)};s.box(ot,-.34,.34,.86,Ze,-d+.05,d-.05,D),C(_=>s.box(ot,..._>0?[1.28,1.46]:[-1.46,-1.28],.95,Ze,-d+.08,d-.08,E));for(let _ of[-1,1])s.box(ot,-1.46,1.46,.88,Ze,..._>0?[d-.28,d-.02]:[-d+.02,-d+.28],E);s.box(ot,-1.4,1.4,Ze-.05,Ze,-d+.1,d-.1,Dt(E,.8));for(let _ of[-mh,mh])s.box(ot,-1.3,1.3,.92,1.16,_-.22,_+.22,D);na(s,-d,-1,t,1.15),na(s,d,1,t,1.15),h!=="boxn"&&h!=="bcfc"&&(lf(s,.72,[[-1.3,.02],[-1.28,.2],[-1.15,.27],[.5,.27],[.63,.2],[.65,.02]],Array.from({length:L+1},(_,I)=>I/L*6.2832),()=>c("#54504E")),s.box(ot,-.9,.9,.6,.95,1.1,1.35,D));{let _=h==="boxn"||h==="bcfc"?u+.5:p*.14,I=h==="boxn"||h==="bcfc"?1.45:.82,Y=.3,R=c(m?"#E0A820":"#B5382E");C(O=>{for(let w=0;w<10;w++){let P=w/10*6.2832,B=(w+1)/10*6.2832;gh(s,O,1.56,_+Math.cos(P)*Y,I+Math.sin(P)*Y,_+Math.cos(B)*Y,I+Math.sin(B)*Y,.022,.04,R)}gh(s,O,1.56,_-Y,I,_+Y,I,.018,.03,R),gh(s,O,1.56,_,I-Y,_,I+Y,.018,.03,R),In(s,...O>0?[1.4,1.6]:[-1.6,-1.4],I,_,.04,6,D)})}let q=(_,I,Y=x)=>{C(R=>Be(n,R,Y,u,g,Ze,_,I));for(let[R,O]of[[u,-1],[g,1]])ze(n,[[-Y,Ze,R],[Y,Ze,R],[Y,_,R],[-Y,_,R]],[0,0,O],Dt(I,.92))},z=(_,I,Y,R,O=.06,w=.055)=>C(P=>s.box(ot,...P>0?[x,x+w]:[-x-w,-x],I,Y,_-O,_+O,R)),W=(_,I,Y=.62)=>{l.push([0,_,_+Y*3.1,I,I+Y,"a"+i.i])};if(h==="bcn"){let _=c("#A63A32"),I=Dt(_,.66),Y=3.42,R=-1.3,O=1.3;q(Y,_),Ko(n,x+.04,Y,.56,u-.05,g+.05,t?14:8,c("#A9ACB0"),Dt(_,.9),.6);for(let w=1;w<12;w++){let P=u+w*p/12;Ko(s,x+.05,Y+.012,.565,P-.025,P+.025,t?10:6,c("#85888d"),c("#85888d"),.6)}t&&C(w=>{for(let P=1;P<11;P++)Be(s,w,x+.004,u,g,Ze+P*(Y-Ze)/11-.008,Ze+P*(Y-Ze)/11+.008,Dt(_,.82))});for(let w=0;w<=5;w++)for(let P of[u+w*(R-u)/5,O+w*(g-O)/5])z(qe(P,u+.06,g-.06),Ze,Y,I);C(w=>{let P=(B,lt)=>w>0?[x+B,x+lt]:[-x-lt,-x-B];s.box(ot,...P(0,.06),Ze+.06,Y-.08,R+.1,O-.1,jn(_,[1,1,1],.05)),s.box(ot,...P(.02,.09),Y-.1,Y-.02,R-.5,O+.5,I),s.box(ot,...P(.02,.09),Ze,Ze+.07,R-.5,O+.5,I);for(let B of[-.012,0])Be(s,w,x+.064,B-.012,B+.014,Ze+.07,Y-.1,I);Be(s,w,x+.064,R+.1,O-.1,2.28,2.32,I);for(let B of[-.22,.18])s.box(ot,...P(.06,.1),2,2.75,B-.02,B+.02,c("#D8C6B8")),s.box(ot,...P(.06,.1),2.3,2.36,B-.16,B+.16,c("#D8C6B8"));for(let B of[u+.2,g-1.05])Be(s,w,x+.065,B,B+.85,1.48,1.64,v)});for(let[w,P]of[[u,-1],[g,1]])for(let B of[-.75,0,.75])s.box(ot,B-.05,B+.05,Ze,Y,...P>0?[w,w+.05]:[w-.05,w],I);J(2.95),W(u+1.35,2.42)}else if(h==="tank"){let Y=Math.asin(.15),R=[];{let At=t?14:8;for(let Ft=0;Ft<=At;Ft++)R.push(Y+Ft/At*(Math.PI-2*Y));R.push(Math.PI+Y);for(let Ft=1;Ft<=At;Ft++)R.push(Math.PI+Y+Ft/At*(Math.PI-2*Y));R.push(2*Math.PI+Y)}let O=c("#F3F1EC"),w=c("#E5641E"),P=[[0,.002],[.03,.35],[.12,.72],[.28,1],[.5,1.2],[.75,1.3]],B=At=>u-.05+At,lt=At=>g+.05-At;lf(n,2.72,[...P.map(At=>[B(At[0]),At[1]*1.3/1.3]),...[...P].reverse().map(At=>[lt(At[0]),At[1]*1.3/1.3])],R,(At,Ft)=>Math.abs(At)<.14&&Math.abs(Ft)<g-.5?w:O);let xt=Array.from({length:(t?24:14)+1},(At,Ft)=>Ft/(t?24:14)*6.2832);for(let At of[.16,.36,.64,.84]){let Ft=u+p*At;lf(s,2.72,[[Ft-.07,1.3],[Ft-.065,1.3+.022],[Ft+.065,1.3+.022],[Ft+.07,1.3]],xt,()=>c("#B9BCC1"))}for(let At of[.16,.84]){let Ft=u+p*At;C(Gt=>Vs(s,...Gt>0?[.55,1.2]:[-1.2,-.55],[[Ft-.38,Ze],[Ft+.38,Ze],[Ft+.2,1.95],[Ft-.2,1.95]],c("#4A4D53")))}let it=2.72+1.3,Pt=c("#A6AAB0");Fn(s,0,0,it-.1,it+.28,.42,L,c("#C3C6CB"),c("#8E9298")),Fn(s,0,0,it+.2,it+.25,.5,L,c("#8E9298")),s.box(ot,-.5,.5,it-.02,it+.03,-3.6,3.6,c("#8f939a"));for(let At of[-.5,.5])for(let[Ft,Gt]of[[-3.6,-.7],[.7,3.6]]){for(let at of[.24,.45])s.box(ot,At-.018,At+.018,it+at-.018,it+at+.018,Ft,Gt,Pt);for(let at of[Ft,(Ft+Gt)/2,Gt])s.box(ot,At-.018,At+.018,it-.1,it+.45,at-.018,at+.018,Pt)}C(At=>{let Ft=Gt=>At>0?[1.4000000000000001+Gt,1.44+Gt]:[-1.44-Gt,-1.4000000000000001-Gt];for(let Gt of[-.22,.22])s.box(ot,...Ft(0),Ze,2.72+.75,Gt-.02,Gt+.02,Pt);for(let Gt=0;Gt<9;Gt++)s.box(ot,...Ft(0),Ze+.15+Gt*.26,Ze+.18+Gt*.26,-.22,.22,Pt);for(let Gt of[-.22,.22]){let at=[[At*1.42,3.47],[At*.9359999999999999,3.838],[At*.5,it+.02]];for(let Nt=0;Nt<2;Nt++){let[X,G]=[at[Nt],at[Nt+1]];ze(s,[[X[0],X[1],Gt-.02],[X[0],X[1],Gt+.02],[G[0],G[1],Gt+.02],[G[0],G[1],Gt-.02]],[At*.5,.8,0],Pt)}}}),J(2.35),l.push([0,u+p*.2,u+p*.2+1.75,2.72+.28,2.72+.86,"b"+i.i,1.3-.02]),l.push([0,u+p*.7,u+p*.7+1.1,2.72-.5,2.72+.5,"h"+i.hz,1.3+.045])}else if(h==="ds"){let I=Ze+.02,Y=p/2-.04,R=1.22,O=t?24:10;for(let w=0;w<2;w++)for(let P=0;P<2;P++){let B=c(i.cs[w][P]),lt=Dt(B,.62),xt=w?u:u+Y+.08,it=xt+Y,Pt=I+P*2.6,At=Pt+2.6-.02,Ft=.05,Gt=[];for(let at=0;at<O;at++){let Nt=(it-xt-.24)/O,X=xt+.12+at*Nt;Gt.push([X,R],[X+Nt*.3,R],[X+Nt*.5,R-Ft],[X+Nt*.8,R-Ft])}if(Gt.push([it-.12,R]),C(at=>{for(let Nt=0;Nt<Gt.length-1;Nt++){let X=Gt[Nt],G=Gt[Nt+1],st=(X[1]-G[1])/Math.max(.001,G[0]-X[0]);ze(n,[[at*X[1],Pt+.12,X[0]],[at*G[1],Pt+.12,G[0]],[at*G[1],At-.1,G[0]],[at*X[1],At-.1,X[0]]],[at,0,st],X[1]<R&&G[1]<R?Dt(B,.9):B)}for(let[Nt,X]of[[Pt,Pt+.13],[At-.11,At]])s.box(ot,...at>0?[R-.08,R+.012]:[-R-.012,-R+.08],Nt,X,xt,it,lt);for(let Nt of[xt,it-.13])s.box(ot,...at>0?[R-.1,R+.014]:[-R-.014,-R+.1],Pt,At,Nt,Nt+.13,lt);for(let Nt of[xt-.005,it-.165])for(let X of[Pt-.005,At-.1])s.box(ot,...at>0?[R-.12,R+.022]:[-R-.022,-R+.12],X,X+.11,Nt,Nt+.17,k)}),n.box(ot,-R+.05,R-.05,At-.05,At-.015,xt+.02,it-.02,B),t)for(let at=1;at<14;at++){let Nt=zt(xt,it,at/14);s.box(ot,-R+.12,R-.12,At-.02,At+.006,Nt-.07,Nt+.07,Dt(B,.86))}for(let[at,Nt]of[[xt,-1],[it,1]]){ze(n,[[-R+.05,Pt,at+Nt*-.03],[R-.05,Pt,at+Nt*-.03],[R-.05,At,at+Nt*-.03],[-R+.05,At,at+Nt*-.03]],[0,0,Nt],Dt(B,.92));for(let X of[[Pt,Pt+.13],[At-.11,At]])s.box(ot,-R,R,...X,...Nt>0?[at-.04,at]:[at,at+.04],lt);if(Nt>0){s.box(ot,-.02,.02,Pt+.13,At-.1,at-.03,at-.01,k);for(let X of[-.85,-.35,.35,.85])s.box(ot,X-.025,X+.025,Pt+.1,At-.08,at-.02,at+.035,c("#b9bec6"))}}i.nm[w][P]&&l.push([0,xt+.5,xt+.5+Y*.62,Pt+1,Pt+1.75,"n"+i.nm[w][P]+(i.dk[w][P]?1:0),R+.02])}for(let w=0;w<7;w++){let P=zt(u+.1,g-.1,w/6);C(B=>s.box(ot,...B>0?[1.2,1.5]:[-1.5,-1.2],Ze-.14,Ze+.06,P-.1,P+.1,v))}for(let w of[-1,1])tt(w*(d-.12),w*(g+.1),2.3)}else if(h==="boxn"){let _=c("#4A7296"),I=jn(_,[1,1,1],.12),Y=Dt(_,.66),R=3.62,O=2.12,w=1.5,P=(i.ore?["#7E4028","#5E2E1C","#9A5638"]:["#24262B","#15161A","#3C4048"]).map(c);C(Ft=>Be(n,Ft,w,u,g,O,R,_));for(let[Ft,Gt]of[[u,-1],[g,1]])ze(n,[[-w,O,Ft],[w,O,Ft],[w,R,Ft],[-w,R,Ft]],[0,0,Gt],Dt(_,.94));C(Ft=>{Be(s,Ft,w+.004,u,g,O-.02,O+.1,Y);for(let Gt=0;Gt<6;Gt++){let at=u+Gt*p/6,Nt=at+p/6;gh(s,Ft,w,...Gt%2?[at,R-.1,Nt,O+.12]:[at,O+.12,Nt,R-.1],.085,.055,I)}for(let Gt=0;Gt<=6;Gt++){let at=qe(u+Gt*p/6,u+.09,g-.09);s.box(ot,...Ft>0?[w,w+.1]:[-w-.1,-w],O-.05,R,at-.09,at+.09,Y)}s.box(ot,...Ft>0?[w-.08,w+.12]:[-w-.12,-w+.08],R-.05,R+.07,u-.08,g+.08,I);for(let Gt of[u+.15,g-.95])Be(s,Ft,w+.06,Gt,Gt+.8,2.52,2.66,v)});for(let[Ft,Gt]of[[u,-1],[g,1]]){s.box(ot,-w-.1,w+.1,R-.05,R+.07,Ft-.08,Ft+.08,I);for(let at of[-.9,0,.9])s.box(ot,at-.06,at+.06,O,R,...Gt>0?[Ft,Ft+.07]:[Ft-.07,Ft],Y)}let B=.62,lt=.5,xt=.95,it=Dt(_,.72),Pt=[-3.08,0,3.08],At=[u+.2,-1.54,1.54,g-.2];Pt.forEach((Ft,Gt)=>{let at=At[Gt],Nt=At[Gt+1];C(X=>ze(n,[[X*w,O,at],[X*w,O,Nt],[X*xt,B,Ft+lt],[X*xt,B,Ft-lt]],[X,-.3,0],it)),ze(n,[[-w,O,at],[w,O,at],[xt,B,Ft-lt],[-xt,B,Ft-lt]],[0,-.3,-1],Dt(it,.85)),ze(n,[[-w,O,Nt],[w,O,Nt],[xt,B,Ft+lt],[-xt,B,Ft+lt]],[0,-.3,1],Dt(it,.85)),s.box(ot,-xt-.1,xt+.1,B-.2,B+.08,Ft-lt-.06,Ft+lt+.06,c("#6A5B52")),C(X=>In(s,...X>0?[xt+.08,xt+.22]:[-xt-.22,-xt-.08],B-.06,Ft,.13,L,c("#A89A8E")))});for(let[Ft,Gt]of[[u,-1],[g,1]])for(let at of[-1.3,1.3])Vs(s,at-.05,at+.05,[[Ft-.04,Ze],[Ft+.04,Ze],[Ft+.04,O],[Ft-.04,O]],Y);{let Ft=t?54:24,Gt=t?10:6,at=(X,G)=>{let st=X/Ft,ct=G/Gt*2-1,Rt=Math.min(1,Math.min(st,1-st)*14);return R-.1+(.1+.34*Math.abs(Math.sin(st*Math.PI*3))*(1-ct*ct*.75)+.16*an(X*31+G,i.i*7+3)*(1-ct*ct*.4))*Rt},Nt=(X,G)=>[(G/Gt*2-1)*(w-.06),at(X,G),zt(u+.06,g-.06,X/Ft)];for(let X=0;X<Ft;X++)for(let G=0;G<Gt;G++){let st=P[Math.floor(an(X*7+G,i.i)*3)],ct=Nt(X,G),Rt=Nt(X,G+1),St=Nt(X+1,G+1),_t=Nt(X+1,G);n.up(ct,Rt,St,_t,st)}}J(2.35),l.push([0,u+.3,u+2.1,3,3.56,"a"+i.i,w+.012])}else if(h==="acr"){let _=c("#2E5A8A"),I=c("#1E3E66"),Y=c("#244A74"),R=3.95;q(R,_),Ko(n,x+.02,R,.3,u,g,t?10:6,Dt(_,1.1),_,.6);for(let O=0;O<=14;O++)z(qe(u+O*p/14,u+.06,g-.06),Ze,R,Y,.05);C(O=>{let w=O>0?[x,x+.075]:[-x-.075,-x];s.box(ot,...w,2.5,2.66,u,g,I),s.box(ot,...w,R-.12,R,u,g,I);for(let P=0;P<14;P++)for(let[B,lt]of[[1.72,2.36],[2.95,3.62]]){if(P>0&&P<3&&B>2)continue;let xt=u+P*p/14+.12,it=u+(P+1)*p/14-.12,Pt=t?4:2;for(let At=0;At<Pt;At++)Be(s,O,x+.006,xt,it,zt(B,lt,At/Pt),zt(B,lt,(At+.55)/Pt),k)}}),l.push([0,u+1.35,u+3.1,2.98,3.6,"a"+i.i]);for(let[O,w]of[[u,-1],[g,1]]){s.box(ot,-.02,.02,Ze,R,...w>0?[O,O+.03]:[O-.03,O],k);for(let P of[-.7,.7])s.box(ot,P-.03,P+.03,Ze+.1,R-.1,...w>0?[O,O+.07]:[O-.07,O],c("#9fb3c8"))}J(2.3)}else if(h==="bcfc"){let _=c("#8E9298"),I=c("#74787E"),Y=3.3,R=2.05;C(B=>Be(n,B,x,u,g,R,Y,_));for(let[B,lt]of[[u,-1],[g,1]])ze(n,[[-x,R,B],[x,R,B],[x,Y,B],[-x,Y,B]],[0,0,lt],Dt(_,.92));Ko(n,x,Y,.6,u,g,t?14:8,jn(_,[1,1,1],.12),Dt(_,.92),.75);for(let B=0;B<=8;B++)z(qe(u+B*p/8,u+.06,g-.06),R,Y,I);let O=[-3.3,0,3.3],w=[u+.2,-1.65,1.65,g-.2],P=.66;O.forEach((B,lt)=>{let xt=w[lt],it=w[lt+1],Pt=Dt(_,.8);C(At=>ze(n,[[At*x,R,xt],[At*x,R,it],[At*.8,P,B+.35],[At*.8,P,B-.35]],[At,-.3,0],Pt)),ze(n,[[-x,R,xt],[x,R,xt],[.8,P,B-.35],[-.8,P,B-.35]],[0,-.3,-1],Dt(Pt,.85)),ze(n,[[-x,R,it],[x,R,it],[.8,P,B+.35],[-.8,P,B+.35]],[0,-.3,1],Dt(Pt,.85)),In(s,-1.1,1.1,P-.04,B,.14,L,c("#55585F")),Fn(s,0,B,Y+.52,Y+.72,.34,L,c("#6f737a"),c("#5b5f66"))}),s.box(ot,-.75,-.45,Y+.58,Y+.62,u+.2,g-.2,c("#5b5f66")),s.box(ot,.45,.75,Y+.58,Y+.62,u+.2,g-.2,c("#5b5f66"));for(let[B,lt]of[[u,-1],[g,1]])for(let xt of[-1.3,1.3])Vs(s,xt-.05,xt+.05,[[B-.04,Ze],[B+.04,Ze],[B+.04,R],[B-.04,R]],I);J(2.35),l.push([0,u+.3,u+1.9,2.5,3.05,"a"+i.i])}else if(h==="vpu"){let _=c("#8E3A26"),I=c("#6E2A1A"),Y=3.5;q(Y,_),Ko(n,x+.02,Y,.48,u-.03,g+.03,t?14:8,c("#8d9096"),Dt(_,.9),.65),C(R=>{let O=(w,P)=>R>0?[x+w,x+P]:[-x-P,-x-w];Be(s,R,x+.004,u,g,3.16,3.3,c("#F2C230"));for(let w of[.3,.7]){let P=u+p*w;s.box(ot,...O(0,.05),Ze+.05,3.02,P-1.2,P+1.2,I),s.box(ot,...O(.02,.08),3.02,3.1,P-1.9,P+1.9,Dt(I,.8)),Be(s,R,x+.055,P-.015,P+.015,Ze+.08,3,k);for(let B of[-.15,.15])s.box(ot,...O(.05,.09),1.95,2.5,P+B-.02,P+B+.02,c("#D8C6B8"));if(t)for(let B=1;B<8;B++)for(let lt of[-1.15,.05])Be(s,R,x+.054,P+lt,P+lt+1.1,Ze+.05+B*.23,Ze+.066+B*.23,Dt(I,.8))}for(let w of[.06,.5,.94]){let P=u+p*w;for(let B=0;B<4;B++)Be(s,R,x+.006,P-.35,P+.35,2.75+B*.09,2.8+B*.09,k)}});for(let[R,O]of[[u,-1],[g,1]])for(let w of[-.75,0,.75])s.box(ot,w-.05,w+.05,Ze,Y,...O>0?[R,R+.05]:[R-.05,R],I);J(2.3),l.push([0,-1.45,1.45,2.35,2.85,"k"])}else{let _=c("#A63A32"),I=d-3.05,Y=3.5,R=[[-I+.75,-I+2],[I-2,I-.75]];C(O=>Be(n,O,x,-I,I,Ze,Y,_));for(let O of[-1,1])ze(n,[[-x,Ze,O*I],[x,Ze,O*I],[x,Y,O*I],[-x,Y,O*I]],[0,0,O],Dt(_,.92));Ko(n,x+.12,Y,.42,-d+.05,d-.05,t?14:8,c("#A9ACB1"),c("#8f9297"),.6),ze(n,[[-x-.1,Y,-d+.06],[x+.1,Y,-d+.06],[x+.1,Y,d-.06],[-x-.1,Y,d-.06]],[0,-1,0],c("#d9d5c8")),Fn(s,.5,I-1,Y+.3,Y+.8,.1,8,c("#3E4046"));for(let O=0;O<=9;O++)z(qe(-I+O*2*I/9,-I+.05,I-.05),Ze,Y,Dt(_,.8),.03,.02);C(O=>{Be(s,O,x+.03,-I,I,1.62,1.74,v);for(let[w,P]of R)Dn(s,O,x+.032,ui(w-.07,P+.07,2.18,3.17,.06),c("#E8E4D8")),Dn(r,O,x+.038,ui(w,P,2.25,3.1,.05),c("#0d131a")),Dn(o,O,x+.044,ui(w+.03,P-.03,2.28,3.07,.05),Dt([1,.83,.52],.75));s.box(ot,...O>0?[x+.02,x+.05]:[-x-.05,-x-.02],Ze+.04,3.22,-.6,.6,Dt(_,.76)),Dn(r,O,x+.056,ui(-.34,.34,2.45,3.05,.05),c("#0d131a")),Dn(o,O,x+.062,ui(-.31,.31,2.48,3.02,.05),Dt([1,.83,.52],.75));for(let w of[-.72,.72])Fn(s,O*(x+.07),w,1.4,2.9,.02,5,v);for(let w of[.5,.82])s.box(ot,...O>0?[1.2,1.58]:[-1.58,-1.2],w-.03,w,-.6,.6,c("#7C7F85"))});for(let O of[-1,1]){s.box(ot,-.42,.42,Ze,3.2,...O>0?[I,I+.03]:[-I-.03,-I],Dt(_,.76));{let P=O*(I+.035);ze(r,[[-.25,2.4,P],[.25,2.4,P],[.25,3,P],[-.25,3,P]],[0,0,O],c("#0d131a")),ze(o,[[-.23,2.42,P+O*.006],[.23,2.42,P+O*.006],[.23,2.98,P+O*.006],[-.23,2.98,P+O*.006]],[0,0,O],[.8,.66,.42])}let w=O*(d-.14);for(let P of[-1.42,1.42])s.box(ot,P-.035,P+.035,Ze,Y+.02,w-.035,w+.035,v);for(let P of[-.95,-.48,0,.48,.95])s.box(ot,P-.02,P+.02,Ze,2.25,w-.02,w+.02,v);for(let P of[1.75,2.25])s.box(ot,-1.42,1.42,P-.025,P+.025,w-.025,w+.025,v);C(P=>{for(let B of[1.75,2.25])s.box(ot,P*1.42-.025,P*1.42+.025,B-.025,B+.025,Math.min(w,O*(I+.9)),Math.max(w,O*(I+.9)),v);for(let B=0;B<3;B++){let lt=zt(w,O*(I+.9),(B+1)/3);s.box(ot,P*1.42-.02,P*1.42+.02,Ze,2.25,lt-.02,lt+.02,v)}})}{let O=0;ks(s,{x:.75,y:Ze,z:d-1.3,rx:1,rz:0},()=>[.3,.35,.4,.6,.5,.9][O++%6])}if(e){let O=d;s.box(ot,-.14,.14,2.36,2.68,O-.12,O-.02,k),a.box(ot,-.1,.1,2.42,2.62,O-.02,O,[1,1,1]);for(let w of[-1.25,1.25])s.box(ot,w-.12,w+.12,1.34,1.6,O-.08,O,k),a.box(ot,w-.08,w+.08,1.39,1.55,O,O+.02,[1,1,1]);s.box(ot,.5,1.1,2.42,2.92,O-.1,O-.06,c("#F2C230"));for(let[w,P,B,lt]of[[.57,.63,2.5,2.84],[.57,.75,2.5,2.56]])s.box(ot,w,P,B,lt,O-.06,O-.05,k);{let w=(P,B)=>[P,B,O-.05];ze(s,[w(.8,2.84),w(.86,2.84),w(.94,2.5),w(.9,2.5)],[0,0,1],k),ze(s,[w(.98,2.84),w(1.04,2.84),w(.94,2.5),w(.9,2.5)],[0,0,1],k)}}l.push([0,-I+2.15,-I+3.6,2,2.4,"g"]),l.push([0,I-3.35,I-2.15,2,2.4,"v"])}return{body:n,det:s,gls:r,glow:o,tail:a,bg:[-mh,mh],mk:l.map(_=>[_[1],_[2],_[3],_[4],_[5],_[6]||x+.06])}}function q2(i){let t=new Map;for(let r of i){let o="rgba(255,255,255,.9)",a="rgba(30,34,40,.88)";r.t==="tank"?(t.set("b"+r.i,["BTPN",r.no,a]),t.set("h"+r.hz,[r.hz,null,"#15161A","#F28C28"])):r.t==="ds"?r.nm.forEach((l,c)=>l.forEach((h,d)=>{h&&t.set("n"+h+(r.dk[c][d]?1:0),[h,null,r.dk[c][d]?a:o])})):r.t==="vpu"?t.set("k",["KISAN RAIL",null,o]):r.t==="brk"?(t.set("g",["GUARD",null,o]),t.set("v",["BVZI",null,o])):t.set("a"+r.i,[{bcn:"BCNA",boxn:"BOBRN",acr:"BCACBM",bcfc:"BCFC"}[r.t],r.no,r.t==="bcfc"?a:o])}let e=Math.ceil(t.size/4),n=new Map,s=Ss(1024,e*96,r=>{let o=0;r.textBaseline="middle";for(let[a,[l,c,h,d]]of t){let f=o%4*256,u=Math.floor(o/4)*96;n.set(a,[f/1024,1-(u+96)/(e*96),(f+256)/1024,1-u/(e*96)]),o++,d&&(r.fillStyle="#15161A",r.fillRect(f+1,u+1,254,94),r.fillStyle=d,r.fillRect(f+8,u+6,240,84)),r.fillStyle=h,r.textAlign=c?"left":"center";let g=(x,p,m,v)=>{r.font=`${v} ${m}px "IBM Plex Sans",sans-serif`,r.fillText(x,c?f+4:f+128,p,246)};c?(g(l,u+32,54,700),g(c,u+76,32,600)):g(l,u+50,d?74:58,700)}});return s.anisotropy=8,{t:s,at:n}}function Y2(i,t){let e=[],n=[],s=[];for(let[o,a,l,c,h,d]of i){let f=t.get(h);if(f)for(let u of[1,-1]){let[g,x]=u>0?[a,o]:[o,a],p=[[l,g,f[0],f[1]],[l,x,f[2],f[1]],[c,x,f[2],f[3]],[c,g,f[0],f[3]]];for(let m of[0,1,2,0,2,3])e.push(u*d,p[m][0],p[m][1]),n.push(u,0,0),s.push(p[m][2],p[m][3])}}if(!e.length)return null;let r=new Bn;return r.setAttribute("position",new sn(e,3)),r.setAttribute("normal",new sn(n,3)),r.setAttribute("uv",new sn(s,2)),r}function Z2(i){let t=i.kind==="metro",e=i.S||{},n=i.c||[],s=i.s||"band",[r,o]=n,a=(u,g,x)=>[u,g,u,g,x],l=t?{band:[a(.66,.77,r),a(.79,.825,o)],twin:[a(.62,.68,r),a(.71,.77,o)],skirt:[a(.7,.93,r),a(.64,.675,o)],roof:[a(.15,.17,r),a(.74,.79,o),a(.81,.84,r)],split:[a(.6,.65,o)],wave:[[.56,.66,.76,.86,r],[.68,.715,.88,.915,o]]}[s]:e.ac?[a(.605,.68,e.line),a(.82,.85,e.line)]:[a(.65,.672,e.line)];if(i.kind==="mu"){let u=Eh(e),g=V("#aeb4bb");return{me:!1,L:20.8,n:i.n,d:[.27,.73],DH:.92,st:e.bands.map(([x,p,m])=>a(x,x+p,m)),base:x=>x<.15?jn(g,u(0),x<.1?0:.35):u(x),rows:e.g.map(x=>x[0]).filter(x=>x>.2&&x<1),see:!0,ac:!1,door:e.g[e.g.length-1][1],face:e.cab,cf:V(e.cab),dz:i.diesel,NZ:.75,lean:.32,tp:.1}}let c=(i.b||["#F6F8FA","#DDE2E8","#B9C0C9"]).map(V),h=t?null:[e.top,e.top2,e.low,e.low2].map(V),d=t?V(r):null,f=t?u=>u<.15?s==="roof"||s==="split"?d:jn(c[0],V("#c3c9d1"),.5):s==="split"&&u<.6?d:u<.6?jn(c[0],c[1],u/.6):jn(c[1],c[2],(u-.6)/.4):u=>u<.15?jn(V(e.roof),h[0],u<.1?0:.35):u<.62?jn(h[0],h[1],u/.62):jn(h[2],h[3],(u-.62)/.38);return{me:t,L:t?21.6:20.8,n:i.n,d:t?[.2,.5,.8]:[.27,.73],DH:t?.78:.92,st:l,base:f,see:!!e.see,ac:t||!!e.ac,door:t?"#D3D9E0":e.door,face:t?i.f||"#1C2633":e.low,NZ:t?1.75:.75,lean:t?1:.32,tp:t?.2:.1}}function J2(i,t,e,n,s){let r=new Ie,o=new Ie,a=new Ie,l=new Ie,c=new Ie,h=new Ie,d=new Ie,f=new Ie,u=i.L,g=wh,x=Ur,p=Oi,m=at=>p+(1-at)*x,v=-u/2,D=u/2,E=t<0?v+i.NZ:v,k=t>0?D-i.NZ:D,L=i.d.map(at=>v+u*at),M=i.DH,C=(at,Nt=0)=>an(at*7+s*31,Nt+3),tt=V("#15181d"),J=V("#2c3037"),q=V("#5d646e"),z=V("#0d131a"),W=Fr-.06,_=m(i.me?.13:.19),I=at=>1-(at-p)/x,Y=(at,Nt)=>zt(at[0],at[2],(Nt-v)/u),R=(at,Nt)=>zt(at[1],at[3],(Nt-v)/u),O=(at,Nt,X,G,st)=>{for(let ct of i.st)Dn(at,Nt,X,[[G,m(R(ct,G))],[st,m(R(ct,st))],[st,m(Y(ct,st))],[G,m(Y(ct,G))]],V(ct[4]))},w=[.15,.3,.45,.6,.62,.8,1,...i.rows||[]].sort((at,Nt)=>at-Nt);{let at=[...w,I(W),I(_)].filter(X=>X>=.15).sort((X,G)=>X-G),Nt=[E,...L.flatMap(X=>[X-M,X+M]),k];for(let X of[1,-1]){for(let G=0;G<at.length-1;G++){let st=m(at[G+1]),ct=m(at[G]);if(!(ct-st<.004))for(let Rt=0;Rt<Nt.length-1;Rt++)Rt%2&&(st+ct)/2>W&&(st+ct)/2<_||Be(r,X,g,Nt[Rt],Nt[Rt+1],st,ct,i.base((at[G]+at[G+1])/2))}for(let G=0;G<Nt.length-1;G+=2)O(o,X,g+.004,Nt[G],Nt[G+1]);Be(o,X,g+.006,E,k,p,p+.07,J),o.box(ot,...X>0?[g-.02,g+.035]:[-g-.035,-g+.02],m(.15)-.025,m(.15)+.02,E,k,Dt(i.base(.1),.75))}ze(r,[[-g,p,v],[g,p,v],[g,p,D],[-g,p,D]],[0,-1,0],tt)}let P=e?9:5,B=[],lt=t>0?D:v,xt=[...new Set([...i.rows||[],1,.93,.86,.8,.72,.62,.56,.4,.28,.15,...i.st.flatMap(at=>[Y(at,lt),R(at,lt)])])].filter(at=>at>=.15).sort((at,Nt)=>Nt-at);for(let at of xt)B.push([g,m(at),1,0,at]);for(let at=1;at<P*2;at++){let Nt=at/(P*2)*Math.PI,X=Math.sin(Nt),G=Math.cos(Nt);B.push([Math.sign(G)*Math.pow(Math.abs(G),.72)*g,m(.15)+Math.pow(X,.86)*x*.15,G*.9,X+.12,.15-X*.15])}for(let at of[...xt].reverse())B.push([-g,m(at),-1,0,at]);for(let at=0;at<B.length-1;at++){let Nt=B[at],X=B[at+1],G=(Nt[4]+X[4])/2;G<.15&&ze(r,[[Nt[0],Nt[1],E],[Nt[0],Nt[1],k],[X[0],X[1],k],[X[0],X[1],E]],[Nt[2]+X[2],Nt[3]+X[3],0],i.base(G),[[Nt[2],Nt[3],0],[Nt[2],Nt[3],0],[X[2],X[3],0],[X[2],X[3],0]]);for(let[st,ct]of[[v,-1],[D,1]])ct!==t&&ze(r,[[Nt[0],Nt[1],st],[X[0],X[1],st],[X[0],p,st],[Nt[0],p,st]],[0,0,ct],Dt(i.base(.9),.8))}if(t){let at=t<0?E:k,Nt=t<0?v:D,X=wt=>(wt-p)/x,G=wt=>{for(let Lt of i.st)if(wt>=Y(Lt,Nt)&&wt<R(Lt,Nt))return V(Lt[4]);return i.base(wt)},st=e?8:4,ct=(wt,Lt)=>{let H=1-Math.cos(Lt*Math.PI/2),he=Math.sin(Lt*Math.PI/2);return[wt[0]*(1-i.tp*H),p+(wt[1]-p)*(1-.035*H*X(wt[1])),at+t*(i.NZ*he-i.lean*X(wt[1])*he*he)]},Rt=(wt,Lt)=>{let H=Math.sin(Lt*Math.PI/2);return[wt[2]*(1-H*.8),wt[3]*(1-H*.8)+H*.15,t*H]},St=V(i.face);for(let wt=0;wt<st;wt++)for(let Lt=0;Lt<B.length-1;Lt++){let H=B[Lt],he=B[Lt+1],Se=wt/st,ue=(wt+1)/st,ie=(H[4]+he[4])/2,Ge=i.me&&ie>.06&&ie<.56&&Se>=.24||i.cf&&ie>.13&&Se>=.24?St:G(ie);ze(r,[ct(H,Se),ct(H,ue),ct(he,ue),ct(he,Se)],[H[2]+he[2],H[3]+he[3],t*(Se+ue)*.6],Ge,[Rt(H,Se),Rt(H,ue),Rt(he,ue),Rt(he,Se)])}let _t=B.length-1,Et=[0,.12,t];for(let wt=0;wt<_t/2-.5;wt++){let Lt=B[wt],H=B[wt+1],he=B[_t-wt-1],Se=B[_t-wt],ue=(Lt[4]+H[4])/2;ze(r,[ct(Lt,1),ct(H,1),ct(he,1),ct(Se,1)],Et,i.me?ue<.56?St:G(ue):i.cf&&ue>.13?St:G(ue))}let ft=(wt,Lt,H=.012)=>{let he=ct([wt/(1-i.tp),m(Lt)],1);return[he[0],he[1],he[2]+t*H]},Ut=(wt,Lt,H,he,Se,ue,ie)=>{for(let Ge of Lt<0&&H>0?[0]:[1,-1]){let fe=Ge||1;ze(wt,[ft(fe*Lt,Se,ue),ft(fe*H,Se,ue),ft(fe*H,he,ue),ft(fe*Lt,he,ue)],Et,ie)}},ee=(wt,Lt,H,he,Se,ue)=>{for(let ie of[1,-1]){let Ge=[],fe=e?14:8;for(let Z=0;Z<fe;Z++){let S=Z/fe*6.2832;Ge.push(ft(ie*Lt+Math.cos(S)*he,H+Math.sin(S)*he/x,Se))}let Re=ft(ie*Lt,H,Se);for(let Z=0;Z<fe;Z++){let S=Ge[Z],pt=Ge[(Z+1)%fe];ze(wt,[Re,S,pt,pt],Et,ue)}}};if(i.me)Ut(a,-1.16,1.16,.2,.53,.014,z),Ut(o,-.012,.012,.2,.53,.02,q),Ut(o,-1.1,1.1,.905,.915,.012,q),Ut(a,.62,1.2,.6,.68,.014,z),Ut(d,.7,1.12,.615,.64,.03,[1,1,1]),Ut(f,.7,1.12,.652,.668,.03,[1,1,1]),o.box(ot,-.28,.28,.62,.98,...t<0?[v-.28,v+.4]:[D-.4,D+.28],J),Ut(o,.2,.215,.3,.52,.03,J);else{Ut(o,.04,1.34,.225,.545,.01,q),Ut(a,.08,1.3,.24,.53,.018,z),Ut(o,.5,.52,.36,.53,.03,J),Ut(o,-.02,.02,.2,.93,.014,Dt(i.base(.8),.6)),ee(o,1.02,.735,.2,.014,J),ee(d,1.02,.735,.15,.03,[1,1,1]),ee(f,1.02,.86,.085,.03,[1,1,1]),ee(o,.55,.8,.1,.02,V("#2a2d34")),Ut(o,.25,.42,.78,.83,.016,tt);let wt=t<0?v:D;na(o,wt,t,e,.7);for(let Lt of[1,-1])o.box(ot,Lt*1.1-.5,Lt*1.1+.5,.35,.95,...t<0?[wt-.02,wt+.1]:[wt-.1,wt+.02],J);for(let Lt of[1,-1]){let H=t<0?E+.12:k-1.3,he=H+1.18;Be(o,Lt,g+.006,H-.05,he+.05,m(.55),m(.215),q),Be(a,Lt,g+.012,H,he,m(.535),m(.23),z),Be(o,Lt,g+.02,H+.57,H+.62,m(.535),m(.23),q)}}i.led={e:t,P:[ft(-t*.74,.205,.03),ft(t*.74,.205,.03),ft(t*.74,.145,.03),ft(-t*.74,.145,.03)]},i.me&&(i.led.P=[ft(-t*.7,.185,.03),ft(t*.7,.185,.03),ft(t*.7,.12,.03),ft(-t*.7,.12,.03)]),Ut(o,-.8,.8,i.me?.112:.137,i.me?.192:.213,.016,tt)}let it=t?i.led.P:null,Pt=0,At=(at,Nt,X,G,st)=>{let ct=Pt++,Rt=m(G),St=m(X);for(let _t of[1,-1]){let Et=ct*2+(_t>0?1:0);if(Dn(o,_t,g+.008,ui(at-.06,Nt+.06,Rt-.06,St+.06,st===2?.03:.13),q),Dn(a,_t,g+.014,ui(at,Nt,Rt,St,st===2?.02:.1),z),C(Et,5)<.94&&Dn(l,_t,g+.018,ui(at+.03,Nt-.03,Rt+.03,St-.03,.05),Dt(i.ac?[.95,.95,.86]:[1,.86,.58],.8)),e){let Ut=Math.max(1,Math.round((Nt-at)/.62));for(let ee=0;ee<Ut;ee++)if(C(Et,ee)<.8){let wt=zt(at,Nt,(ee+.5)/Ut)+(C(Et,ee+20)-.5)*.16,Lt=C(Et,ee+30)<(i.me?.55:.35)?.2:0,H=Rt+.02;Dn(o,_t,g+.021,ui(wt-.17,wt+.17,H,H+.24+Lt,.07),Dt(V(mi[C(Et,ee+40)*mi.length|0]),.55)),Dn(o,_t,g+.021,ui(wt-.09,wt+.09,H+.23+Lt,H+.44+Lt,.085,3),Dt(V(ki[C(Et,ee+60)*ki.length|0]),.65))}}let ft=V("#cfd5db");if(st===2)for(let Ut of[.34,.67])Be(o,_t,g+.028,at,Nt,zt(Rt,St,Ut)-.018,zt(Rt,St,Ut)+.018,ft);if(st){let Ut=(at+Nt)/2;Be(o,_t,g+.028,Ut-.02,Ut+.02,Rt,St,ft)}}};{let at=[v+(t<0?i.me?3:99:.12),...L.flatMap(Nt=>[Nt-M-.12,Nt+M+.12]),D-(t>0?i.me?3:99:.12)];for(let Nt=0;Nt<at.length;Nt+=2){let X=at[Nt],G=at[Nt+1];if(i.me)G-X>.9&&At(X+.2,G-.2,.18,.56,0);else if(G>X){let st=Nt===0||Nt===at.length-2?2:3,ct=1.6;for(let Rt of Hp(X,G,st,ct))At(Rt,Rt+ct,.245,.525,i.ac?1:2)}}}let Ft=V(i.me?"#d8dbde":"#c9c4b4"),Gt=(at,Nt,X,G)=>{let st=Fr;o.box(ot,at-.11,at+.11,st,st+.8,Nt-.15,Nt+.15,V("#2b3240")),o.box(ot,at-.13,at+.13,st+.78,st+1.38,Nt-.2,Nt+.2,V(mi[C(X,71)*mi.length|0])),o.box(ot,at-.1,at+.1,st+1.42,st+1.66,Nt-.095,Nt+.095,V(ki[C(X,72)*ki.length|0])),o.box(ot,at-.11,at+.11,st+1.6,st+1.72,Nt-.105,Nt+.105,tt)};if(L.forEach((at,Nt)=>{for(let X of[1,-1]){let G=at-M,st=at+M,ct=X*.5,Rt=X*g,St=[X,0,0];if(ze(o,[[ct,W,G],[ct,W,st],[ct,_,st],[ct,_,G]],St,Ft),ze(l,[[ct+X*.02,W,G],[ct+X*.02,W,st],[ct+X*.02,_,st],[ct+X*.02,_,G]],St,i.ac?[.72,.7,.62]:[.62,.52,.34]),ze(o,[[ct,W,G],[Rt,W,G],[Rt,_,G],[ct,_,G]],[0,0,1],Dt(Ft,.8)),ze(o,[[ct,W,st],[Rt,W,st],[Rt,_,st],[ct,_,st]],[0,0,-1],Dt(Ft,.8)),ze(o,[[ct,W,G],[Rt,W,G],[Rt,W,st],[ct,W,st]],[0,1,0],V("#6b655b")),ze(o,[[ct,_,G],[Rt,_,G],[Rt,_,st],[ct,_,st]],[0,-1,0],Dt(Ft,.6)),Fn(o,X*1.05,at,Fr,_,.022,5,V("#e3b93a")),i.ac)for(let _t of[-1,1]){let Et=X>0?o:_t<0?c:h,ft=Math.min(at,at+_t*M),Ut=Math.max(at,at+_t*M),ee=g+.03;if(i.me)for(let wt=0;wt<w.length-1;wt++){let Lt=Math.max(m(w[wt+1]),W-.03),H=Math.min(m(w[wt]),_+.03);H>Lt&&Be(Et,X,ee,ft,Ut,Lt,H,i.base((w[wt]+w[wt+1])/2))}else Be(Et,X,ee,ft,Ut,W-.03,_+.03,V(i.door));i.me&&Be(Et,X,ee,ft,Ut,_-.05,_+.03,i.base(.2)),O(Et,X,ee+.004,ft,Ut),Be(Et,X,ee+.008,_t<0?Ut-.025:ft,_t<0?Ut:ft+.025,W,_,tt);for(let wt of[ft,Ut])Be(Et,X,ee+.006,wt-.012,wt+.012,W-.03,_+.03,q);Dn(Et,X,ee+.008,ui(ft+.13,Ut-.13,m(.55),m(.2),.1),q),Dn(Et,X,ee+.012,ui(ft+.17,Ut-.17,m(.54),m(.212),.08),z)}else{for(let _t of[G,st])Be(o,X,g+.01,_t-.07,_t+.07,W-.05,_+.07,V(i.door));Be(o,X,g+.01,G,st,_,_+.07,V(i.door)),Be(o,X,g+.012,G,st,W-.06,W,V("#aeb4bb"));for(let[_t,Et]of[[-.5,.8],[.5,.8],[0,.45]])C(Nt*9+_t*4,X+5)<Et&&Gt(X*(g-.3+(_t?0:-.4)),at+_t,Nt*9+_t*4+X,X)}}}),i.ac)for(let at of L)for(let Nt of[1,-1])o.box(ot,...Nt>0?[g,g+.06]:[-g-.06,-g],_+.04,_+.1,at-M*2,at+M*2,q);{let at=m(0),Nt=V("#a5aab1");if(i.ac){for(let G of[-u*.28,u*.28])if(o.box(ot,-1,1,at-.12,at+.2,G-1.6,G+1.6,Nt),o.box(ot,-.8,.8,at+.2,at+.25,G-1.4,G+1.4,V("#8b9098")),e)for(let st of[-.75,.75])Fn(o,0,G+st,at+.25,at+.28,.46,14,J)}else for(let G=0;G<7;G++)if(!(n&&Math.abs(G-3)<2))for(let st of[-.6,.6])o.box(ot,st-.16,st+.16,at-.14,at+.07,zt(v+2.2,D-2.2,G/6)-.2,zt(v+2.2,D-2.2,G/6)+.2,Nt);for(let G of[-1.05,1.05])o.box(ot,G-.04,G+.04,at-.17,at-.05,E+.4,k-.4,Dt(Nt,.8));if(i.dz&&t){o.box(ot,-.7,.7,at-.1,at+.22,-1.6,1.6,V("#5b6068"));for(let G of[-.8,.8])Fn(o,0,G,at+.2,at+.42,.2,e?12:7,V("#3a3d43"),tt)}let X=i.me?[v+3.9,D-3.9]:[v+3.3,D-3.3];for(let[G,st,ct,Rt,St]of[[X[0]+2.3,-2.3,1.2,.42,"#4B5058"],[-1.9,1.1,1.25,.36,"#646A73"],[1.5,X[1]-2.3,1.2,.45,"#4B5058"]])if(o.box(ot,-ct,ct,Rt,p,G,st,V(St)),e)for(let _t of[1,-1])for(let Et=G+.25;Et<st-.4;Et+=.5)Be(o,_t,ct+.005,Et,Et+.3,Rt+.12,.94,Dt(V(St),.72));for(let G of[-.95,.95])o.box(ot,G-.06,G+.06,.9,p,E+.1,k-.1,J);for(let G of[-1,1])G!==t&&o.box(ot,-.2,.2,.6,.92,...G<0?[v-.34,v+.6]:[D-.6,D+.34],J);return{body:r,det:o,gls:a,glow:l,lA:c,lB:h,lamp:d,tail:f,bg:X,DC:L,ledP:it}}}function Fp(i){let t=new Ie,e=V("#2B2D33"),n=V("#43464e"),s=i?8:4;for(let r=0;r<s;r++){let o=zt(-rs/2,rs/2,r/s),a=zt(-rs/2,rs/2,(r+1)/s),l=r%2?1.46:1.37;t.box(ot,-l,l,r%2?1.32:1.38,r%2?3.74:3.66,o,a,r%2?e:n)}return t}function Op(i,t,e,n,s,r){let o=c=>t*(c<.1?.74+.26*Math.sqrt(Math.max(0,1-Math.pow((.1-c)/.1,2))):1),a=(c,h)=>[c*o(h),e(h),-(i-n(h)-s*(1-Math.pow(Math.max(0,1-Math.pow(Math.abs(c),r)),1/r)))],l=(c,h)=>{let d=a(qe(c-.01,-1,1),h),f=a(qe(c+.01,-1,1),h),u=a(c,Math.max(0,h-.01)),g=a(c,Math.min(1,h+.01)),x=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],p=[u[0]-g[0],u[1]-g[1],u[2]-g[2]],m=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],v=Math.hypot(...m)||1;return m=m.map(D=>D/v),m[2]>0?m.map(D=>-D):m};return{at:a,N:l,wf:o,shell(c,h,d,f,u){let g=[];for(let x=0;x<=d;x++)g.push(Math.sin((x/d-.5)*Math.PI));for(let x=0;x<h.length-1;x++){let p=h[x],m=h[x+1],v=f((p+m)/2);for(let D=0;D<d;D++)ze(c,[a(g[D],p),a(g[D+1],p),a(g[D+1],m),a(g[D],m)],[0,.05,-1],v,[l(g[D],p),l(g[D+1],p),l(g[D+1],m),l(g[D],m)]);for(let D of[1,-1]){let E=a(D,p),k=a(D,m),L=p<.1?.6:0;ze(c,[E,k,[k[0],k[1],u],[E[0],E[1],u]],[D,L,0],v)}}for(let x=0;x<d;x++){let p=a(g[x],0),m=a(g[x+1],0);c.up(p,m,[m[0],m[1],u],[p[0],p[1],u],f(0))}},sheet(c,h,d,f,u=5,g=3){let x=(p,m)=>{let v=zt(zt(h[0][0],h[1][0],p),zt(h[3][0],h[2][0],p),m),D=zt(zt(h[0][1],h[1][1],p),zt(h[3][1],h[2][1],p),m),E=a(v,D),k=l(v,D);return[[E[0]+k[0]*d,E[1]+k[1]*d,E[2]+k[2]*d],k]};for(let p=0;p<u;p++)for(let m=0;m<g;m++){let v=x(p/u,m/g),D=x((p+1)/u,m/g),E=x((p+1)/u,(m+1)/g),k=x(p/u,(m+1)/g);ze(c,[v[0],D[0],E[0],k[0]],v[1],f,[v[1],D[1],E[1],k[1]])}}}}var Bp=i=>t=>{for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0])return zt(i[e][1],i[e+1][1],qe((t-i[e][0])/(i[e+1][0]-i[e][0])));return i[i.length-1][1]};function $2(i,t){let e=new Ie,n=new Ie,s=new Ie,r=new Ie,o=new Ie,a=new Ie,l=new Ie,c=Bs/2-.55,h=1.55,d=C=>Oi+(1-C)*Ur,f=C=>V(C),u=f("#15181d"),g=f("#33353b"),x=f("#0d141c"),p=f(i.rail),m=f("#50565f"),v=f("#9aa0a8"),D=i.k==="hood",E=i.k==="dual",k=[1,1,1],L=(C,tt=-1)=>{let J=-c,q=f("#2b2e34");for(let[z,W]of[[-1.4,0],[0,1.4]]){let _=z<0?[z,W]:[z,W];ze(C,[[_[0],.95,J+(z<0?.1:-.12)],[_[1],.95,J+(z<0?-.12:.1)],[_[1],.28,J+(z<0?-.3:.02)],[_[0],.28,J+(z<0?.02:-.3)]],[0,0,-1],q);for(let I=0;I<4;I++){let Y=(I+.5)/4,R=zt(_[0],_[1],Y),O=J+(z<0?zt(.08,-.16,Y):zt(-.16,.08,Y))-.06;C.box(ot,R-.05,R+.05,.34,.9,O-.03,O,p)}}C.box(ot,-1.45,1.45,.94,1.06,J-.02,J+.4,g),na(C,J,-1,t)},M=(C,tt,J,q,z,W,_,I,Y)=>{let R=d(_),O=d(W);Be(C,tt,J+.004,q-.05,z+.05,R-.05,O+.05,Dt(m,.8)),Be(C,tt,J+.009,q,z,R,O,Y?f("#33363B"):u);for(let w=0;w<I;w++)if(Y){let P=zt(q,z,(w+.5)/I),B=(z-q)/I*.28;Be(C,tt,J+.02,P-B,P+B,R,O,f("#85888C"))}else{let P=zt(R,O,(w+.5)/I),B=(O-R)/I*.28;Be(C,tt,J+.02,q,z,P-B,P+B,f("#6d7279"))}};if(!D&&!E){let C=i.k==="aero",tt=C?_=>1.77*Math.pow(qe((.7-_)/.7),1.9):Bp([[0,1.06],[.07,.71],[.62,.12],[1,.05]]),J=Op(c,h,d,tt,C?1.15:.42,C?2.5:4.5),q=i.lou,z=_=>_<.035?f("#A9ADB3"):f(q?_<.6?i.body:_<.69?i.s1:_<.74?i.body:i.low:_<.58?i.body:_<.66?i.s1:_<.72?i.s2:i.low),W=[0,.008,.02,.035,.055,.1,.2,.3,.42,.5,.58,.6,.62,.66,.69,.72,.74,.86,1];J.shell(e,W,t?22:12,z,0);for(let _ of[1,-1]){let I=(Y,R)=>[_*Y,R];J.sheet(n,[I(.05,.1),I(C?.74:.86,.1),I(C?.8:.9,.41),I(.05,.41)],.012,u),J.sheet(s,[I(.075,.12),I(C?.71:.83,.12),I(C?.77:.87,.39),I(.075,.39)],.022,x),J.sheet(n,[I(.3,.4),I(.33,.4),I(.5,.17),I(.48,.17)],.05,f("#20242b"),1,3),J.sheet(n,[I(.52,.6),I(.82,.6),I(.82,.7),I(.52,.7)],.015,u,3,2),J.sheet(r,[I(.69,.615),I(.79,.615),I(.79,.685),I(.69,.685)],.03,k,2,2),J.sheet(o,[I(.55,.615),I(.65,.615),I(.65,.685),I(.55,.685)],.03,k,2,2),J.sheet(n,[I(.3,.8),I(.9,.8),I(.9,.82),I(.3,.82)],.04,p,4,1)}J.sheet(n,[[-.24,.47],[.24,.47],[.24,.57],[-.24,.57]],.015,u,4,2);for(let _ of[-.2,.03])J.sheet(r,[[_,.48],[_+.17,.48],[_+.17,.56],[_,.56]],.03,k,2,2);for(let _ of[1,-1]){let I=w=>-(c-w*Ur),Y=h;Dn(n,_,Y+.004,(C?[[.62,.1],[.46,.1],[.32,.37],[.62,.37]]:[[.56,.1],[.38,.1],[.28,.39],[.56,.39]]).map(([w,P])=>[I(w),d(P)]),m),Dn(s,_,Y+.01,(C?[[.6,.12],[.475,.12],[.35,.355],[.6,.355]]:[[.54,.12],[.395,.12],[.305,.375],[.54,.375]]).map(([w,P])=>[I(w),d(P)]),x);let R=I(.92),O=I(.68);for(let w of[[R-.02,R],[O,O+.02]])Be(n,_,Y+.005,w[0]+.02-.02,w[1]+.01,d(.95),d(.09),m);Be(n,_,Y+.005,O,R,d(.095),d(.085),m),Be(s,_,Y+.01,O-.12-.46+0,O-.12,d(.36),d(.14),x);for(let w of[O+.09,R-.09-0])Fn(n,_*(Y+.06),w+(w===O+.09,0),1.15,2.85,.02,5,p);for(let w of[.5,.78])n.box(ot,..._>0?[1.2,1.6]:[-1.6,-1.2],w-.03,w,R,O,f("#7C7F85"));if(q)for(let w of[1.6,2.05,2.5])M(n,_,Y,I(w)+0,I(w)+1.05,.2,.51,t?7:4,0);else M(n,_,Y,-5.4,-2.1,.17,.48,t?16:8,1),C||M(n,_,Y,-1.55,-.75,.27,.39,4,0);Be(n,_,Y+.003,-c+3.2,0,d(.972),d(.96),m)}{let _=d(0);n.box(ot,-.95,.95,_-.02,_+.1,-6.6,-3.6,f("#8D9197")),n.box(ot,-.9,.9,_-.02,_+.22,-1.9,0,f("#7f848b")),n.box(ot,-.03,.03,_+.42,_+.47,-5.2,0,f("#4C4F55"));for(let I of[-5,-3.2,-1.4])Fn(n,0,I,_+.08,_+.43,.07,7,f("#7A3A2C"));In(n,.35,.4,_+.1,-6.9,.07,6,v);for(let I of[-.45,-.2])n.box(ot,I-.05,I+.05,_,_+.12,-8.2,-7.7,f("#c7ccd2"))}n.box(ot,-1.3,1.3,.42,Oi,-2.9,-1.7,f("#57534F")),n.box(ot,-1.35,1.35,.36,Oi,-1.4,0,f("#6A6561")),L(n),ze(e,[[-h,Oi,-c+.3],[h,Oi,-c+.3],[h,Oi,0],[-h,Oi,0]],[0,-1,0],u);for(let _ of[e,n,s])cf(_)}else{let C=f(i.body),tt=f(i.deck),J=d(.86),q=(W,_,I,Y,R=.95)=>{n.box(ot,W-.02,W+.02,J+R-.04,J+R,_,I,p),n.box(ot,W-.015,W+.015,J+R*.5,J+R*.5+.03,_,I,p);for(let O=0;O<=Y;O++){let w=zt(_,I,O/Y);n.box(ot,W-.02,W+.02,J,J+R,w-.02,w+.02,p)}},z=(W,_,I,Y,R,O=1)=>{let P=[[W,J],[W,zt(J,_,.22)],[W,d(.6)],[W,d(.51)],[W,d(.36)],[W,d(.34)],[W,_-.28],[W-.084,_-.084],[W-.28,_],[0,_]].filter((B,lt,xt)=>!lt||B[1]>=xt[lt-1][1]);for(let B of[1,-1])for(let lt=0;lt<P.length-1;lt++){let xt=P[lt],it=P[lt+1],Pt=[(it[1]-xt[1])*B,xt[0]-it[0],0],At=Math.hypot(Pt[0],Pt[1])||1;if(!(At<.001)&&(ze(e,[[B*xt[0],xt[1],I],[B*it[0],it[1],I],[B*it[0],it[1],Y],[B*xt[0],xt[1],Y]],Pt.map(Ft=>Ft/At),R(1-((xt[1]+it[1])/2-Oi)/Ur)),O))for(let[Ft,Gt]of[[I,-1],[Y,1]])ze(e,[[B*xt[0],xt[1],Ft],[B*it[0],it[1],Ft],[0,it[1],Ft],[0,xt[1],Ft]],[0,0,Gt],R(1-((xt[1]+it[1])/2-Oi)/Ur))}};e.box(ot,-1.52,1.52,Oi-.08,J,-c,c,tt);for(let W of[1,-1])Be(n,W,1.525,-c,c,J-.05,J-.02,f("#d9dce0"));In(n,-1.2,1.2,.62,-1.1,.36,t?14:8,f("#4E4A48")),n.box(ot,-1.2,1.2,.28,Oi-.1,-1.1,1.1,f("#4E4A48")),In(n,-1.2,1.2,.62,1.1,.36,t?14:8,f("#4E4A48"));for(let W of[1,-1])for(let _ of[1,-1])for(let I=0;I<3;I++)n.box(ot,...W>0?[1.25,1.56]:[-1.56,-1.25],.42+I*.24,.45+I*.24,_*(c-.45)-.28,_*(c-.45)+.28,p);{let W=new Ie;L(W),cf(W);for(let _ of["p","n","c"])for(let I of W[_])n[_].push(I)}if(E){let W=B=>f(B<.34?i.body:B<.51?i.w:B<.64?i.ye:i.body),_=B=>f(B<.54?i.cab:B<.67?i.ye:i.body),I=-c+3.35,Y=new Ie,R=new Ie,O=new Ie,w=Op(c-.12,1.5,d,Bp([[0,1.2],[.05,1.02],[.2,.55],[.56,.1],[.86,.02]]),.5,3.5);z(1.18,d(.05),I,-I,W,0),w.shell(Y,[0,.02,.05,.1,.2,.3,.42,.54,.67,.76,.86],t?18:10,_,I),ze(Y,[[-1.5,J,I],[1.5,J,I],[1.5,d(.03),I],[-1.5,d(.03),I]],[0,0,1],f(i.cab));for(let B of[1,-1]){let lt=(it,Pt)=>[B*it,Pt],xt=it=>-(c-it*Ur);w.sheet(R,[lt(.05,.13),lt(.82,.13),lt(.86,.43),lt(.05,.43)],.012,u),w.sheet(O,[lt(.08,.15),lt(.79,.15),lt(.83,.41),lt(.08,.41)],.022,x),w.sheet(R,[lt(.3,.42),lt(.33,.42),lt(.5,.2),lt(.48,.2)],.05,u,1,3),w.sheet(R,[lt(.5,.69),lt(.82,.69),lt(.82,.78),lt(.5,.78)],.015,u,3,2),w.sheet(r,[lt(.68,.7),lt(.8,.7),lt(.8,.77),lt(.68,.77)],.03,k,2,2),w.sheet(o,[lt(.53,.7),lt(.64,.7),lt(.64,.77),lt(.53,.77)],.03,k,2,2);for(let[it,Pt]of[[.4,.6],[.68,.92]])Be(R,B,1.505,xt(Pt)-.04-0,xt(it)+.04-0,d(.44),d(.14),m),Be(O,B,1.512,xt(Pt),xt(it),d(.42),d(.16),x)}w.sheet(R,[[-.22,.56],[.22,.56],[.22,.66],[-.22,.66]],.015,u,4,2);for(let B of[-.19,.03])w.sheet(r,[[B,.57],[B+.16,.57],[B+.16,.65],[B,.65]],.03,k,2,2);for(let[B,lt]of[[Y,e],[R,n],[O,s]]){cf(B);for(let xt of["p","n","c"])for(let it of B[xt])lt[xt].push(it)}for(let B of[-1.46,1.46])q(B,I+.1,-I-.1,t?11:7);for(let B of[1,-1]){M(n,B,1.18,-I-3.6,-I-.4,.18,.72,t?16:8,1);for(let lt=0;lt<=6;lt++){let xt=zt(I+.4,-I-4.1,lt/6);if(Be(n,B,1.186,xt-.012,xt+.012,J,d(.14),m),lt<6&&t)for(let it=0;it<5;it++)Be(n,B,1.187,xt+.25,xt+.95,d(.3+it*.04),d(.315+it*.04),Dt(C,.55))}}let P=d(.05);for(let B of[-3.4,-1.9,3.6])Fn(n,0,B,P-.02,P+.12,.55,t?14:8,Dt(C,.75),u);n.box(ot,-.25,.25,P,P+.34,.3,1.2,f("#3E4046"))}else{let W=w=>f(w>=.36&&w<.6?i.band:i.body),_=-c+1.35,I=_+1.35,Y=I+2.1,R=c-1.35;z(1.05,d(.1),_,I+.1,W),z(1.15,d(.07),Y-.1,R,W);{let P=d(-.03),B=d(.12);for(let lt of[1,-1]){for(let[xt,it]of[[.12,.36],[.36,.6],[.6,.86]])Be(e,lt,1.5,I,Y,d(it),d(xt),W((xt+it)/2));ze(e,[[lt*1.5,B,I],[lt*1.5,B,Y],[lt*.9,P,Y],[lt*.9,P,I]],[lt*.6,.8,0],Dt(C,.75));for(let[xt,it]of[[I+.18,I+.95],[I+1.12,I+1.9]])Dn(n,lt,1.5+.006,ui(xt-.06,it+.06,2.6,3.45,.08),f("#E8E4D8")),Dn(s,lt,1.5+.014,ui(xt,it,2.66,3.39,.06),x)}e.up([-.9,P,I],[.9,P,I],[.9,P,Y],[-.9,P,Y],Dt(C,.75));for(let[lt,xt]of[[I,-1],[Y,1]]){for(let[it,Pt]of[[.12,.36],[.36,.6],[.6,.86]])ze(e,[[-1.5,d(Pt),lt],[1.5,d(Pt),lt],[1.5,d(it),lt],[-1.5,d(it),lt]],[0,0,xt],W((it+Pt)/2));ze(e,[[-1.5,B,lt],[1.5,B,lt],[.9,P,lt],[-.9,P,lt]],[0,0,xt],C);for(let it of[1,-1]){let Pt=(Ft,Gt)=>it>0?[Ft,Gt]:[-Gt,-Ft],At=xt*.012;for(let[Ft,Gt,at,Nt]of[[.03,f("#E8E4D8"),n,0],[0,x,s,xt*.008]]){let[X,G]=Pt(1.1-Ft,1.42+Ft);ze(at,[[X,2.66-Ft,lt+At+Nt],[G,2.66-Ft,lt+At+Nt],[G,3.38+Ft,lt+At+Nt],[X,3.38+Ft,lt+At+Nt]],[0,0,xt],Gt)}}}}for(let[w,P,B]of[[r,_,-1],[a,R,1]]){let lt=d(.16);n.box(ot,-.34,.34,lt-.16,lt+.16,...B<0?[P-.08,P]:[P,P+.08],u);for(let xt of[-.16,.16])w.box(ot,xt-.11,xt+.11,lt-.11,lt+.11,...B<0?[P-.1,P-.08]:[P+.08,P+.1],k)}for(let w of[-.75,.75])o.box(ot,w-.08,w+.08,2,2.16,_-.04,_-.01,k);for(let w of[-1.46,1.46])q(w,Y+.1,c-.1,t?9:6),q(w,-c+.1,I-.1,2);for(let w of[-c+.08,c-.08])for(let P of[[-1.46,-.45],[.45,1.46]]){n.box(ot,P[0],P[1],J+.91,J+.95,w-.02,w+.02,p);for(let B of P)n.box(ot,B-.02,B+.02,J,J+.95,w-.02,w+.02,p)}for(let w of[1,-1]){M(n,w,1.15,R-3,R-.4,.2,.7,t?13:7,1);for(let P=0;P<=7;P++){let B=zt(Y+.3,R-3.4,P/7);if(Be(n,w,1.156,B-.012,B+.012,J,d(.18),m),P<7&&t&&P%2===0)for(let lt=0;lt<6;lt++)Be(n,w,1.157,B+.2,B+.85,d(.26+lt*.045),d(.28+lt*.045),Dt(C,.5))}}let O=d(.07);for(let w of[R-1,R-2.5])Fn(n,0,w,O-.02,O+.1,.6,t?14:8,Dt(C,.75),u);n.box(ot,-.2,.2,O,O+.32,.6,1.4,f("#3E4046")),n.box(ot,-.5,.5,O-.02,O+.12,-1.6,-.4,Dt(C,.7))}}return{body:e,det:n,gls:s,lamp:r,tail:o,lampB:a,bg:[-c+3.75,c-3.75],elec:!D&&!E}}var ea=1.75,ff=.54;function K2(i){let t=new Ie,e=V("#4A4644"),n=V("#8a847e"),s=V("#1d1b1a"),r=i?12:6;for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];Vs(t,...a(1.04,1.2),[[-2.6,.72],[2.6,.72],[2.45,1.02],[-2.45,1.02]],e),Vs(t,...a(1.04,1.17),[[-2.6,.5],[-2.3,.5],[-2.3,.75],[-2.6,.75]],e),Vs(t,...a(1.04,1.17),[[2.3,.5],[2.6,.5],[2.6,.75],[2.3,.75]],e);for(let l of[-ea,0,ea])t.box(ot,...a(1.02,1.22),ff-.18,.78,l-.24,l+.24,V("#5d5854")),In(t,...a(1.22,1.27),ff,l,.13,r,n,s);for(let l of[-ea/2,ea/2])for(let c=0;c<(i?4:2);c++)Fn(t,o*1.14,l,.36+c*.09,.41+c*.09,.13,r,c%2?n:s);In(t,...a(1.16,1.3),.86,-2.15,.12,r,V("#33302E")),In(t,...a(1.16,1.3),.86,2.15,.12,r,V("#33302E"))}return t.box(ot,-1.04,1.04,.5,.95,-2.3,2.3,s),t}function j2(i){let t=document.createElement("canvas");t.width=1024,t.height=96;let e=t.getContext("2d");e.fillStyle="#F4F1E4",e.fillRect(0,0,1024,96),e.strokeStyle="#B4272D",e.lineWidth=8,e.strokeRect(4,4,1016,88),e.fillStyle="#1B2A52",e.font="700 56px 'IBM Plex Sans',sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i.toUpperCase(),512,51,960);let n=new ko(t);return n.colorSpace=Mi,n.anisotropy=8,n}var ac=(()=>{let i=(1+Math.sqrt(5))/2;return{v:[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(e=>{let n=Math.hypot(...e);return e.map(s=>s/n)}),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})();function Gs(i,t,e,n,s,r,o,a){let l=ac.v.map(c=>{let h=.82+a()*.34;return[t+c[0]*s*h,e+c[1]*r*h,n+c[2]*s*h]});for(let[c,h,d]of ac.f)i.tri(l[c],l[h],l[d],Dt(o,.82+(ac.v[c][1]+ac.v[h][1]+ac.v[d][1])/3*.26))}function xh(i,t,e,n,s,r,o,a,l=0,c=0){for(let d=0;d<5;d++){let f=d/5*6.2832,u=(d+1)/5*6.2832;i.quad([t+Math.cos(u)*r,e,n+Math.sin(u)*r],[t+Math.cos(f)*r,e,n+Math.sin(f)*r],[t+l+Math.cos(f)*o,e+s,n+c+Math.sin(f)*o],[t+l+Math.cos(u)*o,e+s,n+c+Math.sin(u)*o],a)}}var Mn=(i,t)=>i[t()*i.length|0];function kp(i,t,e,n,s,r,o,a){let l=Dt(V(Mn(s.lf,o)),.85+o()*.35);if(r){let d=6.5+o()*5,f=(o()-.5)*2.6,u=(o()-.5)*2.6,g=a?6:8,x=o()*6,p=[t+f,e+d,n+u];xh(i,t,e,n,d,.2,.13,V("#8a7355"),f,u);for(let m=0;m<g;m++){let v=x+m/g*6.2832,D=Math.cos(v),E=Math.sin(v),k=2.6+o()*.9,L=[p[0]+D*k*.55,p[1]+.55,p[2]+E*k*.55],M=[p[0]+D*k,p[1]-.9-o()*.6,p[2]+E*k],C=.42,tt=[L[0]-E*C,L[1]-.16,L[2]+D*C],J=[L[0]+E*C,L[1]-.16,L[2]-D*C],q=Dt(l,.6);i.tri(p,tt,L,l),i.tri(p,L,J,l),i.tri(tt,M,L,l),i.tri(L,M,J,l),i.tri(p,L,tt,q),i.tri(p,J,L,q),i.tri(tt,L,M,q),i.tri(L,J,M,q)}return}if(s.pine||s.pop){let d=o();if(d<s.pine){let f=8+o()*9,u=f*.2,g=Dt(V(s.lf[o()<.5?0:1]),.8+o()*.35),x=a?5:7;xh(i,t,e,n,f*.25,.25,.2,V("#5a4433"));for(let p=0;p<3;p++){let m=e+f*(.16+p*.25),v=m+f*.36,D=u*(1-p*.26);for(let E=0;E<x;E++){let k=E/x*6.2832,L=(E+1)/x*6.2832;i.tri([t+Math.cos(L)*D,m,n+Math.sin(L)*D],[t+Math.cos(k)*D,m,n+Math.sin(k)*D],[t,v,n],Dt(g,1+p*.1))}}return}if(d<s.pine+s.pop){let f=10+o()*7;xh(i,t,e,n,f*.4,.2,.14,V("#8d8573")),Gs(i,t,e+f*.55,n,f*.1,f*.46,Dt(V(s.lf[s.lf.length-1]),.9+o()*.25),o);return}}let c=.75+o()*.75,h=2.2*c;xh(i,t,e,n,h+.6,.22*c,.15*c,V("#6b5138")),Gs(i,t,e+h+1.5*c,n,2.3*c,1.9*c,l,o),a||Gs(i,t+(o()-.5)*2.2*c,e+h+2.5*c,n+(o()-.5)*2.2*c,1.5*c,1.3*c,Dt(l,1.12),o)}var Q2=(i,t,e,n,s,r)=>Gs(i,t,e+.35,n,.9+r()*.8,.7+r()*.4,Dt(V(Mn(s.lf,r)),.9),r),Xp=["#efe6d2","#e8d3b4","#d9e2e0","#e9c9b4","#f2efe6","#cfd9c4","#e6dcc0"],t_=["#a6492f","#8f3f2c","#b55a38","#7d7468","#9a4a35"],e_=["#d8d2c6","#c9cfd6","#e2d5c0","#b9c2cc","#dcc9b6","#cfc7bd","#a9b4c0"];function zs(i,t,e,n,s,r,o,a,l){let c=[l,.8*l,.5*l],h=(d,f)=>Rn(t,e,d,f);n>0?i.quad(h(s,a),h(s,o),h(r,o),h(r,a),c):i.quad(h(s,o),h(s,a),h(r,a),h(r,o),c)}function n_(i,t,e,n){let s=5+n()*3.5,r=6+n()*4,o=3+n()*.8,a=n()<.3,l=a?o*1.9:o,c=V(Mn(Xp,n));i.box(e,-s/2,s/2,-1.5,l,-r/2,r/2,c),n()<.7?i.gable(e,-s/2-.5,s/2+.5,l,1.5+n()*.9,-r/2-.5,r/2+.5,V(Mn(t_,n)),c):(i.box(e,-s/2-.2,s/2+.2,l,l+.35,-r/2-.2,r/2+.2,Dt(c,.86)),i.box(e,-s/2+.4,-s/2+1.7,l+.35,l+1.5,-.7,.7,V("#23272d")));for(let h=0;h<(a?2:1);h++)for(let d of[1,-1])for(let f of[-r*.27,r*.2])n()<.72&&zs(t,e,d*(s/2+.03),d,h*o*.95+1,h*o*.95+2.1,f,f+1.1,1)}function i_(i,t,e,n){let s=11+n()*9,r=13+n()*13,o=3+(n()*n()*18|0),a=o*3.1,l=V(Mn(e_,n));i.box(e,-s/2,s/2,-2,a,-r/2,r/2,l,Dt(l,.8)),i.box(e,-s/2-.25,s/2+.25,a,a+.7,-r/2-.25,r/2+.25,Dt(l,.88)),i.box(e,-1.8,1.8,a+.7,a+3,-2,2,Dt(l,.92)),n()<.4&&i.box(e,-s/2-.4,s/2+.4,0,3,-r/2-.4,r/2+.4,V(Mn(["#b5553a","#2f6f8f","#8a6a2f","#5d7a45"],n)));let c=Math.max(3,r/3.4|0),h=Math.max(2,s/3.6|0),d=()=>n()<.62?1:.22;for(let f=0;f<o;f++){let u=f*3.1+1;for(let g of[1,-1])for(let x=0;x<c;x++)if(n()<.78){let p=-r/2+(x+.22)*r/c;zs(t,e,g*(s/2+.04),g,u,u+1.35,p,p+r/c*.56,d())}for(let g=0;g<h;g++)if(n()<.75){let x=-s/2+(g+.22)*s/h,p=x+s/h*.56,m=d(),v=[m,.8*m,.5*m],D=r/2+.04;t.quad(Rn(e,x,u,D),Rn(e,p,u,D),Rn(e,p,u+1.35,D),Rn(e,x,u+1.35,D),v),t.quad(Rn(e,p,u,-D),Rn(e,x,u,-D),Rn(e,x,u+1.35,-D),Rn(e,p,u+1.35,-D),v)}}}var _h=(i,t,e,n,s,r,o,a,l)=>{for(let c=0;c<a;c++){let h=c/a*6.2832,d=(c+1)/a*6.2832;i.tri(Rn(t,e+Math.cos(d)*s,r,n+Math.sin(d)*s),Rn(t,e+Math.cos(h)*s,r,n+Math.sin(h)*s),Rn(t,e,o,n),l)}},hf={cow(i,t,e,n){n=V(n||Mn(["#efe9dc","#c9a27a","#6a4a34","#e6dccb"],e));let s=Dt(n,.8);i.box(t,-.32,.32,.75,1.4,-.95,.85,n);for(let o of[-.22,.22])for(let a of[-.8,.7])i.box(t,o-.08,o+.08,-.1,.78,a-.08,a+.08,s);let r=e()<.5;i.box(t,-.17,.17,r?.35:1.15,r?.75:1.6,-1.5,-.95,n);for(let o of[-.2,.2])i.box(t,o-.04,o+.04,r?.7:1.58,r?.95:1.85,-1.12,-1.02,s)},camel(i,t,e){let n=V("#b58a55"),s=Dt(n,.8);i.box(t,-.4,.4,1.5,2.3,-1.2,1.1,n),_h(i,t,0,0,.75,2.2,3.1,6,n);for(let r of[-.28,.28])for(let o of[-1,.9])i.box(t,r-.09,r+.09,-.1,1.6,o-.09,o+.09,s);i.box(t,-.16,.16,1.9,3.1,-1.75,-1.35,n),i.box(t,-.17,.17,2.9,3.25,-2.3,-1.4,n)},rock(i,t,e){let n=.7+e()*2.2;Gs(i,t.x,t.y+n*.2,t.z,n*(1+e()*.5),n*.75,Dt(V("#857d6e"),.85+e()*.3),e)},turbine(i,t,e){let n=V("#eef1f3"),s=62;for(let o=0;o<8;o++){let a=o/8*6.2832,l=(o+1)/8*6.2832,c=(h,d,f)=>Rn(t,Math.cos(h)*d,f,Math.sin(h)*d);i.quad(c(a,2,-2),c(a,1.1,s),c(l,1.1,s),c(l,2,-2),n)}i.box(t,-1.3,1.3,s-.4,s+2.2,-3.4,3,n);let r=e()*2;for(let o=0;o<3;o++){let a=r+o*2.0944,l=Math.cos(a),c=Math.sin(a),h=(d,f,u)=>Rn(t,l*d-c*f,s+1+c*d+l*f,u);for(let d of[-3.9,-3.6]){let f=[h(0,-1,d),h(9,-1.6,d),h(29,-.2,d),h(29,.2,d),h(0,1,d)];for(let u=1;u<4;u++)d<-3.7?i.tri(f[0],f[u+1],f[u],n):i.tri(f[0],f[u],f[u+1],n)}}},temple(i,t,e){let n=V(Mn(["#f0e6d2","#e8b87a","#efe0c8"],e));i.box(t,-4,4,-1,.8,-5,5,Dt(n,.85)),i.box(t,-2.6,2.6,.8,4,-3.4,3.4,n);for(let s=0;s<6;s++){let r=2.5*(1-s*s*.024);i.box(t,-r,r,4+s*1.3,5.3+s*1.3,-r+.8,r+.8,Dt(n,s%2?.9:1))}i.box(t,-.35,.35,11.8,12.9,.45,1.15,V("#d8a52e")),i.box(t,-.05,.05,12.9,16,.75,.85,V("#8a6a3a")),i.box(t,.05,1.6,14.9,15.9,.78,.82,V("#e8731f"))},gopuram(i,t,e){let n=["#d9a55a","#4f9aa0","#c8604a","#e2c06a","#6a9a5a"];i.box(t,-7,7,-1,4.5,-4.6,4.6,V("#cbb594"));for(let s=0;s<7;s++){let r=6.2-s*.62,o=3.9-s*.36,a=4.5+s*2.3;i.box(t,-r,r,a,a+1.9,-o,o,V(n[s%5])),i.box(t,-r-.25,r+.25,a+1.9,a+2.3,-o-.25,o+.25,V("#efe2c6"))}i.box(t,-2.3,2.3,20.6,22.4,-1.2,1.2,V("#c8604a"));for(let s of[-1.6,-.5,.5,1.6])i.box(t,s-.14,s+.14,22.4,23.6,-.14,.14,V("#e0b23a"))},dome(i,t,e){let n=V("#f6f4ee"),s=(r,o,a)=>Rn(t,r,o,a);i.box(t,-7,7,-1,6,-7,7,n),i.box(t,-7.4,7.4,6,6.6,-7.4,7.4,Dt(n,.93));for(let[r,o,a]of[[0,0,3.6],[-5.6,-5.6,1.2],[5.6,-5.6,1.2],[-5.6,5.6,1.2],[5.6,5.6,1.2]]){let l=s(r,6.6+a*.5,o),c=V(a>2?"#e5b73b":"#f6f4ee");Gs(i,l[0],l[1]+a*.35,l[2],a,a*.95,c,()=>.53),_h(i,t,r,o,a*.2,6.6+a*1.5,6.6+a*2.4,5,V("#d8a52e"))}i.box(t,11.9,12.1,-1,19,-.1,.1,V("#e8731f")),i.box(t,12.1,14,17,18.6,-.04,.04,V("#e8731f"))},church(i,t,e){let n=V("#f7f3ea");i.box(t,-4,4,-1,6,-8,8,n),i.gable(t,-4.5,4.5,6,3.2,-8.4,8.4,V("#b4502e"),n),i.box(t,-2,2,-1,12,-10.5,-7.5,n),_h(i,t,0,-9,2.7,12,17,4,V("#b4502e")),i.box(t,-.1,.1,16.8,19,-9.1,-8.9,n),i.box(t,-.65,.65,17.9,18.1,-9.1,-8.9,n)},taj(i,t){let e=V("#f6f1e7"),n=Dt(e,.9);i.box(t,-48,48,-2,6,-48,48,n),i.box(t,-28,28,6,30,-28,28,e);let s=28.1;for(let[o,a,l]of[[0,8,19],[-18,4,8],[18,4,8],[-18,4,18.5],[18,4,18.5]]){let c=l>10&&o?17:6;i.box(t,o-a/2,o+a/2,c,l+6,-s,s,V("#a9a08f")),i.box(t,-s,s,c,l+6,o-a/2,o+a/2,V("#a9a08f"))}let r=(o,a,l,c,h)=>{let d=l*.92,f=c;for(let u=1;u<=8;u++){let g=u/8,x=l*(u<3?1.04:Math.sqrt(Math.max(0,1-Math.pow((g-.25)/.75,2)))*1.04),p=c+l*2*g;for(let m=0;m<h;m++){let v=m/h*6.2832,D=(m+1)/h*6.2832,E=(L,M,C)=>Rn(t,o+Math.cos(L)*M,C,a+Math.sin(L)*M),k=L=>[Math.cos(L)*.8,.5,Math.sin(L)*.8];i.squad(E(v,d,f),E(v,x,p),E(D,x,p),E(D,d,f),k(v),k(v),k(D),k(D),e)}d=x,f=p}_h(i,t,o,a,l*.06,c+l*1.95,c+l*2.6,5,V("#c79a3a"))};i.box(t,-12,12,30,33,-12,12,e),r(0,0,13,33,20);for(let o of[-18,18])for(let a of[-18,18])r(o,a,5,30,10);for(let o of[-45,45])for(let a of[-45,45]){for(let l=0;l<8;l++){let c=l/8*6.2832,h=(l+1)/8*6.2832,d=(f,u,g)=>Rn(t,o+Math.cos(f)*u,g,a+Math.sin(f)*u);i.quad(d(c,2.6,6),d(c,1.9,44),d(h,1.9,44),d(h,2.6,6),e)}r(o,a,2.4,44,8)}}};function zp(i,t,e){let n=e(),s=V(Mn(["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520"],e)),r=V("#15181c"),o=V("#27313d");if(n<.34){let a=V("#e9c21d"),l=V("#2c7a3a");i.box(t,-1.25,1.2,.35,1,-.62,.62,l),i.box(t,-1.2,.75,1,1.72,-.6,.6,a),i.box(t,.72,1.05,1.02,1.6,-.5,.5,o),i.box(t,-1,.5,1.12,1.6,-.62,.62,o);for(let[c,h]of[[-.8,.5],[-.8,-.5],[1,0]])i.box(t,c-.24,c+.24,0,.48,h-.07,h+.07,r)}else if(n<.8){i.box(t,-2,2,.35,.95,-.82,.82,s),i.box(t,-1.35,.95,.95,1.48,-.72,.72,o,s);for(let a of[-1.3,1.3])for(let l of[-.75,.75])i.box(t,a-.32,a+.32,0,.64,l-.1,l+.1,r)}else{i.box(t,-3.4,1.6,.8,2.7,-1.1,1.1,s),i.box(t,1.7,3.2,.6,2.4,-1.05,1.05,V("#d97a1e")),i.box(t,3.2,3.23,1.5,2.2,-.95,.95,o);for(let a of[-2.5,2.4])for(let l of[-.95,.95])i.box(t,a-.48,a+.48,0,.95,l-.14,l+.14,r)}}var mi=["#d8574a","#3f7fb8","#e0a63a","#5a9a5a","#f0ece2","#8a5aa0","#2f3e52","#d47aa0","#4aa7a0"],ki=["#8a5a3a","#a06c48","#6f4730"];function ks(i,t,e){let n=.92+e()*.14;i.box(t,-.17,.17,0,.82*n,-.11,.11,V(Mn(["#2b3240","#3d3a36","#4a5568","#6a3a4a"],e))),i.box(t,-.23,.23,.8*n,1.42*n,-.14,.14,V(Mn(mi,e))),i.box(t,-.11,.11,1.44*n,1.7*n,-.11,.11,V(Mn(ki,e)),V("#1c1a1a")),e()<.4&&i.box(t,.3,.62,0,.6,-.16,.16,V(Mn(["#2f4a6a","#7a3434","#333333"],e)))}function Ss(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new ko(n);return s.colorSpace=Mi,s}var s_=()=>{let i=Ss(256,256,t=>{let e=Sh(7);t.fillStyle="#8c857c",t.fillRect(0,0,256,256);for(let n=0;n<5200;n++){let s=90+e()*95|0;t.fillStyle=`rgb(${s+8},${s+3},${s-4})`,t.fillRect(e()*256,e()*256,2+e()*3,2+e()*3)}for(let n=0;n<4;n++){let s=n*64+18;t.fillStyle="rgba(30,26,22,.35)",t.fillRect(38,s-2,180,32),t.fillStyle="#bdb8ae",t.fillRect(40,s,176,26),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(40,s,176,4),t.fillStyle="#4c463f";for(let r of[74,170])t.fillRect(r-2,s+6,14,13)}});return i.wrapS=i.wrapT=Io,i},Gp=(i,t)=>Ss(768,128,e=>{e.fillStyle="#d8d0be",e.fillRect(0,0,768,128),e.strokeStyle="#4a4438",e.lineWidth=6,e.strokeRect(8,8,752,112),e.fillStyle="#2b2720",e.textAlign="center",e.textBaseline="middle",Or(e,i.toUpperCase(),384,50,710,58),Or(e,t,384,98,600,32)}),r_=(i,t)=>Ss(512,160,e=>{e.fillStyle="#f7c81e",e.fillRect(0,0,512,160),e.strokeStyle="#15130c",e.lineWidth=7,e.strokeRect(9,9,494,142),e.fillStyle="#15130c",e.textAlign="center",e.textBaseline="middle";let n=(s,r,o)=>{do e.font=`700 ${o}px "Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif`,o-=2;while(e.measureText(s).width>464&&o>16);e.fillText(s,256,r)};t&&t!==i?(n(t,52,52),n(i.toUpperCase(),112,44)):n(i.toUpperCase(),82,56)}),o_=()=>{let i=Ss(64,64,t=>{let e=t.createLinearGradient(0,0,0,64);for(let[n,s]of[[0,"#4d86c9"],[.38,"#a9cbe8"],[.49,"#f4f8fb"],[.52,"#b9b49a"],[.62,"#77745c"],[1,"#3d3c34"]])e.addColorStop(n,s);t.fillStyle=e,t.fillRect(0,0,64,64)});return i.mapping=qo,i},Th='"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif',Or=(i,t,e,n,s,r)=>{do i.font=`700 ${r}px ${Th}`,r-=2;while(i.measureText(t).width>s&&r>12);i.fillText(t,e,n)},a_=(i,t)=>Ss(448,128,e=>{e.fillStyle="#0a0c0f",e.fillRect(0,0,448,128),e.fillStyle="#ffab2e",e.textAlign="center",e.textBaseline="middle",t&&t!==i?(Or(e,t,224,40,420,52),Or(e,i.toUpperCase(),224,94,420,46)):Or(e,i.toUpperCase(),224,66,420,60)}),c_=(i,t)=>Ss(1024,64,e=>{e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",e.font=`700 46px ${Th}`,e.fillText(t||"\u0935\u0902\u0926\u0947 \u092D\u093E\u0930\u0924   VANDE BHARAT",512,34,1e3)}),l_=()=>Ss(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),ro={kaccha:{n:1,m:0,w:3,l:.4,c:"#a9825a",sh:"#a07a50"},single:{n:1,m:0,w:3,l:.6,c:"#4b4a4a",sh:"#a88b62",ln:1},semi:{n:1,m:0,w:3,l:.8,c:"#55504a",sh:"#a88b62"},pukka:{n:1,m:0,w:3.2,l:1.2,c:"#46464b",sh:"#b39a72",pole:1,ln:1},state:{n:1,m:0,w:3.5,l:1.5,c:"#404046",sh:"#a08c68",pole:1,ln:2},nh2:{n:1,m:0,w:3.6,l:1.9,c:"#3d3d43",sh:"#4a4a50",pole:1,ln:2},ghat:{n:1,m:0,w:3.6,l:.9,c:"#3d3d43",sh:"#6a6a6c",ln:3},city:{n:2,m:1,w:3.3,l:.35,c:"#3c3c42",sh:"#3c3c42",lamp:34,ln:2},nh4:{n:2,m:4.4,w:3.6,l:2.1,c:"#3b3b41",sh:"#47474d",ln:2},nh6:{n:3,m:4.4,w:3.6,l:2.3,c:"#38383e",sh:"#45454b",lamp:60,ln:2},nh8:{n:4,m:2.4,w:3.6,l:2.4,c:"#38383e",sh:"#45454b",lamp:50,rail:1,ln:2},acx:{n:3,m:5,w:3.6,l:2.9,c:"#9c9b93",sh:"#89887f",rail:1,ln:2}},h_=[-900,-700,-540,-420,-340,-270,-215,-170,-133,-102,-76,-56,-42,-31,-23,-17,-12,-8,-4.4,7,11,15,20,26,32,40,52,68,90,118,150,195,250,322,392,475,580,710,900],Bi=(i,t,e,n,s,r,o)=>{let a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],d=n[1]-t[1],f=n[2]-t[2],u=s[0]-t[0],g=s[1]-t[1],x=s[2]-t[2],p=Math.hypot(a,l,c)<1e-6?[d*x-f*g,f*u-h*x,h*g-d*u]:[l*f-c*d,c*h-a*f,a*d-l*h];p[0]*(t[0]+n[0]-2*o[0])+p[1]*(t[1]+n[1]-2*o[1])+p[2]*(t[2]+n[2]-2*o[2])<0?i.quad(s,n,e,t,r):i.quad(t,e,n,s,r)},df=class{constructor(){this.p=[],this.n=[],this.u=[]}add(t,e,n,s,[r,o,a,l]){let c=e[0]-t[0],h=e[1]-t[1],d=e[2]-t[2],f=s[0]-t[0],u=s[1]-t[1],g=s[2]-t[2],x=h*g-d*u,p=d*f-c*g,m=c*u-h*f,v=Math.hypot(x,p,m)||1,D=[t,e,n,s],E=[[r,o],[a,o],[a,l],[r,l]];for(let k of[0,1,2,0,2,3])this.p.push(...D[k]),this.n.push(x/v,p/v,m/v),this.u.push(...E[k])}get empty(){return!this.p.length}geo(){let t=new Bn;return t.setAttribute("position",new sn(this.p,3)),t.setAttribute("normal",new sn(this.n,3)),t.setAttribute("uv",new sn(this.u,2)),t}};function u_(i,t=.27){let e=new Ie,n=V("#17181b"),s=V("#b8bec6"),r=V("#50565e");In(e,-t/2,t/2,0,0,.5,i,n,V("#1d1f23"));for(let o of[1,-1]){let a=(l,c)=>o>0?[l,c]:[-c,-l];In(e,...a(t/2,t/2+.012),0,0,.31,i,s,s),In(e,...a(t/2+.012,t/2+.02),0,0,.2,i,r,r),In(e,...a(t/2+.02,t/2+.06),0,0,.1,8,s,s);for(let l=0;l<8;l++){let c=l/8*6.2832;e.box(ot,...a(t/2+.02,t/2+.04),Math.sin(c)*.15-.02,Math.sin(c)*.15+.02,Math.cos(c)*.15-.02,Math.cos(c)*.15+.02,s)}}return e}var jo={ord:{L:11.2,W:1.25,H:3.1,y0:.46,r:.5,ax:[2.75,8.35],dual:[0,1],nose:[.5,.22,.35],wy:[1.5,2.4],w:[2.05,10.7],n:8,bars:1,dr:[[.72,1.72]],ey:2.25,carrier:1,fl:1},ac:{L:12,W:1.3,H:3.55,y0:.4,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.75,2.85],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.45,fl:1.1},ace:{L:12,W:1.3,H:3.4,y0:.38,r:.5,ax:[2.85,9],dual:[0,1],nose:[.95,.42,.4],wy:[1.65,2.75],w:[2.2,11.6],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1,pod:"#e3e7ea"},slp:{L:12.4,W:1.3,H:3.75,y0:.4,r:.5,ax:[2.9,8.7,10],dual:[0,1,0],nose:[.95,.42,.4],wy:[1.5,2.15],wy2:[2.55,3.2],w:[2.2,12],n:7,strip:1,dr:[[.95,1.85]],ey:2.4,fl:1.1},gt:{L:14.4,W:1.3,H:3.95,y0:.38,r:.52,ax:[3,10.3,11.65],dual:[0,1,0],nose:[1.5,.62,.42],wy:[1.55,2.25],wy2:[2.65,3.35],w:[2.6,13.9],n:9,strip:1,dr:[[1.5,2.4]],ey:2.4,fl:1.1},city:{L:11.8,W:1.28,H:3.1,y0:.3,r:.48,ax:[3,8.9],dual:[0,1],nose:[.42,.2,.3],wy:[1.2,2.35],w:[2,11.3],n:8,strip:1,dr:[[.6,1.75],[5.1,6.35]],ey:2,fl:.55,tanks:1},ecity:{L:12,W:1.28,H:3.05,y0:.28,r:.48,ax:[3.05,9],dual:[0,1],nose:[.45,.22,.3],wy:[1.15,2.35],w:[2,11.5],n:8,strip:1,dr:[[.6,1.8],[5.2,6.5]],ey:2,fl:.5,pod:"#e9edef"},tt:{L:6.6,W:.98,H:2.7,y0:.34,r:.37,ax:[1.15,4.85],dual:[0,1],nose:[1.35,.86,.22],wy:[1.35,2.05],w:[2.7,6.3],n:4,strip:1,dr:[[1.75,2.6]],ey:1.75,fl:.6,rack:1,van:1},tmp:{L:5.3,W:.86,H:2.15,y0:.3,r:.33,ax:[.95,4.1],dual:[0,0],nose:[.75,.72,.2],wy:[1.15,1.75],w:[1.55,5],n:3,dr:[[1.75,2.6]],ey:1.55,fl:.5,van:1,st:1},tvan:{L:6,W:.94,H:2.5,y0:.34,r:.36,ax:[1.1,4.5],dual:[0,1],nose:[1.15,.84,.22],wy:[1.3,1.95],w:[2.1,5.7],n:3,dr:[[1.95,2.8]],ey:1.7,fl:.6,rack:1,bull:1,van:1,st:1},evan:{L:6,W:.95,H:2.4,y0:.26,r:.35,ax:[1.15,4.6],dual:[0,0],nose:[1.15,.84,.22],wy:[1.2,1.9],w:[2.1,5.7],n:3,strip:1,dr:[[1.95,2.85]],ey:1.65,fl:.5,batt:1,van:1,st:1},mb:{L:7.4,W:1.05,H:2.85,y0:.4,r:.4,ax:[1.35,5.5],dual:[0,1],nose:[.8,.5,.28],wy:[1.35,2.2],w:[1.7,7.1],n:5,bars:1,dr:[[1.95,2.85]],ey:1.95,fl:.8,st:1},midi:{L:8.9,W:1.15,H:3,y0:.4,r:.44,ax:[1.6,6.5],dual:[0,1],nose:[.75,.42,.32],wy:[1.4,2.35],w:[1.9,8.6],n:6,strip:1,dr:[[2.4,3.3]],ey:2.05,fl:.8,st:1},tbus:{L:11,W:1.25,H:3.4,y0:.42,r:.48,ax:[2.5,8,9.2],dual:[0,1,0],nose:[.75,.34,.38],wy:[1.6,2.55],w:[2.9,10.7],n:7,bars:1,dr:[[.8,1.7]],ey:2.3,fl:1,rack:1,bull:1,st:1},truck:{L:9.2,W:1.22,H:2.95,y0:.62,r:.52,ax:[1.35,6.5,7.85],dual:[0,1,1],cab:2.1,nose:[.35,.12,.25],wy:[1.75,2.5],ey:2.35,fl:1.2,truck:1},cont:{L:16.2,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:12.2,tx:[8.4,9.75,11.1],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1},tanker:{L:14.8,W:1.25,H:3.05,y0:.62,r:.52,ax:[1.35,4.5],dual:[0,1],cab:2.3,tr:10.8,tx:[8.2,9.5],nose:[.5,.22,.35],wy:[1.8,2.6],ey:2.5,fl:1.25,truck:1}},f_="\u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u093E\u0930\u094D\u0917 \u092A\u0930\u093F\u0935\u0939\u0928 \u092E\u0939\u093E\u092E\u0902\u0921\u0933",vh=i=>{let t=V(i).map(e=>Math.pow(e,.45454545454545453));return t[0]*.3+t[1]*.59+t[2]*.11},d_=(i,t)=>"#"+new Xe(i).multiplyScalar(t).getHexString();function p_(i,t,e,n,s,r){let o=e.cl,a=t.L,l=t.H,c=t.y0,h=e.kind,d=l-c,f=m=>l-m*d,u=(m,v,D,E,k)=>{i.fillStyle=k;let L=n(m),M=n(v);i.fillRect(Math.min(L,M),s(E),Math.abs(M-L),s(D)-s(E))},g=(m,v,D,E,k,L,M,C)=>{let tt=q=>n(a*(1-q)),J=q=>s(f(q));i.fillStyle=C,i.beginPath(),i.moveTo(tt(0),J(m)),i.bezierCurveTo(tt(D[0]),J(D[1]),tt(E[0]),J(E[1]),tt(k[0]),J(k[1])),i.bezierCurveTo(tt(L[0]),J(L[1]),tt(M[0]),J(M[1]),tt(0),J(v)),i.closePath(),i.fill()},x=t.wy[0],p=vh(o[0])>.5?"#1b2540":"#ffffff";if(h==="ord")u(0,a,c,l,o[1]),u(0,a,c,x-.06,o[0]),u(0,a,c+.52,c+.6,o[2]||"#f2c22e"),u(0,a,c,c+.07,"#22262c"),u(0,a,2.46,2.5,o[0]),r(f_,a*.55,2.66,.24,a*.72,o[0]),r((e.lb?e.lb+"   ":"")+e.o+" \u2013 "+e.d,a*.6,1.24,.26,a*.5,"#fff6e0");else if(h==="ac"||h==="ace")u(0,a,c,l,o[0]),g(.5,1.04,[.13,.5],[.2,.52],[.6,1.04],[.4,1.04],[.2,1.04],o[1]),g(.6,.74,[.2,.56],[.4,.84],[.82,.95],[.5,.8],[.3,.86],o[2]),u(0,a*.88,c,c+.09,"#edbe2e"),r(e.lb,a*.42,1.2,.46,a*.34,o[1]),h==="ace"&&r("ELECTRIC",a*.82,.95,.22,2,"#ffffff");else if(h==="slp"||h==="gt")u(0,a,c,l,o[0]),g(.02,.36,[.04,.42],[.1,.6],[.5,1],[.36,.8],[.06,.72],o[1]),o[2]&&(u(a*.1,a*.68,c+.22,c+.28,o[2]),g(.8,.9,[.1,.9],[.2,.95],[.4,1.04],[.2,1.04],[.1,1.04],o[2])),r(e.lb,a*.42,1.12,.42,a*.34,p);else if(h==="ecity")u(0,a,c,l,o[0]),u(0,a,l-.16,l,o[1]),g(.62,1.04,[.1,.6],[.22,.62],[.42,1.04],[.3,1.04],[.1,1.04],o[1]),g(.56,.66,[.12,.5],[.25,.58],[.5,1.04],[.36,.8],[.14,.66],o[2]),u(0,a*.4,c,c+.22,o[2]),r(e.lb,a*.34,.86,.32,2,"#15304e"),r("ELECTRIC",a*.64,.86,.22,1.3,o[2]);else if(h==="city"){let m=vh(o[0])>.75;u(0,a,c,l,o[0]),m?g(.64,1.04,[.3,.64],[.6,.78],[1,.74],[.9,1.04],[.2,1.04],o[1]):(u(0,a,c,c+.5,d_(o[0],.72)),u(0,a,c+.62,c+.72,o[1])),u(0,a,c+.46,c+.5,o[2]||"#f2c230"),r(e.lb,a*.36,.55,.28,2,m?o[1]:"#fff3d8"),r("CNG",a*.64,.55,.24,1,"#f2c230")}else if(h==="tt")u(0,a,c,l,o[0]),g(.52,.98,[.2,.5],[.45,.6],[.9,.86],[.6,.9],[.3,1],o[1]),r(e.lb,a*.52,1,.24,2,p);else{u(0,a,c,l,o[0]);let m=c+(x-c)*.62,v=o[2]||o[1];u(0,a,c,m,v),u(0,a,m,m+.1,o[1]),u(0,a,l-.12,l,o[1]),h==="evan"&&g(.6,1.04,[.2,.55],[.4,.7],[.7,1.04],[.5,1.04],[.2,1.04],"#3fae6a"),r(e.lb,a*.56,c+(m-c)*.55,Math.min(.32,(m-c)*.55),t.ax[1]-t.ax[0]-1.2,vh(v)>.6?"#1b2540":"#ffffff")}u(0,a,c,c+.06,"#1c2026");for(let m of t.ax)i.fillStyle="#0c0e11",i.beginPath(),i.arc(n(m),s(t.r),Math.abs(s(0)-s(t.r+.12)),0,7),i.fill()}var m_=(i,t,e)=>{let n=e?2048:1024,s=n/4,r=Ss(n,n*.625,o=>{o.textAlign="center",o.textBaseline="middle",i.truck||[1,-1].forEach((h,d)=>{o.save(),o.beginPath(),o.rect(0,d*s,n,s),o.clip();let f=n/i.L,u=s/(i.H-i.y0),g=m=>h>0?n-m*f:m*f,x=m=>d*s+(i.H-m)*u;p_(o,i,t,g,x,(m,v,D,E,k,L)=>{if(!m)return;o.save(),o.translate(g(v),x(D)),o.scale(f/u,1),o.fillStyle=L;let M=E*u*1.1;do o.font=`800 ${M}px ${Th}`,M-=2;while(o.measureText(m).width*(f/u)>k*f&&M>8);o.fillText(m,0,0),o.restore()}),o.restore()});let a=s*2,l=n*.125,c=n/4;(t.signs||[]).forEach(([h,d,f,u=2],g)=>{f&&(o.fillStyle=f,o.fillRect(g*c,a,c,l)),o.save(),o.translate((g+.5)*c,a+l/2),o.scale(2/u,1),o.fillStyle=d;let x=l*.68;do o.font=`800 ${x}px ${Th}`,x-=2;while(o.measureText(h).width>c*.92*u/2&&x>8);o.fillText(h,0,0),o.restore()})});return r.anisotropy=4,r},ur=i=>[i/4+.002,.002,(i+1)/4-.002,.198];function qp(i,t,e,n,s,r,o){let{W:a,H:l,y0:c,wy:h}=i,[d,f,u]=i.nose,g=l-.3,x=i.van?h[0]-.12:i.truck?h[0]:h[0]-.25,p=Math.min(g-.02,i.truck?h[1]+.05:Math.max(h[1],i.wy2?i.wy2[0]:0)+.12),m=[[a,c],[a,Math.min(c+.35,x-.1)],[a,x],[a,p],[a,g],[a-.04,g+.14],[a-.15,l-.06],[a-.42,l],[0,l+.03]],v=m.length,D=[0,(c+l)/2,0],E=-e/2,k=(q,z)=>{let W=q<0?d:.22,_=q<0?u:.14,I=z*Math.PI/2,Y=_*(1-Math.cos(I)),R=W*Math.sin(I),O=q<0?f:.06;return m.map(([w,P])=>{let B=vn(x-.05,l,P);return[w*(a-Y)/a,P>g?P-Y*.55:P<c+.1?P+Y*.15:P,q*(e/2-W+R*(1-O*B))]})},L=q=>[-q[0],q[1],q[2]],M=[0,.4,.7,.88,1],C=(q,z)=>(z<0?n:r)(q);for(let q of[-1,1]){let z=k(q,0);for(let W=1;W<M.length;W++){let _=k(q,M[W]);for(let I=0;I<v-1;I++){let Y=(m[I][1]+m[I+1][1])/2,R=I===2&&W>(q<0?1:3)&&!(q>0&&i.truck),O=R?t.gk:I>=5?s:C(Y,q),w=R?t.gls:t.body;Bi(w,z[I],_[I],_[I+1],z[I+1],O,D),Bi(w,L(z[I]),L(_[I]),L(_[I+1]),L(z[I+1]),O,D)}z=_}for(let W=0;W<v-1;W++){let _=(m[W][1]+m[W+1][1])/2,I=W===2&&!(q>0&&i.truck);Bi(I?t.gls:t.body,z[W],z[W+1],L(z[W+1]),L(z[W]),I?t.gk:W>=5?s:C(_,q),[0,z[W][1],0])}}t.front=q=>E+d*f*vn(x-.05,l,q);let tt=k(-1,0),J=k(1,0);for(let q=o?4:0;q<v-1;q++){let z=q>=5?s:n((m[q][1]+m[q+1][1])/2);Bi(t.body,tt[q],J[q],J[q+1],tt[q+1],z,D),Bi(t.body,L(tt[q]),L(J[q]),L(J[q+1]),L(tt[q+1]),z,D)}if(Bi(t.body,tt[0],J[0],L(J[0]),L(tt[0]),V("#15181c"),D),o){let q=E+d,z=e/2-.22,W=I=>1-.4*(l-I)/(l-c),_=I=>(I-E)/e;t.tx.add([a,c,z],[a,c,q],[a,g,q],[a,g,z],[1-_(z),.6,1-_(q),W(g)]),t.tx.add([-a,c,q],[-a,c,z],[-a,g,z],[-a,g,q],[_(q),.2,_(z),W(g)-.4])}}var Mh=()=>({body:new Ie,det:new Ie,gls:new Ie,glow:new Ie,lamp:new Ie,tail:new Ie,amb:new Ie,tx:new df,gk:V("#1d2833")}),hc=(i,t,e,n,s,r,o,a)=>{let l=[t*e,r,n],c=[t*e,r,s],h=[t*e,o,s],d=[t*e,o,n];t>0?i.quad(c,l,d,h,a):i.quad(l,c,h,d,a)};function Yp(i,t,e,n){let{W:s,H:r,y0:o}=t,a=i.det,l=V("#1a1d22"),c=V("#b9c0c8"),h=-e/2,d=i.front,f=t.truck?o+.42:o+.36,u=t.van;a.box(ot,-s+.1,s-.1,o-.12,o+.2,h-.09,h+.25,n||V("#2a2e34"));for(let x of[1,-1]){let p=(v,D)=>x>0?[v,D]:[-D,-v];a.box(ot,...p(s-.56,s-.2),f-.02,f+.2,d(f)-.03,d(f)+.2,c),i.lamp.box(ot,...p(s-.53,s-.35),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]),i.amb.box(ot,...p(s-.32,s-.23),f+.02,f+.17,d(f)-.045,d(f)-.02,[1,1,1]);let m=t.truck?t.wy[1]+.1:u?t.wy[0]+.1:r-.45;a.box(ot,...p(s-.08,s+.28),m,m+.04,h+.12,h+.17,l),a.box(ot,...p(s+.14,s+.32),m-(u?.02:.42),m+(u?.2:.03),h+.1,h+.2,l)}a.box(ot,-.42,.42,f+.02,f+.17,d(f)-.02,d(f)+.1,l);for(let x=0;x<3;x++)a.box(ot,-.4,.4,f+.04+x*.045,f+.055+x*.045,d(f)-.03,d(f),c);a.box(ot,-.26,.26,o-.02,o+.1,h-.105,h-.08,V("#f2c230"));let g=u?t.wy[0]-.12:t.truck?t.wy[0]:t.wy[0]-.25;for(let x of[-.5,.3]){let p=d(g)-.02,m=d(g+.55)-.02;a.quad([x,g+.02,p],[x-.03,g+.02,p],[x+.3,g+.55,m],[x+.33,g+.55,m],l)}}function bh(i,t,e,n,s=t.W){for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];i.det.box(ot,...o(s-.32,s-.06),n,n+.46,e-.04,e+.03,V("#2a1416")),i.tail.box(ot,...o(s-.3,s-.08),n+.2,n+.43,e+.03,e+.045,[1,1,1]),i.amb.box(ot,...o(s-.3,s-.08),n+.03,n+.17,e+.03,e+.045,[1,1,1])}i.det.box(ot,-s+.05,s-.05,t.y0-.12,t.y0+.14,e-.2,e+.06,V("#2a2e34"))}function g_(i,t){let e=Mh(),{L:n,W:s,H:r,y0:o,wy:a}=i,l=t.kind,c=t.cl,h=-n/2,d=V("#12161b"),f=V("#263544"),u=V(c[0]),g=Sh(91+n*10|0),x=e.det,p=a[0],m=V(c[1]||c[0]),v=V(c[2]||c[1]||c[0]),D=l==="ord"?z=>z<p-.3?u:m:i.st?z=>z<p-.35?v:u:()=>u,E=l==="ord"||l==="ecity"?m:Dt(u,vh(c[0])>.6?.97:1.12);qp(i,e,n,D,E,D,!0),Yp(e,i,n);let k=[a].concat(i.wy2?[i.wy2]:[]),L=(i.w[1]-i.w[0])/i.n,M=!!i.wy2,C=t.ac||M;for(let z of[1,-1])for(let[W,_]of k){let I=(P,B,lt,xt,it,Pt,At)=>hc(P,z,B,h+lt,h+xt,it,Pt,At),Y=(P,B)=>z<0&&i.dr.find(lt=>B>lt[0]-.02&&P<lt[1]+.02),R=(P,B)=>{if(i.strip||I(x,s+.006,P-.04,B+.04,W-.05,_+.05,d),I(e.gls,s+.012,P,B,W,_,Dt(f,.85+g()*.4)),I(e.glow,s+.024,P,B,W,_,Dt([1,.82,.52],.45+g()*.45)),!M&&g()<.8){let lt=zt(P,B,.35+g()*.3),xt=Dt(V(Mn(ki,g)),.62),it=Dt(V(Mn(mi,g)),.5),Pt=W+(_-W)*.42;I(x,s+.016,lt-.2,lt+.2,W,Pt-.02,it),I(x,s+.016,lt-.1,lt+.1,Pt,Pt+.25,xt),I(x,s+.018,lt-.11,lt+.11,Pt+.17,Pt+.27,Dt(d,1.3))}if(C){let lt=Dt(V(M?"#8a5a3a":l==="ac"?"#3d5f94":"#4a6a5a"),.7);I(x,s+.02,P,P+(B-P)*.16,W,_,lt),I(x,s+.02,B-(B-P)*.16,B,W,_,lt)}if(i.bars){I(x,s+.02,(P+B)/2-.02,(P+B)/2+.02,W,_,V("#b9c0c8"));for(let lt of[.22,.4])I(x,s+.02,P,B,W+(_-W)*lt,W+(_-W)*lt+.025,V("#b9c0c8"))}};if(i.strip)for(let[P,B]of z>0?[[i.nose[0],i.w[1]]]:[[i.nose[0],i.dr[0][0]]].concat(i.dr.map((lt,xt)=>[lt[1],i.dr[xt+1]?i.dr[xt+1][0]:i.w[1]])))B-P>.05&&I(x,s+.006,P,B,W-.07,_+.07,d);for(let P=0;P<i.n;P++){let B=i.w[0]+P*L+.05,lt=i.w[0]+(P+1)*L-.05,xt=Y(B,lt);xt?xt[0]-B>.35?R(B,xt[0]-.06):lt-xt[1]>.35&&R(xt[1]+.06,lt):R(B,lt)}let O=i.nose[0]*.8,w=(z<0?i.dr[0][0]:i.w[0])-.08;w-O>.4&&W===p&&(I(x,s+.01,O,w,W-.05,_+.05,d),I(e.gls,s+.016,O+.05,w-.05,W,_,f))}let tt=Math.min(a[1]+.16,r-.34);e.doors=[];for(let[z,W]of i.dr){let _=h+z,I=h+W,Y=(P,B,lt,xt,it,Pt,At)=>hc(P,-1,B,lt,xt,it,Pt,At),R=W-z,O=Math.max(1,Math.round((i.fl-o)/.28));Y(x,s+.026,_-.05,I+.05,o-.02,tt+.05,V("#31363d")),Y(x,s+.029,_,I,o,tt,V("#0b0d10"));for(let P=0;P<O;P++)Y(x,s+.031,_,I,o+P*(i.fl-o)/O+.2,o+P*(i.fl-o)/O+.25,V("#9aa1a9"));Y(e.glow,s+.033,_,I,o,tt,[.5,.42,.28]);let w=(P,B)=>{let lt=new Ie,xt=l==="ord"||i.van?i.st?v:u:d,it=i.van||i.bars?p:.75,Pt=(At,Ft,Gt,at,Nt,X,G)=>lt.box(ot,Gt,at,At,Ft,B>0?Nt:-X,B>0?X:-Nt,G);return Pt(o+.02,tt,-.025,.025,0,P,xt),Pt(it+.05,tt-.1,-.035,-.025,.09,P-.09,f),Pt(o+.14,Math.max(o+.3,it-.12),-.035,-.025,.09,P-.09,i.van||i.bars?Dt(xt,.85):f),Pt(it-.02,it+.4,-.07,-.035,P-.12,P-.09,V("#f2c230")),lt};R>1.05?e.doors.push([_,w(R/2-.01,1),1],[I,w(R/2-.01,-1),-1]):e.doors.push([_,w(R,1),1])}e.gate=i.dr.map(([z,W])=>h+(z+W)/2);let J=(z,W,_,I,Y)=>x.box(ot,-z,z,r-.02,r+W,h+_,h+I,Y),q=V("#8b929b");if(i.carrier||i.rack){let z=n*(i.carrier?.42:i.van?.4:.24),W=n-.35,_=s-.14,I=i.carrier?.32:.26,Y=i.carrier?q:d;for(let w of[.1,I]){for(let P of[1,-1])x.box(ot,P*_-.02,P*_+.02,r+w-.04,r+w,h+z,h+W,Y);for(let P of[z,W])x.box(ot,-_,_,r+w-.04,r+w,h+P-.02,h+P+.02,Y)}for(let w=z;w<=W+.01;w+=(W-z)/6){for(let P of[1,-1])x.box(ot,P*_-.02,P*_+.02,r-.08,r+I,h+w-.02,h+w+.02,Y);x.box(ot,-_,_,r+.06,r+.1,h+w-.03,h+w+.03,Y)}let R=["#7a3434","#2f4a6a","#4c6b3c","#8a6a2f","#3d3a36","#a0522d"];for(let w=z+.2;w<W-.7;){let P=.5+g()*.5;if(g()<(i.carrier?.45:.8)){let B=-_+.12+g()*.5;x.box(ot,B,Math.min(_-.08,B+.6+g()*.6),r+.1,r+.32+g()*.34,h+w,Math.min(h+W-.05,h+w+P),V(Mn(R,g)))}w+=P+.08}let O=n/2+.05;for(let w of[.35,.75])x.box(ot,w-.02,w+.02,o+.6,r+.1,O-.02,O+.03,Y);for(let w=o+.75;w<r;w+=.32)x.box(ot,.35,.75,w,w+.035,O-.01,O+.03,Y)}if(i.tanks){for(let z of[-.75,-.25,.25,.75])x.box(ot,z-.2,z+.2,r,r+.32,-2.4,2,Dt(V("#d3d8dd"),z>0?1:.95));x.box(ot,-1,1,r-.02,r+.12,-2.6,2.2,q)}if(i.pod){let z=V(i.pod);J(s-.2,.34,n*.18,n*.46,z),J(s-.2,.34,n*.5,n*.76,z);for(let W of[1,-1])for(let _ of[.2,.52])for(let I=0;I<4;I++)hc(x,W,s-.19,h+n*_+I*.7,h+n*_+I*.7+.5,r+.08,r+.26,d)}else t.ac&&!i.van&&(J(s-.35,.24,n*.4,n*.66,Dt(E,.94)),J(s-.5,.1,n*.12,n*.2,Dt(E,.9)));if(i.bull){for(let z of[-.5,0,.5])x.box(ot,z-.03,z+.03,o-.1,o+.75,h-.2,h-.14,d);for(let z of[.1,.45,.75])x.box(ot,-s+.2,s-.2,o+z-.03,o+z+.03,h-.2,h-.14,d)}i.batt&&x.box(ot,-s+.1,s-.1,o-.1,o+.03,-1.2,1.5,V("#39424d")),bh(e,i,n/2,o+.25);{let z=n/2+.012,W=s-.42;x.quad([-W,p+.05,z],[W,p+.05,z],[W,a[1],z],[-W,a[1],z],d),e.gls.quad([-W+.06,p+.1,z+.006],[W-.06,p+.1,z+.006],[W-.06,a[1]-.05,z+.006],[-W+.06,a[1]-.05,z+.006],f),e.tx.add([-.3,o+.7,z+.01],[.3,o+.7,z+.01],[.3,o+.88,z+.01],[-.3,o+.88,z+.01],ur(0))}if(!i.van){let z=r-.36,W=r-.1,_=e.front,I=Math.min(.95,s-.35),Y=_(z)-.04,R=(O,w,P,B,lt,xt)=>O.quad([w,P,lt],[-w,P,lt],[-w,B,lt],[w,B,lt],xt);x.box(ot,-I-.06,I+.06,z-.03,W+.03,Y+.004,Y+.5,d),e.led=[[I,z,Y],[-I,z,Y],[-I,W,Y],[I,W,Y]]}return e.wh=i.ax.map((z,W)=>({z:h+z,x:s-.15,dual:i.dual[W]})),[{o:e,L:n,off:0,h:n*.28}]}function x_(i,t,e){let{L:n,W:s,H:r,y0:o,cab:a}=i,l=t.kind,c=t.cl,h=!!i.tr,d=h?6.1:n,f=V("#1b1e23"),u=V("#3a3f47"),g=V("#b9c0c8"),x=V(c[2]||"#f28c28"),p=-d/2,m=Mh(),v=Mh(),D=p+a/2;qp(i,v,a,()=>x,Dt(x,1.05),()=>Dt(x,.85),!1),Yp(v,i,a,l==="truck"?V("#c0392b"):null);for(let q of["body","det","gls","glow","lamp","tail","amb"]){let z=v[q],W=m[q];for(let _=0;_<z.p.length;_+=3)W.p.push(z.p[_],z.p[_+1],z.p[_+2]+D);for(let _ of z.n)W.n.push(_);for(let _ of z.c)W.c.push(_)}let E=m.det;for(let q of[1,-1]){let z=(W,_,I,Y,R,O,w)=>hc(W,q,_,I,Y,R,O,w);z(E,s+.008,p+.42,p+a-.4,i.wy[0]-.05,i.wy[1]+.05,f),z(m.gls,s+.014,p+.48,p+a-.46,i.wy[0],i.wy[1],V("#2b3b4a"));for(let W of[p+.4,p+a-.4])z(E,s+.008,W,W+.03,o+.1,i.wy[1],Dt(x,.6));E.box(ot,...q>0?[s,s+.12]:[-s-.12,-s],o-.15,o-.08,p+.5,p+1.1,g),z(E,s+.008,p+.36,p+a-.1,o+.5,o+.56,l==="truck"?V("#f2c230"):Dt(x,.75))}for(let q of[-.45,.45])E.box(ot,q-.07,q+.07,.72,.95,p+.6,d/2-.1,u);if(E.box(ot,s-.62,s-.06,.42,.92,p+a+.25,p+a+1.35,g),E.box(ot,-s+.06,-s+.55,.45,.9,p+a+.25,p+a+.95,u),m.wh=i.ax.map((q,z)=>({z:p+q,x:s-.14,dual:i.dual[z]})),l==="truck"){let q=p+a+.12,z=n/2,W=1.02,_=2.75,I=7,Y=(z-q)/I,R=V(c[0]),O=V("#f2c230"),w=V("#c0392b");E.box(ot,-s,s,W-.14,W,q,z,V("#2a7a3a")),m.body.box(ot,-s+.03,s-.03,W,_,q,z,R);for(let B of[1,-1]){let lt=(xt,it)=>B>0?[s-.03+xt,s-.03+it]:[-s+.03-it,-s+.03-xt];for(let xt=0;xt<=I;xt++){let it=q+xt*Y;E.box(ot,...lt(0,.05),W,_+.04,Math.max(q,it-.05),Math.min(z,it+.05),O)}for(let xt of[W+.02,W+.58,W+1.14,_-.06])E.box(ot,...lt(0,.045),xt,xt+.08,q,z,xt>_-.1?w:O);for(let xt=0;xt<I;xt++)for(let it=0;it<3;it++){let Pt=q+(xt+.5)*Y,At=W+.36+it*.56,Ft=.16,Gt=B*(s-.012);Bi(E,[Gt,At-Ft,Pt],[Gt,At,Pt+Ft],[Gt,At+Ft,Pt],[Gt,At,Pt-Ft],(xt+it)%2?O:w,[0,At,Pt])}}let P=V(t.load||"#66793a");for(let B=0;B<6;B++){let xt=zt(q+.06,z-.1,B/6),it=zt(q+.06,z-.1,(B+1)/6),Pt=At=>.62*Math.sqrt(qe(Math.min(At,1-At)*4.8+.15));for(let At=0;At<9;At++){let Ft=G=>{let st=Math.PI*G/9;return[-Math.cos(st)*(s-.02),Math.pow(Math.sin(st),.6)]},Gt=Ft(At),at=Ft(At+1),Nt=Pt(B/6),X=Pt((B+1)/6);Bi(m.body,[Gt[0],_+Gt[1]*Nt,xt],[at[0],_+at[1]*Nt,xt],[at[0],_+at[1]*X,it],[Gt[0],_+Gt[1]*X,it],Dt(P,.9+.16*((B+At)%2)),[0,1.5,(xt+it)/2])}}for(let B of[q+.06,z-.1])m.body.box(ot,-s+.1,s-.1,_-.1,_+.22,B-.02,B+.02,Dt(P,.85));return E.box(ot,-s+.05,s-.05,r-.02,r+.42,p+.35,p+.5,w),m.tx.add([s-.14,r+.05,p+.34],[-s+.14,r+.05,p+.34],[-s+.14,r+.36,p+.34],[s-.14,r+.36,p+.34],ur(1)),E.box(ot,-s+.02,s-.02,W+.05,_,z-.02,z+.03,O),E.box(ot,-s+.12,s-.12,W+.62,_-.1,z+.03,z+.04,R),m.tx.add([-s+.15,W+.14,z+.045],[s-.15,W+.14,z+.045],[s-.15,W+.56,z+.045],[-s+.15,W+.56,z+.045],ur(0)),m.tx.add([-.7,W+1.02,z+.045],[.7,W+1.02,z+.045],[.7,W+1.42,z+.045],[-.7,W+1.42,z+.045],ur(2)),bh(m,{...i,y0:.72},z,.56,1.1),[{o:m,L:d,off:0,h:2.6}]}E.box(ot,-.5,.5,.95,1.12,p+3.9,p+5.1,f),E.box(ot,-s+.1,s-.1,r,r+.7,p+.9,p+1.9,Dt(x,1.02)),bh(m,{...i,y0:.72},d/2,.6,1.1);let k=Mh(),L=k.det,M=i.tr,C=-M/2,tt=M/2;for(let q of[-.5,.5])L.box(ot,q-.09,q+.09,.98,1.24,C+.2,tt-.05,u);let J=i.tx.map(q=>C+q);for(let q of[1,-1]){let z=(W,_)=>q>0?[W,_]:[-_,-W];for(let W of[.62,.85])L.box(ot,...z(s-.085,s-.035),W,W+.08,C+3.4,J[0]-.75,g);L.box(ot,...z(.64,.76),.2,1,C+2.6,C+2.75,u);for(let W of J)L.box(ot,...z(s-.42,s),1.1,1.14,W-.6,W+.6,f)}if(l==="cont"){let q=V(c[0]),z=1.28,W=3.98,_=1.22,I=(R,O,w)=>R>0?[_+O,_+w]:[-_-w,-_-O];k.body.box(ot,-_,_,z,W,C,tt,q,Dt(q,1.12));let Y=e?46:24;for(let R of[1,-1]){for(let P=0;P<Y;P++){let B=C+.25+(P+.5)*(M-.5)/Y;hc(L,R,_+.02,B-.06,B+.06,z+.14,W-.14,Dt(q,.82))}for(let P of[C,tt-.16])L.box(ot,...I(R,0,.03),z,W,P,P+.16,Dt(q,.7));for(let P of[z,W-.13])L.box(ot,...I(R,0,.03),P,P+.13,C,tt,Dt(q,.7));let O=R>0?[1.9,-4.6]:[-4.6,1.9],w=R>0?[-1,-4.2]:[-4.2,-1];k.tx.add([R*(_+.034),2.75,O[0]],[R*(_+.034),2.75,O[1]],[R*(_+.034),3.6,O[1]],[R*(_+.034),3.6,O[0]],ur(1)),k.tx.add([R*(_+.034),2.15,w[0]],[R*(_+.034),2.15,w[1]],[R*(_+.034),2.5,w[1]],[R*(_+.034),2.5,w[0]],ur(2))}for(let R of[-.8,-.25,.25,.8])L.box(ot,R-.02,R+.02,z+.1,W-.1,tt+.01,tt+.05,g);L.box(ot,-.01,.01,z,W,tt,tt+.015,f)}else{let q=e?24:14,z=t.lpg?1.15:.98,W=t.lpg?1.15:1.22,_=1.32+z,I=V(c[0]),Y=V(c[1]),R=[[C,.02],[C+.06,.62],[C+.22,.88],[C+.5,1],[tt-.5,1],[tt-.22,.88],[tt-.06,.62],[tt,.02]];for(let O=0;O<R.length-1;O++)for(let w=0;w<q;w++){let P=(it,Pt)=>{let At=it/q*6.2832;return[Math.sin(At)*W*R[Pt][1],_+Math.cos(At)*z*R[Pt][1],R[Pt][0]]},B=it=>{let Pt=it/q*6.2832,At=O<3?-.6:O>3?.6:0,Ft=1-Math.abs(At)*.4;return[Math.sin(Pt)*Ft,Math.cos(Pt)*Ft,At]},lt=Math.cos((w+.5)/q*6.2832),xt=lt<.02&&lt>-.4?Y:I;k.body.squad(P(w,O),P(w,O+1),P(w+1,O+1),P(w+1,O),B(w),B(w),B(w+1),B(w+1),xt)}for(let O of[1,-1]){let w=O*(W+.02),P=O>0?[2.6,-2.6]:[-2.6,2.6],B=O>0?[tt-.9,tt-1.9]:[tt-1.9,tt-.9];k.tx.add([w*.99,_+.1,P[0]],[w*.99,_+.1,P[1]],[w*.93,_+.5,P[1]],[w*.93,_+.5,P[0]],ur(1)),k.tx.add([w,_-.38,B[0]],[w,_-.38,B[1]],[w,_+.02,B[1]],[w,_+.02,B[0]],ur(2))}for(let O=0;O<5;O++){let w=C+1+O*(M-2)/4;L.box(ot,-.8,.8,1.2,1.5,w-.08,w+.08,u)}if(!t.lpg){L.box(ot,-.3,.3,_+z-.02,_+z+.05,C+.6,tt-.6,g);for(let O=0;O<4;O++)Fn(L,0,C+1.6+O*(M-3.2)/3,_+z,_+z+.16,.24,12,g,g)}for(let O of[-.22,.22])L.box(ot,O-.02,O+.02,1.2,_+z,tt+.02,tt+.06,g);for(let O=1.35;O<_+z;O+=.3)L.box(ot,-.22,.22,O,O+.03,tt+.02,tt+.06,g)}return bh(k,{...i,y0:.72},tt,.6,1.15),k.tx.add([-.3,.9,tt+.065],[.3,.9,tt+.065],[.3,1.08,tt+.065],[-.3,1.08,tt+.065],ur(0)),k.wh=J.map(q=>({z:q,x:s-.14,dual:1})),[{o:m,L:d,off:n/2-d/2,h:1.6},{o:k,L:M,off:-n/2+M/2,h:3.4}]}function yh(i,t,e,n){let s=V("#15181c"),r=V("#27313d"),o=(f,u,g)=>{for(let x of f)for(let p of[g,-g])i.box(t,x-u,x+u,0,u*2,p-.1,p+.1,s)},a=["#c0392b","#eceff1","#2e86c1","#7f8c8d","#2e2e33","#d9a520","#f4f4f2","#8a1f2b"],l=V(Mn(a,e)),c=(f,u,g)=>{for(let x of[u,-u])i.box(t,f-.02,f+.02,g,g+.14,x-.1,x+.1,V("#d8322b"))};if(n==="auto"){let f=V("#e9c21d"),u=V("#2c7a3a");return i.box(t,-1.25,1.2,.35,1,-.62,.62,u),i.box(t,-1.2,.75,1,1.72,-.6,.6,f),i.box(t,.72,1.05,1.02,1.6,-.5,.5,r),i.box(t,-1,.5,1.12,1.6,-.62,.62,r),o([-.8],.24,.5),i.box(t,.76,1.24,0,.48,-.07,.07,s),c(-1.26,.45,.6),[1.22,.3,.75]}if(n==="scoot"){i.box(t,-.75,.6,.35,.75,-.13,.13,l),i.box(t,.45,.65,.5,1.05,-.1,.1,l),i.box(t,.45,.52,1,1.06,-.35,.35,s);for(let f of[-.65,.68])i.box(t,f-.28,f+.28,0,.56,-.06,.06,s);return i.box(t,-.35,.05,.78,1.35,-.22,.22,V(Mn(mi,e))),i.box(t,-.28,0,1.38,1.66,-.13,.13,V(Mn(["#23272d","#c0392b","#eceff1"],e))),i.box(t,-.1,.35,.6,.8,-.2,.2,V("#2b3240")),e()<.5&&(i.box(t,-.75,-.4,.8,1.35,-.2,.2,V(Mn(mi,e))),i.box(t,-.7,-.44,1.38,1.62,-.12,.12,V("#1c1a1a"))),[.66,0,.85]}if(n==="car"||n==="jeep"){let f=n==="jeep",u=f?.25:0,g=f?2.15:1.95;i.box(t,-g,g,.3+u*.3,.9+u,-.82,.82,l);let x=[[-g+.15,.9+u],[g-.95,.9+u],[g-1.55,1.45+u*1.4],[-g+(f?.2:.7),1.45+u*1.4]],p=(v,D)=>Rn(t,x[v][0],x[v][1],D*(v<2?.76:.66)),m=Rn(t,0,1.1,0);return Bi(i,p(0,1),p(1,1),p(2,1),p(3,1),r,m),Bi(i,p(0,-1),p(1,-1),p(2,-1),p(3,-1),r,m),Bi(i,p(1,-1),p(1,1),p(2,1),p(2,-1),r,m),Bi(i,p(0,-1),p(0,1),p(3,1),p(3,-1),r,m),Bi(i,p(3,-1),p(3,1),p(2,1),p(2,-1),l,m),o([-g+.7,g-.75],f?.36:.31,.76),c(-g-.01,.62,.62+u),[g+.01,.6,.62+u]}if(n==="van")return i.box(t,-2.3,1.9,.35,2,-.85,.85,l),i.box(t,1.9,2.35,.35,1.2,-.82,.82,l),i.box(t,1.9,1.96,1.2,1.85,-.75,.75,r),i.box(t,-2.1,1.7,1.2,1.75,-.865,.865,r),o([-1.5,1.5],.34,.78),c(-2.31,.7,.7),[2.36,.6,.7];if(n==="bus"){let f=Mn([["#b8322c","#efe6d0"],["#f4f4f2","#2e86c1"],["#f4f4f2","#ee7d1f"],["#b8322c","#efe6d0"]],e);i.box(t,-5.4,5.4,.45,1.45,-1.22,1.22,V(f[0])),i.box(t,-5.4,5.4,1.45,3.05,-1.22,1.22,V(f[1])),i.box(t,-5.1,4.6,1.55,2.4,-1.235,1.235,r);for(let u=0;u<7;u++)i.box(t,-5+u*1.4,-4.9+u*1.4,1.55,2.4,-1.245,1.245,V(f[1]));return i.box(t,5.4,5.43,1.4,2.6,-1.1,1.1,r),o([-3.2,3],.48,1.08),c(-5.41,1,.8),[5.42,.9,.75]}let h=V(Mn(["#1f5fa8","#b8382e","#3c8a57","#e0a63a","#8c949e","#d9dde2"],e)),d=V(Mn(["#d97a1e","#eceff1","#c0392b","#2e6fb0"],e));if(e()<.3){for(let f=0;f<8;f++){let u=f/8*6.2832,g=(f+1)/8*6.2832,x=(p,m)=>Rn(t,m,1.95+Math.cos(p)*.9,Math.sin(p)*1.1);Bi(i,x(u,-4),x(g,-4),x(g,1.4),x(u,1.4),Dt(V("#d9dde2"),.9+.1*(f%2)),Rn(t,-1.3,1.95,0))}i.box(t,-4.02,-3.98,1.2,2.7,-.8,.8,V("#c9ced4")),i.box(t,-4,1.5,.8,1.05,-.6,.6,s)}else i.box(t,-4,1.5,.95,2.9+e()*.6,-1.15,1.15,h),i.box(t,-4,1.5,.78,.95,-1.1,1.1,s),i.box(t,-4.02,-4,1.1,2.6,-1,1,Dt(h,.8));return i.box(t,1.6,3.5,.6,2.6,-1.12,1.12,d),i.box(t,3.5,3.53,1.6,2.4,-1,1,r),i.box(t,2.2,3.2,1.65,2.35,-1.135,1.135,r),o([-3.1,-1.9,2.6],.48,1),c(-4.02,.9,.8),[3.52,.8,.9]}var Qo=(i,t="#0b6b3a",e=512,n=192)=>Ss(e,n,s=>{s.fillStyle=t,s.fillRect(0,0,e,n),s.strokeStyle="#ffffff",s.lineWidth=n*.03,s.strokeRect(n*.05,n*.05,e-n*.1,n*.9),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",i.forEach((r,o)=>Or(s,r,e/2,n*(o+.5+.12)/(i.length+.24),e-n*.3,n*.72/i.length))}),__=(i,t,e)=>Ss(96,128,n=>{n.fillStyle="#f4f2ea",n.fillRect(0,0,96,128),n.fillStyle=e,n.fillRect(0,0,96,44),n.fillStyle="#1b1b1e",n.textAlign="center",n.textBaseline="middle",Or(n,i,48,66,86,20),Or(n,String(t),48,102,80,36)}),y_=`.r3{position:fixed;inset:0;z-index:80;background:#0b1026;color:#fff;font-size:14px;line-height:1.4;font-weight:500;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion:reduce){.r3-l,.r3-p,.r3-h{transition:none}}`,Vp=[[0,"Chase","Follow from behind"],[1,"Front","What the driver sees"],[5,"Window","Window seat. Press again for the other side"],[2,"Side","From the side"],[7,"Wheels","Down by the wheels"],[6,"Passing","Stand beside the line and watch it go by"],[3,"Aerial","From the air"],[4,"Orbit","Turn all round it"]],v_={auto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7M8 19h9a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 8 13a3 3 0 0 0 0 6z"/></svg>',clear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v3M4.5 9l1.8 1.6M19.5 9l-1.8 1.6M8 21h8"/></svg>',rain:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 7 8a3 3 0 0 0 0 6zM8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/></svg>',fog:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10a3 3 0 0 0 .3-6A5.5 5.5 0 0 0 7 6a2.5 2.5 0 0 0 0 5zM4 15h16M6 19h12"/></svg>'},M_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',b_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',S_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',w_=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function nb(i){let t=i.get(),e=i.q,n=document.createElement("div");n.className="r3",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","3D ride: "+t.name),n.innerHTML=`<style>${y_}</style><canvas tabindex="0" role="img" aria-label="3D view of the ride. Drag, or use the arrow keys, to look around."></canvas>
   <div class="r3-p r3-t"><button type="button" class="r3-i" data-x aria-label="Leave 3D" title="Leave 3D (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><div><b>${w_(t.name)}</b><small data-rt></small></div></div>
   <div class="r3-p r3-d"><button type="button" data-i aria-pressed="true" aria-label="Trip details" title="Trip details"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg><span>Details</span></button><button type="button" data-wx></button><button type="button" data-dn></button></div>
   <div class="r3-p r3-x" data-dt><p data-st></p><div class="r3-k"><svg class="r3-m" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60A50 50 0 0 1 110 60"/><path data-g d="M10 60A50 50 0 0 1 110 60" pathLength="100" stroke-dasharray="0 100"/><line data-h x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="5"/></svg><span data-mx></span><div><small>Quest done</small><b data-q></b></div></div>
    <div class="r3-e"><span data-a></span><span data-b></span></div><div class="r3-e"><span data-tr></span></div><div class="r3-e"><span data-al></span></div><div class="r3-e"><span>Passing</span><span data-ld></span></div><button type="button" data-tt><span>Timetable, every stop</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="r3-p r3-b"><div class="r3-g" aria-hidden="true"><i data-f></i><span data-tk></span></div><div class="r3-v"><b data-v>0</b><small>km/h</small></div><div class="r3-n"><small data-nl></small><b data-nx></b></div>
    <div class="r3-c" role="group" aria-label="Camera">${Vp.map(([b,y,T])=>`<button type="button" data-c="${b}" aria-pressed="${!b}" title="${T}">${y}</button>`).join("")}</div></div>
   <div class="r3-h" aria-hidden="true">${e.phone?"Tap":"Click"} again to show the controls</div>
   <div class="r3-l" role="status">${i.road?"Building the road\u2026":"Building the line\u2026"}</div>`,document.body.appendChild(n);let s=b=>n.querySelector(b),r=s("canvas"),o;try{o=new uh({canvas:r,antialias:!e.saver,powerPreference:e.saver?"low-power":"default"})}catch(b){throw n.remove(),b}let a=i.hsr||null,l=i.road||null,c=i.metro||a?10.4:0,h=l?45:i.metro?62:130,d=l?-.3:-.9-c,f=l?h_:F2,u=i.unit?Z2(i.unit):null;u&&(u.c=i.unit.c);let g=e.saver?.35:e.phone?.65:1,x=e.saver?720:1200,p=e.saver?360:600;l&&(l.K=jo[l.kind]||jo.ord,l.truck=!!l.K.truck,l.city=/city/.test(l.kind)),B2(a&&a.nose,a&&!a.semi,a&&a.dd),o.outputColorSpace=Mi,o.shadowMap.enabled=!e.saver,o.shadowMap.type=jr;let m=new Pa,v=new Ai(50,1,.3,4200);m.fog=new Ia("#bcd3e6",220,e.saver?680:1080);let D=new Ga("#dcebff","#8b8468",1.5),E=new qa("#fff2dc",2.6),k=new Wa("#fff3d6",0,220,.27,1,1);if(m.add(D,E,E.target,k,k.target),!e.saver){let b=e.phone?1024:2048;E.castShadow=!0,E.shadow.mapSize.set(b,b),E.shadow.bias=-6e-4,E.shadow.normalBias=.06,E.shadow.camera.near=10,E.shadow.camera.far=700}let L={top:{value:new Xe},hor:{value:new Xe},sunC:{value:new Xe},sd:{value:new Bt(0,1,0)},md:{value:new Bt(-.45,.42,-.78).normalize()},nt:{value:0},tm:{value:0}},M=new un(new ka(3800,32,20),new Ji({uniforms:L,side:bi,depthWrite:!1,fog:!1,defines:e.saver?{}:{CL:1},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sd,md;uniform float nt,tm;
     float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));
      float s=max(dot(v,sd),0.);c+=sunC*(pow(s,900.)*1.6+pow(s,9.)*.22)*(1.-nt);
      #ifdef CL
      if(v.y>.02){vec2 p=v.xz/(v.y+.14)*1.5+vec2(tm*.006,0.);float k=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;k=smoothstep(.52,.8,k)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.2,nt),k*mix(.75,.3,nt));}
      #endif
      float m=dot(v,md);c=mix(c,vec3(.96,.95,.88),smoothstep(.99955,.9997,m)*nt);c+=vec3(.5,.6,.85)*pow(max(m,0.),260.)*.35*nt;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
     }`}));M.renderOrder=-10,M.frustumCulled=!1,m.add(M);let C=(()=>{let b=Sh(11),y=[];for(let A=0;A<900;A++){let Tt=b()*6.2832,Ct=.06+b()*.94,Wt=Math.sqrt(1-Ct*Ct);y.push(Math.cos(Tt)*Wt*3600,Ct*3600,Math.sin(Tt)*Wt*3600)}let T=new Bn;T.setAttribute("position",new sn(y,3));let F=new Bo(T,new Kr({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));return F.renderOrder=-9,F.frustumCulled=!1,F})();m.add(C);let tt=(()=>{let b=new Bn,y=180,T=[],F=[];for(let Tt=0;Tt<=y;Tt++){let Ct=Tt/y*6.2832;if(T.push(Math.sin(Ct)*1500,-1,Math.cos(Ct)*1500,Math.sin(Ct)*1500,.2+$o(Math.cos(Ct)*5+20,Math.sin(Ct)*5+20),Math.cos(Ct)*1500),Tt<y){let Wt=Tt*2;F.push(Wt,Wt+1,Wt+2,Wt+1,Wt+3,Wt+2)}}b.setAttribute("position",new sn(T,3)),b.setIndex(F);let A=new un(b,new Kn({color:"#88aaaa",fog:!1,side:Ui,depthWrite:!1}));return A.frustumCulled=!1,A.renderOrder=-8,A})(),J=(()=>{let b=tt.geometry.attributes.position.array,y=[],T=[],F=180;for(let Ct=0;Ct<=F;Ct++){let Wt=b[Ct*6],K=b[Ct*6+2],Kt=b[Ct*6+4],Jt=.6+.07*fr(Ct*1.3,5);if(y.push(Wt*.999,Math.min(Kt,Jt),K*.999,Wt*.999,Math.max(Kt,Jt*0+Math.min(Kt,Jt)),K*.999),Ct<F){let ce=Ct*2;T.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2)}}let A=new Bn;A.setAttribute("position",new sn(y,3)),A.setIndex(T);let Tt=new un(A,new Kn({color:"#ffffff",fog:!1,side:Ui,depthWrite:!1}));return Tt.frustumCulled=!1,Tt.renderOrder=-7,Tt.visible=!1,Tt})();m.add(tt,J);let q=s_(),z=l_(),W=new ns({vertexColors:!0}),_=new Kn({vertexColors:!0}),I=new ns({map:q}),Y=new Fo({color:"#3a4048"}),R=new or({vertexColors:!0,roughness:.42,metalness:.08}),O=new Kn({vertexColors:!0,transparent:!0,blending:Pr,depthWrite:!1,fog:!1}),w=new or({vertexColors:!0,roughness:.07,metalness:.35}),P=new Kn({color:"#ffffff"}),B=new Kn({color:"#4a1a1c"}),lt=new Kr({map:z,color:"#ffe3a8",size:5,transparent:!0,blending:Pr,depthWrite:!1}),xt=new Kn({color:"#ffca7a",transparent:!0,opacity:0,blending:Pr,depthWrite:!1}),it=new Kn({color:"#ffffff"}),Pt=new Kn({vertexColors:!0,side:Ui}),At=new Kn({color:"#ff3333"}),Ft=new Kn({color:"#ff3333"}),Gt=new Kn({color:"#b0641c"}),at=[];if(q.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),!e.saver){let b=o_();R.envMap=w.envMap=b,R.roughness=.34}let Nt=[[-1e9,"nh2"]],X=null,G="",st="",ct=1e3,Rt=[],St=[],_t=[],Et=[],ft=[],Ut=[],ee=0;function wt(){st=t.key,Ri=-1,Cn={i:-1,ti:-1e3,T:0},ct=1e3*Math.min(1,(a?320:l?95:150)/(t.tot/Math.max(.01,t.Lh||1))),Rt=t.st.map(T=>({s:T[2]*ct,en:T[0],mr:T[1],tag:T[3]})),l&&(Nt=(t.rb&&t.rb.length?t.rb:[[0,"nh2"]]).map(T=>[T[0]*ct,ro[T[1]]?T[1]:"nh2"]),Nt[0][0]=-1e9,ne=NaN),St=t.rg.map(T=>[T[0]*ct,Ki[N2[T[1]]||T[1]]||Ki.plains]);let b=T=>Rt.reduce((F,A)=>Math.abs(A.s-T)<Math.abs(F-T)?A.s:F,-1e9),y=T=>{let F=b((T[0]+T[1])/2);return F<T[0]+(T[1]-T[0])/2?T[0]=Math.max(T[0],F+h+(l?75:190)):T[1]=Math.min(T[1],F-h-(l?75:190)),T};if(l){let T=(t.rx||[]).map(F=>{let A=/tunnel|uwt/.test(F[2]),Tt=(F[0]+F[1])/2*ct,Ct=qe((F[1]-F[0])*ct,A?170:F[2]==="bridge"?60:130,A||F[2]==="elev"?9e3:700);return[A,F,y([Tt-Ct/2,Tt+Ct/2])]}).filter(F=>F[2][1]-F[2][0]>50);Et=T.filter(F=>F[0]).map(([,F,A])=>[A[0],A[1],(F[3]||"").split(" \xB7 ")[0],F[1]-F[0]]),_t=T.filter(F=>!F[0]).map(([,F,A])=>{let Tt=F[2]==="bridge"||/river|creek|sea|setu|lake/i.test(F[3]||"");return[A[0],A[1],Tt?11:8,Tt?"c":"f",F[3]||"",Tt?50:110]}).sort((F,A)=>F[0]-A[0]),_t=_t.filter((F,A)=>!Et.some(Tt=>Tt[1]>F[0]-F[5]-40&&Tt[0]<F[1]+F[5]+40)&&!(A&&_t[A-1][1]+_t[A-1][5]+F[5]+10>F[0])),ft=[]}else Et=(t.tn||[]).map(T=>{let F=(T[0]+T[1])/2*ct,A=Math.max(170,(T[1]-T[0])*ct);return y([F-A/2,F+A/2,T[2],T[1]-T[0]])}).filter(T=>T[1]-T[0]>120),_t=(t.br||[]).filter(T=>!c||T[2]).map(T=>{let F=T[3]||"",A=F&&F!=="Chenab Bridge",Tt=T[2]?F?A?"v":"a":"r":"m",Ct=Tt==="m"?qe(T[1]*2e3,24,60):A?T[1]*2e3:qe(T[1]*1e3,160,900);return y([T[0]*ct-Ct/2,T[0]*ct+Ct/2,{m:5,r:15,v:F==="Panval viaduct"?60:38,a:130}[Tt],Tt,F,Tt==="m"?14:Tt==="r"?70:Tt==="v"?90:220])}).filter(T=>T[1]-T[0]>20&&!Et.some(F=>F[1]>T[0]-T[5]-30&&F[0]<T[1]+T[5]+30)).sort((T,F)=>T[0]-F[0]),ft=(t.gt||[]).map(T=>T*ct).filter(T=>Math.abs(b(T)-T)>h+120&&!Et.some(F=>T>F[0]-90&&T<F[1]+90)&&!_t.some(F=>T>F[0]-F[5]-30&&T<F[1]+F[5]+30));t.rg.forEach((T,F)=>{let A=T[0]*ct,Tt=(F+1<t.rg.length?t.rg[F+1][0]:t.tot)*ct;if(!(Tt-A<500)){if(T[1]==="subsea"){let Ct=y([A+150,Tt-150,"Undersea tunnel",(Tt-A)/ct]);Ct[1]-Ct[0]>200&&Et.push(Ct)}else if(T[1]==="ocean"){let Ct=y([A+120,Tt-120,15,"o","Sea bridge",90]);Ct[1]-Ct[0]>200&&(_t=_t.filter(Wt=>Wt[1]<Ct[0]-160||Wt[0]>Ct[1]+160),_t.push(Ct),ft=ft.filter(Wt=>Wt<Ct[0]-150||Wt>Ct[1]+150))}}}),Et=Et.filter(T=>!_t.some(F=>F[3]==="o"&&T[1]>F[0]-140&&T[0]<F[1]+140)),Ut=[],he=null,t.st.forEach((T,F)=>{T[0]==="Agra"&&Ut.push([T[2]*ct+700,-330,"taj"],[T[2]*ct-900,-330,"taj"])}),ee=an(t.st.length,Math.round(t.tot*10))*1e6|0;{let T=t.st[t.st.length-1];P.map&&P.map.dispose(),P.map=a_(T[0],T[1]),P.needsUpdate=!0}s("[data-tk]").innerHTML=t.st.slice(1,-1).map(T=>`<u style="left:${(T[2]/t.tot*100).toFixed(2)}%"></u>`).join(""),G=t.st[0][0]+" \u2192 "+t.st[t.st.length-1][0],s("[data-rt]").textContent=G}let Lt=b=>{let y=0;for(;y<St.length-1&&St[y+1][0]<=b;)y++;let T=St[y][1],F=St[y+1],A=St[y-1],Tt=280;return F&&F[0]-b<Tt?[T,F[1],.5*(1-(F[0]-b)/Tt)]:A&&b-St[y][0]<Tt?[T,A[1],.5*(1-(b-St[y][0])/Tt)]:[T,T,0]},H=(b,y)=>zt(b[0][y],b[1][y],b[2]),he=null,Se=[],ue=[],ie=[],Ge=b=>{let y=Math.floor(b/100);if(y!==he){he=y;let T=y*100-240,F=T+580;Se=Et.filter(A=>A[1]>T&&A[0]<F),ue=_t.filter(A=>A[1]+A[5]>T&&A[0]-A[5]<F),ie=ft.filter(A=>A>T&&A<F)}},fe=b=>{Ge(b);let y=0;for(let T of ue)y=Math.max(y,vn(T[0]-T[5],T[0]+T[5]*.12,b)*(1-vn(T[1]-T[5]*.12,T[1]+T[5],b)));return y},Re=(b,y=0)=>{for(let T of Et)if(b>T[0]-y&&b<T[1]+y)return T;return null},Z=(b,y)=>{let T=1-Math.abs(2*fr(b,y)-1),F=1-Math.abs(2*fr(b*2.1+9,y*2.1+4)-1);return Math.pow(T*.68+F*.32,1.6)};function S(b,y,T){T=T||Lt(b),Ge(b);let F=Math.abs(y),A=H(T,"r"),Tt=H(T,"l"),Ct=H(T,"sea"),Wt=H(T,"mt"),K=H(T,"tc"),Kt=H(T,"lag"),Jt=d,ce=0,se=null;l&&(se=Q(b),ce=1-vn(60,130,re(b)[0]));let ae=l?se.XR+2+6*ce:13,le=l?zt(14,40,ce)-Math.min(0,se.XL+6):31;if(y>ae?Jt+=vn(ae,(A>40?190:130)+ae-13,y)*A*(.25+1.1*$o(b/210,y/170+3)):y<-le&&(Jt+=vn(le,Tt<0?170:150,F)*Tt*(.25+1.1*$o(b/230+40,y/180))),F>330&&(Jt+=vn(330,820,F)*H(T,"far")*$o(b/420+9,y/400)*(y>0?1-Ct:1)),Wt&&F>95&&(Jt+=vn(95,560,F)*Wt*Z(b/560+(y<0?31:0),y/430+(y<0?17:0))*(y>0?1-Ct:1)),K&&Jt>12){let de=Jt/42,me=Math.floor(de);Jt=zt(Jt,(me+vn(.45,.95,de-me))*42,K)}if(Ct&&y>32){let de=l?y-Math.max(0,se.XR-22):y;Jt=zt(Jt,-6-c,vn(34,60+14*fr(b/70,5),de)*Ct)}if(Kt&&y<-36&&(Jt=zt(Jt,-4.5-c,vn(38,52+10*fr(b/60,8),F)*(1-vn(150,175+30*fr(b/90,3),F))*Kt)),!(Ct>.3&&y>30))for(let de of ie){let me=(1-vn(7,34,Math.abs(b-de)))*(1-vn(70,170,F));me&&(Jt=zt(Jt,-.9-c,me))}if(ue.length){let de=fe(b);if(de){let me=15,De=0;for(let on of ue)b>on[0]-on[5]&&b<on[1]+on[5]&&(me=on[2],De=on[3]==="o");Jt=zt(Jt,-me+(F>300&&!De?6:0)+(me>20?F*.12*(.4+$o(b/90,y/90)):0),de)}}for(let de of Se){let me=Math.max(de[0]-b,b-de[1]);if(me>130)continue;let De=1-.55*vn(60,330,F),on=me<=0?17+Math.min(70,-me*.3)*(.45+$o(b/90,y/90)):17,Zn=me<=0?1:1-vn(0,130,me),An=zt(Jt,Math.max(Jt,on*De),Zn);if(l){let Jn=se.XL-2.5,Gn=se.XR+2.5;Jt=me<=0?An:y<Jn?zt(Jt,An,qe((Jn-y)/7)):y>Gn?zt(Jt,An,qe((y-Gn)/7)):Jt}else Jt=me<=0?An:y<-6.4?zt(Jt,An,qe((-6.4-y)/7.6)):y>11.2?zt(Jt,An,qe((y-11.2)/6.8)):Jt}return Jt}let pt=new Map;function rt(b,y,T,F){let A=cc(y),Tt=Math.hypot(1,A);return[so(y)-b.cx+T/Tt,F,-(y-b.s0)+T*A/Tt]}function yt(b,y,T,F,A=0){let Tt=rt(b,y,T,F),Ct=Math.atan2(cc(y),1)+A;return{x:Tt[0],y:Tt[1],z:Tt[2],rx:Math.cos(Ct),rz:Math.sin(Ct)}}function Xt(b,y,T,F,A,Tt,Ct,Wt=15){let K=Math.max(1,Math.ceil((F-T)/Wt));for(let Kt=0;Kt<K;Kt++){let Jt=zt(T,F,Kt/K),ce=zt(T,F,(Kt+1)/K);b.quad(rt(y,ce,...A),rt(y,ce,...Tt),rt(y,Jt,...Tt),rt(y,Jt,...A),Ct)}}let Me=V("#8d959e"),Qt=b=>{let y=b.n*b.w-b.w/2,T=y+b.m;return[-b.w/2,y,T,T+b.n*b.w,b.l,b.w]},ne=NaN,xe=null;function Q(b){if(b===ne)return xe;let y=0;for(;y<Nt.length-1&&Nt[y+1][0]<=b;)y++;let T=ro[Nt[y][1]],F=Nt[y+1],A=Nt[y-1],Tt=T,Ct=0;F&&F[0]-b<40?(Tt=ro[F[1]],Ct=.5*(1-(F[0]-b)/40)):A&&b-Nt[y][0]<40&&(Tt=ro[A[1]],Ct=.5*(1-(b-Nt[y][0])/40));let Wt=Qt(T),K=Ct?Qt(Tt):Wt,Kt=Wt.map((Jt,ce)=>zt(Jt,K[ce],Ct));return ne=b,xe={L:Kt[0],OR:Kt[1],OL:Kt[2],OE:Kt[3],sh:Kt[4],w:Kt[5],A:T,ty:Nt[y][1],XL:Kt[0]-Kt[4],XR:Kt[3]+Kt[4],t:Ct}}let re=b=>{let y=1e9,T=null;for(let F of Rt){let A=Math.abs(F.s-b);A<y&&(y=A,T=F)}return[y,T]},$t=b=>/toll/i.test(b.en)||!l.city&&/check ?naka/i.test(b.en)?"toll":l.truck?"truck":b.tag||/mall|dhaba|food/i.test(b.en)?"food":"bus";function ve(b,y,T,F,A,Tt,Ct,Wt,K,Kt,Jt,ce,se){let ae=!e.saver,le=(U,et,vt,Mt,$,ut=y,gt=T,nt=F,mt=15)=>{let dt=Math.max(1,Math.ceil((gt-ut)/mt)),oe=(te,bt)=>typeof te=="function"?te(bt):te;for(let te=0;te<dt;te++){let bt=zt(ut,gt,te/dt),Vt=zt(ut,gt,(te+1)/dt),Ht=Q(bt),It=Q(Vt),Yt=rt(b,Vt,oe(et,It),oe(Mt,It)),be=rt(b,Vt,oe(U,It),oe(vt,It)),Ae=rt(b,bt,oe(U,Ht),oe(vt,Ht)),Ve=rt(b,bt,oe(et,Ht),oe(Mt,Ht));nt.quad(Yt,be,Ae,Ve,typeof $=="function"?$(Q((bt+Vt)/2),(bt+Vt)/2):$)}},de=(U,et,vt,Mt,$,ut,gt)=>le(U,et,vt,vt,Mt,$,ut,gt),me=(U,et,vt,Mt,$,ut,gt,nt,mt,dt=F)=>dt.box(yt(b,U,et,0),vt,Mt,$,ut,gt,nt,mt),De=(U,et,vt,Mt,$,ut,gt)=>{ce(U);let nt=ce(new ns({map:U,emissive:"#ffffff",emissiveMap:U,emissiveIntensity:0})),mt=new un(ce(new Zi(et,vt)),nt),dt=yt(b,Mt,$,0);return at.push(nt),mt.rotation.y=gt-Math.atan2(dt.rz,dt.rx),mt.position.set(dt.x,ut,dt.z),b.g.add(mt),mt},on=(U,et,vt,Mt=8)=>{let $=yt(b,U,et,0),ut=V("#8a929b");F.box($,-.08,.08,0,Mt,-.08,.08,ut),F.box($,vt>0?0:-2.2,vt>0?2.2:0,Mt-.1,Mt+.02,-.05,.05,ut),A.box($,vt>0?1.4:-2.3,vt>0?2.3:-1.4,Mt-.2,Mt-.1,-.16,.16,[1,.9,.68]),Ct.push(...rt(b,U,et+vt*1.85,Mt-.3))},Zn=(U,et,vt=0)=>{for(let Mt=Math.ceil((y-vt)/U)*U+vt;Mt<T;Mt+=U)et(Mt,Q(Mt))},An=(U,et=0)=>Re(U,et),Jn=U=>fe(U)>.02,Gn=U=>Wt.find(et=>Math.abs(et.s-U)<h+12),ai=V("#e9e6dc"),Wi=V("#eeb82e"),Ln=V("#c4c0b8"),Ts=V("#22252a"),$n=V("#9aa2ab"),fo=V("#6f8f46");de(U=>U.XL,U=>U.L,-.025,U=>V(U.A.sh)),de(U=>U.OE,U=>U.XR,-.025,U=>V(U.A.sh));let Vn=(U,et)=>Dt(V(U.A.c),.95+an(Math.round(et),3)*.1);de(U=>U.L,U=>U.OR,0,Vn),de(U=>U.OL,U=>U.OE,0,Vn),le(U=>U.XL-1.5,U=>U.XL,-.4,-.025,U=>Dt(V(U.A.sh),.85)),le(U=>U.XR,U=>U.XR+1.5,-.025,-.4,U=>Dt(V(U.A.sh),.85));for(let U=0;U<ri;U++){let et=y+U*15,vt=et+15,Mt=Q(et+7.5),$=Mt.A,ut=.03;if(!$.ln)continue;let gt=(nt,mt,dt)=>de(oe=>nt(oe)-mt/2,oe=>nt(oe)+mt/2,ut,dt,et,vt);$.ln>1&&(gt(nt=>nt.L+.14,.12,ai),gt(nt=>nt.OE-.14,.12,ai)),$.m&&(gt(nt=>nt.OR-.14,.12,Wi),gt(nt=>nt.OL+.14,.12,Wi)),$.ln===3&&(gt(nt=>nt.OR-.1,.1,Wi),gt(nt=>nt.OR+.1,.1,Wi))}Zn(9,(U,et)=>{if(!et.A.ln||et.t>.3)return;let vt=Mt=>F.up(rt(b,U,Mt-.07,.03),rt(b,U,Mt+.07,.03),rt(b,U+3,Mt+.07,.03),rt(b,U+3,Mt-.07,.03),ai);!et.A.m&&et.A.ln!==3&&vt(et.OR);for(let Mt=1;Mt<et.A.n;Mt++)vt(et.L+Mt*et.w),vt(et.OL+Mt*et.w)});for(let U=0;U<ri;U++){let et=y+U*15,vt=et+15,Mt=Q(et+7.5),$=Mt.A;if(Mt.OL-Mt.OR<.7)continue;let ut=(mt,dt,oe,te)=>de(mt,dt,oe,te,et,vt),gt=mt=>mt.OR,nt=mt=>mt.OL;if($.rail){if(ut(gt,nt,.02,Dt(V($.sh),.95)),$===ro.nh8){let mt=dt=>(dt.OR+dt.OL)/2;le(dt=>mt(dt)-.3,dt=>mt(dt)-.12,0,.9,Ln,et,vt),le(dt=>mt(dt)+.12,dt=>mt(dt)+.3,.9,0,Ln,et,vt),ut(dt=>mt(dt)-.12,dt=>mt(dt)+.12,.9,Dt(Ln,1.05))}}else le(gt,gt,0,.24,Ln,et,vt),le(nt,nt,.24,0,Ln,et,vt),ut(gt,dt=>dt.OR+.25,.24,Ln),ut(dt=>dt.OL-.25,nt,.24,Ln),ut(dt=>dt.OR+.25,dt=>dt.OL-.25,.24,$.m>2?fo:Dt(Ln,.9))}Wt.some(U=>$t(U)==="toll")||Zn(5,(U,et)=>{let vt=et.OL-et.OR,Mt=(et.OR+et.OL)/2;if(!(vt<.7||An(U,4)||Jn(U)&&vt>2)){if(vt>2&&!et.A.rail){if(K()<.9){let $=rt(b,U+K()*2,Mt+(K()-.5)*.8,.75);Gs(F,...$,.8+K()*.4,.6+K()*.35,Dt(V(Mn(Kt.lf,K)),.95+K()*.2),K),K()<.5&&Gs(F,$[0]+.3,$[1]+.45,$[2],.38,.25,V(Mn(["#d9487d","#e8e4da","#e07a3a"],K)),K)}}else if(vt<2){for(let $=0;$<4;$++){let ut=yt(b,U+$*1.25,Mt,.24);F.box(ut,-.03,.03,0,.95,-.03,.03,V("#2f7a4a"))}le($=>($.OR+$.OL)/2-.02,$=>($.OR+$.OL)/2-.02,1,1.08,V("#2f7a4a"),U,U+5),le($=>($.OR+$.OL)/2+.02,$=>($.OR+$.OL)/2+.02,1.08,1,V("#2f7a4a"),U,U+5)}}});let j=(U,et,vt,Mt)=>{le($=>U($)+(et>0?.05:-.05),$=>U($)+(et>0?.05:-.05),...et>0?[.78,.48]:[.48,.78],$n,vt,Mt),le($=>U($)-(et>0?.03:-.03),$=>U($)-(et>0?.03:-.03),...et>0?[.48,.78]:[.78,.48],Dt($n,.75),vt,Mt)};for(let U=0;U<ri;U++){let et=y+U*15,vt=et+15,Mt=et+7.5,$=Q(Mt);if(!$.A.rail||An(Mt,12)||Jn(Mt))continue;let ut=[];Gn(Mt)||ut.push([gt=>gt.XL-.3,1],[gt=>gt.XR+.3,-1]),$.ty==="acx"&&ut.push([gt=>gt.OR+.6,-1],[gt=>gt.OL-.6,1]);for(let[gt,nt]of ut){j(gt,nt,et,vt);for(let mt=0;mt<(ae?4:2);mt++)me(et+2+mt*3.75,gt($),-.05,.05,-.3,.8,-.05,.05,Dt($n,.7))}}for(let U=0;U<ri;U++){let et=y+U*15,vt=et+15,Mt=et+7.5,$=Q(Mt);if(!(An(Mt,10)||Jn(Mt))){if($.ty==="city"){let ut=V("#b4aca0");Gn(Mt)||de(gt=>gt.XL-13.5,gt=>gt.XL-3,-.06,Dt(V("#9d968a"),1),et,vt);for(let gt of[1,0]){if(gt&&Gn(Mt))continue;let nt=gt?dt=>dt.XL-3:dt=>dt.XR,mt=gt?dt=>dt.XL:dt=>dt.XR+3;de(nt,mt,.17,ut,et,vt),le(gt?mt:nt,gt?mt:nt,...gt?[.17,-.02]:[-.02,.17],Ln,et,vt),le(gt?nt:mt,gt?nt:mt,...gt?[-.4,.17]:[.17,-.4],Ln,et,vt);for(let dt=0;dt<(ae?8:0);dt++){let oe=et+dt*1.875,te=gt?bt=>bt.XL+.005:bt=>bt.XR-.005;le(te,te,...gt?[.17,-.02]:[-.02,.17],dt%2?Ts:Wi,oe,oe+1.875),de(gt?bt=>bt.XL-.28:bt=>bt.XR,gt?bt=>bt.XL:bt=>bt.XR+.28,.18,dt%2?Ts:Wi,oe,oe+1.875)}}for(let gt=0;gt<(ae?3:1);gt++){let nt=K()<.5;if(nt&&Gn(Mt))continue;let mt=nt?$.XL-.8-K()*1.8:$.XR+.8+K()*1.8;ks(F,yt(b,et+K()*15,mt,.17,K()*6.28),K)}}else if($.ty==="ghat"&&!Gn(Mt))for(let ut=0;ut<6;ut++)for(let gt of H(Jt,"l")<0?[$.XL-.35]:[$.XL-.35,$.XR+.35])me(et+1.25+ut*2.5,gt,-.2,.2,-.5,.72,-.85,.85,ut&1?ai:Ts)}}for(let U of["city","nh6","nh8"])Zn(ro[U].lamp,(et,vt)=>{if(vt.ty!==U||An(et,4)||vt.OL-vt.OR<.7||Wt.some($=>$t($)==="toll"&&Math.abs($.s-et)<30))return;let Mt=(vt.OR+vt.OL)/2;on(et,Mt,-1,U==="city"?8:10),on(et,Mt,1,U==="city"?8:10)});Zn(45,(U,et)=>{if(!et.A.pole||An(U,20)||Jn(U)||An(U+45,20))return;let vt=et.XR+4.2,Mt=S(U,vt),$=V("#9c968a"),ut=Q(U+45),gt=ut.XR+4.2,nt=S(U+45,gt);if(me(U,vt,-.11,.11,Mt-.5,Mt+8,-.11,.11,$),me(U,vt,-.9,.9,Mt+7.4,Mt+7.52,-.05,.05,$),!Jn(U+45)&&ut.A.pole)for(let mt of[-.8,0,.8])for(let dt=0;dt<4;dt++){let oe=te=>rt(b,U+45*te,zt(vt,gt,te)+mt,zt(Mt,nt,te)+7.6-2.4*te*(1-te));Tt.push(...oe(dt/4),...oe((dt+1)/4))}}),Kt.tr>6&&Zn(17,(U,et)=>{if(!/state|nh2|pukka|single/.test(et.ty)||An(U,12)||Jn(U)||Gn(U)||K()<.35)return;let vt=et.XR+2+K()*1.2,Mt=rt(b,U+K()*5,vt,S(U,vt)-.1);if(kp(F,...Mt,Kt,K()<Kt.palm*.4,K,!1),!Kt.pine)for(let[$,ut]of[[0,"#f2efe6"],[.5,"#b8322c"],[.9,"#f2efe6"]])F.box({...ot,x:Mt[0],y:Mt[1],z:Mt[2]},-.27,.27,$+.1,$+.5,-.27,.27,V(ut))});let jt=U=>Rt.find(et=>et.s>U+60)||Rt[Rt.length-1];Zn(ct*(ct>400?1:Math.ceil(700/ct)),(U,et)=>{if(U<ct*.5||An(U,6)||Jn(U)||Gn(U))return;let vt=jt(U),Mt=et.XL-(et.ty==="city"?3.4:1.1),$=/nh|acx/.test(et.ty)?"#f2c230":et.ty==="pukka"||et.ty==="single"?"#ff8a1a":"#2e9d4a";me(U,Mt,-.32,.32,-.5,.92,-.14,.14,ai),me(U,Mt,-.33,.33,.62,.93,-.145,.145,V($)),De(__(vt.en,Math.max(1,Math.round((vt.s-U)/ct)),$),.64,.86,U-.16,Mt,.47,0)}),Zn(3600,(U,et)=>{if(An(U,60)||An(U+120,60)||Jn(U)||Gn(U))return;let vt=Rt.indexOf(jt(U)),Mt=Rt.slice(vt,vt+2).map($=>$.en+"   "+Math.max(1,Math.round(($.s-U)/ct)));if(et.A.n>1){let $=V("#5c7a68"),ut=et.XL-.9,gt=(et.OR+et.OL)/2,nt=6.1;for(let te of[ut,gt])me(U,te,-.16,.16,-.5,nt+2.3,-.16,.16,$);for(let te of[nt+.2,nt+1.9])le(()=>ut,()=>gt,te,te,$,U-.1,U+.1);let mt=yt(b,U,0,0);for(let te of[nt,nt+1.9])F.box(mt,ut,gt,te,te+.16,-.12,.12,$);let dt=(ut+gt)/2,oe=Math.min(7,(gt-ut)*.75);F.box(mt,dt-oe/2-.05,dt+oe/2+.05,nt-.1,nt+2.35,-.1,.14,$),De(Qo(Mt,"#0b6b3a",768,256),oe,2.4,U-.16,dt,nt+1.12,0)}else{let $=et.XL-2;for(let ut of[-1.1,1.1])me(U,$+ut,-.05,.05,-.5,3.3,-.05,.05,$n);me(U,$,-1.45,1.45,1.95,3.3,.02,.06,$n),De(Qo(Mt,"#0b6b3a",512,224),2.8,1.26,U,$,2.63,0)}},2100);for(let U of _t){let et=U[5],vt=Math.max(U[0]-et,y),Mt=Math.min(U[1]+et,T);if(Mt<=vt)continue;let $=mt=>mt.XL-.1,ut=mt=>mt.XR+.1,gt=U[3]==="f",nt=(mt,dt)=>{le(mt,mt,...dt>0?[.95,-.03]:[-.03,.95],Ln,vt,Mt);let oe=te=>mt(te)-dt*.28;le(oe,oe,...dt>0?[-1.5,.95]:[.95,-1.5],Dt(Ln,.93),vt,Mt),de(dt>0?oe:mt,dt>0?mt:oe,.95,Dt(Ln,1.06),vt,Mt)};nt($,1),nt(ut,-1),le(mt=>ut(mt)+.28,mt=>$(mt)-.28,-1.5,-1.5,Dt(Ln,.6),vt,Mt);for(let mt=Math.ceil(vt/6)*6;mt<Mt;mt+=6){let dt=Q(mt),oe=Math.min(S(mt,dt.XL-1),S(mt,dt.XR+1));if(oe>-3.4){let te=bt=>bt;for(let[bt,Vt]of[[dt.XL-.38,-1],[dt.XR+.38,1]]){let Ht=Q(Math.min(Mt,mt+6)),It=Vt<0?Ht.XL-.38:Ht.XR+.38;le(()=>te(bt),()=>te(bt),...Vt<0?[-4,-1.4]:[-1.4,-4],Dt(Ln,.88),mt,Math.min(Mt,mt+6),F,6)}}else if(Math.round(mt/6)%5===0){let te=(dt.XL+dt.XR)/2,bt=(dt.XR-dt.XL)/2,Vt=bt>9?3:2;for(let Ht=0;Ht<Vt;Ht++)me(mt,te+(Ht-(Vt-1)/2)*bt*.75,-.8,.8,oe-2,-2.4,-.8,.8,Dt(Ln,.92));me(mt,te,-bt,bt,-2.4,-1.5,-1.1,1.1,Ln)}}for(let mt=Math.ceil(vt/30)*30;mt<Mt;mt+=30)!/city|nh6|nh8/.test(Q(mt).ty)&&U[1]-U[0]>90&&on(mt+15,Q(mt+15).XL-.24,1,8);if(gt){let mt=(U[0]+U[1])/2;if(mt>=y&&mt<T&&!/sea|metro/i.test(U[4]||"")){let dt=S(mt,0)+.1,oe=V("#45454b");for(let te=-170;te<170;te+=34)F.up(rt(b,mt-5,te,S(mt-5,te)+.12),rt(b,mt-5,te+34,S(mt-5,te+34)+.12),rt(b,mt+5,te+34,S(mt+5,te+34)+.12),rt(b,mt+5,te,S(mt+5,te)+.12),oe);for(let te=0;te<7;te++){let bt=-70+K()*150,Vt=K()<.5;yh(F,yt(b,mt+(Vt?2.4:-2.4),bt,S(mt,bt)+.14,Vt?0:Math.PI),K,Mn(["car","auto","scoot","van","bus"],K))}}}}for(let U of se){let et=Q((U[0]+U[1])/2),vt=et.OL-et.OR>2,Mt=vt?[[et.XL-.5,et.OR+.6],[et.OL-.6,et.XR+.5]]:[[et.XL-.5,et.XR+.5]],$=Math.max(U[0],y),ut=Math.min(U[1],T),gt=4,nt=new Ie,mt=0,dt=Mt.map(([te,bt])=>{let Vt=(te+bt)/2,Ht=(bt-te)/2,It=Math.min(3.6,Ht*.62),Yt=[[te,-.4],[te,1.5],[te,gt]];for(let be=1;be<10;be++){let Ae=Math.PI*(1-be/10);Yt.push([Vt+Ht*Math.cos(Ae),gt+It*Math.sin(Ae)])}return Yt.push([bt,gt],[bt,1.5],[bt,-.4]),mt=Math.max(mt,gt+It),Yt}),oe=mt+1.6;if(ut>$){let te=Math.max(1,Math.ceil((ut-$)/6));dt.forEach((bt,Vt)=>{let Ht=bt[0][0],It=bt[bt.length-1][0];for(let Yt=0;Yt<te;Yt++){let be=zt($,ut,Yt/te),Ae=zt($,ut,(Yt+1)/te),Ve=(be+Ae)/2,ke=Math.abs((Ve%18+18)%18-9)/9,tn=Math.max(0,1-Math.min(Ve-U[0],U[1]-Ve)/40);for(let Fe=0;Fe<bt.length-1;Fe++){let bn=bt[Fe],Je=bt[Fe+1],ei=(bn[1]+Je[1])/2,Ci=.24+.5*(1-ke)*Math.max(.35,1-Math.abs(ei-4.2)/6)+tn*.3;nt.quad(rt(b,be,...bn),rt(b,be,...Je),rt(b,Ae,...Je),rt(b,Ae,...bn),Dt(ei<2.2?jn([.82,.78,.66],[.8,.84,.88],tn):jn([.6,.55,.46],[.75,.8,.85],tn),Ci*(.94+.1*an(Math.round(Ve),Fe))))}nt.up(rt(b,be,Ht,.015),rt(b,be,It,.015),rt(b,Ae,It,.015),rt(b,Ae,Ht,.015),Dt([.34,.33,.32],.35+.45*(1-ke)+tn*.4));for(let Fe of Vt?[et.OL+.14,et.OE-.14]:[et.L+.14,vt?et.OR-.14:et.OE-.14])nt.up(rt(b,be,Fe-.06,.04),rt(b,be,Fe+.06,.04),rt(b,Ae,Fe+.06,.04),rt(b,Ae,Fe-.06,.04),[.5,.48,.42])}for(let Yt=1;Yt<et.A.n;Yt++)for(let be of vt?[(Vt?et.OL:et.L)+Yt*et.w]:[et.L+Yt*et.w,et.OL+Yt*et.w])for(let Ae=Math.ceil($/9)*9;Ae<ut;Ae+=9)nt.up(rt(b,Ae,be-.07,.04),rt(b,Ae,be+.07,.04),rt(b,Ae+3,be+.07,.04),rt(b,Ae+3,be-.07,.04),[.5,.48,.42]);for(let Yt=Math.ceil($/18)*18;Yt<ut;Yt+=18)for(let be of[Ht+.12,It-.12])nt.box(yt(b,Yt,be,0),-.1,.1,4.4,4.62,-.9,.9,[1,.93,.74])}),b.g.add(new un(ce(nt.geo()),Pt))}for(let[te,bt]of[[U[0],-1],[U[1],1]]){if(te<y||te>=T)continue;let Vt=Fe=>Dt(V("#b0a898"),.92+an(Fe,3)*.16),Ht=te+bt*.35,It=(Fe,bn,Je=Ht)=>rt(b,Je,Fe,bn),Yt=(Fe,bn)=>F.quad(...bt<0?Fe:[...Fe].reverse(),bn),be=et.XL-10,Ae=et.XR+10;dt.forEach(Fe=>{let bn=(Fe[0][0]+Fe[Fe.length-1][0])/2;for(let Je=0;Je<Fe.length-1;Je++){let ei=Fe[Je],Ci=Fe[Je+1];Math.abs(ei[0]-Ci[0])>.01&&Yt([It(...ei),It(...Ci),It(Ci[0],oe),It(ei[0],oe)],Vt(Je));let qr=vi=>{let Ii=vi[0]-bn,fs=Math.max(0,vi[1]-gt),Uf=Math.hypot(Ii,fs)||1;return[vi[0]+Ii/Uf*.5,vi[1]+fs/Uf*.5]},$s=te+bt*.6;Yt([It(...ei,$s),It(...Ci,$s),It(...qr(Ci),$s),It(...qr(ei),$s)],Je&1?ai:Ts);let pa=[It(...ei,te),It(...Ci,te),It(...Ci,$s),It(...ei,$s)];F.quad(...bt<0?pa:pa.reverse(),Dt(Ln,.7))}});let Ve=[be,...Mt.flat(),Ae];for(let Fe=0;Fe<Ve.length;Fe+=2)for(let bn=-.5;bn<oe;bn+=(oe+.5)/5)for(let Je=0;Je<3;Je++)Yt([It(zt(Ve[Fe],Ve[Fe+1],Je/3),bn),It(zt(Ve[Fe],Ve[Fe+1],(Je+1)/3),bn),It(zt(Ve[Fe],Ve[Fe+1],(Je+1)/3),bn+(oe+.5)/5),It(zt(Ve[Fe],Ve[Fe+1],Je/3),bn+(oe+.5)/5)],Vt(Je*7+Math.round(bn*9)+Fe));let ke=yt(b,te,(be+Ae)/2,0),tn=(Ae-be)/2;F.box(ke,-tn-.6,tn+.6,oe,oe+.8,...bt<0?[-.6,.9]:[-.9,.6],Ln),Yt([It(be,oe+.7),It(Ae,oe+.7),It(Ae,18.4),It(be,18.4)],V("#6b5f52")),U[2]&&De(Gp(U[2],U[3]>=1?U[3].toFixed(1)+" km":Math.round(U[3]*100)*10+" m"),7.5,1.25,te+bt*.66,vt?(Mt[0][0]+Mt[0][1])/2:(be+Ae)/2,oe-.75,bt<0?0:Math.PI)}}for(let U of Wt){let et=$t(U),vt=Math.max(U.s-h,y),Mt=Math.min(U.s+h,T),$=Q(U.s),ut=bt=>bt>=y&&bt<T,gt=l.city||Kt===Ki.city,nt=V("#c9c2b4"),mt=V("#b8312f"),dt=V("#efe6d0"),oe=V("#dfe6ea");if(et==="toll"){let bt=yt(b,U.s,0,0);if(ut(U.s)){let Vt=$.XL-2.2,Ht=$.XR+2.2;F.box(bt,Vt,Ht,5.5,6.9,-7,7,oe),F.box(bt,Vt-.1,Ht+.1,5.9,6.5,-7.1,7.1,V("#1f5fa8"));for(let Yt=Vt+2;Yt<Ht-1;Yt+=4)A.box(bt,Yt-.8,Yt+.8,5.42,5.5,-4,4,[1,.96,.85]),Ct.push(...rt(b,U.s,Yt,5.3));let It=[];for(let Yt=0;Yt<=$.A.n;Yt++)It.push(Yt?$.L+Yt*$.w:$.L-.35);for(let Yt=0;Yt<=$.A.n;Yt++)It.push(Yt<$.A.n?$.OL+Yt*$.w:$.OE+.35);for(let Yt of It)F.box(bt,Yt-.2,Yt+.2,0,.26,-9,9,Wi),F.box(bt,Yt-.18,Yt+.18,0,5.5,-5.2,-4.9,$n),F.box(bt,Yt-.18,Yt+.18,0,5.5,4.9,5.2,$n),F.box(bt,Yt-.2,Yt+.2,.26,2.5,-1.1,1.1,oe),zs(A,bt,Yt+.22,1,1.2,2.1,-.8,.8,1),zs(A,bt,Yt-.22,-1,1.2,2.1,-.8,.8,1),F.box(bt,Yt-.06,Yt+.06,.2,1.2,-2.6,-2.45,Wi),F.box(bt,Yt-.05,Yt+.05,1.1,4,-2.56,-2.48,mt),A.box(bt,Yt-.16,Yt+.16,4.6,4.9,7.05,7.2,[.2,1,.35]);De(Qo([U.mr&&U.mr!==U.en?U.mr:U.en,U.en===U.mr?"TOLL PLAZA":U.en.toUpperCase()],"#1f5fa8",1024,128),Math.min(12,(Ht-Vt)*.6),1.2,U.s-7.15,($.XL+$.OR)/2+1,6.2,0),F.box(yt(b,U.s-4,Vt-9,0),-3.5,3.5,-.4,3.4,-7,7,dt)}continue}if(Mt>vt&&(de(et==="bus"&&gt?-9:-40,Vt=>Vt.XL,Vt=>et==="bus"&&gt?-.02:-.05,V(et==="bus"?"#8e8c86":"#a3988a"),vt,Mt),et==="bus"&&(de(-8.6,-1.95,.16,nt,vt,Mt),le(-1.95,-1.95,.16,-.03,Dt(nt,.8),vt,Mt),de(-2.15,-1.95,.17,Wi,vt,Mt),le(-8.6,-8.6,-.05,.16,Dt(nt,.8),vt,Mt))),et==="bus"){let bt=nn/2-1.6;for(let Ht=0;Ht<(gt?2:3);Ht++){let It=U.s+bt-16+Ht*8;if(!ut(It))continue;let Yt=yt(b,It,0,.16),be=gt?oe:mt;F.box(Yt,-8.3,-3.5,2.95,3.1,-4,4,be),F.box(Yt,-3.56,-3.44,2.75,3.15,-4,4,gt?V("#1f6fb2"):dt);for(let Ae of[-3.6,3.6])F.box(Yt,-7.95,-7.8,0,3,Ae-.06,Ae+.06,$n);F.box(Yt,-7.95,-7.85,gt?1.9:0,gt?2.95:2.2,-4,4,gt?oe:dt),F.box(Yt,-7.6,-7.1,.4,.48,-2.8,2.8,V("#8a5a35"));for(let Ae of[-2.4,2.4])F.box(Yt,-7.4,-7.3,0,.4,Ae-.05,Ae+.05,$n);A.box(Yt,-6.4,-5.4,2.9,2.95,-1.2,1.2,[1,.95,.82]),Ct.push(...rt(b,It,-5.9,2.9)),Ht===0&&F.box(Yt,-7.7,-4.6,.3,2.4,4.02,4.12,$n)}if((Ht=>!!ut(Ht))(U.s+bt-22.5)){let Ht=U.s+bt-22.5,It=-6;for(let Yt of[-2,2])me(Ht,It+Yt,-.06,.06,0,3.9,-.06,.06,$n);me(Ht,It,-2.3,2.3,2.5,3.95,.02,.08,mt),De(Qo([U.mr||U.en,...U.mr&&U.mr!==U.en?[U.en.toUpperCase()]:[]],"#b8312f",512,160),4.5,1.4,Ht,It,3.22,0);{let Yt=b.g.children[b.g.children.length-1].clone(),be=yt(b,Ht+.1,It,0);Yt.rotation.y+=Math.PI,Yt.position.set(be.x,3.22,be.z),b.g.add(Yt)}}if(!gt&&ut(U.s)){let Ht=yt(b,U.s-2,-27,-.1);F.box(Ht,-5,5,0,4.6,-15,15,dt),F.box(Ht,-5.4,9,4.6,4.95,-15.6,15.6,mt);for(let It=-13;It<=13;It+=5.2)F.box(Ht,8,8.3,0,4.6,It-.15,It+.15,dt),zs(A,Ht,5.04,1,1,3,It-1.6,It+1.6,K()<.8?1:.35);A.box(Ht,5.5,8.5,4.5,4.6,-12,12,[.8,.74,.6]),De(Qo([(U.mr||U.en)+" \u092C\u0938\u0938\u094D\u0925\u093E\u0928\u0915"],"#b8312f",1024,96),13,1.2,U.s-2,-17.9,5.7,Math.PI/2),F.box(Ht,8.8,9,5.05,6.35,-6.6,6.6,mt);for(let It=0;It<3;It++){let Yt=U.s+[-27,24,31][It];ut(Yt)&&yh(F,yt(b,Yt,-16-It%2*2,-.04,It?-.35:.35),K,"bus")}}}else{if(ut(U.s)){let bt=yt(b,U.s,-30,-.1),Vt=V(et==="truck"?"#d98a3a":"#e9d9b8"),Ht=et==="food";F.box(bt,-6,6,0,Ht?5.5:3.6,-13,13,Vt),F.box(bt,-6.6,Ht?9:10.5,Ht?5.5:3.6,Ht?5.9:3.8,-13.8,13.8,V(Ht?"#c0392b":"#7d7468"));for(let It=-11;It<=11;It+=4.4)F.box(bt,8.2,8.4,0,Ht?5.5:3.6,It-.1,It+.1,$n),zs(A,bt,6.04,1,.6,Ht?3.4:2.5,It-1.6,It+1.6,1),Ht||(F.box(bt,7,9.4,.7,.76,It-.5,It+.5,V("#8a5a35")),ks(F,yt(b,U.s-It-1,-21.4,-.05,K()*6),K));for(let It=-12;It<=12;It+=1.2)A.box(bt,10.4,10.5,Ht?5.2:3.4,Ht?5.32:3.52,It-.05,It+.05,Mn([[1,.8,.3],[.4,1,.5],[1,.4,.4],[.5,.7,1]],K));Ct.push(...rt(b,U.s-8,-20,3.4),...rt(b,U.s+8,-20,3.4)),De(Qo([U.mr&&U.mr!==U.en?U.mr:U.en,et==="truck"?"\u0922\u093E\u092C\u093E  \xB7  PARKING":"FOOD PLAZA"],et==="truck"?"#1f5fa8":"#b8312f",768,160),9,1.8,U.s,-19.2,Ht?7:4.9,Math.PI/2),F.box(bt,10.5,10.7,Ht?5.9:3.8,Ht?8:5.9,-4.7,4.7,$n)}for(let bt=0;bt<6;bt++){let Vt=U.s-36+bt*12+K()*4;ut(Vt)&&Math.abs(Vt-U.s)>5&&yh(F,yt(b,Vt,-13.5-K()*2,-.03,(K()<.5?0:Math.PI)+.2),K,Mn(et==="truck"?["truck","truck","jeep"]:["car","bus","jeep","van","car"],K))}}let te=et==="truck"?3:Mt>vt?Math.round((Mt-vt)/(gt?6:7)*(e.saver?.5:1)):0;for(let bt=0;bt<te;bt++){let Vt=vt+K()*Math.max(0,Mt-vt);if(Math.abs(Vt-U.s-nn*.3)<9&&et==="bus"){ks(F,yt(b,Vt,-6-K()*1.1,.16,K()*6.28),K);continue}ks(F,yt(b,Vt,et==="bus"?-4.6-K()*3:-11-K()*8,et==="bus"?.16:-.04,K()*6.28),K)}}if(Kt===Ki.city||Kt.hs>1.5&&Wt.length)for(let U of[1,0])for(let et=y+6;et<T-4;){let vt=8+K()*5,Mt=et+vt/2,$=Q(Mt);if(et+=vt+(K()<.25?6:.6),$.ty==="acx"||An(Mt,60)||Jn(Mt)||Gn(Mt)&&U||K()<.12)continue;let ut=1+(K()*(Kt===Ki.city?4:2)|0),gt=3.5+ut*3.1-3.1,nt=8+K()*3,mt=U?$.XL-($.ty==="city"?13.5:15):$.XR+($.ty==="city"?4.6:8),dt=yt(b,Mt,mt,S(Mt,mt)),oe=U?-1:1,te=V(Mn(Xp,K)),bt=(It,Yt)=>oe>0?[It,Yt]:[-Yt,-It];F.box(dt,...bt(0,nt),-.5,gt+.4,-vt/2,vt/2,te,Dt(te,.8));let Vt=-oe,Ht=oe>0?-.03:.03;for(let It=-vt/2+.4,Yt=0;It+3<vt/2+.2;It+=3.4,Yt++)zs(A,dt,Ht,Vt,.25,2.5,It,It+2.9,K()<.8?1:.2),F.box(dt,...bt(-.9,0),2.75,2.85,It-.1,It+3,V(Mn(["#2f6f8f","#b5553a","#3f7a4a","#c9a227","#7a4a8a"],K))),F.box(dt,...bt(-.14,0),2.9,3.6,It,It+2.9,V(Mn(["#c0392b","#1f5fa8","#f2c230","#1e8449","#e8731f","#f4f2ea","#7a2e6a"],K)));for(let It=1;It<ut;It++)for(let Yt=-vt/2+1;Yt<vt/2-1.4;Yt+=2.6)zs(A,dt,Ht,Vt,.9+It*3.1,2.3+It*3.1,Yt,Yt+1.3,K()<.6?1:.25);for(let It=1;It<ut;It++)K()<.6&&F.box(dt,...bt(-.9,0),It*3.1+.35,It*3.1+.45,-vt/2+.6,vt/2-.6,Dt(te,.85))}}function ge(){let b=l.K,y=b.truck?x_(b,l,xi):g_(b,l),T=Ke(m_(b,l,xi&&!e.phone)),F=Ke(new or({map:T,alphaTest:.45,roughness:.4,metalness:.05,envMap:R.envMap}));X=F;for(let A of y){let Tt=A.o,Ct=new ii,Wt=(Kt,Jt,ce)=>{let se=new un(Ke(Kt),Jt);return se.castShadow=ce>0,se.receiveShadow=ce>=0,Ct.add(se),se};for(let[Kt,Jt,ce]of[[Tt.body,R,1],[Tt.det,R,0],[Tt.tx,F,1],[Tt.gls,w,0],[Tt.glow,O,-1],[Tt.lamp,it,-1],[Tt.tail,Ft,-1],[Tt.amb,Gt,-1]])Kt.empty||Wt(Kt.geo(),Jt,ce);if(Tt.led){let Kt=new Bn,Jt=[];for(let ce of[0,1,2,0,2,3])Jt.push(...Tt.led[ce]);Kt.setAttribute("position",new sn(Jt,3)),Kt.setAttribute("uv",new sn([0,0,1,0,1,1,0,0,1,1,0,1],2)),Wt(Kt,P,-1)}let K={g:Ct,off:A.off,h:A.h,leaf:[]};for(let[Kt,Jt,ce]of Tt.doors||[]){let se=Wt(Jt.geo(),R,0);se.position.set(-b.W-.06,0,Kt),se.userData.k=ce,K.leaf.push(se)}for(let Kt of Tt.gate||[])Ys.push(K.off-Kt);m.add(Ct),gi.push(K);for(let Kt of Tt.wh)for(let Jt of[1,-1])ao.push({c:K,z:Kt.z,x:Jt*(Kt.x-(Kt.dual?.13:0)),r:b.r,w:Kt.dual?1.9:1})}os=new sr(Ke(u_(xi?30:16).geo()),zr,ao.length),os.frustumCulled=!1,os.castShadow=!0,m.add(os),Ni.push(os)}function _e(b){let y={i:b,s0:b*qn,cx:so(b*qn),g:new ii,own:[]},T=y.s0,F=T+qn,A=new Ie,Tt=new Ie,Ct=[],Wt=[],K=Sh(ee+b*7919),Kt=Lt(T+qn/2),Jt=K()<Kt[2]?Kt[1]:Kt[0],ce=Rt.filter(j=>j.s+h+60>T&&j.s-h-60<F),se=j=>(y.own.push(j),j),ae=V("#e2cf9c"),le=V("#7d7866"),de=V("#6b5f52"),me=V("#f3f7fb"),De=V("#8d8560"),on=[];for(let j=0;j<=ri;j++)on.push(T+qn*j/ri);let Zn=Et.filter(j=>j[1]>T-40&&j[0]<F+40);for(let j of Zn)for(let jt of[j[0],j[1]])jt>T+.1&&jt<F-.1&&on.push(jt-.002,jt+.002);on.sort((j,jt)=>j-jt);let An=on.map(j=>{let jt=Lt(j);return f.map(U=>rt(y,j,U,S(j,U,jt)))});for(let j=0;j<on.length-1;j++){if(on[j+1]-on[j]<.01)continue;let jt=(on[j]+on[j+1])/2,U=on[j+1]-on[j],et=Math.min(ri-1,Math.floor((jt-T)/qn*ri)),vt=Lt(jt),Mt=fe(jt),$=Mt>.15&&ue.some(nt=>(nt[2]>20||nt[3]==="f")&&jt>nt[0]-nt[5]&&jt<nt[1]+nt[5]),ut=H(vt,"sea"),gt=H(vt,"lag");for(let nt=0;nt<f.length-1;nt++){let mt=(f[nt]+f[nt+1])/2,dt=An[j][nt],oe=An[j][nt+1],te=An[j+1][nt+1],bt=An[j+1][nt],Vt=an(b*ri+et,nt+50)<vt[2]?vt[1]:vt[0],Ht=Vt.fld&&Math.abs(mt)>28&&an(Math.floor(jt/45),nt*3+1)<Vt.fld?an(Math.floor(jt/60),nt+9):an(b*ri+et,nt),It=(dt[1]+oe[1]+te[1]+bt[1])/4,Yt=Math.max(Math.abs(dt[1]-oe[1])/(f[nt+1]-f[nt]),Math.abs(dt[1]-bt[1])/U),be=Dt(V(Vt.g[Ht*Vt.g.length|0]),.93+an(b*ri+et,nt+7)*.14);(!Vt.fld||Vt.mt>300)&&(be=jn(be,V(Vt.g[0]),.82)),ut>.5&&mt>28&&It<-1.3-c?be=Dt(ae,.95+an(et,nt)*.08):gt>.5&&mt<-30&&It<-2-c||Mt>.15&&!$?be=De:Yt>.95?be=jn(Vt.mt>200||Vt.tc?de:le,be,.15+an(et+b*ri,nt)*.35):mt>-14&&mt<18&&It<2&&(be=Dt(be,.9)),Vt.sn&&It>Vt.sn*(.8+.4*an(b*ri+et,nt+3))&&(be=Yt>1.3?jn(be,me,.45):Dt(me,.93+an(et,nt)*.07)),A.up(dt,oe,te,bt,be)}}if(H(Kt,"sea")>.05){for(let j=0;j<ri;j++)for(let[jt,U]of[[38,80],[80,200],[200,420],[420,900]]){let et=T+qn*j/ri,vt=et+qn/ri;A.up(rt(y,et,jt,-2.5-c),rt(y,et,U,-2.5-c),rt(y,vt,U,-2.5-c),rt(y,vt,jt,-2.5-c),Dt(V(jt<50?"#58b3b4":jt<120?"#2f93a8":"#1f7596"),.94+an(b*ri+j,jt)*.13))}if(K()<.45){let j=yt(y,T+K()*qn,170+K()*260,-2.5-c,K()*6),jt=[Rn(j,0,1.2,-2.5),Rn(j,0,1.2,3),Rn(j,0,8,0)],U=V("#f5f0e4");A.box(j,-1.1,1.1,0,1,-4,4,V(Mn(["#b8433a","#2f5f8f","#e0a63a"],K))),A.tri(jt[0],jt[1],jt[2],U),A.tri(jt[1],jt[0],jt[2],U)}}if(H(Kt,"vr")&&(b%7+7)%7===3){let j=yt(y,T+40,330,-2.5-c),jt=V("#6e6157");for(let et=0;et<7;et++){let vt=Rn(j,(K()-.5)*70,0,(K()-.5)*60);Gs(A,vt[0],vt[1],vt[2],16+K()*12,6+K()*4,jt,K)}hf.temple(A,{...j,y:j.y+7},K);let U={...Rn(j,30,0,10)};A.box(j,24,34,0,14,-5,5,V("#9a8f82")),A.box(j,27,31,14,38,-2,2,V("#8e8070"));{let et=Rn(j,29,40,0);Gs(A,...et,2.2,2.6,V("#8e8070"),K)}}if(H(Kt,"lag")>.05){for(let j=0;j<ri;j+=2){let jt=T+qn*j/ri,U=jt+qn/ri*2;A.up(rt(y,jt,-230,-2.1-c),rt(y,jt,-34,-2.1-c),rt(y,U,-34,-2.1-c),rt(y,U,-230,-2.1-c),Dt(V("#5d9a96"),.94+an(b,j)*.12))}if(K()<.35){let j=yt(y,T+K()*qn,-80-K()*50,-2.1-c,K()*.6),jt=V("#8a6a45");A.box(j,-2,2,0,1,-8,8,V("#4a3524")),A.box(j,-1.7,1.7,1,2.6,-5.5,6,jt),A.gable(j,-2.1,2.1,2.6,1,-6,6.5,V("#b08d5c"),jt)}}for(let j of _t){let jt=j[5],U=j[2],et=j[3],vt=Math.max(j[0]-jt,T),Mt=Math.min(j[1]+jt,F);if(Mt<=vt)continue;if(et!=="f")if(U<20)for(let[dt,oe]of[[-900,-200],[-200,-40],[-40,40],[40,200],[200,900]])A.up(rt(y,vt,dt,-U*.8),rt(y,vt,oe,-U*.8),rt(y,Mt,oe,-U*.8),rt(y,Mt,dt,-U*.8),Dt(V("#3f86a0"),.95+an(b,dt)*.1));else{let dt=(j[0]+j[1])/2,oe=Math.min(16,(j[1]-j[0])*.16);for(let te=0;te<2;te++){let bt=Math.max(vt,dt-oe+te*oe),Vt=Math.min(Mt,dt+te*oe);if(Vt>bt)for(let[Ht,It]of[[-420,-120],[-120,-40],[-40,60],[60,180],[180,420]])A.up(rt(y,bt,Ht,-U+Math.max(Math.abs(Ht),0)*.11+1.4),rt(y,bt,It,-U+Math.abs(It)*.11+1.4),rt(y,Vt,It,-U+Math.abs(It)*.11+1.4),rt(y,Vt,Ht,-U+Math.abs(Ht)*.11+1.4),Dt(V("#6fa9b4"),.95+te*.06))}}if(c||l)continue;let $=et==="m"?4:30,ut=Math.max(j[0]-$,T),gt=Math.min(j[1]+$,F),nt=V(et==="a"?"#8f9aa4":"#6f7c8a"),mt=V("#bdb6a8");if(!(gt<=ut))if(et==="v"){let dt=(oe,te,bt,Vt,Ht)=>{Xt(A,y,ut,gt,[te,bt],[te,Vt],Ht),Xt(A,y,ut,gt,[oe,Vt],[oe,bt],Ht),Xt(A,y,ut,gt,[te,Vt],[oe,Vt],Dt(Ht,1.08))};if(dt(-3.6,-3.3,-1.1,.5,mt),dt(8,8.3,-1.1,.5,mt),Xt(A,y,ut,gt,[8,-.95],[-3.3,-.95],Dt(mt,.8)),j[2]>50){Xt(A,y,ut,gt,[8.3,-3.4],[8.3,-1.1],mt),Xt(A,y,ut,gt,[-3.6,-1.1],[-3.6,-3.4],mt),Xt(A,y,ut,gt,[-3.6,-3.4],[8.3,-3.4],Dt(mt,.7));for(let oe=Math.ceil((ut-j[0])/40)*40+j[0];oe<gt;oe+=40){let te=S(oe,2,0);if(te>-6)continue;let bt=yt(y,oe,2.35,0);for(let Vt=0;Vt<4;Vt++){let Ht=zt(te-2,-3.4,Vt/4),It=zt(te-2,-3.4,(Vt+1)/4),Yt=3.6-Vt*.45;A.box(bt,-Yt,Yt,Ht,It,-Yt*.55,Yt*.55,mt)}}}else for(let bt=Math.floor((ut-j[0])/16)*16+j[0];bt<gt;bt+=16)for(let Vt=0;Vt<8;Vt++){let Ht=bt+16*Vt/8,It=bt+16*(Vt+1)/8;if(Ht<ut-.01||Ht>=gt)continue;let Yt=Fe=>{let bn=qe((Fe*16-8)/6.4,-1,1);return-9+6.6*Math.sqrt(Math.max(0,1-bn*bn))},be=Math.min(S(Ht,0),S(It,0))-2,Ae=Vt===0||Vt===7,Ve=Ae?Math.min(be,-4):Yt(Vt/8),ke=Ae?Math.min(be,-4):Yt((Vt+1)/8),tn=Dt(V("#8d7f6d"),.92+an(Math.round(Ht),Vt)*.14);if(A.quad(rt(y,Ht,8.3,Ve),rt(y,It,8.3,ke),rt(y,It,8.3,-1.1),rt(y,Ht,8.3,-1.1),tn),A.quad(rt(y,It,-3.6,ke),rt(y,Ht,-3.6,Ve),rt(y,Ht,-3.6,-1.1),rt(y,It,-3.6,-1.1),tn),!Ae)A.quad(rt(y,Ht,-3.6,Ve),rt(y,It,-3.6,ke),rt(y,It,8.3,ke),rt(y,Ht,8.3,Ve),Dt(tn,.75));else{let Fe=Vt?Ht:It,bn=Vt?1:-1,Je=[rt(y,Fe,-3.6,be),rt(y,Fe,8.3,be),rt(y,Fe,8.3,Yt(Vt?Vt/8:1/8)),rt(y,Fe,-3.6,Yt(Vt?Vt/8:1/8))];A.quad(...Vt?Je:Je.reverse(),Dt(tn,.8))}}}else{for(let dt of[0,4.7])Xt(A,y,ut,gt,[dt+2,-2.6],[dt+2,-.3],nt),Xt(A,y,ut,gt,[dt-2,-.3],[dt-2,-2.6],nt),Xt(A,y,ut,gt,[dt-2,-2.6],[dt+2,-2.6],nt);for(let dt of[-2.6,7.3])Xt(A,y,ut,gt,[dt+.06,.75],[dt-.06,.75],V("#c7ced6")),Xt(A,y,ut,gt,[dt+.05,.65],[dt+.05,.75],nt),Xt(A,y,ut,gt,[dt-.05,.75],[dt-.05,.65],nt);if(et==="m")for(let dt of[j[0]+1,(j[0]+j[1])/2,j[1]-1])dt>=T&&dt<F&&A.box(yt(y,dt,2.35,0),-4.2,4.2,-7,-2.6,-.7,.7,V("#b9b2a4"));else if(et==="r"||et==="o")for(let dt=Math.ceil(ut/30)*30;dt<gt;dt+=30)A.box(yt(y,dt,2.35,0),-4.4,4.4,-17,-2.6,-1.1,1.1,V("#b9b2a4"));else{let dt=(j[0]+j[1])/2,oe=(j[1]-j[0])*.36,te=bt=>-4-(U-26)*Math.pow(Math.min(1,Math.abs(bt-dt)/oe),2);for(let bt=Math.max(T,Math.ceil((dt-oe)/10)*10);bt<Math.min(F,dt+oe);bt+=10)for(let Vt of[-3,7.7]){let Ht=Math.min(bt+10,dt+oe),It=rt(y,bt,Vt,te(bt)),Yt=rt(y,Ht,Vt,te(Ht)),be=1.6,Ae=Fe=>[Fe[0],Fe[1]+be,Fe[2]],Ve=Fe=>[Fe[0],Fe[1]-be,Fe[2]],ke=.9,tn=(Fe,bn)=>[Fe[0]+bn,Fe[1],Fe[2]];A.quad(tn(Ve(It),ke),tn(Ve(Yt),ke),tn(Ae(Yt),ke),tn(Ae(It),ke),nt),A.quad(tn(Ve(Yt),-ke),tn(Ve(It),-ke),tn(Ae(It),-ke),tn(Ae(Yt),-ke),nt),A.up(tn(Ae(It),-ke),tn(Ae(It),ke),tn(Ae(Yt),ke),tn(Ae(Yt),-ke),Dt(nt,1.1)),A.quad(tn(Ve(It),-ke),tn(Ve(Yt),-ke),tn(Ve(Yt),ke),tn(Ve(It),ke),Dt(nt,.7))}for(let bt=Math.ceil(ut/30)*30;bt<gt;bt+=30){let Vt=Math.abs(bt-dt)<oe,Ht=Vt?te(bt):S(bt,2,0)-2;if(Ht<-3.5)for(let It of[-3,7.7])A.box(yt(y,bt,It,0),-.7,.7,Ht,-2.6,-.7,.7,nt);Vt&&Ht<-6&&A.box(yt(y,bt,2.35,0),-5.3,5.3,Ht-.5,Ht+.5,-.5,.5,nt)}}if(et==="r"&&j[1]-j[0]>=160){let dt=j[0]-5,oe=j[1]+5,te=Math.max(dt,T),bt=Math.min(oe,F),Vt=Ws?9.4:8.6;if(bt>te)for(let Ht of[-2.9,7.6])Xt(A,y,te,bt,[Ht+.2,Vt],[Ht-.2,Vt],nt),Xt(A,y,te,bt,[Ht+.2,Vt-.45],[Ht+.2,Vt],nt),Xt(A,y,te,bt,[Ht-.2,Vt],[Ht-.2,Vt-.45],nt),Xt(A,y,te,bt,[Ht-.2,Vt-.45],[Ht+.2,Vt-.45],nt);for(let Ht=dt,It=0;Ht<=oe+.1;Ht+=10,It++)if(!(Ht<T||Ht>=F)){for(let Yt of[-2.9,7.6])if(A.box(yt(y,Ht,Yt,0),-.14,.14,-.6,Vt,-.16,.16,nt),Ht+10<=oe+.1)for(let be of[1,-1]){let Ae=It%2?[-.3,Vt-.2]:[Vt-.2,-.3],Ve=rt(y,Ht,Yt,Ae[0]),ke=rt(y,Ht+10,Yt,Ae[1]),tn=.17,Fe=[[Ve[0],Ve[1]-tn,Ve[2]],[ke[0],ke[1]-tn,ke[2]],[ke[0],ke[1]+tn,ke[2]],[Ve[0],Ve[1]+tn,Ve[2]]];A.quad(...be>0?Fe:Fe.reverse(),nt)}A.box(yt(y,Ht,2.35,0),-5.2,5.2,Vt-.5,Vt-.1,-.12,.12,nt)}}else if(et==="m")for(let dt=Math.ceil(ut/5)*5;dt<gt;dt+=5)for(let oe of[-2.6,7.3])A.box(yt(y,dt,oe,0),-.05,.05,-.4,.75,-.05,.05,nt)}}for(let j of l?[]:Zn){let jt=[[-3.5,-1],[-3.5,1.4],[-3.5,3.8]];for(let Mt=1;Mt<10;Mt++){let $=Math.PI*(1-Mt/10);jt.push([2.35+5.85*Math.cos($),3.8+5*Math.sin($)])}jt.push([8.2,3.8],[8.2,1.4],[8.2,-1]);let U=Math.max(j[0],T),et=Math.min(j[1],F),vt=new Ie;if(et>U){let Mt=Math.max(1,Math.ceil((et-U)/6));for(let $=0;$<Mt;$++){let ut=zt(U,et,$/Mt),gt=zt(U,et,($+1)/Mt),nt=(ut+gt)/2,mt=Math.abs((nt%24+24)%24-12)/12,dt=Math.min(nt-j[0],j[1]-nt),oe=Math.max(0,1-dt/40);for(let te=0;te<jt.length-1;te++){let bt=jt[te],Vt=jt[te+1],Ht=1-Math.abs((bt[1]+Vt[1])/2-4.4)/6,It=.16+.5*(1-mt)*Math.max(.25,Ht)+oe*.3;vt.quad(rt(y,ut,...bt),rt(y,ut,...Vt),rt(y,gt,...Vt),rt(y,gt,...bt),Dt(jn([.62,.55,.44],[.75,.8,.85],oe),It*(.94+.1*an(Math.round(nt),te))))}vt.up(rt(y,ut,-3.5,-.9),rt(y,ut,8.2,-.9),rt(y,gt,8.2,-.9),rt(y,gt,-3.5,-.9),Dt([.4,.36,.3],.3+.4*(1-mt)+oe*.4))}for(let[$,ut]of[[-3.42,2.2],[-3.42,2.5],[8.12,2.2]])($<0?1:-1)>0?Xt(vt,y,U,et,[$,ut+.1],[$,ut],[.05,.05,.06]):Xt(vt,y,U,et,[$,ut],[$,ut+.1],[.05,.05,.06]);for(let $=Math.ceil(U/24)*24;$<et;$+=24)for(let[ut,gt]of[[-3.4,.14],[7.96,.14]])vt.box(yt(y,$,ut,0),0,gt,4.3,4.5,-.7,.7,[1,.9,.66]);y.g.add(new un(se(vt.geo()),Pt))}for(let[Mt,$]of[[j[0],-1],[j[1],1]]){if(Mt<T||Mt>=F)continue;let ut=bt=>Dt(V("#a2988a"),.9+an(bt,3)*.2),gt=Mt+$*.35,nt=(bt,Vt,Ht=gt)=>rt(y,Ht,bt,Vt),mt=(bt,Vt)=>A.quad(...$<0?bt:[...bt].reverse(),Vt),dt=12.2;for(let bt=0;bt<jt.length-1;bt++){let Vt=jt[bt],Ht=jt[bt+1];Math.abs(Vt[0]-Ht[0])>.01&&mt([nt(...Vt),nt(...Ht),nt(Ht[0],dt),nt(Vt[0],dt)].map((Ae,Ve)=>Ae),ut(bt));let It=Ae=>{let Ve=Ae[0]-2.35,ke=Math.max(0,Ae[1]-3.8),tn=Math.hypot(Ve,ke)||1;return[Ae[0]+Ve/tn*.9,Ae[1]+ke/tn*.9]},Yt=Mt+$*.6;mt([nt(...Vt,Yt),nt(...Ht,Yt),nt(...It(Ht),Yt),nt(...It(Vt),Yt)],Dt(V("#c9c0b0"),bt%2?1:.9));let be=[nt(...Vt,Mt),nt(...Ht,Mt),nt(...Ht,Yt),nt(...Vt,Yt)];A.quad(...$<0?be:be.reverse(),Dt(V("#8d8474"),.8))}if(c)for(let bt=0;bt<7;bt++)for(let Vt=0;Vt<6;Vt++){let Ht=zt(-14.5,18.5,Vt/6),It=zt(-14.5,18.5,(Vt+1)/6),Yt=zt(-2-c,-1.2,bt/7),be=zt(-2-c,-1.2,(bt+1)/7);mt([nt(Ht,Yt),nt(It,Yt),nt(It,be),nt(Ht,be)],ut(Vt*5+bt*3))}for(let[bt,Vt]of[[-14.5,-3.5],[8.2,18.5]])for(let Ht=-1.2;Ht<dt;Ht+=1.675)for(let It=0;It<4;It++)mt([nt(zt(bt,Vt,It/4),Ht),nt(zt(bt,Vt,(It+1)/4),Ht),nt(zt(bt,Vt,(It+1)/4),Ht+1.675),nt(zt(bt,Vt,It/4),Ht+1.675)],ut(It*7+Math.round(Ht*9)));let oe=yt(y,Mt,2.35,0),te=$<0?[-.4,.9]:[-.9,.4];if(A.box(oe,-17.2,16.6,dt,dt+.8,...$<0?[-.6,.9]:[-.9,.6],V("#bdb4a4")),A.box(oe,-14,14,dt+.8,dt+2.6,...$<0?[-.1,.9]:[-.9,.1],V("#9a9082")),mt([nt(-14.5,dt+.7),nt(18.5,dt+.7),nt(18.5,18),nt(-14.5,18)].map((bt,Vt)=>bt),de),j[2]){let bt=se(Gp(j[2],j[3]>=1?j[3].toFixed(1)+" km":Math.round(j[3]*1e3/10)*10+" m")),Vt=se(new ns({map:bt,emissive:"#ffffff",emissiveMap:bt,emissiveIntensity:0})),Ht=se(new Zi(9,1.5)),It=new un(Ht,Vt),Yt=rt(y,Mt+$*.72,2.35,10.95);at.push(Vt),It.position.set(...Yt),It.rotation.y=-Math.atan2(oe.rz,oe.rx)+($<0?0:Math.PI),y.g.add(It)}}}for(let j of ft){if(j<T||j>=F)continue;let jt=V("#4b4b50"),U=$=>S(j,$)+.08,et=[-260,-170,-100,-60,-30,-14,-6.4];for(let $=0;$<et.length-1;$++)A.up(rt(y,j-3.2,et[$],U(et[$])),rt(y,j-3.2,et[$+1],U(et[$+1])),rt(y,j+3.2,et[$+1],U(et[$+1])),rt(y,j+3.2,et[$],U(et[$])),jt);let vt=[11.2,18,30,60,100,170,260];for(let $=0;$<(H(Lt(j),"sea")>.3?1:vt.length-1);$++)A.up(rt(y,j-3.2,vt[$],U(vt[$])),rt(y,j-3.2,vt[$+1],U(vt[$+1])),rt(y,j+3.2,vt[$+1],U(vt[$+1])),rt(y,j+3.2,vt[$],U(vt[$])),jt);for(let[$,ut,gt,nt]of[[-6.4,-2.6,-.82,-.03],[-2.6,7.3,-.03,-.03],[7.3,11.2,-.03,-.82]])A.up(rt(y,j-3.2,$,gt),rt(y,j-3.2,ut,nt),rt(y,j+3.2,ut,nt),rt(y,j+3.2,$,gt),V("#5a5752"));for(let[$,ut]of[[-5.2,1],[10,-1]]){let gt=yt(y,j,$,-.8);A.box(gt,-.25,.25,0,1.2,ut*4-.25,ut*4+.25,V("#d8d4c8"));for(let nt=0;nt<8;nt++)A.box(gt,-.05,.05,1,1.12,ut*4-(ut>0?(nt+1)*1.02:-nt*1.02),ut*4-(ut>0?nt*1.02:-(nt+1)*1.02),V(nt%2?"#f4f2ec":"#c62828"));A.box(gt,-.06,.06,0,3,ut*-4.6-.06,ut*-4.6+.06,Me);for(let nt of[-.3,.3])A.box(gt,-.16,.16,2.5,2.8,ut*-4.6+nt-.14,ut*-4.6+nt+.14,V("#e8382c"))}let Mt=yt(y,j+9,-11,-.9);A.box(Mt,-1.8,1.8,0,2.9,-1.8,1.8,V("#e8dfc8")),A.gable(Mt,-2.2,2.2,2.9,1.1,-2.2,2.2,V("#9a4a2a"),V("#e8dfc8")),zs(Tt,Mt,1.84,1,1.1,2.1,-1.2,-.1,1),ks(A,yt(y,j+5.5,-7.6,-.85),K);for(let[$,ut]of H(Lt(j),"sea")>.3?[[-9.4,-1]]:[[-9.4,-1],[14.2,1]]){let gt=$;for(let nt=0,mt=2+K()*3|0;nt<mt;nt++){let dt=gt+ut*2.4,oe=yt(y,j+(ut<0?1.5:-1.5),dt,U(dt),ut<0?0:Math.PI);zp(A,oe,K),gt+=ut*7}for(let nt=0;nt<3;nt++)ks(A,yt(y,j+(K()-.5)*5,$+ut*(K()*1.2-.8),U($)-.05,K()*6),K)}}if(!c&&!l){let j=[],jt=[],U=[],vt=[[-2.9,-.95,-.25],[-1.8,-.17,0],[1.8,-.17,1],[2.9,-.95,1.25]];for(let ut of[0,4.7])for(let gt=0;gt<8;gt++){let nt=T+qn*gt/8,mt=nt+qn/8;for(let dt=0;dt<3;dt++){let oe=vt[dt],te=vt[dt+1];for(let[bt,Vt]of[[nt,oe],[nt,te],[mt,te],[nt,oe],[mt,te],[mt,oe]])j.push(...rt(y,bt,ut+Vt[0],Vt[1])),jt.push(dt===0?-.5:dt===2?.5:0,dt===1?1:.86,0),U.push(Vt[2],(bt-T)/2.4)}}let Mt=se(new Bn);Mt.setAttribute("position",new sn(j,3)),Mt.setAttribute("normal",new sn(jt,3)),Mt.setAttribute("uv",new sn(U,2));let $=new un(Mt,I);$.receiveShadow=!0,y.g.add($)}let Jn=V("#9aa0a6"),Gn=V("#6e5a4a"),ai=V("#8d959e"),Wi=V("#7a3b2c");for(let j of l?[]:[-.84,.84,3.86,5.54])Xt(A,y,T,F,[j+.04,0],[j-.04,0],Jn),Xt(A,y,T,F,[j+.04,-.17],[j+.04,0],Gn),Xt(A,y,T,F,[j-.04,0],[j-.04,-.17],Gn);for(let j of l?[]:[T+30,T+90]){if(Re(j,3)||c&&Rt.some(U=>Math.abs(U.s-j)<h+4))continue;let jt=Rt.some(U=>Math.abs(U.s-j)<h+8);for(let[U,et]of[[jt?-9.3:-3.3,0],[jt?13.6:8,4.7]]){let vt=yt(y,j,U,0),Mt=Math.sign(et-U),$=Math.abs(et-U),ut=(gt,nt)=>A.box(vt,Mt>0?.1:-$-.2,Mt>0?$+.2:-.1,gt,gt+nt,-.04,.04,ai);A.box(vt,-.13,.13,-1.4,Br+.8,-.13,.13,ai),ut(Br-.05,.08),ut(Xs+.32,.06),A.box(vt,Mt>0?.2:-.65,Mt>0?.65:-.2,Br-.16,Br+.14,-.09,.09,Wi)}}for(let j of l?[]:[0,4.7])for(let jt of[T+30,T+90])for(let U=0;U<6;U++){let et=U/6,vt=(U+1)/6,Mt=jt+60*et,$=jt+60*vt,ut=nt=>Br-4*nt*(1-nt)*1.05,gt=(et+vt)/2;Ct.push(...rt(y,Mt,j,ut(et)),...rt(y,$,j,ut(vt)),...rt(y,Mt,j,Xs),...rt(y,$,j,Xs),...rt(y,(Mt+$)/2,j,ut(gt)),...rt(y,(Mt+$)/2,j,Xs))}if(c){let j=V("#cfcabf"),jt=Dt(j,.72),U=-.9-c,et=V("#45454b"),vt=$=>fe($)>.02;Xt(A,y,T,F,[7.9,-.28],[-3.2,-.28],Dt(j,.8));for(let[$,ut,gt,nt]of[[-3.5,-3.2,-1.1,.75],[7.9,8.2,-1.1,.75]])Xt(A,y,T,F,[ut,gt],[ut,nt],j),Xt(A,y,T,F,[$,nt],[$,gt],j),Xt(A,y,T,F,[ut,nt],[$,nt],Dt(j,1.07));Xt(A,y,T,F,[8.2,-1.45],[8.2,-1.1],j),Xt(A,y,T,F,[-3.5,-1.1],[-3.5,-1.45],j),Xt(A,y,T,F,[5,-3.1],[8.2,-1.45],jt),Xt(A,y,T,F,[-3.5,-1.45],[-.3,-3.1],jt),Xt(A,y,T,F,[-.3,-3.1],[5,-3.1],Dt(jt,.85));for(let $ of[-.84,.84,3.86,5.54])for(let ut=T;ut<F;ut+=3)A.box(yt(y,ut+1.5,$,0),-.3,.3,-.3,-.16,-1.05,1.05,Dt(j,.7));for(let $=Math.ceil(T/30)*30;$<F;$+=30){let ut=yt(y,$,2.35,0),gt=vt($)?S($,2.35)-2:U-.4;for(let nt=0;nt<2;nt++){let mt=nt?.85:1.25,dt=nt?1.45:1.1;A.box(ut,-dt,dt,gt,-4.5,-mt,mt,j)}for(let nt=0;nt<3;nt++){let mt=1.7+nt*.85;A.box(ut,-mt,mt,-4.5+nt*.48,-4.02+nt*.48,-1.25,1.25,Dt(j,.97+nt*.03))}A.box(ut,-1.15,1.15,U,U+1.1,-1.35,1.35,V("#e5c33c"))}let Mt=($,ut,gt,nt)=>Xt(A,y,T,F,[ut,U+gt],[$,U+gt],nt,15);if(a)!Re(T+qn/2,40)&&fe(T+qn/2)<.02&&fe(T)<.02&&fe(F)<.02&&Mt(-9.2,-5.4,.1,V("#a3967c"));else{for(let[$,ut]of[[-9.6,.6],[4.1,14.3]])Mt($,ut,.1,et);Mt(.6,4.1,.3,V("#8f9a6a"));for(let $ of[.6,4.1])Xt(A,y,T,F,$<2?[$,U+.3]:[$,U+.1],$<2?[$,U+.1]:[$,U+.3],V("#d9d4c6"),15);for(let[$,ut]of[[-12.6,-9.6],[14.3,17.3]]){Mt($,ut,.26,V("#b9b1a1"));let gt=$<0?ut:$;Xt(A,y,T,F,$<0?[gt,U+.1]:[gt,U+.26],$<0?[gt,U+.26]:[gt,U+.1],V("#d9d4c6"),15)}for(let $=Math.ceil(T/8)*8;$<F;$+=8)for(let ut of[-6.2,-2.8,7.5,10.9])A.up(rt(y,$,ut-.08,U+.13),rt(y,$,ut+.08,U+.13),rt(y,$+3,ut+.08,U+.13),rt(y,$+3,ut-.08,U+.13),V("#ece8da"));for(let[$,ut]of[[-11.2,1],[15.9,-1]])for(let gt=Math.ceil(T/40)*40;gt<F;gt+=40){let nt=yt(y,gt+10,$,U+.2);A.box(nt,-.08,.08,0,7,-.08,.08,V("#7d858e")),A.box(nt,ut>0?0:-2.4,ut>0?2.4:0,6.9,7.02,-.05,.05,V("#7d858e")),Tt.box(nt,ut>0?1.5:-2.5,ut>0?2.5:-1.5,6.8,6.9,-.16,.16,[1,.9,.68]),Wt.push(...rt(y,gt+10,$+ut*2,U+7))}for(let $=0;$<(e.saver?2:6);$++){let ut=K()<.5?-10.2-K()*2:14.8+K()*2;ks(A,yt(y,T+K()*qn,ut,U+.26,K()*6.28),K)}}for(let $ of ce){let ut=$.s-h,gt=$.s+h,nt=Math.max(ut,T),mt=Math.min(gt,F),dt=V("#d3cfc6"),oe=V("#aab0b7"),te=V(a?a.line:(u&&u.c||["#2A7AD0"])[0]),bt=V("#e9ecef"),Vt=V("#c9d0d6"),Ht=V("#8a929b");if(mt>nt){for(let[Yt,be,Ae]of[[-9.2,-1.78,1],[6.48,13.9,0]]){Xt(A,y,nt,mt,[be,.82],[Yt,.82],dt),Xt(A,y,nt,mt,[be,-1.2],[be,.82],oe),Xt(A,y,nt,mt,[Yt,.82],[Yt,-1.2],oe);let Ve=Ae?be-.75:Yt+.6;Xt(A,y,nt,mt,[Ve+.18,.835],[Ve,.835],V("#f2c230"));let ke=Ae?Yt:be,tn=Ae?-1:1,Fe=(Je,ei,Ci)=>{Xt(A,y,nt,mt,[ke+.07,Je],[ke+.07,ei],Ci),Xt(A,y,nt,mt,[ke-.07,ei],[ke-.07,Je],Ci)};Fe(.82,1.9,bt),Fe(1.9,2.1,te),Fe(4.5,4.75,te),Xt(Tt,y,nt,mt,[ke+.03,2.1],[ke+.03,4.5],[.5,.62,.7]),Xt(Tt,y,nt,mt,[ke-.03,4.5],[ke-.03,2.1],[.5,.62,.7]);let bn=[];for(let Je=0;Je<=7;Je++){let ei=Je/7;bn.push([Ae?zt(ke-1.1,.2,ei):zt(4.5,ke+1.1,ei),Ae?4.55+4.3*Math.sin(ei*1.45):4.55+4.3*Math.sin((1-ei)*1.45)])}for(let Je=0;Je<7;Je++)Xt(A,y,nt,mt,bn[Je+1],bn[Je],Dt(bt,.94+Je%2*.04)),Xt(A,y,nt,mt,[bn[Je][0],bn[Je][1]-.14],[bn[Je+1][0],bn[Je+1][1]-.14],Dt(Vt,.9));for(let Je=Math.ceil(nt/12)*12;Je<mt;Je+=12){let ei=yt(y,Je,ke,0);A.box(ei,-.14,.14,-1.2,4.8,-.14,.14,Ht);for(let qr=0;qr<7;qr++){let $s=bn[qr],pa=bn[qr+1],vi=rt(y,Je,$s[0],$s[1]-.4),Ii=rt(y,Je,pa[0],pa[1]-.4),fs=.07;A.quad([vi[0],vi[1],vi[2]+fs],[Ii[0],Ii[1],Ii[2]+fs],[Ii[0],Ii[1]+.3,Ii[2]+fs],[vi[0],vi[1]+.3,vi[2]+fs],Ht),A.quad([Ii[0],Ii[1],Ii[2]-fs],[vi[0],vi[1],vi[2]-fs],[vi[0],vi[1]+.3,vi[2]-fs],[Ii[0],Ii[1]+.3,Ii[2]-fs],Ht)}let Ci=Ae?ke+3:ke-3;Tt.box(yt(y,Je+4,Ci,0),-.14,.14,5.55,5.65,-1.5,1.5,[1,.98,.9]),Wt.push(...rt(y,Je+4,Ci,5.5)),Math.round(Je/12)%3===1&&A.box(yt(y,Je+6,Ae?ke+1.1:ke-1.1,.82),-.35,.35,.05,.48,-1.2,1.2,te)}}Xt(A,y,nt,mt,[13.9,-5.6],[13.9,-1.2],dt),Xt(A,y,nt,mt,[-9.2,-1.2],[-9.2,-5.6],dt),Xt(A,y,nt,mt,[-9.2,-5.6],[13.9,-5.6],Dt(dt,.6)),Xt(A,y,nt,mt,[13.97,-1.6],[13.97,-1.2],te),Xt(A,y,nt,mt,[-9.27,-1.2],[-9.27,-1.6],te);for(let[Yt,be]of[[-9.2,-1],[13.9,1]]){for(let Ae=Math.ceil(nt/5)*5;Ae<mt-4;Ae+=5){let Ve=rt(y,Ae+.4,Yt+be*.04,-4.7),ke=rt(y,Ae+4.4,Yt+be*.04,-4.7),tn=[Ve,ke,[ke[0],-2.1,ke[2]],[Ve[0],-2.1,Ve[2]]];Tt.quad(...be>0?tn:tn.reverse(),[.86,.8,.62])}for(let Ae=Math.ceil(nt/24)*24;Ae<mt;Ae+=24)A.box(yt(y,Ae,Yt-be*1.1,0),-.55,.55,U,-5.6,-.55,.55,j)}let It=Math.round((mt-nt)/5*(e.saver?.5:1));for(let Yt=0;Yt<It;Yt++){let be=nt+K()*(mt-nt),Ae=K()<.65?-7-K()*1.8:8.2+K()*5;ks(A,yt(y,be,Ae,.82,K()*6.28),K)}}for(let[It,Yt]of[[ut,-1],[gt,1]])if(It>=T&&It<F){let be=yt(y,It,2.35,0);for(let[Ae,Ve]of[[-11.55,-4.2],[4.2,11.55]])A.box(be,Ae,Ve,-5.6,.82,-.12,.12,dt);A.box(be,-11.55,11.55,-5.6,-3.1,-.12,.12,dt)}for(let[It,Yt]of[[-9.2,-1],[13.9,1]])for(let be=0;be<12;be++){let Ae=$.s-10-be*1.5;if(Ae<T||Ae>=F)continue;let Ve=zt(-4.6,U,be/12),ke=yt(y,Ae,It+Yt*1.5,0);A.box(ke,-1.3,1.3,Ve-.7,Ve,-.8,.8,oe);for(let tn of[-1.3,1.3])A.box(ke,tn-.05,tn+.05,Ve,Ve+1.1,-.8,.8,te);be%3===0&&A.box(ke,-1.5,1.5,Ve+2.6,Ve+2.75,-2.4,2.4,bt)}}}l&&ve(y,T,F,A,Tt,Ct,Wt,ce,K,Jt,Kt,se,Zn);for(let j of l?[]:ce){if(!c){let U=Math.max(j.s-h,T),et=Math.min(j.s+h,F);if(et>U){let vt=V("#c9c2b4"),Mt=V("#9d968a"),$=V("#5b7f9d"),ut=V("#dfe6ea");for(let[nt,mt,dt]of[[-9.8,-1.78,1],[6.48,14.2,0]]){Xt(A,y,U,et,[mt,.82],[nt,.82],vt),Xt(A,y,U,et,[mt,-1],[mt,.82],Mt),Xt(A,y,U,et,[nt,.82],[nt,-1],Mt);{let It=dt?mt-.75:nt+.6;Xt(A,y,U,et,[It+.16,.835],[It,.835],V("#f2c230"))}let oe=dt?nt-.4:nt+.75,te=dt?mt-.75:mt+.4,bt=(oe+te)/2,Vt=Math.max(U,j.s-95),Ht=Math.min(et,j.s+95);Ht>Vt&&(Xt(A,y,Vt,Ht,[te,4.75],[bt,5.25],$),Xt(A,y,Vt,Ht,[bt,5.25],[oe,4.75],$),Xt(A,y,Vt,Ht,[bt,5.13],[te,4.63],ut),Xt(A,y,Vt,Ht,[oe,4.63],[bt,5.13],ut),Xt(A,y,Vt,Ht,[te+.01,4.5],[te+.01,4.78],ut),Xt(A,y,Vt,Ht,[oe-.01,4.78],[oe-.01,4.5],ut));for(let It=Math.ceil(U/15)*15;It<et;It+=15)if(Math.abs(It-j.s)<96){let Yt=yt(y,It,bt,.82);A.box(Yt,-.14,.14,0,4.3,-.14,.14,ut),A.box(Yt,-2.6,2.6,3.75,3.87,-.06,.06,ut),Tt.box(Yt,-1.8,-.8,3.66,3.72,-.5,.5,[1,.95,.8]),Wt.push(...rt(y,It,bt-1.3,4.3)),Math.round(It/15)%2&&A.box(yt(y,It+6,bt,.82),-.35,.35,.05,.5,-1.2,1.2,V("#3f6f8f"))}else if(!dt||It<j.s||It>j.s+120){let Yt=yt(y,It,(nt+mt)/2,.82);A.box(Yt,-.07,.07,0,4.6,-.07,.07,ai),Tt.box(Yt,-.5,.5,4.5,4.6,-.12,.12,[1,.95,.8]),Wt.push(...rt(y,It,(nt+mt)/2,5.2))}}let gt=Math.round((et-U)/5*(e.saver?.5:1));for(let nt=0;nt<gt;nt++){let mt=U+K()*(et-U),dt=K()<.72?-3.1-K()*5:7.9+K()*5;(dt>0||mt<j.s+84)&&ks(A,yt(y,mt,dt<0?Math.min(dt,-7.2):dt,.82,K()*6.28),K)}}if(j.s>=T&&j.s<F){let vt=Jt===Ki.city,Mt=yt(y,j.s-18,-17.5,-.9),$=V(vt?"#e9d9b8":"#f0e4c8"),ut=vt?11:6,gt=vt?34:20;A.box(Mt,-5.5,5.5,0,ut,-gt,gt,$),A.gable(Mt,-6.4,6.4,ut,3,-gt-1,gt+1,V("#a6492f"),$),A.box(Mt,5.5,6.6,ut*.45,ut*.45+.3,-gt,gt,V("#5b7f9d"));for(let nt=-gt+2;nt<gt-2;nt+=4)for(let mt=1.2;mt<ut-1.5;mt+=3.6)zs(Tt,Mt,5.54,1,mt,mt+1.9,nt,nt+1.7,K()<.8?1:.3)}}let jt=(c?[[j.s-34,-8.7,1],[j.s-34,13.4,-1],[j.s+20,-8.7,1],[j.s+20,13.4,-1]]:[[j.s-88,-8.9,1],[j.s-88,13.4,-1],[j.s-20,13.4,-1],[j.s+46,-8.9,1],[j.s+46,13.4,-1],[j.s-122,-5.8,0],[j.s+126,-5.8,0]]).filter(U=>U[0]>=T&&U[0]<F);if(jt.length){let U=se(r_(j.en,j.mr)),et=se(new ns({map:U,emissive:"#ffffff",emissiveMap:U,emissiveIntensity:0})),vt=se(new Zi(4.6,1.44));at.push(et);for(let[Mt,$,ut]of jt){let gt=yt(y,Mt,$,.82);for(let nt of[0,Math.PI]){let mt=new un(vt,et);mt.rotation.y=ut*Math.PI/2-Math.atan2(gt.rz,gt.rx)+nt,mt.position.set(gt.x+Math.sin(mt.rotation.y)*.02,2.95,gt.z+Math.cos(mt.rotation.y)*.02),y.g.add(mt)}for(let nt of[-2.1,2.1])ut?A.box(gt,-.06,.06,0,2.8,nt-.06,nt+.06,ai):A.box(gt,nt-.06,nt+.06,0,2.8,-.16,-.05,ai)}}}let Ln=H(Kt,"sea")>.1,Ts=(j,jt,U)=>{if(fe(j)>.02&&!(Math.abs(jt)>40&&ue.some(et=>et[3]==="f"||et[2]>20&&Math.abs(j-(et[0]+et[1])/2)>26))||ie.some(et=>Math.abs(et-j)<9+U)||Jt.lag&&jt<-32&&jt>-190)return!1;if(l){let et=Q(j);return jt>-43-U&&jt<et.XR+16+U&&ce.some(vt=>Math.abs(vt.s-j)<h+25)?!1:jt<-16-U-(et.ty==="city"&&U>3?16:0)||jt>et.XR+3+U+(et.ty==="city"&&U>3?14:0)}return jt>-34-U&&jt<20+U&&ce.some(et=>Math.abs(et.s-j)<h+25)?!1:jt<-33-U||jt>14.5+U},$n=(j,jt)=>{for(let U=0;U<6;U++){let et=T+K()*qn,vt=K(),Mt=l?K()<.5?-(16.1+j+vt*vt*jt):Q(et).XR+3.1+j+vt*vt*(Ln?16:jt):K()<.5?-(33.1+j+vt*vt*jt):14.6+j+vt*vt*(Ln?16:jt);if(Ts(et,Mt,j))return[et,Mt]}return null},fo=Math.round(H(Kt,"tr")*g*(ce.length?.7:1));for(let j=0;j<fo;j++){let jt=$n(1.5,Jt.tr>100?330:260);if(jt){let U=S(...jt);if(Jt.sn&&U>Jt.sn*.8)continue;kp(A,...rt(y,jt[0],jt[1],U-.15),Jt,K()<Jt.palm,K,Math.abs(jt[1])>90)}}for(let j=0;j<26*g;j++){let jt=$n(0,50);jt&&Q2(A,...rt(y,jt[0],jt[1],S(...jt)-.1),Jt,K)}for(let j=0;j<70*g;j++){let jt=T+K()*qn,U=l?K()<.6?Q(jt).XL-1.6-(Q(jt).ty==="city"?3:0)-K()*14:Q(jt).XR+1.6+(Q(jt).ty==="city"?3:0)+K()*6:K()<.75?-6.6-K()*24:11.4+K()*5;if(fe(jt)>.02||Re(jt,1)||ie.some(gt=>Math.abs(gt-jt)<5)||ce.some(gt=>Math.abs(gt.s-jt)<h+25))continue;let[et,vt,Mt]=rt(y,jt,U,S(jt,U)-.05),$=Dt(V(Mn(Jt.lf,K)),1+K()*.5),ut=.3+K()*.5;for(let gt=0;gt<3;gt++){let nt=K()*6.28,mt=Math.cos(nt)*.35,dt=Math.sin(nt)*.35,oe=[et+mt*1.4,vt+ut,Mt+dt*1.4];A.tri([et-dt*.4,vt,Mt+mt*.4],[et+dt*.4,vt,Mt-mt*.4],oe,$,[0,1,0]),A.tri([et+dt*.4,vt,Mt-mt*.4],[et-dt*.4,vt,Mt+mt*.4],oe,$,[0,1,0])}}for(let j=0,jt=Jt.hs*(.5+K());j<jt;j++){let U=$n(6,120);U&&n_(A,Tt,yt(y,U[0],U[1],S(...U),(K()-.5)*.9+(K()<.5?0:1.57)),K)}for(let[j,jt,U]of Jt.ex||[])for(let et=0,vt=jt*(.4+1.2*K())+K()|0;et<vt;et++){let Mt=j==="turbine",$=$n(j==="rock"||j==="cow"||j==="camel"?1:j==="gopuram"||j==="dome"?14:Mt?120:9,Mt?240:j==="cow"?28:j==="rock"?70:60);if(!$)continue;let ut=S(...$);Math.abs(ut-S($[0],$[1]+3))>2.4&&j!=="rock"||hf[j](A,yt(y,$[0],$[1],ut,Mt?(K()-.5)*.5:j==="cow"||j==="camel"||j==="rock"?K()*6.28:K()<.5?0:1.57),K,U)}for(let j of Ut)j[0]>=T&&j[0]<F&&hf[j[2]](A,yt(y,j[0],j[1],S(j[0],j[1])-1),K);if(K()<H(Kt,"wf")&&!ce.length){let j=T+20+K()*80;if(!fe(j)&&!Re(j,40)){let jt=[200,170,145,120,100,86,74,62,52,42,34],U=S(j,200),et=1.6+K()*1.6;for(let vt=0;vt<jt.length-1;vt++){let Mt=S(j,jt[vt])+.5,$=S(j,jt[vt+1])+.5;Mt-$>1.5&&A.up(rt(y,j-et,jt[vt],Mt),rt(y,j+et,jt[vt],Mt),rt(y,j+et*1.2,jt[vt+1],$),rt(y,j-et*1.2,jt[vt+1],$),Dt([.86,.93,.97],.9+K()*.12))}}}for(let j=0;j<Jt.tw*(e.saver?.5:1);j++){let jt=$n(12,260);jt&&i_(A,Tt,yt(y,jt[0],jt[1],S(...jt),(K()-.5)*.3),K)}if(Jt===Ki.city&&!c&&!l&&!ce.length&&!_t.some(j=>j[1]+80>T&&j[0]-80<F))for(let j of[-31,13.2]){let jt=V("#b3a994");Xt(A,y,T,F,[j+.12,-1],[j+.12,1.1],jt,30),Xt(A,y,T,F,[j-.12,1.1],[j-.12,-1],jt,30),Xt(A,y,T,F,[j+.12,1.1],[j-.12,1.1],Dt(jt,1.1),30)}{let j=new un(se(A.geo()),W);j.castShadow=j.receiveShadow=!0,y.g.add(j)}Tt.empty||y.g.add(new un(se(Tt.geo()),_));let Vn=(j,jt,U)=>{let et=se(new Bn);et.setAttribute("position",new sn(j,3)),y.g.add(new jt(et,U))};Vn(Ct,Oo,Y),Wt.length&&!e.saver&&Vn(Wt,Bo,lt),m.add(y.g),pt.set(b,y)}function Oe(b){m.remove(b.g);for(let y of b.own){y.dispose();let T=at.indexOf(y);T>=0&&at.splice(T,1)}pt.delete(b.i)}function en(b,y){let T=Math.floor((b-p)/qn),F=Math.floor((b+x)/qn),A=Math.floor(b/qn);for(let Tt of[...pt.values()])(Tt.i<T-1||Tt.i>F+1)&&Oe(Tt);for(let Tt=0,Ct=0;Tt<=F-A&&Ct<y;Tt++)for(let Wt of Tt?[A+Tt,A-Tt]:[A])Wt>=T&&Wt<=F&&!pt.has(Wt)&&Ct<y&&(_e(Wt),Ct++)}let Zt=i.rake||null,Ne=u?u.L:0,We=u?u.n:Zt?Zt.cars.length+1:8,we=Zt&&Zt.goods?Wp:Di,pn=Zt&&Zt.goods?H2:rs,Yn=Zt&&Zt.goods?.64:af,zi=Zt&&Zt.dual?Bs*2+.02:Bs,Ws=Zt&&Zt.dual,Xs=Ws?7.03:5.53,Br=Ws?8.2:7.1,nn=l?(jo[l.kind]||jo.ord).L:u?We*Ne+(We-1)*rs:Zt?zi+Yn-pn+(We-1)*(we+pn)+(Zt.rear?af+Bs:0):We*dr+(We-1)*ta,oo=l?(jo[l.kind]||jo.ord).fl:Zt||u?Fr:1.1,qs=l?.85:u?1.9:Zt?{hood:3.5,dual:2.25}[Zt.eng.k]||2.45:hi?pi+ji*.2:1.7,gi=[],Ni=[],Ke=b=>(Ni.push(b),b),kr=null,os=null,ao=[],pr=0,xi=!e.saver,as=[],Ys=[],zr=new or({vertexColors:!0,roughness:.6,metalness:.2}),ia=Zt||u||l?[1,1,1]:Eh(i.livery)(1-.285),Rh=ia[0]*.3+ia[1]*.59+ia[2]*.11,sa=!Zt&&!u&&!l&&(a?!!a.text:i.livery.wy2==null&&1-i.livery.wy-i.livery.wh>.36),N=new or({map:Zt?Ke(Zt.goods?(kr=q2(Zt.cars)).t:j2(Zt.name)):sa?Ke(c_(Rh>.35?"#10204a":"#f6f8fb",a&&a.text)):null,transparent:!0,depthWrite:!1,roughness:.5});if(l)ge();else if(u)ht();else if(Zt)qt();else{let b=Ct=>{let Wt=(K,Kt,Jt)=>K.empty?null:[Ke(K.geo()),Kt,Jt];return{m:[Wt(Ct.body,R,1),Wt(Ct.det,R,0),Wt(Ct.gls,w,0),Wt(Ct.glow,O,-1),Ct.led.length?[Ke(rf(Ct.led,.024)),P,-1]:null,sa&&Ct.name.length?[Ke(rf([1,-1].map(K=>[K,Ct.name[0][0],Ct.name[0][1],pi+.24*ji,pi+.33*ji]),.012)),N,-1]:null].filter(Boolean),r:Ke(Ct.doorR.geo()),l:Ke(Ct.doorL.geo()),h:Ct.lamp.empty?null:Ke(Ct.lamp.geo()),t:Ct.tail.empty?null:Ke(Ct.tail.geo()),bg:Ct.bg,dz:Ct.dz}},y=b(Up(i.livery,!0,xi)),T=b(Up(i.livery,!1,xi)),F=Ke(of().geo()),A=Ke(G2(xi).geo()),Tt=Ke(new Zi(3.2,dr-2));Tt.rotateX(-Math.PI/2);for(let Ct=0;Ct<We;Ct++){let Wt=Ct===We-1,K=Ct===0||Wt?y:T,Kt=new ii,Jt=new ii,ce=(de,me,De)=>{let on=new un(de,me);return on.castShadow=De>0,on.receiveShadow=De>=0,Jt.add(on),on};for(let de of K.m)ce(...de);let se=ce(K.r,R,1),ae=ce(K.l,R,1);if(K.h&&ce(K.h,Ct?At:it,-1),K.t&&ce(K.t,Ct?At:B,-1),(Ct===2||Ct===5)&&ce(F,R,1),Wt&&(Jt.rotation.y=Math.PI),Kt.add(Jt),!Wt){let de=new un(A,R);de.castShadow=de.receiveShadow=!0,de.position.z=dr/2+ta/2,Kt.add(de)}for(let de of[-3.5,3.5]){let me=new un(Tt,xt);me.position.set(de,-.12,0),Kt.add(me)}m.add(Kt);let le={g:Kt,d:Wt?se:ae,off:nn/2-dr/2-Ct*(dr+ta)};gi.push(le);for(let de of K.bg)as.push({c:le,z:Wt?-de:de,ax:[-bs,bs],k:1});for(let de of K.dz)Ys.push(le.off-(Wt?-de:de))}}function ht(){let b=u,y={},T=Ke(Fp(xi).geo()),F=Ke(of("#8a3a30").geo()),A=Ke(new Zi(3.2,Ne-2)),Tt=We-1;A.rotateX(-Math.PI/2);for(let Ct=0;Ct<We;Ct++){let Wt=Ct===0?-1:Ct===Tt?1:0,K=b.dz?!1:b.me?Ct===1||We>3&&Ct===We-2:Ct%3===1,Kt=Wt+"|"+(K?1:0)+"|"+(Wt?0:Ct%2),Jt=new ii,ce=(le,de,me)=>{let De=new un(le,de);return De.castShadow=me>0,De.receiveShadow=me>=0,Jt.add(De),De},se=y[Kt]||(y[Kt]=(()=>{let le=J2(b,Wt,xi,K,Ct+2),de=me=>me.empty?null:Ke(me.geo());return{...le,G:[[de(le.body),R,1],[de(le.det),R,0],[de(le.gls),w,0],[de(le.glow),O,-1],[de(le.lamp),Wt<0?it:B,-1],[de(le.tail),Wt>0?At:B,-1]].filter(me=>me[0]),A:de(le.lA),B2:de(le.lB)}})());for(let le of se.G)ce(...le);if(se.ledP){let le=new Bn,de=[];for(let me of[0,1,2,0,2,3])de.push(...se.ledP[me]);le.setAttribute("position",new sn(de,3)),le.setAttribute("uv",new sn([0,0,1,0,1,1,0,0,1,1,0,1],2)),ce(Ke(le),P,-1)}K&&ce(F,R,1),Ct<Tt&&(ce(T,R,1).position.z=Ne/2+rs/2);for(let le of[-3.5,3.5])ce(A,xt,-1).position.set(le,-.12,0);let ae={g:Jt,off:nn/2-Ne/2-Ct*(Ne+rs),sl:se.A?[ce(se.A,R,0),ce(se.B2,R,0)]:null};m.add(Jt),gi.push(ae);for(let le of se.bg)as.push({c:ae,z:le,ax:[-bs,bs],k:1});for(let le of se.DC)Ys.push(ae.off-le)}}function qt(){let b={},y=Ke(new Zi(3.2,Di-2)),T=Ke(Fp(xi).geo()),F=(Wt,K,Kt,Jt)=>{let ce=new un(K,Kt);return ce.castShadow=Jt>0,ce.receiveShadow=Jt>=0,Wt.add(ce),ce},A=(Wt,K,Kt)=>{for(let[Jt,ce,se]of Kt)if(Jt&&!Jt.empty){let ae=K+Kt.indexOf(Kt.find(le=>le[0]===Jt));F(Wt,b[ae]||(b[ae]=Ke(Jt.geo())),ce,se)}};y.rotateX(-Math.PI/2);let Tt=$2(Zt.eng,xi);for(let Wt of Zt.rear?[0,1]:Ws?[0,2]:[0]){let K=new ii,Kt=K;if(Wt===1&&(K.rotation.y=Math.PI),A(Kt,"e",[[Tt.body,R,1],[Tt.det,R,1],[Tt.gls,w,0],[Tt.lamp,Wt?B:it,-1],[Tt.tail,Wt===1?At:B,-1],[Tt.lampB,B,-1]]),Tt.elec){let se=Ke(of("#b8362a",Xs).geo()),ae=F(Kt,se,R,1);ae.position.z=Bs/2-4.2;{let le=new Ie,de=V("#b8362a"),me=Oi+Ur;le.box(ot,-.75,.75,me-.05,me+.2,-.9,.9,de);for(let De of[-.45,.45])le.box(ot,De-.05,De+.05,me+.24,me+.32,-.8,.75,de),le.box(ot,De-.03,De+.03,me+.34,me+.4,-.75,.4,de);for(let De of[-.15,.15])le.box(ot,-.9,.9,me+.42,me+.48,De-.05,De+.05,de);F(Kt,Ke(le.geo()),R,1).position.z=-Bs/2+4.2}}let Jt=new ii;Jt.add(K),m.add(Jt);let ce={g:Jt,off:Wt===1?Bs/2-nn/2:nn/2-Bs/2-(Wt?Bs+.02:0),h:8};gi.push(ce);for(let se of Tt.bg)as.push({c:ce,z:se,ax:[-ea,0,ea],k:ff/Hs,e:1})}if(Zt.goods){Zt.cars.forEach((Wt,K)=>{let Kt=X2(Wt,xi,K===Zt.cars.length-1),Jt=new ii,ce=Y2(Kt.mk,kr.at);A(Jt,"w"+K,[[Kt.body,R,1],[Kt.det,R,1],[Kt.gls,w,0],[Kt.glow,O,-1],[Kt.tail,At,-1]]),ce&&F(Jt,Ke(ce),N,-1);let se={g:Jt,off:nn/2-zi-Yn-we/2-K*(we+pn)};m.add(Jt),gi.push(se);for(let ae of Kt.bg)as.push({c:se,z:ae,ax:[-Ah,Ah],k:1})});return}let Ct={};Zt.cars.forEach((Wt,K)=>{let Kt=K===Zt.cars.length-1,Jt=Kt&&!Zt.rear,ce=K%2,se=Wt.id+(Jt?"L":"")+(Wt.van?"":ce),ae=Ct[se]||(Ct[se]=V2(Wt,xi,Jt,K+3)),le=new ii;if(A(le,"c"+se,[[ae.body,R,1],[ae.det,R,0],[ae.gls,w,0],[ae.glow,O,-1],[ae.tail,At,-1]]),ae.name.length){let me="n"+ae.ny;F(le,b[me]||(b[me]=Ke(rf([1,-1].map(De=>[De,...ae.name[0],...ae.ny]),0,wh+.02))),N,-1)}Kt||(F(le,T,R,1).position.z=Di/2+rs/2);for(let me of[-3.5,3.5])F(le,y,xt,-1).position.set(me,-.12,0);let de={g:le,off:nn/2-Bs-af-Di/2-K*(Di+rs),leaf:[]};if(ae.leaf){let me="l"+se;b[me]=b[me]||Ke(ae.leaf.geo());for(let De of ae.DD){let on=F(le,b[me],R,0);on.position.set(-wh+.06,0,De-hr),de.leaf.push(on)}}m.add(le),gi.push(de);for(let me of ae.bg)as.push({c:de,z:me,ax:[-bs,bs],k:1});for(let me of ae.DD)Ys.push(de.off-me)})}let Ot=new sr(Ke((Zt&&Zt.goods?W2:z2)(xi).geo()),zr,Math.max(1,as.filter(b=>!b.e).length)),kt=Zt?new sr(Ke(K2(xi).geo()),zr,Zt.rear||Ws?4:2):null,ye=new sr(Ke(k2(xi?28:14).geo()),zr,Math.max(1,as.reduce((b,y)=>b+y.ax.length,0))),Te=new yn,pe=new yn,Ee=0;for(let b of[Ot,ye,kt])b&&(b.frustumCulled=!1,b.receiveShadow=!0,m.add(b),Ni.push(b));l&&(Ot.visible=ye.visible=!1),Ni.push(zr,N,w,P,B,Ft,Gt);let Ue=()=>{let b=t&&(t.halt>=0||t.red||t.kmh<ls*3.6/(ct/1e3)-4);Ft.color.set(b?"#ff2a20":"#7a1512")};function je(b){b>0&&b<20&&(Ee=(Ee+Math.min(b/Hs,.42))%6.2832);let y=0,T=0,F=0;if(os){pr+=qe(b,-.2,.2),ao.forEach((A,Tt)=>{let Ct=A.c.g.rotation.y,Wt=Math.sin(Ct),K=Math.cos(Ct),Kt=A.c.g.position;pe.makeRotationX(-(pr/A.r)%6.2832).scale({x:A.w,y:A.r*2,z:A.r*2}),Te.makeRotationY(Ct).setPosition(Kt.x+K*A.x+Wt*A.z,A.r,Kt.z-Wt*A.x+K*A.z).multiply(pe),os.setMatrixAt(Tt,Te)}),os.instanceMatrix.needsUpdate=!0;return}for(let A of as){let Tt=A.c.g.rotation.y,Ct=Math.sin(Tt),Wt=Math.cos(Tt),K=A.c.g.position;Te.makeRotationY(Tt).setPosition(K.x+Ct*A.z,0,K.z+Wt*A.z),A.e?kt.setMatrixAt(F++,Te):Ot.setMatrixAt(T++,Te),pe.makeRotationX(-Ee),A.k!==1&&pe.scale({x:1,y:A.k,z:A.k});for(let Kt of A.ax){let Jt=A.z+Kt;Te.makeRotationY(Tt).setPosition(K.x+Ct*Jt,Hs*A.k,K.z+Wt*Jt).multiply(pe),ye.setMatrixAt(y++,Te)}}kt&&(kt.instanceMatrix.needsUpdate=!0),Ot.instanceMatrix.needsUpdate=ye.instanceMatrix.needsUpdate=!0}let cn=3.4,Pe=[],rn=()=>Math.max(1,Pe.length);{let b=e.saver?2:1;for(let y=0;y<Ys.length;y+=b)for(let T=0;T<7;T++)Pe.push([y,T])}let Pn=b=>{let y=new Ie;return b(y),Ke(y.geo())},Sn=[1,1,1],Tn=new ns({vertexColors:!0}),Hn=(b,y)=>{let T=new sr(b,Tn,y);return T.frustumCulled=!1,T.castShadow=!e.saver,T.visible=!1,T.setColorAt(0,new Xe),m.add(T),Ni.push(T),T},Le=Hn(Pn(b=>{b.box(ot,-.2,.2,.8,1.4,-.12,.12,Sn),b.box(ot,-.06,.06,1.38,1.48,-.06,.06,[.7,.6,.5])}),rn()),ti=Hn(Pn(b=>{Fn(b,0,0,1.46,1.66,.105,8,Sn),Fn(b,0,.02,1.6,1.73,.115,8,[.09,.07,.07])}),rn()),fn=Hn(Pn(b=>b.box(ot,-.075,.075,-.8,.02,-.085,.085,Sn)),rn()*2),Gi=Hn(Pn(b=>{b.box(ot,-.05,.05,-.56,0,-.06,.06,Sn)}),rn()*2),Wn=Hn(Pn(b=>{b.box(ot,-.17,.17,.1,.62,-.11,.11,Sn),b.box(ot,-.1,.1,.62,.95,-.02,.02,[.4,.4,.4])}),rn()),Gr=[Le,ti,fn,Gi,Wn];Ni.push(Tn);let _i=l?.16:.82,Cn={i:-1,ti:-1e3,T:0},ln=new yn,Xn=new yn().makeScale(0,0,0),Ri=-1;function Nn(b){if(t.halt>=0||t.done){let K=t.done?t.st.length-1:t.halt,Kt=t.done?1e3:t.wait?t.wait*3600:60;Cn.i!==K||!Cn.in?Cn={i:K,ti:t.done?ls>1?0:1e3:Kt-t.left*3600,T:Kt,in:1}:Cn.ti=t.done?Cn.ti+b:Kt-t.left*3600}else{Cn.in=0;let K=-1,Kt=520;Rt.forEach((Jt,ce)=>{let se=Math.abs(Jt.s-He);se<Kt&&(!t.stops||t.stops[ce])&&(Kt=se,K=ce)}),K!==Cn.i?Cn={i:K,ti:K>=0&&Rt[K].s<He-2?1e3:-1e3,T:60}:Cn.ti>-999&&(Cn.ti+=b)}let y=Pe.length>0&&Cn.i>=0&&Math.abs(Rt[Cn.i].s-He)<520&&xn!==3&&!(l&&$t(Rt[Cn.i])==="toll");for(let K of Gr)K.visible=y;if(!y)return;let T=Cn.i,F=Rt[T].s,A=Cn.ti,Tt=Ri!==T,Ct=new Xe,Wt=K=>{let Kt=V(K);return Ct.setRGB(Kt[0],Kt[1],Kt[2])};Pe.forEach(([K,Kt],Jt)=>{let ce=Vn=>an(T*131+K*17+Kt*5,Vn),se=T===0?0:1+Math.floor(an(T*7+K,3)*3),ae=T===Rt.length-1?0:1+Math.floor(an(T*5+K,8)*4),le=Kt<3,de=le?Kt:Kt-3,me=qe((Cn.T-cn-4)/(1+se+ae*1.1+1),.25,1),De=oc(F,Ys[K]),on=an(T,K)<.5?1:-1;if(Tt){Le.setColorAt(Jt,Wt(mi[ce(1)*mi.length|0])),ti.setColorAt(Jt,Wt(ki[ce(2)*ki.length|0]));let Vn=Wt(["#2b3240","#3d3a36","#4a5568","#6a3a4a"][ce(3)*4|0]);fn.setColorAt(Jt*2,Vn),fn.setColorAt(Jt*2+1,Vn);let j=Wt(mi[ce(1)*mi.length|0]).multiplyScalar(.88);Gi.setColorAt(Jt*2,j),Gi.setColorAt(Jt*2+1,j),Wn.setColorAt(Jt,Wt(["#1f2a38","#7a2e2e","#2f5d50","#5b4a7a"][ce(4)*4|0]))}let Zn=Vn=>{if(le){if(de>=se)return null;let $=Vn-cn-.3-de*me;if($<0)return null;let ut=F-(l?14:18)+(ce(5)-.5)*9,gt=-3.7-ce(6)*.6,nt=1.15+ce(7)*.4;if($<1){let Ht=$;return[De+(ce(8)-.5)*.3,zt(-1,-2.7,Ht),Ht<.42?oo:_i]}let mt=2.2/nt,dt=$-1;if(dt<mt){let Ht=dt/mt;return[zt(De,De+Math.sign(ut-De)*1.4,Ht),zt(-2.7,gt,Ht),_i]}let oe=De+Math.sign(ut-De)*1.4,te=Math.abs(ut-oe),bt=(dt-mt)*nt;if(bt<te)return[oe+Math.sign(ut-oe)*bt,gt,_i];let Vt=bt-te;return Vt<5?[ut,gt-Vt,_i]:null}if(de>=ae)return null;let j=(Vn-cn-.3-(se+.4)*me)/(1.1*me),jt=j<=0?0:Math.floor(j)+vn(0,.5,j%1),U=$=>[De+on*(.75+$*.68),-2.75-$%2*.1,_i],et=de-Math.min(jt,de);if(j>de){let $=j-de;if($>=1)return null;let ut=U(0);return $<.45?[zt(ut[0],De,$/.45),zt(ut[1],-2.45,$/.45),_i]:[De,zt(-2.45,-.9,($-.45)/.55),$>.62?oo:_i]}let vt=vn(-3,2.2,Vn),Mt=U(et);return[zt(De+(ce(9)-.5)*5,Mt[0],vt),zt(-3.1-ce(10)*1.5,Mt[1],vt),_i]},An=Zn(A);if(!An||Math.abs(An[0]-He)>420){for(let Vn of[Le,ti,Wn])Vn.setMatrixAt(Jt,Xn);for(let Vn of[fn,Gi])Vn.setMatrixAt(Jt*2,Xn),Vn.setMatrixAt(Jt*2+1,Xn);return}let Jn=Zn(A+.12),Gn=dn(An[0],An[1],An[2]+gi[0].g.position.y*0),ai=Jn&&dn(Jn[0],Jn[1],0),Wi=ai?Math.hypot(ai.x-Gn.x,ai.z-Gn.z)/.12:1,Ln=Wi>.15,Ts=.9+ce(11)*.16,$n=ai&&Ln?Math.atan2(ai.x-Gn.x,ai.z-Gn.z):Math.PI/2+(A<-2?(ce(12)-.5)*2.4:0),fo=Ln?Math.sin(aa*7.5+Jt)*.5:0;Te.makeRotationY($n).scale({x:Ts,y:Ts,z:Ts}).setPosition(Gn.x,Gn.y,Gn.z),Le.setMatrixAt(Jt,Te),ti.setMatrixAt(Jt,Te);for(let Vn of[0,1]){let j=Vn?-1:1;pe.makeRotationX(fo*j).setPosition(j*.1,.8,0),ln.multiplyMatrices(Te,pe),fn.setMatrixAt(Jt*2+Vn,ln),pe.makeRotationX(-fo*j*.8).setPosition(j*.255,1.37,0),ln.multiplyMatrices(Te,pe),Gi.setMatrixAt(Jt*2+Vn,ln)}ce(13)<.5?(pe.makeTranslation(.36,0,Ln?-.25:0),ln.multiplyMatrices(Te,pe),Wn.setMatrixAt(Jt,ln)):Wn.setMatrixAt(Jt,Xn)}),Ri=T;for(let K of Gr)K.instanceMatrix.needsUpdate=!0,Tt&&(K.instanceColor.needsUpdate=!0)}let kn=[],cs=7;if(l){let b=new ns({vertexColors:!0});Ni.push(b);let y={city:["auto","car","scoot","car","bus","van","scoot","car"],x:["car","truck","car","jeep","bus","truck","car","van"],v:["car","scoot","jeep","truck","auto","bus","scoot","van"]},T=e.saver?8:22,F=l.kind==="city"||l.kind==="ecity";for(let A=0;A<T+3;A++){let Tt=0,Ct=()=>an(A*13+7+cs,++Tt),Wt=A>=T?y.x:F?y.city:A%3?y.x:y.v,K=Wt[A%8],Kt=new Ie,Jt=yh(Kt,{...ot},Ct,K),ce=new ii,se=new un(Ke(Kt.geo()),b),ae=new Ie,le=new Ie;se.castShadow=!0,ce.add(se);for(let De of Jt[1]?[Jt[1],-Jt[1]]:[0])ae.box(ot,Jt[0],Jt[0]+.03,Jt[2],Jt[2]+.14,De-.12,De+.12,[1,1,1]);ce.add(new un(Ke(ae.geo()),it)),m.add(ce);let de=A>=T,me=de||A%5>2;kn.push({m:ce,ty:K,own:de?A-T+1:0,fw:me,j:A%3+(A%7===3?1:0),v:(me?1:-1)*((K==="auto"||K==="scoot"?9:K==="truck"||K==="bus"?13:18)+an(A,4)*5),q:an(A,9)*700,gap:0})}}else if(i.metro){let b=new ns({vertexColors:!0}),y=T=>{let F=0;return()=>an(T*13+7,++F)};Ni.push(b);for(let T=0;T<(e.saver?8:18);T++){let F=new Ie;zp(F,{...ot},y(T));let A=new un(Ke(F.geo()),b),Tt=T%2===0;A.castShadow=!0,m.add(A),kn.push({m:A,x:(Tt?[-7.8,-4.5,-1.2]:[5.8,9.2,12.5])[(T>>1)%3],v:(Tt?1:-1)*(8+an(T,4)*6),q:an(T,9)*640})}}function fc(b){let y=t.halt>=0||t.done||ls<1.5;for(let T of kn){let F,A;if(T.own){let Wt=[0,62,128,-70][T.own]+18*Math.sin(aa*.045+T.own*2);T.own<3?(T.gap=qe(T.gap+(y?10:-3)*b,0,420),F=nn/2+Wt+T.gap):F=-nn/2+Wt,A=0;let K=Q(He+F);if(T.gap>300||T.own===3&&Wr()>.2||K.A===ro.kaccha){T.m.visible=!1;continue}}else{T.q+=T.v*b,F=((T.q-He)%700+700)%700-240;let Wt=Q(He+F),K=Wt.A.n;if(/auto|scoot/.test(T.ty)&&!/city|state|pukka|single|semi|nh2|kaccha/.test(Wt.ty)||T.fw&&(K<2||Wt.t>.2)||!T.fw&&T.j>=K){T.m.visible=!1;continue}A=T.fw?Wt.L+Wt.w*(1.5+T.j%(K-1)):Wt.OL+Wt.w*(K-1-T.j+.5)}let Tt=dn(He+F,A,0),Ct=dn(He+F+4,A,0);T.m.visible=!0,T.m.position.copy(Tt),T.m.rotation.y=Math.atan2(-(Ct.z-Tt.z),Ct.x-Tt.x)+(T.fw?0:Math.PI)}}let mr=new ii,ra=null,pf=!1,Ch=["#ff3b30","#2ee36a"].map(b=>Ke(new Kn({color:b})));if(l){let b=new Ie,y=V("#39414b");for(let T of[-2.9])b.box(ot,T-.07,T+.07,-.3,5.6,-.07,.07,y),b.box(ot,T,.9,5.4,5.52,-.05,.05,y);for(let[T,F]of[[-2.9,3.1],[.6,5]])b.box(ot,T-.2,T+.2,F-.5,F+.55,-.14,.1,V("#15181c"));mr.add(new un(Ke(b.geo()),W));for(let[T,F]of[[0,.28],[1,-.28]])for(let[A,Tt]of[[-2.9,3.1],[.6,5]]){let Ct=new Ie;Fn(Ct,0,0,0,.03,.13,14,[1,1,1],[1,1,1]);let Wt=Ke(Ct.geo());Wt.rotateX(Math.PI/2);let K=new un(Wt,Ch[T]);K.position.set(A,Tt+F,.11),K.userData.i=T,mr.add(K)}mr.visible=!1,m.add(mr)}function Zp(){let b=!!t.red;if(b&&!pf&&(ra=oc(He,nn/2+qe(ls*1.9,5,34))),pf=b,mr.visible=ra!=null&&ra>He-120,!mr.visible)return;let y=dn(ra,0,0),T=dn(ra+2,0,0);mr.position.copy(y),mr.rotation.y=Math.atan2(y.x-T.x,y.z-T.z),Ch[0].color.set(b?"#ff3b30":"#3a1210"),Ch[1].color.set(b?"#0d3318":"#2ee36a")}function Jp(b){for(let y of kn){y.q+=y.v*b;let T=((y.q-He)%640+640)%640-260,F=dn(He+T,y.x,-.8-c),A=dn(He+T+4,y.x,0);y.m.position.copy(F),y.m.rotation.y=Math.atan2(-(A.z-F.z),A.x-F.x)+(y.v<0?Math.PI:0)}}let ws=new un(Ke(new Zi(l?4.5:9,l?4.5:9)),Ke(new Kn({map:z,color:"#fff1cf",transparent:!0,opacity:0,blending:Pr,depthWrite:!1})));m.add(ws);let He=0,ls=0,co=0,xn=0,hs=1,oa=null,yi="auto",wn=null,Zs=0,dc=0,Ih=0,pc=!1,mf=0,aa=0,ca=0,la=0,gf=0,Vr=!0,xf=-1,_f=0,lo=0,yf=0,mc=0,Hr=[{yaw:.5,pit:.21,d:27},{yaw:0,pit:0,d:0},{yaw:0,pit:0,d:1},{yaw:.62,pit:.62,d:170},{yaw:2.5,pit:.13,d:30},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1},{yaw:0,pit:0,d:1}];l&&(Hr[0].d=nn*1.15+6,Hr[3].d=95,Hr[4].d=nn*1.1+5);let Js=Hr.map(b=>({...b})),dn=(b,y,T)=>{let F=cc(b),A=Math.hypot(1,F);return new Bt(so(b)-so(He)+y/A,T,-(b-He)+y*F/A)},Wr=()=>{let b=1e9;for(let y of Rt)(!l||$t(y)!=="toll")&&(b=Math.min(b,Math.abs(y.s-He)));return l?1-vn(45,130,b):1-vn(120,340,b)},$p=b=>{let y=1e9;for(let T of Rt)(!l||$t(T)==="bus")&&(y=Math.min(y,Math.abs(T.s-b)));return y<h-4?1:0},ha=b=>{let y=Re(b,12);return y?vn(-12,6,Math.min(b-y[0],y[1]-b)):0},Ph=0,vf=l?l.K.H+.3:Ws?6.45:4.35,Xr=l||Zt&&Zt.goods?gi[0]:gi[Math.min(2,gi.length-1)],Mf=l?l.K.W:Zt&&Zt.goods?1.5:1.6,Qi=l?l.K.truck?l.K.ey:(l.K.wy[0]+l.K.wy[1])/2+.1:oo+1.28,gc=l?l.K.truck?-Xr.off*0-(l.K.tr?6.1:nn)/2+1.15:-nn*.12:Zt&&Zt.goods?-5:2.2,As=0,ua=new Kn({vertexColors:!0}),Vi=new ii;Ni.push(ua);{let b=new Ie,y=V(l?"#cfc9bd":"#dcd8cc"),T=V("#3a3f47"),F=V(l?"#8a3b34":"#2f5f86"),A=Mf,Tt=[-.95,.75],Ct=Qi-.42,Wt=Qi+.42,K=(se,ae,le,de,me)=>b.box(ot,A-.07,A,le,de,se,ae,me);K(-2.6,2.4,Qi-1.4,Ct,y),K(-2.6,2.4,Wt,Qi+1.1,y),K(-1.12,Tt[0],Ct,Wt,y),K(Tt[1],2.4,Ct,Wt,y),K(-2.6,-2.45,Ct,Wt,y),b.box(ot,A-.14,A,Ct-.05,Ct,-2.6,2.4,Dt(y,.8));for(let[se,ae]of[[Tt[0]-.04,Tt[0]],[Tt[1],Tt[1]+.04]])b.box(ot,A-.1,A,Ct,Wt,se,ae,T);if(b.box(ot,A-.1,A,Wt,Wt+.04,Tt[0],Tt[1],T),l?l.K.bars:Zt&&!Zt.goods&&Zt.cars.some(se=>/sl|gs|mail|icf/i.test(se.id||"")))for(let se of[.2,.4])b.box(ot,A-.06,A-.045,Ct+se,Ct+se+.018,Tt[0],Tt[1],V("#aab2ba"));else(!l||!l.truck)&&b.box(ot,A-.12,A-.07,Ct,Wt+.1,Tt[1]-.2,Tt[1]+.1,Dt(F,.8));!(l&&l.truck)&&!(Zt&&Zt.goods)&&(b.box(ot,A-1.05,A-.16,Qi-1.1,Qi-.08,-1.2,-1.08,F),b.box(ot,A-.95,A-.28,Qi-.08,Qi+.08,-1.2,-1.09,Dt(F,1.15)),b.box(ot,A-.16,A-.1,Qi-.62,Qi-.56,-.9,.3,T));let Jt=new un(Ke(b.geo()),ua),ce=new un(Jt.geometry,ua);ce.scale.x=-1,ce.material=Ke(new Kn({vertexColors:!0,side:2})),Vi.add(Jt,ce),Vi.visible=!1,m.add(Vi)}let gr=null;function Kp(b){return(gr===null||b-gr>nn+30+ls*1.2||gr-b>320)&&(gr=b+qe(ls*4.5,12,150)),gr}function jp(b){let y=Qp(b);if(b===0||b===4){let T=y.p,F=He-T.z,A=T.x-dn(F,0,0).x,Tt=(1-vn(1.5,2.6,Math.abs(A)))*(1-vn(nn/2+.5,nn/2+4,Math.abs(F-He)));Tt>0&&T.y<vf+.9&&(ha(F)>.5?T.x+=(A<0?-1:1)*Math.max(0,2.4-Math.abs(A))*Tt:T.y=zt(T.y,vf+.9,Tt))}return y}function Qp(b){let y=t0(b===3&&Ph?0:b),T=He-y.p.z,F=b===1||b===5||b===7?0:ha(T);if(c&&(b===0||b===4&&Js[4].d<60)){let Wt=Rt.reduce((Jt,ce)=>Math.min(Jt,Math.abs(ce.s-T)),1e9),K=1-vn(h+16,h+50,Wt),Kt=dn(T,0,0);K&&(y.p.x=zt(y.p.x,Kt.x+qe(y.p.x-Kt.x,-7.6,12.2),K),y.p.y=zt(y.p.y,qe(y.p.y,2,4.3),K))}if(!F)return y;let A=y.p,Tt=dn(T,0,0),Ct=A.x-Tt.x;if(l&&b!==2){let Wt=Q(T),K=Wt.OL-Wt.OR>2?Wt.OR+.2:Wt.XR-.2;return A.x=zt(A.x,Tt.x+qe(Ct,Wt.XL+.2,K),F),A.y=zt(A.y,qe(A.y,.9,4.4),F),y}if(b===2){let Wt=dn(T-6,-2.55,2.7),K=dn(T+30,-1.7,2.2);return A.lerp(Wt,F),y.t.lerp(K,F),y.f=zt(y.f,62,F),y}return A.x=zt(A.x,Tt.x+qe(Ct,-2.5,6.8),F),A.y=zt(A.y,qe(A.y,.9,5.6),F),y}function t0(b){let y=oc(He,nn/2),T=ca<la,F=Wr(),A=Js[b];if(b===0&&F>0&&A.yaw===Hr[0].yaw&&A.pit===Hr[0].pit&&(A={yaw:zt(A.yaw,l?2.72:2.86,F),pit:zt(A.pit,l?.13:.05,F),d:zt(A.d,l?nn*1.1+6:27,F)}),b===5){let se=Xr.g,ae=se.rotation.y,le=Math.cos(ae),de=Math.sin(ae),me=(Zn,An,Jn)=>new Bt(se.position.x+le*Zn+de*Jn,An,se.position.z-de*Zn+le*Jn),De=.62+A.yaw*As*-1,on=As*(Mf-.62);return{p:me(on,Qi,gc+.12),t:me(on+As*Math.cos(De)*20,Qi-1.1-A.pit*26,gc+.12-Math.sin(De)*20),f:T?74:60}}if(b===6){let se=Kp(y),ae=$p(se),le=l?ae>.5?-2.75:Q(se).XL-2.4:c?-6:ae>.5?-3.6:-6.4,de=dn(se,le,0);de.y=l?ae>.5?1.75:Math.max(1.5,S(se,le)+1.6):c||ae>.5?2.6:Math.max(1.5,S(se,le)+1.7);let me=y-se,De=zt(y,y-nn,vn(-30,nn+30,me)),on=dn(De+A.yaw*-Math.max(8,Math.abs(De-se)),0,(l?1.3:1.9)-A.pit*14),Zn=Math.hypot(De-se,6);return{p:de,t:on,f:qe(2*Math.atan((l?5:7)*A.d/Zn)*57.3,20,T?80:66)}}if(b===7){if(l){let ae=l.K;return{p:dn(He-nn*.1,-ae.W-1.25,.62),t:dn(y-ae.ax[0]+6+A.yaw*-9,-ae.W+.5,.62-A.pit*9),f:T?74:60}}let se=He+Xr.off-(Zt&&!Zt.goods||u?11:8);return{p:dn(se,2.75,.72),t:dn(se+9+A.yaw*9,1.15,.55-A.pit*9),f:T?72:56}}if(l&&b===1){let se=dn(y-.45,.36,l.K.ey),ae=dn(y+70,0,l.K.ey-2.4-A.pit*40),le=Math.atan2(ae.x-se.x,se.z-ae.z)+A.yaw;return{p:se,t:new Bt(se.x+Math.sin(le)*70,ae.y,se.z-Math.cos(le)*70),f:T?74:60}}if(l&&b===2){let se=Math.max(2.5,(nn*.55+4.5)*A.d),ae=zt(1.2,2.3,qe(A.d)),le=dn(He,-se,ae),de=dn(He+A.yaw*40,0,1.55-A.pit*14),me=dn(y+3.4,-3.05,1.85),De=dn(y-5.5+A.yaw*12,-1.5,1.5-A.pit*8);return{p:le.lerp(me,F),t:de.lerp(De,F),f:zt(T?72:56,T?76:64,F)}}if(b===1){let se=dn(y-.2,0,3.05),ae=dn(y+70,0,2.2-A.pit*40),le=Math.atan2(ae.x-se.x,se.z-ae.z)+A.yaw;return{p:se,t:new Bt(se.x+Math.sin(le)*70,ae.y,se.z-Math.cos(le)*70),f:T?72:58}}if(b===2){let se=1-F,ae=qe(A.d),le=He+zt(u?nn/2-Ne-rs-3.4:Zt?nn/2-zi-pn-we-pn-(Zt.goods?2.9:1.12*ss)-1.5:nn/2-53,zt(u?nn/2-Ne*1.5-rs-(u.me?2:0):Zt?nn/2-zi-pn*1.5-we-1:nn/2-2*dr-1.5*ta-1,nn*(T?.36:.28),se),vn(.25,.9,A.d));return{p:dn(le+zt(2,zt(-2.5,4,se),ae),-Math.max(3.4,zt(6.3,17,se)*A.d),zt(1.5,zt(2.75,3.3,se),ae)),t:dn(le+zt(2,zt(1.2,T?1:8,se),ae)+A.yaw*40,0,zt(1.2,1.9,ae)-A.pit*14),f:T?zt(74,66,se):zt(66,52,se)}}let Tt=b===4&&ha(y-10);Tt>.01&&(A={...A,d:zt(A.d,Math.min(A.d,26),Tt)});let Ct=b===3?dn(He+nn*.18,0,0):l?dn(b===4?He:y-Math.min(13,nn*.5),0,b===4?1.7:1.3):b===4?dn(zt(y-10,He,vn(60,230,A.d)),0,1.9):dn(y-13,0,2.4),Wt=Math.atan2(cc(y-13),1)+A.yaw+Math.PI,K=A.d*(T?b===3?1.25:1.12:1),Kt=Math.cos(A.pit),Jt=new Bt(Ct.x+Math.sin(Wt)*Kt*K,Ct.y+Math.sin(A.pit)*K,Ct.z-Math.cos(Wt)*Kt*K),ce=He-Jt.z;if(Jt.y=Math.max(Jt.y,(b!==3&&Re(ce,0)?-9:S(ce,Jt.x+so(He)-so(ce)))+1.6,F>.5&&b===4?2.6:.75),b===0){Ct.y+=1.2;let se=l?4:7;Ct.x-=Math.sin(Wt)*se*Kt,Ct.z+=Math.cos(Wt)*se*Kt}return Ct.y-=K*(T?.12:.05),{p:Jt,t:Ct,f:T?60:48}}let ho=new Bt,zn=new Xe,Lh=new Xe;function e0(b){let y=t.T||{dl:1,gw:0,fr:.5},T=yi==="day"?1:yi==="night"?0:y.dl,F=yi==="auto"?y.gw*Math.min(1,y.dl*3+.25):0;if(wn===null)wn=T,Zs=F;else{let Wt=e.reduced?1:1-Math.exp(-b*2.2);wn+=(T-wn)*Wt,Zs+=(F-Zs)*Wt}let A=1-wn,Tt=(yi==="auto"?qe(y.fr,.04,.96):.36)*Math.PI;L.top.value.set("#050a1f").lerp(zn.set("#2f7fd0"),wn).lerp(zn.set("#4a5f9c"),Zs*.6),L.hor.value.set("#1b2a4a").lerp(zn.set("#c6dff0"),wn).lerp(zn.set("#f3b184"),Zs*.75),L.sunC.value.set("#fff0d0").lerp(zn.set("#ff9a4a"),Zs).multiplyScalar(wn),L.nt.value=A,L.tm.value=aa,L.sd.value.set(-Math.cos(Tt)*.9,Math.max(.06,Math.sin(Tt)*.95),.42).normalize(),m.fog.color.copy(L.hor.value),tt.material.color.copy(L.hor.value).lerp(zn.set("#050a1f").lerp(Lh.set("#5f86a0"),wn),.42);let Ct=wn>.5;E.color.set(Ct?"#fff1da":"#9fb6ff").lerp(zn.set("#ffb070"),Zs*.7*wn),E.intensity=Ct?2.7*vn(.5,.9,wn)+.05:.75*vn(.5,.1,wn)+.05,E.target.position.copy(ho),E.position.copy(ho).addScaledVector(Ct?L.sd.value:L.md.value,320),D.intensity=zt(.55,1.55,wn),D.color.set("#7f97d8").lerp(zn.set("#dcecff"),wn),D.groundColor.set("#1d2238").lerp(zn.set("#8f8a68"),wn);{let Wt=Wr();D.intensity+=Wt*(.35+.75*A),D.color.lerp(zn.set("#ffe2b4"),Wt*A*.6),D.groundColor.lerp(zn.set("#a89a80"),Wt*.5)}_.color.setRGB(zt(1,.13,wn),zt(1,.2,wn),zt(1,.36,wn)),O.color.setRGB(zt(1,.03,wn),zt(1,.035,wn),zt(1,.045,wn)),R.envMapIntensity=zt(.04,.42,wn)*(1-Zs*.35),w.envMapIntensity=zt(.05,.95,wn)*(1-Zs*.3),P.color.setScalar(zt(1,.8,wn)),xt.opacity=.13*A;for(let Wt of at)Wt.emissiveIntensity=.55*A;Y.color.set("#59627a").lerp(zn.set("#3a4048"),wn),lt.opacity=.5*A,C.material.opacity=vn(.55,1,A),C.visible=A>.5,k.intensity=A*300,ws.material.opacity=(.15+.75*A)*(hi?.5:1)}let oi=0;function n0(b){let y=ha(He-v.position.z);oi=Vr?y:oi+(y-oi)*Math.min(1,b*5),J.material.color.copy(L.hor.value).lerp(zn.set("#1d2740").lerp(Lh.set("#ffffff"),wn),.7),!(oi<.01)&&(E.intensity*=1-oi,D.intensity=zt(D.intensity,.85,oi),D.color.lerp(zn.set("#ffe6bf"),oi),D.groundColor.lerp(zn.set("#6a5c48"),oi),m.fog.color.lerp(zn.set("#1c1915"),oi),O.color.lerp(zn.setRGB(1,1,1),oi),R.envMapIntensity*=1-oi*.8,w.envMapIntensity*=1-oi*.85,xt.opacity=Math.max(xt.opacity,.13*oi),k.intensity=Math.max(k.intensity,240*oi),ws.material.opacity=Math.max(ws.material.opacity,.7*oi))}function bf(){yf=xc?0:s(".r3-b").offsetHeight;let b=t,y=(K,Kt)=>{let Jt=s(K);Jt.textContent!==Kt&&(Jt.textContent=Kt)},T=K=>String(K).padStart(2,"0"),F,A;if(b.done)F="Arrived",A=b.st[b.st.length-1][0];else if(b.halt>=0){let K=Math.max(0,Math.round(b.left*3600));F="Stopped, leaves in "+(K>=3600?Math.floor(K/3600)+" h "+Math.floor(K%3600/60)+" min":Math.floor(K/60)+":"+T(K%60)),A=b.st[b.halt][0]}else{let K=Math.max(0,b.nx[2]-b.km);F=`Next stop in ${K<10?K.toFixed(1):Math.round(K)} km`,A=b.nx[0]}{let K=Re(He+nn/2-20),Kt=He+nn/2-20,Jt=_t.find(se=>se[4]&&Kt>se[0]&&Kt<se[1]),ce=se=>se>=1?se.toFixed(1)+" km":Math.round(se*100)*10+" m";y("[data-rt]",K?(K[2]||"Tunnel")+", "+ce(K[3]):Jt?Jt[4]:G),y("[data-ld]",b.land||"")}y("[data-v]",String(Math.round(b.kmh))),y("[data-nl]",F),y("[data-nx]",A),y("[data-q]",(b.pct*100).toFixed(1)+"%");let Tt=b.info||{},Ct=Tt.max||160,Wt=qe(b.kmh/Ct);y("[data-a]",(Tt.done||Math.round(b.km))+" km done"),y("[data-b]",(Tt.left||Math.round(Math.max(0,b.tot-b.km)))+" km left"),Dh(),y("[data-mx]","up to "+Ct),s("[data-g]").setAttribute("stroke-dasharray",(Wt*100).toFixed(1)+" 100"),s("[data-h]").style.transform=`rotate(${(180*Wt-90).toFixed(1)}deg)`,y("[data-st]",Tt.status||""),y("[data-tr]",Tt.trip||""),y("[data-al]",Tt.all||""),s("[data-f]").style.width=(b.km/b.tot*100).toFixed(3)+"%"}let fa=i.details!=null?i.details:n.clientWidth>900,xc=!1,Sf=0,wf=b=>{xc=b,n.classList.toggle("z",b);let y=s(".r3-h");clearTimeout(Sf),y.classList.toggle("y",b),b&&(r.focus({preventScroll:!0}),Sf=setTimeout(()=>y.classList.remove("y"),2200))},Af=()=>{s("[data-dt]").hidden=!fa,s("[data-i]").setAttribute("aria-pressed",fa)},A_=()=>yi==="auto"?(t.T?t.T.dl:1)<.5:yi==="night",xr="auto",Hi=0,us=0,T_=!1,i0=()=>xr==="auto"?t.wx||"clear":xr;function Tf(){let b=s("[data-wx]"),y={auto:"Auto",clear:"Clear",rain:"Rain",fog:"Fog"}[xr],T={auto:"clear",clear:"rain",rain:"fog",fog:"the ride's own weather"}[xr];b.innerHTML=v_[xr]+`<span>${y}</span>`,b.title=xr==="auto"?"Weather of this ride today":"Weather: "+y.toLowerCase(),b.setAttribute("aria-label",`Weather: ${y.toLowerCase()}. Switch to ${T}`)}let s0=e.saver?450:e.phone?800:1500,_r={cp:{value:new Bt},of:{value:new Bt},vl:{value:new Bt},op:{value:0},sd:{value:0},c:{value:new Xe}},Ef=new Ji({uniforms:_r,transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 cp,of,vl;uniform float sd;attribute float e;varying float a;void main(){vec3 bx=vec3(34.,20.,34.);vec3 p=mod(position*bx+of-cp,bx)-bx*.5;float d=length(p);a=(1.-e)*smoothstep(17.,9.,d)*smoothstep(.7,2.5,d);if(sd!=0.&&p.x*sd<1.1)a=0.;vec3 q=p+cp-vl*.045*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"uniform float op;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*op);}"}),Rf=(()=>{let b=new Bn,y=[],T=[];for(let A=0;A<s0;A++){let Tt=an(A,1),Ct=an(A,2),Wt=an(A,3);y.push(Tt,Ct,Wt,Tt,Ct,Wt),T.push(0,1)}b.setAttribute("position",new sn(y,3)),b.setAttribute("e",new sn(T,1));let F=new Oo(b,Ef);return F.frustumCulled=!1,F.visible=!1,m.add(F),Ni.push(b,Ef),F})();function r0(b){let y=Vr||e.reduced?1:Math.min(1,b*.9),T=i0();Hi+=((T==="rain"?1:0)-Hi)*y,us+=((T==="fog"?1:0)-us)*y;let F=Math.max(Hi*.8,us*.9);if(m.fog.near=zt(220,us>Hi?14:70,Math.max(Hi,us)),m.fog.far=zt(e.saver?680:1080,us>Hi?230:560,Math.max(Hi,us)),W.color.setScalar(1-.2*Hi),F<.01)return;zn.set("#1a2233").lerp(Lh.set(us>Hi?"#cfd6da":"#9aa7b0"),wn),L.hor.value.lerp(zn,F),L.top.value.lerp(zn.multiplyScalar(us>Hi?.97:.8),F),L.sunC.value.multiplyScalar(1-F),m.fog.color.copy(L.hor.value),tt.material.color.lerp(L.hor.value,us>Hi?.96*F:.75*F),E.intensity*=1-.85*F,D.intensity*=1-.08*F,D.color.lerp(zn.set("#c4ccd4").multiplyScalar(zt(.6,1,wn)),F*.6),C.material.opacity*=1-F,w.envMapIntensity*=1-.5*F;let A=.35*F*wn;O.color.lerp(zn.setRGB(1,1,1),A),ws.material.opacity=Math.max(ws.material.opacity,.55*F)}function o0(){let b=Hi*(1-oi)*(1-ha(He-v.position.z));if(Rf.visible=b>.02,!Rf.visible)return;let y=_r.vl.value.set(1.2,-11,qe(ls,0,16)),T=Math.min(.1,Cf);_r.of.value.addScaledVector(y,T);let F=_r.of.value;F.set(F.x%34,F.y%20,F.z%34),_r.cp.value.copy(v.position),_r.op.value=.62*b,_r.sd.value=xn===5?As:0,_r.c.value.set("#7f8ca0").lerp(zn.set("#e6eef4"),wn)}let Cf=0;function Dh(){let b=s("[data-dn]"),y=new Date,T=String(y.getHours()).padStart(2,"0")+":"+String(y.getMinutes()).padStart(2,"0"),F=yi+T;b.dataset.k!==F&&(b.dataset.k=F,b.innerHTML=(yi==="auto"?M_:yi==="day"?b_:S_)+`<span>${yi==="auto"?"Live "+T:yi==="day"?"Day":"Night"}</span>`,b.title=yi==="auto"?"Light follows the real time of day":yi==="day"?"Always day":"Always night",b.setAttribute("aria-label",yi==="auto"?`Light: live time, ${T}. Switch to day`:yi==="day"?"Light: day. Switch to night":"Light: night. Switch to live time"))}function If(b){if(lo=3,b===5&&(xn===5||!As)&&(As=As?-As:H(Lt(He),"sea")>.4&&!(c&&!l)?1:-1),b===6&&(gr=null),b===xn){Object.assign(Js[b],Hr[b]);return}oa={p:v.position.clone(),t:ho.clone(),f:v.fov},hs=e.reduced?1:0,xn=b,b>4&&hs<1&&b!==6&&(hs=1),b===4&&Wr()>.5&&(Js[4].yaw=2.86,Js[4].pit=.06),n.querySelectorAll("[data-c]").forEach(y=>y.setAttribute("aria-pressed",+y.dataset.c===b))}function a0(){let b=n.clientWidth,y=n.clientHeight,T=e.dpr();!b||!y||b===ca&&y===la&&T===gf||(ca=b,la=y,gf=T,o.setPixelRatio(T),o.setSize(b,y,!1),v.aspect=b/y)}function Pf(b){if(pc)return;Ih=requestAnimationFrame(Pf);let y=e.fps();if(!y||b-dc<1e3/y-3)return;let T=dc?Math.min(.5,(b-dc)/1e3):0,F=Math.min(.1,T);dc=b,aa+=F;let A=i.get();if(!A){i.close();return}t=A,t.key!==st&&(wt(),Vr=!0);let Tt=t.km*ct;if(ls+=(t.kmh/3.6*(ct/1e3)-ls)*Math.min(1,F*4),Vr||Math.abs(Tt-He)>400){if(Vr)for(let ae of[...pt.values()])Oe(ae);He=Tt,en(He,99),s(".r3-l").classList.add("x"),Vr=!1}else t.halt>=0||t.done?He+=(Tt-He)*Math.min(1,F*3):(He+=ls*F,He+=(Tt-He)*Math.min(1,F*1.5));en(He,1),a0();for(let ae of pt.values())ae.g.position.set(ae.cx-so(He),0,He-ae.s0);co+=((t.halt>=0?t.doors:t.done&&Cn.in&&Cn.ti>2&&Cn.ti<60?1:0)-co)*Math.min(1,F*6);for(let ae of gi){let le=oc(He,ae.off),de=ae.h||8,me=dn(le+de,0,0),De=dn(le-de,0,0);if(ae.g.position.set((me.x+De.x)/2,ls>1?Math.sin(aa*6+ae.off)*.012:0,(me.z+De.z)/2),ae.g.rotation.y=Math.atan2(De.x-me.x,De.z-me.z),ae.sl)ae.sl[0].position.z=-co*u.DH*.94,ae.sl[1].position.z=co*u.DH*.94;else if(ae.d)ae.d.position.z=co*1.24;else if(ae.leaf)for(let on of ae.leaf)on.rotation.y=co*1.45*(on.userData.k||1)}if(je(He-_f),_f=He,Nn(T),i.metro&&Jp(T),l&&(fc(T),Zp(),Ue()),xn===4&&(lo+=T,!e.reduced&&!yr.size&&lo>(Wr()>.5?15:3))){let ae=Js[4],le=Wr(),de=Math.min(1,T*1.2)*le;ae.yaw+=T*.16*vn(3,5,lo)*(1-le)+(Math.round((ae.yaw-2.86)/6.2832)*6.2832+2.86-ae.yaw)*de,ae.pit+=(.06-ae.pit)*de}{let ae=Re(He+nn/2,0),le=xn===3&&ae&&He-nn/2>ae[0]+10&&He+nn/2<ae[1]-70?1:0;le!==Ph&&(Ph=le,hs=1)}let Ct=jp(xn);if(hs<1&&oa){hs=Math.min(1,hs+T/1.3);let ae=hs*hs*(3-2*hs);v.position.lerpVectors(oa.p,Ct.p,ae),ho.lerpVectors(oa.t,Ct.t,ae),v.fov=zt(oa.f,Ct.f,ae)}else v.position.copy(Ct.p),ho.copy(Ct.t),v.fov=Ct.f;mc+=((xn===2?Wr()*vn(.25,.9,Js[2].d)*yf:0)-mc)*(Vr||e.reduced?1:Math.min(1,T*3)),v.lookAt(ho),mc>1?v.setViewOffset(ca,la,0,mc,ca,la):(v.clearViewOffset(),v.updateProjectionMatrix()),M.position.set(v.position.x,0,v.position.z),C.position.copy(M.position),tt.position.copy(M.position);let Wt=Lt(He),K=(Wt[0].sn?1-Wt[2]:0)+(Wt[1].sn?Wt[2]:0);J.visible=K>.4,J.position.copy(v.position).setY(0);let Kt=30+H(Wt,"far")*1.5;if(tt.scale.y=tt.scale.y<5?Kt:tt.scale.y+(Kt-tt.scale.y)*Math.min(1,F*.4),J.scale.y=tt.scale.y,e0(T),Cf=T,r0(T),n0(T),E.castShadow&&xf!==xn){xf=xn;let ae=E.shadow.camera,le=xn===3?210:75;ae.left=ae.bottom=-le,ae.right=ae.top=le,ae.updateProjectionMatrix()}let Jt=oc(He,nn/2),ce=dn(Jt+.1,0,qs),se=dn(Jt+60,0,-1);if(k.position.copy(ce),k.target.position.copy(se),ws.position.copy(ce),ws.lookAt(v.position),ws.visible=xn!==1&&v.position.clone().sub(ce).dot(se.sub(ce))>0,gi[0].g.visible=xn!==1||hs<.85,(Xr!==gi[0]||xn===5)&&(Xr.g.visible=xn!==5),Vi.visible=xn===5,xn===5){Vi.position.copy(Xr.g.position),Vi.rotation.y=Xr.g.rotation.y,Vi.position.x+=Math.sin(Vi.rotation.y)*gc,Vi.position.z+=Math.cos(Vi.rotation.y)*gc,Vi.children[0].visible=As>0,Vi.children[1].visible=As<0;let ae=zt(.34,.8,wn)*(1-.35*oi);ua.color.setRGB(ae,ae*.97,ae*.92),Vi.children[1].material.color.copy(ua.color)}(xn===5||xn===1)&&(ws.visible=!1),o0(),o.render(m,v),b-mf>120&&(mf=b,bf(),i.cam&&i.cam({mode:xn,deep:oi,rain:Hi*(1-oi),fog:us,away:xn===6&&gr!=null?Math.max(0,Math.abs(He-gr)-nn/2):0}))}let yr=new Map,da=0,uo=null,c0=()=>xn===0||xn===3||xn===4,Lf=(b,y)=>{let T=Js[xn];lo=0,c0()?(T.yaw+=b,T.pit=qe(T.pit+y,xn===3?.2:xn===4?-.04:.03,1.5)):xn===5?(T.yaw=qe(T.yaw-b*.5,-1.1,1.1),T.pit=qe(T.pit-y*.4,-.3,.3)):(T.yaw=qe(T.yaw-b*.5,-.9,.9),T.pit=qe(T.pit-y*.4,-.16,.14))},Nh=b=>{let y=Js[xn];lo=0,xn===0?y.d=qe(y.d*b,9,90):xn===4?y.d=qe(y.d*b,6.5,260):xn===6?y.d=qe(y.d*b,.5,2):xn===2?y.d=qe(y.d*b,.24,1.8):xn===3&&(y.d=qe(y.d*b,l?35:70,330))};r.addEventListener("pointerdown",b=>{try{r.setPointerCapture(b.pointerId)}catch{}yr.set(b.pointerId,[b.clientX,b.clientY]),da=0,uo=yr.size===1&&b.button===0?[b.clientX,b.clientY,b.timeStamp]:null}),r.addEventListener("pointermove",b=>{let y=yr.get(b.pointerId);if(!y)return;let T=b.clientX-y[0],F=b.clientY-y[1];if(yr.set(b.pointerId,[b.clientX,b.clientY]),yr.size===2){let[A,Tt]=[...yr.values()],Ct=Math.hypot(A[0]-Tt[0],A[1]-Tt[1]);da&&Nh(da/Ct),da=Ct}else Lf(T*.006,F*.005)});let Df=b=>{yr.delete(b.pointerId),da=0};r.addEventListener("pointerup",b=>{Df(b),uo&&b.timeStamp-uo[2]<350&&Math.hypot(b.clientX-uo[0],b.clientY-uo[1])<8&&wf(!xc),uo=null}),r.addEventListener("pointercancel",Df),r.addEventListener("wheel",b=>{b.preventDefault(),Nh(Math.exp(b.deltaY*.001))},{passive:!1}),n.addEventListener("click",b=>{let y=b.target.closest("button");y&&(y.dataset.c!=null?If(+y.dataset.c):y.hasAttribute("data-tt")?i.timetable():y.hasAttribute("data-i")?(fa=!fa,Af(),i.onDetails&&i.onDetails(fa)):y.hasAttribute("data-x")?i.close():y.hasAttribute("data-wx")?(xr={auto:"clear",clear:"rain",rain:"fog",fog:"auto"}[xr],Tf()):y.hasAttribute("data-dn")&&(yi={auto:"day",day:"night",night:"auto"}[yi],Dh()))});function Nf(b){if(document.querySelector("dialog[open]"))return;let y=document.activeElement,T={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[b.key];if(xc&&(b.key==="Escape"||b.key==="Tab"))b.preventDefault(),wf(!1);else if(b.key==="Escape")b.preventDefault(),i.close();else if(/^[1-8]$/.test(b.key))If(Vp[+b.key-1][0]);else if(T&&y===r)b.preventDefault(),Lf(...T);else if(y===r&&/^[+=-]$/.test(b.key))Nh(b.key==="-"?1.1:.9);else if(b.key==="Tab"){let F=[...n.querySelectorAll("button,canvas")],A=F.indexOf(y);b.preventDefault(),F[(A+(b.shiftKey?F.length-1:1)+F.length)%F.length].focus()}b.stopImmediatePropagation()}addEventListener("keydown",Nf,!0),r.addEventListener("webglcontextlost",b=>{b.preventDefault(),pc||i.close("lost")}),Af(),Dh(),wt(),Tf(),bf(),s("[data-x]").focus({preventScroll:!0});let l0=setTimeout(()=>{Ih=requestAnimationFrame(Pf)},60);return{el:n,close(){if(!pc){pc=!0,clearTimeout(l0),cancelAnimationFrame(Ih),removeEventListener("keydown",Nf,!0);for(let b of[...pt.values()])Oe(b);for(let b of Ni)b.dispose();for(let b of[M,C,tt,J])b.geometry.dispose(),b.material.dispose();for(let b of[Pt,W,_,I,Y,R,O,lt,xt,it,At,q,z])b.dispose();E.shadow.dispose(),o.dispose(),o.forceContextLoss(),n.remove()}},info:()=>({calls:o.info.render.calls,tris:o.info.render.triangles,chunks:pt.size,geo:o.info.memory.geometries,tex:o.info.memory.textures})}}export{nb as open};
